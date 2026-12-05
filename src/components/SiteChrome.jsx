import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
const links = [["/","Home"],["/destinations","Destinations"],["/packages","Packages"],["/about","About Us"],["/contact","Contact"],["/plan-your-trip","Plan Your Trip"]];
export function Navbar() {
 return <header className="navbar"><Logo /><nav aria-label="Main navigation">{links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"} className={to==="/plan-your-trip"?"mobile-plan-link":undefined}>{label}</NavLink>)}</nav><NavLink className="nav-button" to="/plan-your-trip">Plan Your Trip</NavLink></header>;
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
