import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import "./Admin.css";
import AdminIcon from "./AdminIcon";
import PackageBuilder from "./PackageBuilder";
import HotelMaster from "./HotelMaster";
import Leads from "./Leads";
import "./CRM.css";
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
const ready = Object.values(config).every(Boolean);
let authPromise;
function loadAuth() {
  if (!authPromise)
    authPromise = (async () => {
      const app = await import(
        /* @vite-ignore */ "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"
      );
      const sdk = await import(
        /* @vite-ignore */ "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"
      );
      const auth = sdk.getAuth(app.initializeApp(config, "ht-admin"));
      await sdk.setPersistence(auth, sdk.browserSessionPersistence);
      return { sdk, auth };
    })().catch((e) => {
      authPromise = null;
      throw e;
    });
  return authPromise;
}
export default function Admin() {
  const [session, setSession] = useState(null),
    [loading, setLoading] = useState(ready),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const navigate = useNavigate(),
    location = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menu]);
  useEffect(() => {
    if (!ready) return;
    let active = true,
      unsubscribe,
      sequence = 0;
    loadAuth()
      .then(({ sdk, auth }) => {
        if (!active) return;
        unsubscribe = sdk.onIdTokenChanged(auth, async (user) => {
          const id = ++sequence;
          setLoading(true);
          setSession(null);
          try {
            if (!user) return;
            const token = await user.getIdToken();
            const response = await fetch("/api/admin-session", {
              method: "POST",
              headers: { Authorization: "Bearer " + token },
              cache: "no-store",
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Access denied");
            if (active && id === sequence) {
              setSession(data);
              setError("");
            }
          } catch (e) {
            if (active && id === sequence) setError(e.message);
          } finally {
            if (active && id === sequence) setLoading(false);
          }
        });
      })
      .catch(() => {
        if (active) {
          setError("Authentication unavailable. Try again.");
          setLoading(false);
        }
      });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);
  async function login() {
    setBusy(true);
    setError("");
    try {
      const { sdk, auth } = await loadAuth();
      const provider = new sdk.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await sdk.signInWithPopup(auth, provider);
    } catch (e) {
      const code = typeof e?.code === "string" ? e.code : "unknown";
      setError(
        "Google sign-in failed (" +
          code +
          "). " +
          (code === "auth/popup-blocked"
            ? "Allow pop-ups in Chrome."
            : code === "auth/invalid-api-key"
              ? "Check the Firebase API key in Vercel."
              : code === "auth/unauthorized-domain"
                ? "Check Firebase authorized domains."
                : "Please share this error code for troubleshooting."),
      );
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    setSession(null);
    setLoading(true);
    try {
      const { sdk, auth } = await loadAuth();
      await sdk.signOut(auth);
      navigate("/admin/login", { replace: true });
    } catch {
      setError("Sign-out failed. Close this browser tab.");
    } finally {
      setLoading(false);
    }
  }
  if (loading)
    return (
      <main className="ht-admin ht-login">
        <p role="status">Verifying session…</p>
      </main>
    );
  if (!session) {
    if (location.pathname !== "/admin/login")
      return <Navigate to="/admin/login" replace />;
    return (
      <main className="ht-admin ht-login">
        <section className="ht-login-card">
          <img
            className="ht-login-logo"
            src="/himalayan-trails-logo.png.png"
            alt="Himalayan Trail Co. logo"
            width="84"
            height="84"
          />
          <div className="ht-brand">HIMALAYAN TRAIL CO.</div>
          <small>BUSINESS MANAGEMENT PORTAL</small>
          <h1>Welcome back</h1>
          <p>Sign in with your authorized Google account.</p>
          {!ready && (
            <p role="status">
              Admin setup pending. Firebase configuration is required.
            </p>
          )}
          {error && <p role="alert">{error}</p>}
          <button disabled={!ready || busy} onClick={login}>
            {busy ? "Signing in…" : "Continue with Google"}
          </button>
          <Link to="/">← Back to website</Link>
        </section>
      </main>
    );
  }
  const builder = location.pathname === "/admin/package-builder";
  const hotels = location.pathname === "/admin/hotels";
  const links = [
    ["dashboard", "Lead pipeline", "users"],
    ["package-builder", "Package builder", "file"],
    ["hotels", "Hotel master", "hotel"],
  ];
  const page = links.find(([key]) => location.pathname === "/admin/" + key);
  if (!page) return <Navigate to="/admin/dashboard" replace />;
  return (
    <main className="ht-admin crm-shell">
      {menu && (
        <button
          className="crm-mask"
          aria-label="Close menu"
          onClick={() => setMenu(false)}
        />
      )}
      <aside className={menu ? "open" : ""}>
        <strong>Himalayan Trail Co.</strong>
        <small>TRAVEL CRM</small>
        <div>WORKSPACE</div>
        {links.map(([key, title, icon]) => (
          <Link
            key={key}
            to={"/admin/" + key}
            aria-current={page[0] === key ? "page" : undefined}
            onClick={() => setMenu(false)}
          >
            <AdminIcon name={icon} />
            {title}
          </Link>
        ))}
        <Link to="/">
          <AdminIcon name="external" />
          Public website
        </Link>
        <button onClick={logout}>Sign out</button>
      </aside>
      <div className="crm-main">
        <div className="crm-top">
          <button
            aria-label="Open navigation"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
          >
            <AdminIcon name="menu" />
          </button>
          <b>{page[1]}</b>
          <span>{session.email}</span>
        </div>
        <div className="crm-content">
          {builder ? (
            <PackageBuilder loadAuth={loadAuth} />
          ) : hotels ? (
            <HotelMaster loadAuth={loadAuth} />
          ) : (
            <Leads loadAuth={loadAuth} />
          )}
        </div>
      </div>
    </main>
  );
}
