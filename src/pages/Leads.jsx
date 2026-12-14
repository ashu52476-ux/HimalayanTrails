import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminIcon from "./AdminIcon";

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
export default function Leads({ loadAuth }) {
  const [rows, setRows] = useState(null),
    [error, setError] = useState(""),
    [reload, refresh] = useState(0);
  const [filter, select] = useState("All"),
    [query, search] = useState(""),
    [draft, edit] = useState(null),
    [saving, busy] = useState(false),
    [failure, fail] = useState("");
  useEffect(() => {
    const c = new AbortController();
    request(loadAuth, { action: "list" }, c.signal)
      .then((data) => {
        if (!c.signal.aborted) setRows(data.leads.map(normalize));
      })
      .catch((e) => {
        if (!c.signal.aborted) setError(e.message);
      });
    return () => c.abort();
  }, [loadAuth, reload]);
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Kolkata",
  });
  const due = (r) =>
    r.followUp &&
    r.followUp <= today &&
    !["Closed", "Confirmed"].includes(r.status);
  const matches = (r, f) =>
    f === "All" || (f === "Due" ? due(r) : r.status === f);
  const visible =
    rows?.filter(
      (r) =>
        matches(r, filter) &&
        [r.name, r.phone, r.email, r.destination, r.leadId]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    ) || [];
  if (filter === "Due")
    visible.sort((a, b) => a.followUp.localeCompare(b.followUp));
  async function save(e) {
    e.preventDefault();
    const { leadId, status, followUp, remarks } = draft;
    busy(true);
    fail("");
    try {
      const result = await request(loadAuth, {
        action: "update",
        leadId,
        status,
        followUp,
        remarks,
      });
      if (!result.success) throw Error("Update unconfirmed");
      setRows(rows.map((r) => (r.leadId === leadId ? draft : r)));
      edit(null);
    } catch {
      fail("Save could not be confirmed. Check your connection and retry.");
    } finally {
      busy(false);
    }
  }
  return (
    <div className="crm">
      <div className="crm-heading">
        <div>
          <small>SALES OVERVIEW</small>
          <h1>Customer enquiries</h1>
        </div>
        <Link to="/admin/package-builder">+ Build quotation</Link>
      </div>
      <div className="crm-counts">
        {["All", ...stages, "Due"].map((f, i) => (
          <button
            key={f}
            aria-pressed={filter === f}
            style={{ "--tone": ["#334d63", ...colors, "#bf4646"][i] }}
            onClick={() => select(f)}
          >
            {f === "Due" ? "Follow-ups due" : f === "All" ? "All leads" : f}
            <strong>
              {rows ? rows.filter((r) => matches(r, f)).length : "—"}
            </strong>
          </button>
        ))}
      </div>
      <section>
        <div className="crm-actions">
          <input
            type="search"
            aria-label="Search leads"
            placeholder="Search customer, phone, trip or ID"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <span>{rows && visible.length + " results"}</span>
          <button
            disabled={!rows && !error}
            onClick={() => {
              setRows(null);
              setError("");
              refresh((n) => n + 1);
            }}
          >
            Refresh
          </button>
        </div>
        {error ? (
          <p role="alert">{error}. Check the CRM connection and refresh.</p>
        ) : !rows ? (
          <p role="status">Loading enquiries…</p>
        ) : !visible.length ? (
          <p>
            {rows.length
              ? "No matches. Select All leads and clear your search."
              : "No enquiries yet. New website enquiries will appear here."}
          </p>
        ) : (
          <div className="crm-list">
            <div className="crm-row">
              <span>Customer</span>
              <span>Destination</span>
              <span>Stage</span>
              <span>Follow-up</span>
              <span />
            </div>
            {visible.map((r, i) => (
              <button
                className="crm-row"
                key={r.leadId || i}
                onClick={() => {
                  fail("");
                  edit(r);
                }}
              >
                <span>
                  <b>{r.name || r.leadId || "Unnamed"}</b>
                  <small>{r.phone || r.email}</small>
                </span>
                <span>
                  {r.destination || "Undecided"}
                  <small>{dateLabel(r.travelDate)}</small>
                </span>
                <span>
                  <em style={{ color: colors[stages.indexOf(r.status)] }}>
                    {r.status}
                  </em>
                </span>
                <span style={{ color: due(r) ? "#b44338" : undefined }}>
                  {dateLabel(r.followUp)}
                </span>
                <span>›</span>
              </button>
            ))}
          </div>
        )}
      </section>
      {draft && (
        <dialog
          aria-label="Lead details"
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onCancel={(e) => (saving ? e.preventDefault() : edit(null))}
        >
          <form onSubmit={save}>
            <small>{draft.leadId}</small>
            <h2>{draft.name}</h2>
            <a href={"tel:" + draft.phone}>{draft.phone}</a>
            <a href={"mailto:" + draft.email}>{draft.email}</a>
            <b>
              {draft.destination} · {dateLabel(draft.travelDate)}
            </b>
            <span>
              Travellers {draft.travellers || "—"} · Budget{" "}
              {draft.budget || "—"}
            </span>
            <span>{draft.requirements}</span>
            <label>
              Stage
              <select
                value={draft.status}
                onChange={(e) => edit({ ...draft, status: e.target.value })}
              >
                {[...new Set([...stages, draft.status])].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Follow-up date
              <input
                type="date"
                value={draft.followUp}
                onChange={(e) => edit({ ...draft, followUp: e.target.value })}
              />
            </label>
            <label>
              Remarks
              <textarea
                rows="4"
                maxLength={2000}
                value={draft.remarks}
                onChange={(e) => edit({ ...draft, remarks: e.target.value })}
              />
            </label>
            {failure && <span role="alert">{failure}</span>}
            <button disabled={saving || !draft.leadId}>
              <AdminIcon name="check" /> {saving ? "Saving…" : "Save changes"}
            </button>
            <button type="button" disabled={saving} onClick={() => edit(null)}>
              Cancel
            </button>
          </form>
        </dialog>
      )}
    </div>
  );
}
