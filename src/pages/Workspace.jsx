import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { stages, colors, dateLabel, watchLeads } from "./crmData";
import AdminIcon from "./AdminIcon";
import "./Workspace.css";

async function database(loadAuth) {
  const { auth } = await loadAuth();
  const fs = await import(
    /* @vite-ignore */ "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js"
  );
  return { fs, db: fs.getFirestore(auth.app), auth };
}
const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
export function Dashboard({ loadAuth, session, links }) {
  const [data, set] = useState({}),
    [version, reload] = useState(0);
  useEffect(() => {
    let alive = true;
    async function read(key, run) {
      try {
        const value = await run();
        if (alive) set((old) => ({ ...old, [key]: value }));
      } catch {
        if (alive) set((old) => ({ ...old, [key]: null }));
      }
    }
    const stop = session.permissions.includes("leads")
      ? watchLeads(loadAuth,
          leads => set(old => ({ ...old, leads })),
          () => set(old => ({ ...old, leads: null })))
      : null;
    for (const key of ["packages", "hotels"])
      if (session.permissions.includes(key))
        read(key, async () => {
          const { fs, db } = await database(loadAuth);
          return (await fs.getCountFromServer(fs.collection(db, key))).data()
            .count;
        });
    return () => {
      alive = false;
      stop?.();
    };
  }, [session, loadAuth, version]);
  const leads = data.leads || [],
    due = leads
      .filter(
        (r) =>
          r.followUp &&
          r.followUp <= today() &&
          !["Confirmed", "Closed"].includes(r.status),
      )
      .sort((a, b) => a.followUp.localeCompare(b.followUp));
  const count = (s) => leads.filter((r) => r.status === s).length;
  const stats = [
    ...(session.permissions.includes("leads")
      ? [
          ["Enquiries", data.leads?.length, "leads"],
          ["Due follow-ups", data.leads && due.length, "leads", "Due"],
          ["Confirmed", data.leads && count("Confirmed"), "leads", "Confirmed"],
        ]
      : []),
    ...["packages", "hotels"]
      .filter((k) => session.permissions.includes(k))
      .map((k) => [
        k === "packages" ? "Saved packages" : "Hotels",
        data[k],
        k === "packages" ? "package-builder" : k,
      ]),
  ];
  return (
    <div className="desk">
      <div className="desk-title">
        <div>
          <small>
            {session.owner ? "ADMINISTRATOR" : "EMPLOYEE"} ·{" "}
            {dateLabel(today())}
          </small>
          <h1>Business overview</h1>
        </div>
        <button
          onClick={() => {
            set({});
            reload(version + 1);
          }}
        >
          Refresh
        </button>
      </div>
      <div className="desk-stats">
        {stats.map(([label, n, path, filter]) => (
          <Link state={{ filter }} key={label} to={"/admin/" + path}>
            {label}
            <strong>{n ?? "—"}</strong>
          </Link>
        ))}
      </div>
      {Object.entries(data)
        .filter(([, v]) => v === null)
        .map(([key]) => (
          <p role="alert" key={key}>
            Could not load {key}. Check the connection and access settings.
          </p>
        ))}
      {data.leads && (
        <div className="desk-grid">
          <section>
            <h2>Lead pipeline</h2>
            {stages.map((s, i) => (
              <div className="desk-bar" key={s}>
                <span>{s}</span>
                <div>
                  <div
                    style={{
                      width: (100 * count(s)) / (leads.length || 1) + "%",
                      background: colors[i],
                    }}
                  />
                </div>
                <b>{count(s)}</b>
              </div>
            ))}
          </section>
          <section>
            <h2>Follow-ups due</h2>
            {!due.length && <p>No outstanding follow-ups today.</p>}
            {due.slice(0, 5).map((r, i) => (
              <Link
                className="desk-line"
                key={r.leadId || i}
                to="/admin/leads"
                state={{ search: r.leadId || r.name }}
              >
                <span>
                  {r.name}
                  <small>{r.destination}</small>
                </span>
                <b>{dateLabel(r.followUp)}</b>
              </Link>
            ))}
            <Link to="/admin/leads" state={{ filter: "Due" }}>
              View all due →
            </Link>
          </section>
          <section>
            <h2>Top destinations</h2>
            {!leads.length && <p>No enquiries yet.</p>}
            {Array.from(
              leads.reduce((m, r) => {
                const k = r.destination || "Undecided";
                return m.set(k, (m.get(k) || 0) + 1);
              }, new Map()),
            )
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([name, n]) => (
                <div className="desk-line" key={name}>
                  {name}
                  <b>{n}</b>
                </div>
              ))}
          </section>
          <section>
            <h2>Upcoming confirmed trips</h2>
            {(() => {
              const trips = leads
                .filter(
                  (r) => r.status === "Confirmed" && r.travelDate >= today(),
                )
                .sort((a, b) => a.travelDate.localeCompare(b.travelDate));
              return trips.length ? (
                trips.slice(0, 5).map((r, i) => (
                  <div key={i} className="desk-line">
                    <span>
                      {r.name}
                      <small>{r.destination}</small>
                    </span>
                    <b>{dateLabel(r.travelDate)}</b>
                  </div>
                ))
              ) : (
                <p>No upcoming confirmed trips with travel dates.</p>
              );
            })()}
          </section>
        </div>
      )}
      <section>
        <h2>Quick access</h2>
        <div className="desk-shortcuts">
          {links.slice(1).map(([key, label, icon]) => (
            <Link key={key} to={"/admin/" + key}>
              <AdminIcon name={icon} />
              {label}
            </Link>
          ))}
        </div>
        {links.length === 1 && (
          <p>Contact your administrator to enable access.</p>
        )}
      </section>
    </div>
  );
}
const choices = {
  leads: "View all customer leads and contact details",
  update: "Update lead stages, notes and follow-ups",
  packages: "Manage all packages, costs and margins, including deletion",
  hotels: "Manage hotels and rates, including deletion",
};
const blank = { name: "", email: "", permissions: [], active: true };
export function Employees({ loadAuth }) {
  const [list, setList] = useState(null),
    [draft, set] = useState(null),
    [msg, say] = useState(""),
    [busy, wait] = useState(false),
    [version, refresh] = useState(0);
  useEffect(() => {
    let active = true;
    database(loadAuth)
      .then(({ fs, db }) => fs.getDocsFromServer(fs.collection(db, "crmStaff")))
      .then((s) => {
        if (active)
          setList(
            s.docs.map((d) => ({ ...d.data(), email: d.id, existing: true })),
          );
      })
      .catch(() => {
        if (active)
          say(
            "Employee directory unavailable. Check Firestore rules and owner access.",
          );
      });
    return () => {
      active = false;
    };
  }, [loadAuth, version]);
  function toggle(key) {
    const grants = new Set(draft.permissions);
    if (grants.has(key)) {
      grants.delete(key);
      if (key === "leads") grants.delete("update");
    } else {
      grants.add(key);
      if (key === "update") grants.add("leads");
    }
    set({ ...draft, permissions: [...grants] });
  }
  async function save(e) {
    e.preventDefault();
    wait(true);
    say("");
    const email = draft.email.trim().toLowerCase(),
      name = draft.name.trim();
    try {
      if (
        !name ||
        email.includes("/") ||
        (!draft.existing && list.some((r) => r.email === email))
      )
        return say("Check the name and use a unique email address.");
      const { fs, db, auth } = await database(loadAuth);
      const ref = fs.doc(db, "crmStaff", email);
      if (!draft.existing) {
        const response = await fetch("/api/admin-employee", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + (await auth.currentUser.getIdToken()),
          },
          body: JSON.stringify({ email }),
        });
        if (!response.ok)
          return say(
            (await response.json()).error || "Account creation failed.",
          );
      }
      await fs.runTransaction(db, async (t) => {
        const current = await t.get(ref);
        if (current.exists() !== !!draft.existing) throw Error();
        t.set(ref, {
          name,
          permissions: draft.permissions,
          active: draft.active,
        });
      });
      set(null);
      setList(null);
      refresh((n) => n + 1);
      say(
        draft.existing
          ? "Access updated."
          : "Employee ID saved. Ask the employee to use Set or reset CRM password on the login page.",
      );
    } catch {
      say(
        "Access could not be confirmed. Check Firestore permissions and retry.",
      );
    } finally {
      wait(false);
    }
  }
  return (
    <div className="desk">
      <div className="desk-title">
        <h1>Employees</h1>
        <button
          disabled={!list || busy}
          onClick={() => {
            set(blank);
            say("");
          }}
        >
          + Add employee
        </button>
      </div>
      {msg && <p role="status">{msg}</p>}
      {draft && (
        <section>
          <h2>{draft.existing ? "Edit employee" : "Create employee ID"}</h2>
          <form onSubmit={save}>
            <fieldset disabled={busy}>
              <label>
                Full name
                <input
                  required
                  maxLength={90}
                  value={draft.name}
                  onChange={(e) => set({ ...draft, name: e.target.value })}
                />
              </label>
              <label>
                User ID (email)
                <input
                  required
                  type="email"
                  disabled={draft.existing}
                  value={draft.email}
                  onChange={(e) => set({ ...draft, email: e.target.value })}
                />
              </label>
              <h3>Permissions</h3>
              {Object.entries(choices).map(([key, label]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={draft.permissions.includes(key)}
                    onChange={() => toggle(key)}
                  />
                  {label}
                </label>
              ))}
              <hr />
              <label>
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={() => set({ ...draft, active: !draft.active })}
                />
                Active account
              </label>
              <button disabled={draft.active && !draft.permissions.length}>
                {busy ? "Saving…" : "Save employee"}
              </button>{" "}
              <button type="button" onClick={() => set(null)}>
                Cancel
              </button>
            </fieldset>
          </form>
        </section>
      )}
      <section>
        <h2>Team directory</h2>
        {!list && !msg && "Loading…"}
        {list?.length === 0 && "No employees added yet."}
        {list?.map((r) => (
          <div key={r.email} className="desk-line">
            <span>
              {r.name}
              <small>{r.email}</small>
              <small>
                {r.active ? r.permissions.length + " permissions" : "Inactive"}
              </small>
            </span>
            <button
              disabled={busy}
              onClick={() => {
                say("");
                set(r);
                window.scrollTo(0, 0);
              }}
            >
              Edit
            </button>
          </div>
        ))}
        <button
          disabled={busy}
          onClick={() => {
            say("");
            refresh((n) => n + 1);
          }}
        >
          Refresh directory
        </button>
      </section>
    </div>
  );
}
