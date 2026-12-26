import test from "node:test";
import assert from "node:assert/strict";
import enquiry from "../api/enquiry.js";

test("enquiry validation, Google Sheets delivery and fail-closed handling", async (t) => {
  const previous = process.env.ENQUIRY_SCRIPT_URL;
  t.after(() => {
    if (previous === undefined) delete process.env.ENQUIRY_SCRIPT_URL;
    else process.env.ENQUIRY_SCRIPT_URL = previous;
  });
  let sent = 0, lastBody, confirmed = true;
  const endpoint = "https://script.google.com/macros/s/test-only/exec";
  process.env.ENQUIRY_SCRIPT_URL = endpoint;
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url, endpoint);
    assert.equal(opts.method, "POST");
    sent++;
    lastBody = JSON.parse(opts.body);
    return { ok: true, json: async () => ({ success: confirmed, leadId: "HT-TEST", extra: "private" }) };
  });

  const form = { name: "Test Traveller", phone: "+91 00000 00000", email: "test@example.org",
    requirements: "A room for two\nwith an extra bed", website: "" };
  async function submit(body, headers = {}, method = "POST") {
    const request = { method, headers: { "content-type": "application/json", ...headers }, body };
    const response = {
      headers: {},
      setHeader(k, v) { this.headers[k] = v; },
      status(n) { this.code = n; return this; },
      json(data) { this.data = data; },
    };
    await enquiry(request, response);
    assert.equal(response.headers["Cache-Control"], "no-store");
    return response;
  }
  assert.equal((await submit(form, {}, "GET")).code, 405);
  assert.equal((await submit(form, { "sec-fetch-site": "cross-site" })).code, 403);
  assert.equal((await submit(form, { "content-type": "text/plain" })).code, 415);
  assert.equal((await submit(form, { "content-length": "32769" })).code, 413);
  assert.equal((await submit("{")).code, 400);
  for (const invalid of [
    { website: "bot" }, { name: ["invalid"] }, { email: "bad" }, { phone: "123" },
    { requirements: "\t =1+1" }, { destination: "=1" }, { name: "a".repeat(101) },
    { travellers: "0" }, { budget: "-1" }, { travelDate: "2027-02-30" },
  ]) assert.equal((await submit({ ...form, ...invalid })).code, 400);
  assert.equal(sent, 0);

  const contact = await submit({ ...form, action: "list", secret: "ignored" });
  assert.equal(contact.code, 200);
  assert.deepEqual(contact.data, { success: true, leadId: "HT-TEST" });
  assert.equal(lastBody.phone, form.phone);
  assert.equal(lastBody.requirements, form.requirements);
  assert.equal("action" in lastBody || "secret" in lastBody, false);
  const trip = { ...form, destination: "Shimla", travelDate: "2028-02-29", travellers: "2", budget: "25000" };
  assert.equal((await submit(JSON.stringify(trip))).code, 200);
  assert.equal(lastBody.travelDate, trip.travelDate);
  confirmed = false;
  assert.equal((await submit(form)).code, 502);
  delete process.env.ENQUIRY_SCRIPT_URL;
  assert.equal((await submit(form)).code, 503);
  assert.equal(sent, 3);
});
