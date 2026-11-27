import { z } from "zod";
import {
  createEnquiry,
  listEnquiries,
  setEnquiryStatus,
} from "../db/enquiries.ts";
import { enquiryInputSchema, enquiryStatusSchema } from "../db/validation.ts";
import { parseBody, requireAdmin, sendJson, withErrors } from "./_lib/http.ts";

const idSchema = z.string().uuid();

// GET   /api/enquiries      admin inbox
// POST  /api/enquiries      public: rental and repair forms
// PATCH /api/enquiries/:id  change status in the admin inbox
//
// The `:id` form is rewritten to `/api/enquiries?id=:id` in vercel.json and
// matched directly in vite.config.ts, so both live in this one handler. Keep
// them together: Vercel's Hobby plan allows 12 serverless functions per
// deployment and every endpoint file counts as one.
export default withErrors(async (req, res) => {
  if (req.method === "PATCH") {
    if (!(await requireAdmin(req, res))) return;

    const rawId = req.query?.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!id) {
      sendJson(res, 405, { error: "Method not allowed" });
      return;
    }
    const parsedId = idSchema.safeParse(id);
    if (!parsedId.success) {
      sendJson(res, 400, { error: "Unknown enquiry id" });
      return;
    }

    const body = await parseBody(req, res, enquiryStatusSchema);
    if (!body) return;

    const updated = await setEnquiryStatus(parsedId.data, body.status);
    if (!updated) {
      sendJson(res, 404, { error: "Enquiry not found" });
      return;
    }
    sendJson(res, 200, { enquiry: updated });
    return;
  }

  if (req.method === "GET") {
    if (!(await requireAdmin(req, res))) return;
    const rows = await listEnquiries();
    sendJson(res, 200, { enquiries: rows });
    return;
  }

  if (req.method === "POST") {
    const body = await parseBody(req, res, enquiryInputSchema);
    if (!body) return;
    const created = await createEnquiry({
      kind: body.kind,
      payload: body.payload,
    });
    sendJson(res, 201, { enquiry: created });
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
});
