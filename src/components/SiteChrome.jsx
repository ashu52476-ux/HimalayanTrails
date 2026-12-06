import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
const links = [["/","Home"],["/destinations","Destinations"],["/packages","Packages"],["/about","About Us"],["/contact","Contact"],["/plan-your-trip","Plan Your Trip"]];
export function Navbar() {
 const [open,setOpen]=useState(false);
 const location=useLocation();
 useEffect(()=>setOpen(false),[location.pathname,location.search]);
 useEffect(()=>{if(!open)return;const close=e=>{if(e.key==="Escape")setOpen(false);};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[open]);
 return <header className="navbar"><Logo/><button type="button" className="site-menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(v=>!v)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d={open?"M6 6l12 12M18 6L6 18":"M4 6h16M4 12h16M4 18h16"}/></svg></button><nav id="site-navigation" className={open?"site-nav-open":""} aria-label="Main navigation">{links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setOpen(false)} className={to==="/plan-your-trip"?"mobile-plan-link":undefined}>{label}</NavLink>)}</nav><NavLink className="nav-button" to="/plan-your-trip">Plan Your Trip</NavLink></header>;
}
export function Footer() { return (<footer>
        <div className="footer-logo">
          <img
            src="/himalayan-trails-logo.png.png"
            alt=""
            className="footer-logo-image"
            loading="lazy"
            decoding="async"
          />
          <div>
            <div className="logo-name">Himalayan Trails</div>
            <div className="logo-sub">CO.</div>
          </div>
        </div>

        <p>
          Curated journeys through Himachal Pradesh.
        </p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link><Link to="/plan-your-trip">Plan Your Trip</Link>
        </div>

        <div className="copyright">
          © 2026 Himalayan Trails Co. All rights reserved.
          <div style={{marginTop:"12px"}}><Link to="/admin/login" style={{color:"inherit",fontSize:"0.85rem",textDecoration:"underline"}}>Admin Login</Link></div>
        </div>
      </footer>); }
