import PageHero from "../components/PageHero";
import React,{useEffect} from "react";
import {Link} from "react-router-dom";
import {Navbar,Footer} from "../components/SiteChrome";
const places=[
["Hadimba Devi Temple","A historic wooden temple surrounded by cedar forest."],
["Old Manali & Mall Road","Explore village lanes, cafés, local shops and the lively town centre."],
["Solang Valley","Mountain scenery and seasonal adventure activities, subject to weather and operator availability."],
["Atal Tunnel & Sissu","A scenic excursion into Lahaul, subject to road and weather conditions."],
["Vashisht Village","Traditional temples and natural hot springs near Manali."],
["Naggar","Discover heritage architecture, village culture and views over the Kullu Valley."]
];
export default function Manali(){
 useEffect(()=>{const old=document.title;document.title="Manali Travel Guide & Tour Packages | Himalayan Trail Co.";return()=>{document.title=old}},[]);
 return <div className="shimla-page"><Navbar/>
 <PageHero photo="manali" label="HIMACHAL PRADESH · MANALI" title={<>Mountains.<br/>Adventure. Escape.</>}>
   Discover alpine valleys, riverside villages, snow-covered peaks and unforgettable Himalayan journeys.
 </PageHero>
 <section className="shimla-intro"><div className="shimla-intro-text"><span className="section-label">ABOUT MANALI</span><h2>Where the mountains meet adventure.</h2><p>Nestled in the Kullu Valley beside the Beas River, Manali brings together forest trails, mountain scenery, traditional villages and lively cafés.</p><p>From peaceful temple visits to scenic excursions towards Solang and Lahaul, discover a journey shaped around your interests and the season.</p></div><div className="shimla-facts">{[["KNOWN FOR","Mountains & Adventure"],["IDEAL STAY","3–5 Days"],["EXPERIENCE","Nature · Culture · Adventure"]].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}</div></section>
 <section className="shimla-sightseeing"><div className="section-heading"><div><span className="section-label">PLACES TO VISIT</span><h2>Popular Sightseeing</h2></div><p>Explore the highlights of Manali and the surrounding valleys.</p></div><div className="shimla-sightseeing-grid">{places.map(([name,description],i)=><article className="shimla-place-card" key={name}><div className="shimla-place-content"><span className="section-label">{String(i+1).padStart(2,"0")}</span><h3>{name}</h3><p>{description}</p></div></article>)}</div></section>
 <section className="shimla-info"><div><span className="section-label">PLAN YOUR VISIT</span><h2>Everything you need to know.</h2></div><div className="shimla-info-grid">{[["SPRING & SUMMER","March – June","Popular for sightseeing, valley excursions and outdoor experiences."],["MONSOON","July – September","Rain and landslides can disrupt travel. Check local advisories before departure."],["AUTUMN & WINTER","October – February","Clear autumn views and possible winter snowfall. Snow and road access are not guaranteed."],["HOW TO REACH","Road · Air","Travel by road from Chandigarh or Delhi, or via Kullu–Manali Airport at Bhuntar, subject to flight availability."]].map(([a,b,c])=><div className="info-card" key={a}><span>{a}</span><h3>{b}</h3><p>{c}</p></div>)}</div></section>
 <section className="shimla-itinerary"><div><span className="section-label">A SIMPLE PLAN</span><h2>4 Days in Manali</h2></div><div className="itinerary-days">{[["Arrival & leisure","Check in · Mall Road · Local cafés"],["Local sightseeing","Hadimba Temple · Old Manali · Vashisht"],["Mountain excursion","Solang Valley · Atal Tunnel and Sissu if accessible"],["Departure","Breakfast · Check out · Return journey"]].map(([a,b],i)=><div key={a}><span>DAY {String(i+1).padStart(2,"0")}</span><h3>{a}</h3><p>{b}</p></div>)}</div></section>
 <section className="shimla-cta"><span>YOUR NEXT MOUNTAIN ESCAPE</span><h2>Let's plan your Manali journey.</h2><p>Share your travel dates, group size and preferences for a customized quotation.</p><Link to="/plan-your-trip?destination=Manali">Plan My Manali Trip →</Link><p><a href="https://wa.me/918091138255?text=Hello%2C%20I%20would%20like%20to%20plan%20a%20Manali%20trip." style={{display:"inline-block",marginTop:12}}>Enquire on WhatsApp</a></p></section><Footer/></div>;
}
