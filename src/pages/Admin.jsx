import React,{useEffect,useState} from "react";
import {Link,Navigate,useLocation,useNavigate} from "react-router-dom";
import "./Admin.css";
import AdminIcon from "./AdminIcon";
import PackageBuilder from "./PackageBuilder";
import HotelMaster from "./HotelMaster";
const config={apiKey:import.meta.env.VITE_FIREBASE_API_KEY,authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID};
const ready=Object.values(config).every(Boolean);
let authPromise;
function loadAuth(){
 if(!authPromise) authPromise=(async()=>{
 const app=await import(/* @vite-ignore */ "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js");
 const sdk=await import(/* @vite-ignore */ "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js");
 const auth=sdk.getAuth(app.initializeApp(config,"ht-admin"));
 await sdk.setPersistence(auth,sdk.browserSessionPersistence);
 return {sdk,auth};
 })().catch(e=>{authPromise=null;throw e});
 return authPromise;
}
export default function Admin(){
 const [session,setSession]=useState(null),[loading,setLoading]=useState(ready),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const navigate=useNavigate(),location=useLocation();
 const [menu,setMenu]=useState(false);
 useEffect(()=>{if(!menu)return;const close=e=>{if(e.key==="Escape")setMenu(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[menu]);
 useEffect(()=>{
 if(!ready)return;
 let active=true,unsubscribe,sequence=0;
 loadAuth().then(({sdk,auth})=>{
 if(!active)return;
 unsubscribe=sdk.onIdTokenChanged(auth,async user=>{
 const id=++sequence;setLoading(true);setSession(null);
 try{
 if(!user)return;
 const token=await user.getIdToken();
 const response=await fetch("/api/admin-session",{method:"POST",headers:{Authorization:"Bearer "+token},cache:"no-store"});
 const data=await response.json();
 if(!response.ok)throw new Error(data.error||"Access denied");
 if(active&&id===sequence){setSession(data);setError("");}
 }catch(e){if(active&&id===sequence)setError(e.message);}
 finally{if(active&&id===sequence)setLoading(false);}
 });
 }).catch(()=>{if(active){setError("Authentication unavailable. Try again.");setLoading(false);}});
 return()=>{active=false;unsubscribe?.();};
 },[]);
 async function login(){setBusy(true);setError("");try{const {sdk,auth}=await loadAuth();const provider=new sdk.GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});await sdk.signInWithPopup(auth,provider);}catch(e){const code=typeof e?.code==="string"?e.code:"unknown";setError("Google sign-in failed ("+code+"). "+(code==="auth/popup-blocked"?"Allow pop-ups in Chrome.":code==="auth/invalid-api-key"?"Check the Firebase API key in Vercel.":code==="auth/unauthorized-domain"?"Check Firebase authorized domains.":"Please share this error code for troubleshooting."));}finally{setBusy(false);}}
 async function logout(){setSession(null);setLoading(true);try{const {sdk,auth}=await loadAuth();await sdk.signOut(auth);navigate("/admin/login",{replace:true});}catch{setError("Sign-out failed. Close this browser tab.");}finally{setLoading(false);}}
 if(loading)return <main className="ht-admin ht-login"><p role="status">Verifying session…</p></main>;
 if(!session){
 if(location.pathname!=="/admin/login")return <Navigate to="/admin/login" replace/>;
 return <main className="ht-admin ht-login"><section className="ht-login-card"><img className="ht-login-logo" src="/himalayan-trails-logo.png.png" alt="Himalayan Trail Co. logo" width="84" height="84"/><div className="ht-brand">HIMALAYAN TRAIL CO.</div><small>BUSINESS MANAGEMENT PORTAL</small><h1>Welcome back</h1><p>Sign in with your authorized Google account.</p>{!ready&&<p role="status">Admin setup pending. Firebase configuration is required.</p>}{error&&<p role="alert">{error}</p>}<button disabled={!ready||busy} onClick={login}>{busy?"Signing in…":"Continue with Google"}</button><Link to="/">← Back to website</Link></section></main>;
 }
 const builder=location.pathname==="/admin/package-builder";
 const hotels=location.pathname==="/admin/hotels";
 if(!builder&&!hotels&&location.pathname!=="/admin/dashboard")return <Navigate to="/admin/dashboard" replace/>;
 return <main className={"ht-admin ht-dashboard ht-polished ht-collapsible"+(menu?" ht-nav-open":"")}>{menu&&<button className="ht-nav-backdrop" aria-label="Close navigation" onClick={()=>setMenu(false)}/>}<aside hidden={!menu}><div className="ht-admin-top"><div><div className="ht-brand">HIMALAYAN TRAIL CO.</div><small>ADMIN PORTAL</small></div><button className="ht-menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="ht-admin-menu" onClick={()=>setMenu(!menu)}>{<AdminIcon name={menu?"close":"menu"}/>}</button></div><div id="ht-admin-menu" className={menu?"ht-admin-menu is-open":"ht-admin-menu"}><nav aria-label="Admin navigation"><Link to="/admin/dashboard" aria-current={builder||hotels?undefined:"page"} onClick={()=>setMenu(false)}><AdminIcon name="home"/>Overview</Link><Link to="/admin/package-builder" aria-current={builder?"page":undefined} onClick={()=>setMenu(false)}><AdminIcon name="file"/>Package builder</Link><Link to="/admin/hotels" aria-current={hotels?"page":undefined} onClick={()=>setMenu(false)}><AdminIcon name="hotel"/>Hotel master</Link><Link to="/"><AdminIcon name="external"/>Public website</Link></nav><button onClick={logout}>Sign out</button></div></aside><section className="ht-workspace"><div className="ht-workspace-bar"><button className="ht-workspace-toggle" aria-label={menu?"Hide navigation":"Show navigation"} aria-expanded={menu} aria-controls="ht-admin-menu" onClick={()=>setMenu(v=>!v)}>{<AdminIcon name={menu?"close":"menu"}/>}</button><span>Himalayan Trail Co. · Admin</span></div>{builder?<PackageBuilder loadAuth={loadAuth}/>:hotels?<HotelMaster loadAuth={loadAuth}/>:<><header><small>BUSINESS MANAGEMENT</small><h1>Business overview</h1><p className="ht-account">{session.email}</p></header><p className="ht-notice"><AdminIcon name="check"/> Verified administrator <small>CRM connection pending</small></p><div className="ht-metrics">{[["Customer enquiries","users"],["Pending quotations","file"],["Confirmed bookings","calendar"],["Revenue","wallet"]].map(([label,icon])=><article key={label}><span className="ht-tool-icon" aria-hidden="true"><AdminIcon name={icon}/></span><small>{label}</small><h2>—</h2><p>Not connected</p></article>)}</div><h2>Business tools</h2><p className="ht-section-note">Your workspace is ready for the next modules.</p><div className="ht-metrics ht-tools">{[["Customer CRM","users"],["PDF itinerary generator","file"],["Package costing","wallet"],["Hotel master","hotel"],["Transport rates","car"],["Bookings","calendar"]].map(([label,icon])=><article key={label}><span className="ht-tool-icon" aria-hidden="true"><AdminIcon name={icon}/></span><h3>{label}</h3>{label==="Package costing"?<Link to="/admin/package-builder">Open builder →</Link>:label==="Hotel master"?<Link to="/admin/hotels">Open hotels →</Link>:<p>Coming soon</p>}</article>)}</div></>}</section></main>;
}