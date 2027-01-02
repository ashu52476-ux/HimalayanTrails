import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { inDestinationOrder } from "./destinationOrder";

const links = [["/","Home"],["/destinations","Destinations"],["/packages","Packages"],["/about","About Us"],["/contact","Contact"],["/plan-your-trip","Plan Your Trip"]];
export function Navbar() {
 const [open,setOpen]=useState(false);
 const location=useLocation();
 useEffect(()=>setOpen(false),[location.pathname,location.search]);
 useEffect(()=>{if(!open)return;const close=e=>{if(e.key==="Escape")setOpen(false);};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[open]);
 return <header className="navbar trail-nav">
 <style>{`
   header.navbar.trail-nav{background:#f8f6f0;color:#173b32;height:68px;min-height:68px;padding:0 4%;border-bottom:1px solid #b69a6355;box-shadow:none}
   .trail-nav .logo{color:inherit;gap:9px;text-decoration:none}
   .trail-nav .logo .navbar-logo{width:54px;height:46px;object-fit:contain;padding:3px;background:transparent;border-radius:8px}
   .trail-nav .logo>div{display:flex;align-items:baseline;gap:.23em;font:600 clamp(19px,1.65vw,23px)/1.15 "DM Sans",sans-serif;white-space:nowrap}
   .trail-nav .logo .logo-name,.trail-nav .logo .logo-sub{font:inherit;letter-spacing:-.035em;color:inherit;margin:0}
   .trail-nav .logo .logo-sub{color:#173b32;text-transform:capitalize}
   .trail-nav nav{gap:clamp(13px,1.5vw,24px)}
   .trail-nav nav a{color:#173b32;font-size:14px;padding:12px 0}
   .trail-nav nav a:hover,.trail-nav nav a[aria-current="page"]{color:#173b32;box-shadow:inset 0 -2px #b69a63;font-weight:500}
   .trail-nav .nav-button,.trail-nav nav .mobile-plan-link{background:#173b32;color:#f8f6f0;border-radius:8px}
   .trail-nav .nav-button{padding:11px 17px}
   .trail-nav .nav-button:hover,.trail-nav nav .mobile-plan-link:hover,.trail-nav nav .mobile-plan-link[aria-current="page"]{background:#173b32;color:#f8f6f0}
   .trail-nav :focus-visible,.trail-nav .site-menu-toggle:focus-visible{outline:2px solid #946f36;outline-offset:3px}
   @media(max-width:1100px){
     header.navbar.trail-nav{
       --bar-height:clamp(54px,14vw,62px);
       height:var(--bar-height);min-height:var(--bar-height)
     }
     .trail-nav .logo{gap:clamp(7px,2vw,9px)}
     .trail-nav .logo .navbar-logo{width:clamp(39px,11.4vw,50px);height:clamp(34px,9.8vw,43px)}
     .trail-nav .logo>div{font-size:clamp(16px,4.5vw,20px)}
     .trail-nav .site-menu-toggle{
       position:relative;color:#173b32;border:0;
       --menu-icon-box:clamp(34px,10vw,44px);
       margin-right:calc((var(--menu-icon-box) - 44px) / 2)
     }
     .trail-nav .site-menu-toggle::before{
       content:"";position:absolute;inset:calc((44px - var(--menu-icon-box)) / 2);
       border:1px solid #946f3633;border-radius:9px;pointer-events:none
     }
     .trail-nav .site-menu-toggle svg{width:clamp(18px,5vw,22px);height:auto}
     .trail-nav nav{background:#f8f6f0;border-top:1px solid #b69a6355;max-height:calc(100dvh - var(--bar-height));padding:10px 4% 18px}
     .trail-nav nav a{width:100%;padding:14px 12px;text-align:left}
     .trail-nav nav a:hover,.trail-nav nav a[aria-current="page"]{background:#eee7d7;color:#173b32;box-shadow:none}
     .trail-nav nav .mobile-plan-link{text-align:center;font-weight:600}
   }
 `}</style>
 <Link to="/" className="logo" onClick={()=>setOpen(false)} aria-label="Himalayan Trail Co home">
   <img src="/himalayan-trails-logo.png.png" className="navbar-logo" alt=""/>
   <div><span className="logo-name">Himalayan Trail</span><span className="logo-sub">Co</span></div>
 </Link><button type="button" className="site-menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(v=>!v)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d={open?"M6 6l12 12M18 6L6 18":"M4 6h16M4 12h16M4 18h16"}/></svg></button><nav id="site-navigation" className={open?"site-nav-open":""} aria-label="Main navigation">{links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setOpen(false)} className={to==="/plan-your-trip"?"mobile-plan-link":undefined}>{label}</NavLink>)}</nav><NavLink className="nav-button" to="/plan-your-trip">Plan Your Trip <span aria-hidden="true"> ↗</span></NavLink></header>;
}
const footerPlaces = [
  ["shimla","Shimla"], ["manali","Manali"], ["spiti","Spiti Valley"],
  ["dharamshala","Dharamshala"], ["dalhousie","Dalhousie"], ["chandigarh","Chandigarh"]
];

export function SocialLinks() {
  return (
    <div className="ht-social-links" role="group" aria-label="Himalayan Trail Co on social media">
      <a href="https://www.instagram.com/himalayan_trail_co/" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <circle cx="12" cy="12" r="4.25"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
        Instagram
      </a>
      <a href="https://www.facebook.com/profile.php?id=61589753972980" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-7H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.64.77-1.64 1.56V12h2.78l-.45 2.88h-2.33v7A10 10 0 0 0 22 12Z"/>
        </svg>
        Facebook
      </a>
    </div>
  );
}

function FooterMenu({ id, title, items }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="tf-menu">
      <h3>
        <span>{title}</span>
        <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
          {title}
          <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 9h14" />
            {!expanded && <path d="M9 2v14" />}
          </svg>
        </button>
      </h3>
      <div id={id} className="tf-items" data-open={expanded}>
        {items.map(([to, name]) => <Link key={to} to={to}>{name}</Link>)}
      </div>
    </div>
  );
}

