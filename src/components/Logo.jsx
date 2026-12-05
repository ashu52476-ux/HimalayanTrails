import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="logo">
      <img
        src="/himalayan-trails-logo.png.png"
        alt=""
        className="navbar-logo"
      />
      <div>
        <div className="logo-name">Himalayan Trails</div>
        <div className="logo-sub">CO.</div>
      </div>
    </Link>
  );
}
