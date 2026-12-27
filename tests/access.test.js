import test from "node:test";
import assert from "node:assert/strict";
import leads from "../api/admin-crm.js";
import provision from "../api/admin-employee.js";
import session from "../api/admin-session.js";
test("CRM checks current grants on each request", async (t) => {
  Object.assign(process.env, {
    ADMIN_EMAILS: "owner@example.org",
    FIREBASE_WEB_API_KEY: "mock",
    FIREBASE_PROJECT_ID: "mock",
    CRM_STAFF_ENABLED: "true",
    CRM_SCRIPT_URL: "https://example.org/mock",
    CRM_SHARED_SECRET: "mock",
  });
  let email = "staff@example.org",
    active = true,
    grants = ["leads"],
    validSince = "100",
    disabled = false,
    emailVerified = true;
  t.mock.method(globalThis, "fetch", async (url) => {
    const data = url.includes("accounts:lookup")
      ? { users: [{ email, emailVerified, disabled, validSince, localId: "test" }] }
      : url.includes("firestore.googleapis")
        ? {
            fields: {
              active: { booleanValue: active },
              permissions: {
                arrayValue: {
                  values: grants.map((stringValue) => ({ stringValue })),
                },
              },
            },
          }
        : { success: true };
    return { ok: true, json: async () => data };
  });
  async function call(handler, body = {}) {
    const token = Buffer.from(
      JSON.stringify({
        email,
        email_verified: true,
        auth_time: 100,
        sub: "test",
        iss: "https://securetoken.google.com/mock",
        aud: "mock",
        exp: Date.now() / 1000 + 300,
        firebase: { sign_in_provider: "password" },
      }),
    ).toString("base64url");
    let code;
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer mock." + token + ".mock" },
        body,
      },
      {
        setHeader() {},
        status(n) {
          code = n;
          return this;
        },
        json() {},
      },
    );
    return code;
  }
  const update = {
    action: "update",
    leadId: "HT-1",
    status: "New",
    followUp: "",
  };
  assert.equal(await call(leads, { action: "list" }), 200);
  assert.equal(await call(leads, update), 403);
  assert.equal(await call(provision, { email: "new@example.org" }), 403);
  grants.push("update");
  assert.equal(await call(leads, update), 200);
  assert.equal(await call(leads, { ...update, remarks: " =1" }), 400);
  assert.equal(await call(leads, { ...update, leadId: ["HT-1"] }), 400);
  assert.equal(await call(leads, { ...update, followUp: "2027-02-30" }), 400);
  validSince = "101";
  assert.equal(await call(session), 403);
  validSince = "100";
  disabled = true;
  assert.equal(await call(leads, { action: "list" }), 403);
  disabled = false;
  emailVerified = false;
  assert.equal(await call(session), 403);
  emailVerified = true;
  grants = ["hotels"];
  assert.equal(await call(leads, { action: "list" }), 403);
  active = false;
  assert.equal(await call(session), 403);
  email = "owner@example.org";
  assert.equal(await call(provision, { email: "new@example.org" }), 200);
  assert.equal(await call(provision, { email }), 400);
});
