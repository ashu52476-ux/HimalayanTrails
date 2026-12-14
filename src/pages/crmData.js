const stages = ["New", "Contacted", "Quotation Sent", "Confirmed", "Closed"];
const colors = ["#3568bc", "#8964ae", "#b77219", "#138069", "#68788c"];
const dateLabel = (value) =>
  value
    ? new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
async function request(loadAuth, body, signal) {
  const { auth } = await loadAuth();
  const token = await auth.currentUser.getIdToken();
  const res = await fetch("/api/admin-crm", {
    method: "POST",
    signal,
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw Error(data.error || "CRM unavailable");
  return data;
}
function normalize(row) {
  const fields = Object.fromEntries(
    Object.entries(row).map(([k, v]) => [
      k.toLowerCase().replace(/[^a-z]/g, ""),
      String(v ?? ""),
    ]),
  );
  const date = (s) =>
    s?.match(/^\d{4}-\d\d-\d\dT/)
      ? new Date(s).toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" })
      : s || "";
  return {
    ...fields,
    leadId: fields.leadid || fields.id,
    name: fields.name || fields.customername,
    travelDate: date(fields.traveldate),
    followUp: date(fields.followup || fields.followupdate),
    status: fields.status || "New",
    remarks: fields.remarks || "",
  };
}

export { stages, colors, dateLabel, request, normalize };

// Refresh only visible CRM screens. Stop pending reads when an editor opens.
export function watchLeads(loadAuth, receive, failed) {
  const controller = new AbortController();
  let pending = false;
  async function refresh() {
    if (pending || document.hidden || controller.signal.aborted) return;
    pending = true;
    try {
      const data = await request(loadAuth, { action: "list" }, controller.signal);
      if (!controller.signal.aborted) receive(data.leads.map(normalize));
    } catch (error) {
      if (!controller.signal.aborted) failed(error);
    } finally {
      pending = false;
    }
  }
  refresh();
  const timer = window.setInterval(refresh, 60000);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    controller.abort();
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}
