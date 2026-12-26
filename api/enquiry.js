import { validSheetText, validDate } from "../lib/sheet-input.js";

const limits = {
  name: 100, phone: 20, email: 150, destination: 200, travelDate: 10,
  travellers: 10, budget: 30, requirements: 2000,
};

function readEnquiry(body) {
  if (!body || typeof body !== "object" || Array.isArray(body) || body.website)
    return null;
  const data = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = body[key] ?? "";
    if (!validSheetText(value, limit)) return null;
    data[key] = value.trim();
  }
  const { name, phone, email, travelDate, travellers, budget } = data;
  const digits = phone.replace(/\D/g, "").length;
  if (!name || /[\r\n]/.test(name) ||
      !/^\+?[\d ()-]+$/.test(phone) || digits < 10 || digits > 15 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      (travelDate && !validDate(travelDate)) ||
      (travellers && (!/^\d+$/.test(travellers) || Number(travellers) < 1)) ||
      (budget && !/^\d+(?:\.\d{1,2})?$/.test(budget))) return null;
  return data;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false });
  }
  if (req.headers["sec-fetch-site"] === "cross-site")
    return res.status(403).json({ success: false });
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"] || ""))
    return res.status(415).json({ success: false });
  if (Number(req.headers["content-length"]) > 32768)
    return res.status(413).json({ success: false });

  let payload;
  try {
    payload = readEnquiry(typeof req.body === "string" ? JSON.parse(req.body) : req.body);
  } catch {
    return res.status(400).json({ success: false, message: "Invalid enquiry." });
  }
  if (!payload)
    return res.status(400).json({
      success: false,
      message: "Check your contact details and trip information. Fields cannot start with an equals sign.",
    });

  const endpoint = process.env.ENQUIRY_SCRIPT_URL?.trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint || ""))
    return res.status(503).json({ success: false, message: "Please contact us by phone or email." });
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });
    const result = await upstream.json();
    if (!upstream.ok || result.success !== true || !result.leadId)
      return res.status(502).json({ success: false, message: "Submission could not be confirmed." });
    return res.status(200).json({ success: true, leadId: result.leadId });
  } catch {
    return res.status(502).json({
      success: false, message: "Submission could not be confirmed. Please contact us before retrying.",
    });
  }
}
