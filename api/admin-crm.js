import { validSheetText, validDate } from "../lib/sheet-input.js";
import verify from "./admin-session.js";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  let status = 200,
    verified = false,
    permissions = [];
  await verify(req, {
    setHeader() {},
    status(n) {
      status = n;
      return this;
    },
    json(data) {
      permissions = data.permissions || [];
      verified = status === 200 && !!data.email;
    },
  });
  if (!verified)
    return res
      .status(status === 503 ? 503 : 403)
      .json({ error: "Authorized admin required" });
  if (!permissions.includes("leads"))
    return res.status(403).json({ error: "Lead access required" });
  const endpoint = process.env.CRM_SCRIPT_URL?.trim(),
    secret = process.env.CRM_SHARED_SECRET?.trim();
  if (!endpoint || !secret)
    return res.status(503).json({ error: "CRM connection pending" });
  try {
    const d = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!d || !["list", "update"].includes(d.action))
      return res.status(400).json({ error: "Invalid action" });
    const payload = { action: d.action, secret };
    if (d.action === "update") {
      if (!permissions.includes("update"))
        return res.status(403).json({ error: "Read-only access" });
      const statuses = [
        "New",
        "Contacted",
        "Quotation Sent",
        "Confirmed",
        "Closed",
      ];
      if (
        typeof d.leadId !== "string" ||
        !/^HT-[A-Z0-9-]{1,50}$/i.test(d.leadId || "") ||
        !statuses.includes(d.status) ||
        (d.followUp !== "" && !validDate(d.followUp)) ||
        !validSheetText(d.remarks ?? "", 2000)
      )
        return res.status(400).json({ error: "Invalid lead details" });
      Object.assign(payload, {
        leadId: d.leadId,
        status: d.status,
        followUp: d.followUp,
        remarks: d.remarks ?? "",
      });
    }
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });
    const result = await upstream.json();
    if (!upstream.ok || result.success !== true)
      return res
        .status(502)
        .json({ error: "CRM request could not be confirmed" });
    return res
      .status(200)
      .json(
        d.action === "list"
          ? { leads: Array.isArray(result.leads) ? result.leads : [] }
          : { success: true },
      );
  } catch {
    return res
      .status(502)
      .json({ error: "CRM request could not be confirmed" });
  }
}