const footerContacts = [
  ["tel:+918091138255", "+91 80911 38255", "M5 3h4l2 5-3 2a17 17 0 0 0 6 6l2-3 5 2v4q0 2-2 2C10 20 4 14 3 5q0-2 2-2Z"],
  ["https://wa.me/918091138255", "WhatsApp", "M3.7 17.2a10 10 0 1 1 3.7 3.5L2 22l1.7-4.8ZM8 7h1.5L11 10l-1.2 1.3a9.8 9.8 0 0 0 3.1 3l1.3-1.3 3 1.5V16c0 1.1-1.5 1.7-2.6 1.4-3.6-.9-7-4.4-7.8-7.8C6.5 8.5 7 7 8 7Z"],
  ["mailto:himalayantrailco@gmail.com", "himalayantrailco@gmail.com", "M2 5h20v14H2ZM2 6l10 8L22 6"]
];

export function Footer() {
  const destinations = inDestinationOrder(footerPlaces, ([slug]) => slug)
    .map(([slug, name]) => ["/destinations/" + slug, name]);

  return <footer id="footer" className="trail-footer">
    <style>{`
      footer#footer.trail-footer {
        color:#173b32;background:#f7f5ed;padding:0;text-align:left;border-top:1px solid #173b321a;
        font:400 14px/1.5 "DM Sans",sans-serif;scroll-margin-top:68px;
      }
      .trail-footer .tf-wrap {width:86%;max-width:1440px;margin-inline:auto}
      .trail-footer :is(a,button) {
        display:inline-flex;align-items:center;justify-content:flex-start;gap:9px;
        font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:none;cursor:pointer;
      }
      .trail-footer :is(a,button):focus-visible {outline:2px solid currentColor;outline-offset:4px}
      .trail-footer a:hover {text-decoration:underline;text-underline-offset:4px}
      .trail-footer .tf-directory {position:relative;isolation:isolate;overflow:hidden}
      .trail-footer .tf-contours {
        position:absolute;z-index:-1;top:0;left:0;height:100%;width:min(38%,600px);
        color:#50765f;opacity:.16;pointer-events:none;
        mask-image:linear-gradient(to right,#000,transparent 96%);
      }
      .trail-footer .tf-grid {
        display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:clamp(32px,5vw,90px);
        align-items:center;padding-block:clamp(34px,3.2vw,56px);
      }
      .trail-footer .tf-brand {gap:14px;max-width:100%}
      .trail-footer .tf-brand:hover {text-decoration:none}
      .trail-footer .tf-brand img {width:clamp(58px,5.5vw,84px);height:58px;object-fit:contain;mix-blend-mode:multiply}
      .trail-footer .tf-brand strong {
        display:block;letter-spacing:-.035em;
        font:600 clamp(21px,1.85vw,29px)/1.2 "Playfair Display",serif;
      }
      .trail-footer .tf-brand em {
        display:block;color:#526a5e;margin-top:5px;
        font:400 14px/1.4 "DM Sans",sans-serif;
      }
      .trail-footer .ht-social-links {gap:10px;margin-top:20px}
      .trail-footer .ht-social-links a {
        color:#173b32;border-radius:24px;border:1px solid #173b3233;
        padding:0 15px;gap:8px;background:#fffdf8b8;font-size:13px;font-weight:600;
      }
      .trail-footer .ht-social-links a:hover {background:#173b32;color:#fffdf8;text-decoration:none}
      .trail-footer .tf-menu h3,.trail-footer .tf-contact h3 {
        margin:0;letter-spacing:-.02em;font:600 20px/1.3 "Playfair Display",serif;color:inherit;
      }
      .trail-footer .tf-menu h3 button {display:none}
      .trail-footer .tf-items {
        display:grid;grid-template-columns:repeat(2,1fr);gap:0 20px;
        margin-top:12px;color:#395348;
      }
      .trail-footer .tf-items a {min-height:36px;width:fit-content}
      .trail-footer .tf-items a:hover {color:#102e26}
      .trail-footer .tf-base {background:#12382e;color:#faf8f1}
      .trail-footer .tf-contact {
        display:flex;align-items:center;justify-content:space-between;
        gap:12px 24px;padding-block:18px;
      }
      .trail-footer .tf-contact h3 {color:#efe2be;font-size:19px}
      .trail-footer .tf-contact a {min-height:44px;font-size:15px;font-weight:500;gap:11px}
      .trail-footer .tf-contact svg {flex:none;color:#e6cd97}
      .trail-footer .tf-legal {display:flex;align-items:center;gap:26px;border-top:1px solid #ffffff29;
        color:#cbdbd3;padding-block:10px;font-size:13px}
      .trail-footer .tf-legal small {margin-right:auto;font-size:inherit}
      .trail-footer .tf-legal a {min-height:44px}
      .trail-footer .tf-legal button {min-width:44px;height:44px;justify-content:center;color:#faf8f1}
      .trail-footer .tf-legal button svg {border:1px solid #ffffff52;border-radius:50%;padding:8px;box-sizing:content-box}
      .trail-footer .tf-legal button:hover svg {background:#ffffff1f}
      @media(max-width:1050px) {
        .trail-footer .tf-wrap {width:90%}
        .trail-footer .tf-grid {gap:28px;grid-template-columns:1.2fr 1fr 1fr}
        .trail-footer .tf-items {column-gap:10px}
        .trail-footer .tf-contact a {font-size:14px;gap:8px}
        .trail-footer .tf-brand {gap:10px}
        .trail-footer .ht-social-links a {padding:0 12px}
      }
      @media(max-width:860px) {
        .trail-footer .tf-grid {grid-template-columns:1fr 1fr;gap:24px 8%;padding-block:28px}
        .trail-footer .tf-intro {grid-column:1/-1;display:flex;justify-content:space-between;align-items:center}
        .trail-footer .ht-social-links {margin:0}
        .trail-footer .tf-contours {height:160px;width:55%;mask-image:radial-gradient(ellipse at left top,#000,transparent 75%)}
        .trail-footer .tf-contact h3 {display:none}
        .trail-footer .tf-contact {gap:6px 14px;padding-block:12px}
        .trail-footer .tf-items a {min-height:42px}
      }
      @media(max-width:650px) {
        .trail-footer .tf-grid {display:block;padding:25px 0 8px}
        .trail-footer .tf-intro {flex-direction:column;gap:17px;padding-bottom:22px}
        .trail-footer .ht-social-links {justify-content:center;gap:12px}
        .trail-footer .ht-social-links a {padding:0 16px}
        .trail-footer .tf-brand strong {font-size:22px}
        .trail-footer .tf-brand em {font-size:13px;margin-top:3px}
        .trail-footer .tf-menu {border-top:1px solid #173b3229}
        .trail-footer .tf-menu h3>span {display:none}
        .trail-footer .tf-menu h3 button {
          display:flex;width:100%;min-height:54px;justify-content:space-between;
          font:600 16px/1.4 "DM Sans",sans-serif;
        }
        .trail-footer .tf-items {margin:0;padding-bottom:12px}
        .trail-footer .tf-items[data-open="false"] {display:none}
        .trail-footer .tf-items a {min-height:44px}
        .trail-footer .tf-contact {flex-wrap:wrap;justify-content:center;gap:0 clamp(14px,6vw,35px);padding-block:12px}
        .trail-footer .tf-contact a:last-child {width:100%;justify-content:center}
        .trail-footer .tf-legal {gap:14px;font-size:12px}
        .trail-footer .tf-legal button span,.trail-footer .tf-legal small span {display:none}
      }
      @media(max-width:365px) {
        .trail-footer .tf-legal {gap:7px;font-size:11px}
        .trail-footer .tf-brand strong {font-size:20px}
        .trail-footer .ht-social-links a {padding-inline:11px}
        .trail-footer .tf-contact a {gap:6px;font-size:13px}
      }
    `}</style>
    <div className="tf-directory">
      <svg className="tf-contours" viewBox="0 0 480 250" preserveAspectRatio="xMinYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) =>
          <path key={i} transform={`translate(${i * 12 - 76} ${i * 5 - 64})`}
            d="M240 -155C88 -56 244 45 135 78S72 181 7 197S-80 280 -31 375" />
        )}
      </svg>
      <div className="tf-wrap tf-grid">
        <div className="tf-intro">
          <Link to="/" className="tf-brand" aria-label="Himalayan Trail Co home">
            <img src="/himalayan-trails-logo.png.png" loading="lazy" alt="" />
            <span><strong>Himalayan Trail Co</strong><em>Your Journey, Our Passion.</em></span>
          </Link>
          <SocialLinks />
        </div>
        <FooterMenu id="footer-explore" title="Explore" items={links} />
        <FooterMenu id="footer-destinations" title="Destinations" items={destinations} />
      </div>
    </div>
    <div className="tf-base">
      <div className="tf-wrap">
        <div className="tf-contact">
          <h3>Get in touch</h3>
          {footerContacts.map(([href, label, d]) =>
            <a key={href} href={href}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
                strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d}/></svg>
              {label}
            </a>
          )}
        </div>
        <div className="tf-legal">
          <small>© {new Date().getFullYear()} Himalayan Trail Co<span>. All rights reserved.</span></small>
          <Link to="/admin/login">Admin login</Link>
          <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({
            top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
          })}>
            <span>Back to top</span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l7-7 7 7M12 5v15"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </footer>;
}
