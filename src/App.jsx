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
const homeTours=[
  ["shimla-manali","Shimla & Manali","5 nights / 6 days","Kufri and Solang Valley"],
  ["spiti","Spiti Valley Adventure","8 nights / 9 days","Kinnaur and Tabo, with Kaza if acclimatised"],
  ["shimla","Shimla Escape","2 nights / 3 days","The Ridge, Jakhoo and Kufri"],
  ["manali","Manali Getaway","3 nights / 4 days","Old Manali, Vashisht and Solang"],
  ["dharamshala-dalhousie","Dharamshala & Dalhousie","4 nights / 5 days","McLeod Ganj, Bhagsu and Khajjiar"],
  ["complete-himachal","Complete Himachal","8 nights / 9 days","Shimla, Manali, Dharamshala and Dalhousie"],
  ["kinnaur","Kinnaur & Chitkul","5 nights / 6 days","Sangla, Kalpa and Chitkul if accessible"],
  ["jibhi-tirthan","Jibhi & Tirthan Valley","3 nights / 4 days","Jibhi waterfall and Tirthan Valley or Jalori Pass"],
  ["kasol-manali","Kasol & Manali","4 nights / 5 days","Manikaran, Kasol and Manali"],
  ["devi-darshan","Himachal 9 Devi Darshan","4 nights / 5 days","Naina Devi, Chintpurni and Jwala Ji"],
  ["custom","Himachal Your Way","Custom journey","Choose your stops, dates and pace"]
];
const photos = {
  "place-shimla": "1597074866923-dc0589150358",
  "place-manali": "1609920658906-8223bd289001",
  "place-spiti": "1628782379401-4fff9cdcbbfe",
  "place-dharamshala": "1643541930842-25f95aa30ff1",
  "spiti": "1653844573020-71f77a0ccb8c",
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
 <style>{`
.home-package-carousel .ed-tour{position:relative;border-radius:14px;overflow:hidden}
.ed-tour .tour-time{position:absolute;top:14px;left:14px;background:#fffdf6f5;color:#183d30;display:flex;align-items:center;gap:7px;padding:7px 11px;border-radius:24px;font:600 13px/1.3 "DM Sans",sans-serif}
.ed-tour svg{width:17px;height:17px;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;fill:none;flex-shrink:0}
.ed-tour .tour-body h3{margin:0;font-size:clamp(23px,2vw,30px);line-height:1.16}
.ed-tour .tour-body p{display:flex;gap:7px;font-size:14px;line-height:1.5;margin:10px 0 18px;color:#496052}
.tour-body p svg{margin-top:2px}
.ed-tour .tour-actions{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;margin-top:auto;border-top:1px solid #dee4db;padding-top:14px;flex-wrap:wrap}
.ed-tour .tour-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin:0;font-size:14px;text-decoration:none}
.ed-tour .tour-actions a:last-child{padding:0 16px;background:#1d4937;color:white;border-radius:8px}
.ed-tour .tour-actions a:last-child:hover{background:#103326}
.ed-tour .tour-actions a:first-child:hover{text-decoration:underline}
@media(min-width:761px) and (max-width:1050px){.home-package-carousel .ed-tour{flex-basis:calc((100% - 16px)/2)}}
@media(max-width:370px){.ed-tour .tour-actions a{font-size:13px}.ed-tour .tour-actions a:last-child{padding:0 10px}}
`}</style>
 <div className="carousel-controls"><button type="button" onClick={()=>manual(-1)} aria-label="Previous package">←</button><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume automatic scrolling":"Pause automatic scrolling"}>{paused?"Play":"Pause"}</button><button type="button" onClick={()=>manual(1)} aria-label="Next package">→</button></div>
 <div className="ed-tours" ref={track} onPointerDown={()=>{hold.current=Date.now()+4500}} onTouchEnd={()=>hold.current=Date.now()+4500} aria-label="Tour packages">{homeTours.map(([slug,name,duration,route])=>
   <article className="ed-tour" key={slug}>
     <HomePhoto slug={slug} className="ed-tour-photo"/>
     <span className="tour-time"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/></svg>{duration}</span>
     <div className="tour-body">
       <h3>{name}</h3>
       <p><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>{route}</p>
       <div className="tour-actions">
         <Link to={slug==="custom"?"/plan-your-trip":"/packages/"+slug}>{slug==="custom"?"Plan my trip":"Itinerary"} →</Link>
         <Link aria-label={"Get a quote for "+name} to={"/plan-your-trip?destination="+encodeURIComponent(name)}>Get a quote</Link>
       </div>
     </div>
   </article>)}</div></div>;
}
function WhatsAppEnquiry() {
  const link = React.useRef(null);
  React.useEffect(() => {
    const button = link.current;
    const controls = document.querySelectorAll("#packages a, #packages button, #destinations .ed-caption, #destinations .ed-heading a, #home a, #about a, .trail-benefits article, #why-us");
    const contact = document.getElementById("contact");
    let frame;
    function update() {
      const box = button.getBoundingClientRect();
      const blocked = contact.getBoundingClientRect().top < box.bottom ||
        Array.from(controls).some(item => {
          const r = item.getBoundingClientRect();
          return r.right > box.left - 4 && r.left < box.right && r.bottom > box.top - 4 && r.top < box.bottom + 4;
        });
      button.style.visibility = blocked ? "hidden" : "visible";
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll",schedule,true);
    window.addEventListener("resize",schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule,true);
      window.removeEventListener("resize",schedule);
    };
  }, []);
  return <>
    <style>{`
      .editorial-home .wa-enquiry{position:fixed;right:22px;bottom:calc(22px + env(safe-area-inset-bottom));z-index:20;display:inline-flex;align-items:center;justify-content:center;gap:9px;background:#116745;color:#fff;border:1px solid #ffffff80;border-radius:40px;box-shadow:0 5px 18px #102f2233;font:600 15px/1 "DM Sans",sans-serif;text-decoration:none;padding:12px 19px 12px 14px}
      .editorial-home .wa-enquiry:hover{background:#08482f}
      .wa-enquiry:focus-visible{outline:3px solid #db9c41;outline-offset:3px}
      @media(max-width:1050px){.editorial-home .wa-enquiry{right:14px;bottom:calc(16px + env(safe-area-inset-bottom));width:52px;height:52px;padding:0}.wa-enquiry span{display:none}}
    `}</style>
    <a ref={link} className="wa-enquiry" aria-label="Chat with Himalayan Trail Co on WhatsApp" target="_blank" rel="noopener noreferrer"
       href={"https://wa.me/918091138255?text="+encodeURIComponent("Hi Himalayan Trail Co! I'd like help planning a trip to Himachal Pradesh.")}>
      <svg width="27" height="27" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 28l1.8-6A12.6 12.6 0 1 1 10 26.4Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round"/>
        <path fill="currentColor" d="M11.2 9.2c.6-.2 1.2-.1 1.5.6l1.4 3.1c.2.5-.2 1-1.1 2-.3.3-.2.6 0 .9 1.1 1.9 2.6 3.1 4.4 3.9.4.2.6.1.9-.2l1.3-1.6c.3-.4.6-.4 1-.2l3 1.5c.5.2.5.6.4 1.2-.3 2.2-2.6 3.1-4.5 2.7-4.6-1-9.7-5.3-10.5-9.7-.3-1.6.6-3.7 2.2-4.2Z"/>
      </svg><span>Chat on WhatsApp</span>
    </a>
  </>;
}
const benefits = [
  ["Local expertise", "We plan around Himachal’s mountain roads, seasonal changes and the time each drive takes.",
    <><path d="m3 33 13-23 8 14 5-9 10 18H3Zm9-16 4 3 4-3m4 7-5 9"/><circle cx="29" cy="7" r="3"/></>],
  ["Customised itineraries", "Want an extra day in Manali or a quieter stay in Jibhi? We adjust the route to your pace.",
    <><circle cx="8" cy="32" r="4"/><path d="M12 32h19a5 5 0 0 0 0-10H11a5 5 0 0 1 0-10h6M36 11c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="29" cy="11" r="2"/></>],
  ["Transparent pricing", "Your quote shows what’s included and which extras you’ll pay for separately.",
    <path d="M9 5h24v32l-4-3-4 3-4-3-4 3-4-3-4 3V5Zm7 7h11m-11 5h11m-9-5a5 5 0 0 1 0 10h-2l8 8"/>],
  ["Personal assistance", "From your first enquiry to your journey home, you can call or message us for help.",
    <path d="M5 23v-3a16 16 0 0 1 32 0v6a9 9 0 0 1-9 9h-4M5 20h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8a3 3 0 0 1-3-3Zm32 0h-5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3M24 35a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"/>]
];

function WhyChooseUs() {
  const section = React.useRef(null);
  React.useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    });
    section.current.querySelectorAll("article").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return <section className="ed-band ed-values" ref={section} aria-labelledby="why-us">
    <style>{`
      .ed-values #why-us{scroll-margin-top:110px;margin:0 0 clamp(22px,3vw,40px);color:#183729}
      .trail-benefits{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
      .trail-benefits article{background:#fffef9;border:1px solid #d9ded3;border-radius:16px;padding:clamp(19px,1.8vw,32px)}
      .trail-benefits svg{display:block;color:#23533e;background:#e9f0e7;border-radius:50%;padding:11px;width:58px;height:58px;box-sizing:border-box}
      .trail-benefits h3{font:500 clamp(21px,1.65vw,28px)/1.25 "Playfair Display",serif;color:#183729;margin:22px 0 10px;text-wrap:balance}
      .trail-benefits article p{font-size:15px;line-height:1.6;margin:0}
      @media(min-width:1151px) and (max-width:1440px){.trail-benefits h3{min-height:2.5em}} @media(max-width:1150px){.trail-benefits{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:620px){.trail-benefits{grid-template-columns:1fr;gap:12px}.trail-benefits article{display:grid;grid-template-columns:42px 1fr;gap:7px 12px;padding:18px 15px}.trail-benefits svg{grid-row:1/3;width:42px;height:42px;padding:7px}.trail-benefits h3{margin:0}.trail-benefits article p{grid-column:2;font-size:14px}}
      @media(prefers-reduced-motion:no-preference){.trail-benefits .arrived{animation:trailRise .45s ease-out backwards;animation-delay:var(--delay)}}
      @keyframes trailRise{from{opacity:.45;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    `}</style>
    <h2 id="why-us">Why choose us?</h2>
    <div className="trail-benefits">{benefits.map(([title,copy,icon],index)=>
      <article key={title} style={{"--delay":index*55+"ms"}}>
        <svg aria-hidden="true" viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        <h3>{title}</h3><p>{copy}</p>
      </article>)}
    </div>
  </section>;
}
function App(){return <div className="site editorial-home"><Navbar/><main>
<section className="ed-hero" id="home"><div className="ed-hero-copy"><span className="section-label">HIMALAYAN TRAIL CO. / INDIA</span><h1>Go where<br/>the mountains<br/><em>take you.</em></h1><p>Thoughtfully planned journeys through Himachal Pradesh and beyond. Travel at your own pace, with people who care.</p><div className="ed-actions"><Link className="primary-button" to="/packages">Explore tour packages →</Link><a href="#destinations">Discover destinations ↓</a></div></div><div className="ed-film"><HeroVideo className="hero-video" src="/videos/hero.mp4"/><span>THE HIMALAYAS · INDIA</span></div></section>
<section className="ed-band ed-stone" id="packages"><div className="ed-heading"><div><span className="section-label">01 / JOURNEYS</span><h2>Popular tour packages.</h2></div><Link to="/packages">All packages →</Link></div><PackageCarousel/></section>
<section className="ed-band" id="destinations"><div className="ed-heading"><div><span className="section-label">02 / EXPLORE</span><h2>Places to fall in love with.</h2></div><Link to="/destinations">All destinations →</Link></div><div className="ed-dest-grid">{featured.map(([slug,name,desc])=><Link className="ed-dest" key={slug} to={"/destinations/"+slug}><HomePhoto slug={photos["place-"+slug] ? "place-"+slug : slug} className="ed-photo"/><div className="ed-caption"><div><h3>{name}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span></div></Link>)}</div></section>
<section className="ed-band ed-story" id="about"><div className="about-image" style={{position:"relative",overflow:"hidden",background:"#e8ebe6"}}>
  <img loading="lazy" decoding="async" alt="Hillside buildings overlooking the Spiti Valley beneath snow-covered peaks"
    src="https://images.unsplash.com/photo-1746093846930-ab89242b9fb9?auto=format&fit=crop&w=1200&q=82"
    srcSet="https://images.unsplash.com/photo-1746093846930-ab89242b9fb9?auto=format&fit=crop&w=800&q=82 800w, https://images.unsplash.com/photo-1746093846930-ab89242b9fb9?auto=format&fit=crop&w=1200&q=82 1200w"
    sizes="(max-width: 760px) 86vw, 40vw"
    style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 53%"}}
    onError={event=>{event.currentTarget.hidden=true;event.currentTarget.parentElement.style.removeProperty("background")}}/>
</div><div><span className="section-label">03 / OUR STORY</span><h2>Born in the Himalayas.</h2><p>We believe travel is more than visiting places. It's about meaningful memories, local experiences and journeys that stay with you.</p><Link className="primary-button" to="/about">Get to know us →</Link></div></section>
<WhyChooseUs/>
<section className="ed-band ed-contact" id="contact"><span className="section-label">04 / YOUR NEXT JOURNEY</span><h2>Where would you like to go?</h2><p>Share your dates, interests and budget. We'll help you plan a journey around you.</p><div className="ed-actions"><Link className="primary-button" to="/plan-your-trip">Plan your trip →</Link><a href="https://wa.me/918091138255">WhatsApp us</a><a href="mailto:himalayantrailco@gmail.com">Email us</a></div></section>
</main><WhatsAppEnquiry/><Footer/></div>}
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