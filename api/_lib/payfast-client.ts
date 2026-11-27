import { z } from "zod";
const config = () => {
  const live = process.env.PAYFAST_ENVIRONMENT === "live";
  if (process.env.VERCEL_ENV === "production" && !live)
    throw new Error("Live Payfast credentials are required in production");
  const clientId = process.env.PAYFAST_CLIENT_ID,
    clientSecret = process.env.PAYFAST_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error("Payfast is not configured");
  return {
    clientId,
    clientSecret,
    api: live ? "https://api.payfast.co.za" : "https://api.uat.payfast.co.za",
    auth: live
      ? "https://auth.payfast.co.za/auth/merchant"
      : "https://auth-uat.payfast.co.za/auth/merchant",
    audience: live
      ? "https://auth-production.payfast.co.za"
      : "https://auth-dev.payfast.co.za",
  };
};
export function payfastReady() {
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.PAYFAST_ENVIRONMENT !== "live"
  )
    return false;
  if (
    !process.env.PAYFAST_CLIENT_ID ||
    !process.env.PAYFAST_CLIENT_SECRET ||
    !process.env.SESSION_SECRET ||
    process.env.SESSION_SECRET.length < 32
  )
    return false;
  try {
    siteUrl();
    return true;
  } catch {
    return false;
  }
}
export function siteUrl() {
  const url = new URL(process.env.SITE_URL ?? "");
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/"
  )
    throw new Error("Configure SITE_URL as your HTTPS store origin");
  return url.origin;
}
let cached: { token: string; expires: number; auth: string } | null = null;
async function token() {
  const cfg = config();
  if (cached && cached.auth === cfg.auth && cached.expires > Date.now() + 60000)
    return cached.token;
  const r = await fetch(cfg.auth, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      audience: cfg.audience,
      grant_type: "client_credentials",
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error("Payfast authentication failed");
  const value = z
    .object({
      access_token: z.string().min(1),
      expires_in: z.number().positive(),
    })
    .parse(await r.json());
  cached = {
    token: value.access_token,
    expires: Date.now() + value.expires_in * 1000,
    auth: cfg.auth,
  };
  return value.access_token;
}
export function safePayfastRedirect(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    !url.hostname.endsWith(".payfast.co.za") ||
    url.username ||
    url.password
  )
    throw new Error("Unexpected Payfast checkout URL");
  return url.toString();
}
export class PayfastRejected extends Error {}
export async function createPayfastOrder(body: Record<string, unknown>) {
  let bearer: string;
  try {
    bearer = await token();
  } catch {
    throw new PayfastRejected(
      "Online payment is unavailable. Please contact the store.",
    );
  }
  const r = await fetch(config().api + "/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + bearer,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) {
    if (r.status >= 400 && r.status < 500)
      throw new PayfastRejected(
        "Payfast could not start this payment. Please contact the store.",
      );
    throw new Error("Payfast order creation could not be confirmed");
  }
  const value = z
    .object({
      orderId: z.uuid(),
      redirectUrl: z.url(),
      expiryDateTime: z.string().optional(),
    })
    .parse(await r.json());
  return { ...value, redirectUrl: safePayfastRedirect(value.redirectUrl) };
}
export const payfastOrderSchema = z.object({
  orderId: z.uuid(),
  orderStatus: z.enum([
    "Created",
    "Initiated",
    "Approved",
    "Declined",
    "Abandoned",
  ]),
  amount: z.number().nonnegative(),
  merchantReference: z.string(),
});
export async function getPayfastOrder(id: string) {
  z.uuid().parse(id);
  const r = await fetch(config().api + "/order/" + id, {
    headers: {
      Accept: "application/json",
      Authorization: "Bearer " + (await token()),
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error("Payfast status could not be verified");
  return payfastOrderSchema.parse(await r.json());
}
