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

const featured=[["shimla","Shimla","The Queen of Hills"],["manali","Manali","Mountains & adventure"],["spiti","Spiti Valley","The Middle Land"],["dharamshala","Dharamshala","Culture & mountain calm"],["dalhousie","Dalhousie","Forest retreats"],["chandigarh","Chandigarh","The City Beautiful"]];
const homeTours=[["shimla-manali","Shimla & Manali","5 nights / 6 days","Classic Himalayan holiday","package-shimla"],["spiti","Spiti Valley Adventure","8 nights / 9 days","High Himalayan villages and monasteries","package-spiti"],["shimla","Shimla Escape","2 nights / 3 days","Heritage and peaceful hill views","package-shimla"],["manali","Manali Getaway","3 nights / 4 days","Mountain villages and adventure","manali"],["dharamshala-dalhousie","Dharamshala & Dalhousie","4 nights / 5 days","Culture and forest retreats","dharamshala"],["complete-himachal","Complete Himachal","8 nights / 9 days","A multi-destination mountain circuit","custom"],["kinnaur","Kinnaur & Chitkul","5 nights / 6 days","Orchards and dramatic valleys","custom"],["jibhi-tirthan","Jibhi & Tirthan Valley","3 nights / 4 days","Quiet forest and riverside retreats","dalhousie"],["kasol-manali","Kasol & Manali","4 nights / 5 days","Parvati Valley and mountain scenery","manali"],["devi-darshan","Himachal 9 Devi Darshan","4 nights / 5 days","A customizable pilgrimage circuit","package-temple"],["custom","Himachal Your Way","Custom journey","A trip designed around you","custom"]];
const photos = {
  "shimla-manali": "1641735735000-c9719ac2740b",
  "shimla": "1779610908286-7f4e7cfc6dca",
  "manali": "1773739967497-e09144a822d4",
  "dharamshala-dalhousie": "1625401586082-9a9b17bc4ce5",
  "complete-himachal": "1788237857415-3c60cb073b97",
  "kinnaur": "1607836046730-3317bd58a31b",
  "jibhi-tirthan": "1706013075801-4e777ecfe422",
  "kasol-manali": "1581791534721-e599df4417f7",
  "devi-darshan": "1656670585754-5df18489f838",
  "chandigarh": "1687850020094-65edaf8c33fb",
  "dalhousie": "1647264815094-4b8ca7391247",
  "custom": "1657894736581-ccc35d62d9e2"
};
function HomePhoto({ slug, className }) {
  const src = "https://images.unsplash.com/photo-" + photos[slug];
  const crop = "?auto=format&fit=crop&q=80&w=";
  return <div className={className} style={{position:"relative",overflow:"hidden"}}>
    <img alt="" loading="lazy" decoding="async"
      src={src + crop + "900&h=600"}
      srcSet={src + crop + "600&h=400 600w, " + src + crop + "900&h=600 900w"}
      sizes="(max-width: 760px) 90vw, 32vw"
      style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}
      onError={({currentTarget: image})=>{
        if (image.hasAttribute("srcset")) {
          image.removeAttribute("srcset");
          image.src="/spiti-jpg.webp";
        }
      }}/>
  </div>;
}
function PackageCarousel(){
 const track=React.useRef(null), hold=React.useRef(0);
 const [paused,setPaused]=React.useState(false);
 const move = (direction) => {
   const el = track.current;
   if (!el || el.scrollWidth <= el.clientWidth) return;
   const end = el.scrollWidth - el.clientWidth;
   const origin = el.firstElementChild.getBoundingClientRect().left;
   const stops = Array.from(el.children, card =>
     Math.min(end, card.getBoundingClientRect().left - origin)
   );
   const left = direction > 0
     ? stops.find(x => x > el.scrollLeft + 2) ?? 0
     : stops.reverse().find(x => x < el.scrollLeft - 2) ?? end;
   const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   el.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
 };
 React.useEffect(() => {
   if (paused) return;
   const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
   const timer = setInterval(() => {
     if (document.hidden || reducedMotion.matches || Date.now() < hold.current) return;
     const el = track.current;
     if (el && el.scrollWidth > el.clientWidth) move(1);
   }, 3000);
   return () => clearInterval(timer);
 }, [paused]);
 const manual=(d)=>{hold.current=Date.now()+7000;move(d)};
 return <div className="home-package-carousel">
 <style>{`.home-package-carousel .ed-tours{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:auto!important;scrollbar-width:none;overscroll-behavior-x:contain;padding-bottom:4px;margin-right:0;padding-right:0}.home-package-carousel .ed-tours::-webkit-scrollbar{display:none}.home-package-carousel .ed-tour{flex:0 0 calc((100% - 32px)/3);min-width:0;scroll-snap-align:start}.home-package-carousel .carousel-controls{display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px}.home-package-carousel .carousel-controls button{border:1px solid #9eaea1;background:transparent;color:#1d4937;border-radius:24px;min-width:44px;min-height:44px;padding:0 10px;cursor:pointer}.home-package-carousel .ed-tour-photo{background-size:cover;background-position:center}@media(max-width:760px){.home-package-carousel .ed-tour{flex-basis:100%}} @media(prefers-reduced-motion:reduce){.home-package-carousel .ed-tours{scroll-behavior:auto}}`}</style>
 <div className="carousel-controls"><button type="button" onClick={()=>manual(-1)} aria-label="Previous package">←</button><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume automatic scrolling":"Pause automatic scrolling"}>{paused?"Play":"Pause"}</button><button type="button" onClick={()=>manual(1)} aria-label="Next package">→</button></div>
 <div className="ed-tours" ref={track} onPointerDown={()=>{hold.current=Date.now()+4500}} onTouchEnd={()=>hold.current=Date.now()+4500} aria-label="Tour packages">{homeTours.map(([slug,name,duration,desc,photo])=><article className="ed-tour" key={slug}>{photos[slug] ? <HomePhoto slug={slug} className="ed-tour-photo"/> : <div className={"ed-tour-photo "+photo}/>}<div><span className="section-label">{duration}</span><h3>{name}</h3><p>{desc}</p><small>Price on request</small><Link to={slug==="custom"?"/plan-your-trip":"/packages/"+slug}>{slug==="custom"?"Plan my trip":"View itinerary"} →</Link></div></article>)}</div></div>;
}
function App(){return <div className="site editorial-home"><Navbar/><main>
<section className="ed-hero" id="home"><div className="ed-hero-copy"><span className="section-label">HIMALAYAN TRAIL CO. / INDIA</span><h1>Go where<br/>the mountains<br/><em>take you.</em></h1><p>Thoughtfully planned journeys through Himachal Pradesh and beyond. Travel at your own pace, with people who care.</p><div className="ed-actions"><Link className="primary-button" to="/packages">Explore tour packages →</Link><a href="#destinations">Discover destinations ↓</a></div></div><div className="ed-film"><HeroVideo className="hero-video" src="/videos/hero.mp4"/><span>THE HIMALAYAS · INDIA</span></div></section>
<section className="ed-band ed-stone" id="packages"><div className="ed-heading"><div><span className="section-label">01 / JOURNEYS</span><h2>Popular tour packages.</h2></div><Link to="/packages">All packages →</Link></div><PackageCarousel/></section>
<section className="ed-band" id="destinations"><div className="ed-heading"><div><span className="section-label">02 / EXPLORE</span><h2>Places to fall in love with.</h2></div><Link to="/destinations">All destinations →</Link></div><div className="ed-dest-grid">{featured.map(([slug,name,desc])=><Link className="ed-dest" key={slug} to={"/destinations/"+slug}>{["chandigarh","dalhousie"].includes(slug) ? <HomePhoto slug={slug} className="ed-photo"/> : <div className={"ed-photo "+slug}/>}<div className="ed-caption"><div><h3>{name}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span></div></Link>)}</div></section>
<section className="ed-band ed-story" id="about"><div className="about-image"/><div><span className="section-label">03 / OUR STORY</span><h2>Born in the Himalayas.</h2><p>We believe travel is more than visiting places. It's about meaningful memories, local experiences and journeys that stay with you.</p><Link className="primary-button" to="/about">Get to know us →</Link></div></section>
<section className="ed-band ed-values"><span className="section-label">THE HIMALAYAN TRAIL DIFFERENCE</span><div className="ed-value-grid">{[["Local expertise","Itineraries shaped around the places and people of Himachal."],["Thoughtful journeys","Comfortable stays and practical routes."],["Personal service","Support from your first enquiry to your return home."]].map(([name,desc],i)=><div key={name}><small>0{i+1}</small><h3>{name}</h3><p>{desc}</p></div>)}</div></section>
<section className="ed-band ed-contact" id="contact"><span className="section-label">04 / YOUR NEXT JOURNEY</span><h2>Where would you like to go?</h2><p>Share your dates, interests and budget. We'll help you plan a journey around you.</p><div className="ed-actions"><Link className="primary-button" to="/plan-your-trip">Plan your trip →</Link><a href="https://wa.me/918091138255">WhatsApp us</a><a href="mailto:himalayantrailco@gmail.com">Email us</a></div></section>
</main><Footer/></div>}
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