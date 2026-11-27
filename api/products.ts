import { z } from "zod";
import { siteOrigin, sitemapXml } from "../db/seo.ts";
import {
  DuplicateSlugError,
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from "../db/products.ts";
import { productInputSchema } from "../db/validation.ts";
import { parseBody, requireAdmin, sendJson, withErrors } from "./_lib/http.ts";

const idSchema = z.string().uuid();

// GET    /api/products          published catalogue for the storefront
// GET    /api/products?all=1    every row, admin only
// GET    /api/products/:id      one product, admin only
// POST   /api/products          create, admin only
// PUT    /api/products/:id      replace a product, admin only
// DELETE /api/products/:id      remove a product, admin only
//
// The `:id` form is rewritten to `/api/products?id=:id` in vercel.json and
// matched directly in vite.config.ts, so all of these live in one handler.
// Keep them together: Vercel's Hobby plan allows 12 serverless functions per
// deployment and every endpoint file counts as one.
export default withErrors(async (req, res) => {
  const rawId = req.query?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const managesItem =
    req.method === "PUT" ||
    req.method === "DELETE" ||
    (req.method === "GET" && Boolean(id));

  if (managesItem) {
    if (!(await requireAdmin(req, res))) return;

    const parsedId = idSchema.safeParse(id ?? "");
    if (!parsedId.success) {
      sendJson(res, 400, { error: "Unknown product id" });
      return;
    }

    if (req.method === "GET") {
      const product = await getProduct(parsedId.data);
      if (!product) {
        sendJson(res, 404, { error: "Product not found" });
        return;
      }
      sendJson(res, 200, { product });
      return;
    }

    if (req.method === "PUT") {
      const body = await parseBody(req, res, productInputSchema);
      if (!body) return;
      try {
        const updated = await updateProduct(parsedId.data, body);
        if (!updated) {
          sendJson(res, 404, { error: "Product not found" });
          return;
        }
        sendJson(res, 200, { product: updated });
      } catch (error) {
        if (error instanceof DuplicateSlugError) {
          sendJson(res, 409, { error: "That slug is already in use" });
          return;
        }
        throw error;
      }
      return;
    }

    const deleted = await deleteProduct(parsedId.data);
    if (!deleted) {
      sendJson(res, 404, { error: "Product not found" });
      return;
    }
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET") {
    const params = new URL(req.url ?? "/", "http://localhost").searchParams;
    if (String(req.query?.format ?? params.get("format")) === "sitemap") {
      const origin =
        siteOrigin(process.env.SITE_URL) ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? siteOrigin("https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL)
          : "");
      if (!origin) {
        sendJson(res, 503, {
          error: "Configure SITE_URL with the public HTTPS website address",
        });
        return;
      }
      const products = await listProducts({ publishedOnly: true });
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300");
      res.end(sitemapXml(origin, products));
      return;
    }
    const wantsAll = String(req.query?.all ?? "") === "1";
    if (wantsAll && !(await requireAdmin(req, res))) return;
    const rows = await listProducts({ publishedOnly: !wantsAll });
    sendJson(res, 200, { products: rows });
    return;
  }

  if (req.method === "POST") {
    if (!(await requireAdmin(req, res))) return;
    const body = await parseBody(req, res, productInputSchema);
    if (!body) return;
    try {
      const created = await createProduct(body);
      sendJson(res, 201, { product: created });
    } catch (error) {
      if (error instanceof DuplicateSlugError) {
        sendJson(res, 409, { error: "That slug is already in use" });
        return;
      }
      throw error;
    }
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
});
