import { randomBytes } from "node:crypto";
import verify from "./admin-session.js";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  let owner = false;
  if (process.env.CRM_STAFF_ENABLED !== "true")
    return res
      .status(503)
      .json({
        error: "Complete Firestore setup and enable CRM_STAFF_ENABLED first.",
      });
  await verify(req, {
    setHeader() {},
    status() {
      return this;
    },
    json(data) {
      owner = data.owner === true;
    },
  });
  if (!owner)
    return res.status(403).json({ error: "Administrator access required." });
  if (typeof req.body?.email !== "string" || req.body.email.length > 254)
    return res.status(400).json({ error: "Invalid email." });
  const email = req.body.email
    .trim()
    .toLowerCase();
  if (
    !/^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/.test(email) ||
    process.env.ADMIN_EMAILS.split(",").some(
      (v) => v.trim().toLowerCase() === email,
    )
  )
    return res
      .status(400)
      .json({ error: "Use a valid non-administrator email." });
  try {
    const response = await fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" +
        encodeURIComponent(process.env.FIREBASE_WEB_API_KEY.trim()),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password: randomBytes(36).toString("base64url") + "!6aB",
          returnSecureToken: false,
        }),
        signal: AbortSignal.timeout(9000),
      },
    );
    if (
      !response.ok &&
      (await response.json()).error?.message !== "EMAIL_EXISTS"
    )
      throw Error();
    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({
      error:
        "Unable to provision the account. Check Firebase Email/Password settings.",
    });
  }
}
