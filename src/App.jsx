import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  React.useEffect(() => {
    if (hash) {
      try { document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(); } catch { /* Ignore malformed fragments. */ }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);

  return null;
}
const Admin = lazy(() => import("./pages/Admin"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationGuide = lazy(() => import("./pages/DestinationGuide"));
const Manali = lazy(() => import("./pages/Manali"));
const Shimla = lazy(() => import("./pages/Shimla"));
import "./App.css";
import { Navbar, Footer } from "./components/SiteChrome";
import HeroVideo from "./components/HeroVideo";

function App() {
  return (
    <div className="site">

      {/* NAVBAR */}
<Navbar />

      {/* HERO */}
      <section className="hero" id="home">
  <HeroVideo className="hero-video" src="/videos/hero.mp4" />

  <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">EXPLORE HIMACHAL PRADESH</span>

          <h1>
            Your Journey.
            <br />
            <span>Our Mountains.</span>
          </h1>

          <p>
            Discover the beauty of Himachal Pradesh with thoughtfully
            planned journeys, local experiences and unforgettable
            mountain adventures.
          </p>

          <div className="hero-buttons">
            <Link to="/packages" className="primary-button">
              Explore Packages →
            </Link>

            <a href="#destinations" className="secondary-button">
              Discover Himachal
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SHIMLA</span>
          <span>MANALI</span>
          <span>SPITI</span>
          <span>DHARAMSHALA</span>
          <span>DALHOUSIE</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro">
        <span className="section-label">WHY TRAVEL WITH US</span>

        <h2>
          Experience Himachal
          <br />
          <span>Beyond the Ordinary.</span>
        </h2>

        <p>
          From peaceful Himalayan valleys to dramatic mountain roads,
          Himalayan Trails Co. creates journeys that let you experience
          Himachal at your own pace.
        </p>

        <div className="features">
          <div>
            <span className="feature-number">01</span>
            <h3>Local Expertise</h3>
            <p>
              Travel with itineraries designed around the places,
              people and experiences of Himachal.
            </p>
          </div>

          <div>
            <span className="feature-number">02</span>
            <h3>Thoughtful Journeys</h3>
            <p>
              Comfortable stays, practical routes and carefully
              planned experiences.
            </p>
          </div>

          <div>
            <span className="feature-number">03</span>
            <h3>Personal Service</h3>
            <p>
              From your first enquiry to your return home, we're here
              to help.
            </p>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations" id="destinations">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE</span>
            <h2>Destinations</h2>
          </div>

          <p>
            Discover some of the most beautiful destinations across
            Himachal Pradesh and nearby Chandigarh.
          </p>
        </div>

        <div className="destination-grid">

          <Link to="/destinations/shimla" className="destination-card shimla">
  <div>
    <span>01</span>
    <h3>Shimla</h3>
    <p>The Queen of Hills</p>
  </div>
</Link>

          <Link to="/destinations/manali" className="destination-card manali">
            <div>
              <span>02</span>
              <h3>Manali</h3>
              <p>Mountains & Adventure</p>
            </div>
          </Link>

          <Link to="/destinations/spiti" className="destination-card spiti">
            <div>
              <span>03</span>
              <h3>Spiti Valley</h3>
              <p>The Middle Land</p>
            </div>
          </Link>

          <Link to="/destinations/dharamshala" className="destination-card dharamshala">
            <div>
              <span>04</span>
              <h3>Dharamshala</h3>
              <p>Peace in the Himalayas</p>
            </div>
          </Link>

          <Link to="/destinations/dalhousie" className="destination-card dalhousie">
            <div>
              <span>05</span>
              <h3>Dalhousie</h3>
              <p>Colonial Charm & Nature</p>
            </div>
          </Link>

          <Link to="/plan-your-trip" className="destination-card custom">
            <div>
              <span>06</span>
              <h3>Your Himachal</h3>
              <p>Tell us where you want to go</p>
            </div>
          </Link>

        </div>
        <Link className="editorial-more" to="/destinations">View all destinations →</Link>
      </section>

      {/* PACKAGES */}
      <section className="packages" id="packages">
        <div className="section-heading">
          <div>
            <span className="section-label">TRAVEL WITH US</span>
            <h2>Popular Packages</h2>
          </div>
        </div>

        <div className="package-grid">

          <article className="package-card">
            <div className="package-image package-shimla"></div>
            <div className="package-body">
              <span>6 DAYS / 5 NIGHTS</span>
              <h3>Shimla & Manali</h3>
              <p>
                A perfect introduction to the mountains with scenic
                views, local experiences and comfortable stays.
              </p>
              <Link to="/packages/shimla-manali">View Itinerary →</Link>
            </div>
          </article>

          <article className="package-card">
            <div className="package-image package-spiti"></div>
            <div className="package-body">
              <span>9 DAYS / 8 NIGHTS</span>
              <h3>Spiti Valley Adventure</h3>
              <p>
                Explore the raw beauty, monasteries and high-altitude
                landscapes of the Spiti Valley.
              </p>
              <Link to="/packages/spiti">View Itinerary →</Link>
            </div>
          </article>

          <article className="package-card">
            <div className="package-image package-temple"></div>
            <div className="package-body">
              <span>CUSTOM JOURNEY</span>
              <h3>Himachal Your Way</h3>
              <p>
                Tell us your dates, interests and budget. We'll help
                create a journey around you.
              </p>
              <Link to="/plan-your-trip">Plan My Trip →</Link>
            </div>
          </article>

        </div>
        <Link className="editorial-more" to="/packages">View all packages →</Link>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-image"></div>

        <div className="about-content">
          <span className="section-label">ABOUT US</span>

          <h2>
            Born in the
            <br />
            <span>Himalayas.</span>
          </h2>

          <p>
            Himalayan Trails Co. is a Himachal-focused travel company
            created to make exploring the mountains simpler, more
            personal and more memorable.
          </p>

          <p>
            Whether you're looking for a relaxing holiday, a family
            escape, a road trip or an adventure through the high
            Himalayas, we'll help you plan it.
          </p>

          <Link to="/about" className="primary-button">
            Our Story →
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <span className="section-label">LET'S PLAN YOUR JOURNEY</span>

        <h2>
          The mountains
          <br />
          are calling.
        </h2>

        <p>
          Tell us where you want to go, when you want to travel and
          what kind of experience you're looking for.
        </p>

        <div className="contact-buttons">
          <a href="https://wa.me/918091138255" className="whatsapp">
            WhatsApp Us
          </a>

          <a href="mailto:himalayantrailco@gmail.com" className="email">
            Send an Email
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

function PageProgress() {
  const { pathname } = useLocation();
  const bar = React.useRef(null);
  const previousPath = React.useRef(pathname);

  React.useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const node = bar.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = node.animate(
      [
        { transform: "scaleX(0)", opacity: 1 },
        { transform: "scaleX(0.85)", opacity: 1, offset: 0.65 },
        { transform: "scaleX(1)", opacity: 1, offset: 0.85 },
        { transform: "scaleX(1)", opacity: 0 }
      ],
      { duration: 550, easing: "ease-out" }
    );
    return () => animation.cancel();
  }, [pathname]);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: "fixed", top: 0, left: 0, width: "100%",
        height: 3, background: "#c5a46d", zIndex: 1000,
        transformOrigin: "left", transform: "scaleX(0)",
        opacity: 0, pointerEvents: "none"
      }}
    />
  );
}

