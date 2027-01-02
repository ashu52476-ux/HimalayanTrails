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

export function Footer() {
  return <footer id="footer" className="trail-footer">
    <style>{`
      footer.trail-footer.trail-footer{
        --tf-slate:#192636;
        --tf-gold:#e8cc99;
        --ht-action-forest:var(--tf-slate);
        background:linear-gradient(180deg,#243448,var(--tf-slate) 68%) var(--tf-slate);
        color:#f6f5f1;text-align:left;padding:clamp(40px,5vw,76px) 7% 0;
        font:400 15px/1.5 "DM Sans",sans-serif
      }
      .trail-footer .tf-wrap{max-width:1440px;margin:auto}
      .trail-footer .tf-grid{display:grid;grid-template-columns:1.65fr 1fr 1fr 1.45fr;gap:clamp(20px,3vw,56px)}
      .trail-footer a,.trail-footer button{color:inherit;text-decoration:none;display:flex;align-items:center;gap:10px;width:fit-content;min-height:35px}
      .trail-footer a:hover,.trail-footer button:hover{color:#f1d39e;text-decoration:underline;text-underline-offset:5px}
      .trail-footer :focus-visible{outline:2px solid #f1d39e;outline-offset:3px}
      .trail-footer .tf-brand{font:500 clamp(24px,2vw,32px)/1.2 "Playfair Display",serif;letter-spacing:-.5px}
      .tf-brand img{width:60px;height:54px;object-fit:contain;border-radius:8px;background:#faf8f2;padding:3px}
      .tf-brand span{max-width:175px;text-wrap:balance}
      .trail-footer .tf-motto{font:italic 19px/1.5 "Playfair Display",serif;color:#e8d7b9;margin:17px 0 24px}
      .trail-footer .tf-plan{background:#f6f2e7;color:var(--tf-slate);font-weight:600;min-height:46px;padding:0 19px;border-radius:8px;gap:22px}
      .trail-footer .tf-plan:hover{background:#ead6ad;color:var(--tf-slate);text-decoration:none}
      .trail-footer h3{font:600 12px/1.4 "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:2px;color:var(--tf-gold);margin:5px 0 16px}
      .trail-footer .tf-contact a{min-height:43px;max-width:100%;overflow-wrap:anywhere}
      .tf-contact svg{color:var(--tf-gold);flex:none}
      .trail-footer .tf-ridge{display:block;width:100%;height:auto;aspect-ratio:1200/110;margin:12px 0 0}
      .trail-footer .tf-bottom{border-top:1px solid #c4cfdd40;display:flex;align-items:center;gap:24px;padding:16px 0;color:#c4cfdd;font-size:13px}
      .tf-bottom small{font-size:inherit;margin-right:auto}
      .trail-footer button{background:none;border:none;font:inherit;cursor:pointer;padding:0}
      @media(max-width:1080px){.trail-footer .tf-grid{grid-template-columns:1.35fr 1fr 1fr}.tf-contact{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px}.trail-footer .tf-contact h3{margin:0}}
      @media(max-width:760px){.trail-footer .tf-grid{grid-template-columns:1fr 1fr;gap:28px 16px}.tf-intro,.tf-contact{grid-column:1/-1}.tf-contact{display:block}.trail-footer .tf-grid h3{margin:0 0 9px;font-size:11px}.trail-footer .tf-brand{font-size:23px}.tf-brand span{max-width:none}.trail-footer .tf-motto{margin:12px 0 18px;font-size:17px}.trail-footer .tf-grid a:not(.tf-plan):not(.tf-brand){font-size:14px;min-height:42px}.trail-footer .tf-bottom{flex-wrap:wrap;justify-content:space-between;gap:6px 14px}.tf-bottom small{width:100%;font-size:12px}.trail-footer .tf-ridge{margin-top:8px;aspect-ratio:1200/180}}
    `}</style>
    <div className="tf-wrap">
      <div className="tf-grid">
        <div className="tf-intro">
          <Link to="/" className="tf-brand"><img src="/himalayan-trails-logo.png.png" loading="lazy" alt=""/><span>Himalayan Trail Co</span></Link>
          <p className="tf-motto">Your Journey, Our Passion.</p>
          <Link to="/plan-your-trip" className="tf-plan">Plan your trip <span aria-hidden="true">→</span></Link>
        </div>
        <div><h3>Explore</h3>{links.slice(0,-1).map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</div>
        <div><h3>Destinations</h3>{inDestinationOrder(footerPlaces, ([slug]) => slug).map(([slug,name])=><Link key={slug} to={"/destinations/"+slug}>{name}</Link>)}</div>
        <div className="tf-contact"><h3>Get in touch</h3>
          {[
            ["tel:+918091138255","+91 80911 38255","M5 3h4l2 5-3 2a17 17 0 0 0 6 6l2-3 5 2v4q0 2-2 2C10 20 4 14 3 5q0-2 2-2Z"],
            ["https://wa.me/918091138255","Chat on WhatsApp","M4 17a9 9 0 1 1 4 3l-6 2 2-5ZM8 10h8m-8 4h5"],
            ["mailto:himalayantrailco@gmail.com","himalayantrailco@gmail.com","M2 5h20v14H2ZM2 6l10 8L22 6"]
          ].map(([href,label,d])=><a key={href} href={href}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d}/></svg><span>{label}</span></a>)}
          <SocialLinks />
        </div>
      </div>
      <svg className="tf-ridge" viewBox="0 0 1200 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="799" cy="54" r="25" fill="#e7c184"/>
        <path fill="#405571" d="M0 100 110 75 158 58 185 68 263 43 313 65 359 49 400 59 472 24 495 36 517 29 581 69 655 44 684 51 720 43 780 71 860 47 906 59 995 29 1100 78 1200 91V110H0Z"/>
        <path fill="#2b3e55" stroke="#8fa4bd" strokeWidth="1.2" d="M0 84 65 75 100 81 181 63 258 78 324 53 352 61 420 36 451 45 500 33 522 38 570 8 600 32 620 29 666 59 685 52 740 78 820 81 900 56 931 61 985 45 1016 55 1046 49 1124 81 1200 73V112H0Z"/>
        <path fill="#c2d1df" d="m522 38 48-30 30 24-28-13-1 9-8-5-21 14 10-12ZM380 51l40-15 31 9-28-3-13 7 4-7Z"/>
        <path fill="var(--tf-slate)" d="M0 90 150 80 277 99 407 73 491 92 562 62 725 98 847 82 905 88 1050 68 1200 99V110H0Z"/>
      </svg>
      <div className="tf-bottom"><small>© {new Date().getFullYear()} Himalayan Trail Co. All rights reserved.</small>
        <Link to="/admin/login">Admin login</Link>
        <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>Back to top ↑</button>
      </div>
    </div>
  </footer>;
}
