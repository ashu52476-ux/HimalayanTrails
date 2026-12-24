import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import "./Admin.css";
import AdminIcon from "./AdminIcon";
import PackageBuilder from "./PackageBuilder";
import HotelMaster from "./HotelMaster";
import { Dashboard, Employees } from "./Workspace";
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

function SignInButton({ disabled }) {
  const [side, setSide] = useState("center");

  function canDodge(button) {
    // Use the browser's validity state, including values filled by a password manager.
    return (
      !disabled &&
      button.form.matches(":invalid") &&
      !button.matches(":focus-visible") &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    );
  }

  function dodge(event) {
    const button = event.currentTarget;
    if (!canDodge(button)) return;
    if (event.type === "pointerdown") event.preventDefault();

    const { left, width } = button.parentElement.getBoundingClientRect();
    setSide(event.clientX < left + width / 2 ? "right" : "left");
  }

  return (
    <div className="crm-sign-in">
      <div className="crm-trail">
        <svg aria-hidden="true" viewBox="0 0 360 48" fill="none">
          <path
            d="M12 30 C45 -3 72 42 116 22 S206 5 250 26 S306 41 348 27"
            stroke="currentColor" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"
          />
          <circle cx="12" cy="30" r="4" fill="white" stroke="currentColor" strokeWidth="2.5" />
          <path d="M348 28s-8-8-8-14a8 8 0 0 1 16 0c0 6-8 14-8 14Z" fill="currentColor" />
          <circle cx="348" cy="14" r="3" fill="white" />
        </svg>
        <button
          type="submit"
          disabled={disabled}
          data-side={side}
          onPointerDown={(event) => {
            if (event.isPrimary && event.button === 0) dodge(event);
          }}
          onPointerMove={(event) => {
            if (event.pointerType === "mouse" && !event.buttons) dodge(event);
          }}
          onClick={(event) => {
            // A canceled pointerdown can still produce a click. Keep keyboard submits native.
            const fromPointer = event.detail > 0 || event.nativeEvent.pointerType;
            if (fromPointer && canDodge(event.currentTarget)) event.preventDefault();
          }}
        >
          Sign in <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="crm-login-hint">
        <span className="crm-trail-steps" aria-hidden="true" />
        <span className="crm-trail-start">Enter your email and password to sign in.</span>
        <span className="crm-trail-email">Enter a valid email address.</span>
        <span className="crm-trail-password">Enter your CRM password.</span>
        <span className="crm-trail-ready">Ready to sign in.</span>
      </div>
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null),
    [loading, setLoading] = useState(ready),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const navigate = useNavigate(),
    location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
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
  const [notice, setNotice] = useState("");
  async function passwordLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = fields.get("email").trim();
    const reset = event.nativeEvent.submitter?.value === "reset";
    if (!form.elements.email.reportValidity()) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { sdk, auth } = await loadAuth();
      if (reset) {
        await sdk.sendPasswordResetEmail(auth, email);
        setNotice(
          "If this account is registered, check your inbox for a CRM password link.",
        );
      } else {
        await sdk.signInWithEmailAndPassword(
          auth,
          email,
          fields.get("password"),
        );
      }
    } catch (e) {
      if (e.code === "auth/operation-not-allowed")
        setError(
          "Email/password sign-in is disabled in Firebase. Use Google or contact the administrator.",
        );
      else if (e.code === "auth/too-many-requests")
        setError("Too many attempts. Please try again later.");
      else if (e.code === "auth/network-request-failed")
        setError("Check your internet connection and try again.");
      else if (reset && e.code === "auth/user-not-found")
        setNotice(
          "If this account is registered, check your inbox for a CRM password link.",
        );
      else
        setError(
          reset
            ? "Could not send the password link. Please try again."
            : "Sign-in failed. Check your User ID and CRM password.",
        );
    } finally {
      setBusy(false);
    }
  }
  async function login() {
    setNotice("");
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
          <header className="crm-welcome">
            <img className="ht-login-logo" src="/himalayan-trails-logo.png.png"
              alt="Himalayan Trail Co." width="120" height="80" />
            <div>
              <small>Travel CRM</small>
              <h1>Welcome back</h1>
            </div>
          </header>
          <form className="crm-login" onSubmit={passwordLogin}>
            <label className="crm-field">
              <input
                type="email"
                name="email"
                autoComplete="username"
                placeholder=" "
                required
              />
              <span>Email address</span>
            </label>
            <div className="crm-secret">
              <label className="crm-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder=" "
                required
              />
                <span>CRM password</span>
              </label>
              <button type="button" className="crm-reveal"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(value => !value)}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="M3 3L21 21" />}
                </svg>
              </button>
            </div>
            <SignInButton disabled={!ready || busy} />
            <button
              disabled={!ready || busy}
              type="submit"
              value="reset"
              formNoValidate
              className="crm-reset"
            >
              Set or reset password
            </button>
          </form>
          {notice && <p role="status">{notice}</p>}
          {!ready && (
            <p role="status">
              Admin setup pending. Firebase configuration is required.
            </p>
          )}
          {error && <p role="alert">{error}</p>}
          <div className="crm-or">or</div>
          <button
            className="crm-google"
            disabled={!ready || busy}
            onClick={login}
          >
            Continue with Google
          </button>
          <Link to="/">← Back to website</Link>
        </section>
      </main>
    );
  }
  const builder = location.pathname === "/admin/package-builder";
  const hotels = location.pathname === "/admin/hotels";
  const can = (key) => session.permissions?.includes(key);
  const links = [
    ["dashboard", "Dashboard", "home"],
    can("leads") && ["leads", "Lead pipeline", "users"],
    can("packages") && ["package-builder", "Package builder", "file"],
    can("hotels") && ["hotels", "Hotel master", "hotel"],
    session.owner && ["employees", "Employees", "users"],
  ].filter(Boolean);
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
          ) : page[0] === "employees" ? (
            <Employees loadAuth={loadAuth} />
          ) : page[0] === "dashboard" ? (
            <Dashboard loadAuth={loadAuth} session={session} links={links} />
          ) : (
            <Leads
              loadAuth={loadAuth}
              writable={can("update")}
              quote={can("packages")}
            />
          )}
        </div>
      </div>
    </main>
  );
}