const PackageDetail = lazy(() => import("./pages/TravelPages").then(m => ({default:m.PackageDetail})));
const Packages = lazy(() => import("./pages/TravelPages").then(m => ({default:m.Packages})));
const About = lazy(() => import("./pages/TravelPages").then(m => ({default:m.About})));
const Contact = lazy(() => import("./pages/TravelPages").then(m => ({default:m.Contact})));
const PlanTrip = lazy(() => import("./pages/TravelPages").then(m => ({default:m.PlanTrip})));
function DedicatedPage({Page}) { return <div className="site"><Navbar/><Page/><Footer/></div>; }

function NotFound(){return <div className="site"><Navbar/><main className="dedicated-heading"><span className="section-label">PAGE NOT FOUND</span><h1>Off the beaten path.</h1><p>We couldn’t find this page.</p><Link className="primary-button" to="/">Return home →</Link></main><Footer/></div>}
function PublicLoading(){const {pathname}=useLocation();return pathname.startsWith("/admin")?null:<div className="public-loading" role="status">Loading your journey…</div>}
function AppRouter() {
  return (
    <BrowserRouter>
      <PageProgress />
      <Suspense fallback={<PublicLoading/>}>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/" element={<App />} />
        <Route path="/destinations" element={<Destinations />} />
<Route path="/destinations/:slug" element={<DestinationGuide />} />
<Route path="/destinations/manali" element={<Manali />} />
<Route path="/destinations/shimla" element={<Shimla />} />
      <Route path="/packages/:slug" element={<DedicatedPage Page={PackageDetail}/>} />
      <Route path="/packages" element={<DedicatedPage Page={Packages}/>} />
        <Route path="/about" element={<DedicatedPage Page={About}/>} />
        <Route path="/contact" element={<DedicatedPage Page={Contact}/>} />
        <Route path="/plan-your-trip" element={<DedicatedPage Page={PlanTrip}/>} />
      <Route path="*" element={<NotFound/>}/>
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;