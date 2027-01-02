import PageHero from "../components/PageHero";
import { useState, useRef, useEffect } from "react";
import { Link, useSearchParams, useParams, Navigate } from "react-router-dom";
import { SocialLinks } from "../components/SiteChrome";
import { TourCard } from "../components/TravelCards";
import { inDestinationOrder } from "../components/destinationOrder";
const email = "himalayantrailco@gmail.com";
const tours = [["shimla","Shimla Escape","Heritage and peaceful hill views",["Arrival and Mall Road","Ridge, Jakhoo and Kufri","Departure"]],["manali","Manali Getaway","Mountain villages and adventure",["Arrival and Mall Road","Hadimba, Old Manali and Vashisht","Solang and optional Sissu subject to access","Departure"]],["shimla-manali","Shimla & Manali","Classic Himalayan holiday",["Arrival in Shimla","Shimla and Kufri","Transfer to Manali","Manali local sightseeing","Solang Valley","Departure"]],["dharamshala-dalhousie","Dharamshala & Dalhousie","Culture and forest retreats",["Arrival in Dharamshala","McLeod Ganj and Bhagsu","Transfer to Dalhousie","Khajjiar and local sightseeing","Departure"]],["complete-himachal","Complete Himachal","A multi-destination mountain circuit",["Arrival in Shimla","Shimla and Kufri","Transfer to Manali","Manali local sightseeing","Solang Valley","Transfer to Dharamshala","McLeod Ganj","Transfer to Dalhousie","Departure"]],["spiti","Spiti Valley Adventure","High Himalayan villages and monasteries",["Arrival in Shimla","Transfer towards Kinnaur","Acclimatization in Kinnaur","Transfer to Tabo","Transfer to Kaza if well acclimatized","Key and nearby villages if conditions permit","Rest or local sightseeing","Begin return via accessible route","Continue return journey; extra days may be required"]],["kinnaur","Kinnaur & Chitkul","Orchards and dramatic valleys",["Arrival in Shimla","Transfer to Sangla","Chitkul excursion if accessible","Kalpa and Reckong Peo","Return towards Shimla","Departure"]],["jibhi-tirthan","Jibhi & Tirthan Valley","Quiet forest and riverside retreats",["Arrival in Jibhi","Jibhi village and waterfall","Tirthan Valley or Jalori Pass if accessible","Departure"]],["kasol-manali","Kasol & Manali","Parvati Valley and mountain scenery",["Arrival in Kasol","Manikaran and local village walk","Transfer to Manali","Manali local sightseeing","Departure"]],["devi-darshan","Himachal 9 Devi Darshan","A customizable pilgrimage circuit",["Arrival and Naina Devi","Chintpurni and Jwala Ji","Brajeshwari and Chamunda","Additional temple visits as agreed","Remaining visits and departure, subject to route feasibility"]]];

export function Packages() {
  return <main>
    <PageHero photo="packages" label="TRAVEL WITH US" title="Find your mountain escape.">
      Explore our suggested journeys. Every package is priced on request and customized to your preferences.
    </PageHero>
    <section className="packages dedicated-content travel-surface">
      <div className="travel-grid">
        {tours.map(([slug, name, description, days]) =>
          <TourCard key={slug} slug={slug} name={name} route={description}
            duration={`${days.length - 1} nights / ${days.length} days`} showPrice/>
        )}
        <TourCard slug="custom" name="Himachal Your Way" duration="Custom journey"
          route="Build a trip around your preferences."/>
      </div>
    </section>
  </main>;
}
export function PackageDetail(){const {slug}=useParams();const tour=tours.find(t=>t[0]===slug);useEffect(()=>{if(!tour)return;const old=document.title;document.title=tour[1]+" Tour Package | Himalayan Trail Co.";return()=>{document.title=old}},[tour]);if(!tour)return <Navigate to="/packages" replace/>;const [,name,description,days]=tour;const query="/plan-your-trip?destination="+encodeURIComponent(name);return <main><PageHero photo={"tour-" + slug} label={days.length-1+" NIGHTS / "+days.length+" DAYS · PRICE ON REQUEST"} title={name}>{description}. Suggested itinerary, subject to final confirmation.</PageHero><section className="shimla-itinerary"><div><Link to="/packages">← All packages</Link><h2>Day-wise itinerary</h2></div><div className="itinerary-days">{days.map((day,i)=><div key={i}><span>DAY {String(i+1).padStart(2,"0")}</span><h3>{day}</h3></div>)}</div></section><section className="shimla-info"><h2>Customize your package</h2><div className="shimla-info-grid"><div className="info-card"><h3>Proposed inclusions</h3><p>Accommodation, selected meals, transfers and sightseeing can be included in your personalized quotation.</p></div><div className="info-card"><h3>Exclusions to confirm</h3><p>Entry fees, adventure activities, personal expenses, taxes and travel to the pickup point unless explicitly included in the quotation.</p></div><div className="info-card"><h3>Accommodation options</h3><p>Discuss budget, standard or premium stays, subject to availability.</p></div><div className="info-card"><h3>Important information</h3><p>Routes, timings and activities depend on weather, road access and traveler needs. High-altitude trips require adequate acclimatization. Pilgrimage temple list and duration must be agreed before booking.</p></div></div></section><section className="dedicated-content enquiry-layout"><div><h2>Request your quotation</h2><p>Price on Request. Tell us your dates and group size.</p><Link className="primary-button" to={query}>Request Quote →</Link><p><a href={"https://wa.me/918091138255?text="+encodeURIComponent("Hello, I would like a quotation for "+name)}>Enquire on WhatsApp →</a></p></div><EnquiryForm trip packageName={name}/></section></main>;}
export function About(){
 const photos=["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80"];
 const places=[["Shimla","shimla"],["Manali","manali"],["Dharamshala","dharamshala"],["Dalhousie","dalhousie"],["Spiti Valley","spiti"],["Chandigarh","chandigarh"],["Kinnaur","kinnaur"],["Kasol","kasol"]];
 return <main className="ht-about-editorial">
 <PageHero photo="about" label="HIMALAYAN TRAIL CO." title="About us.">
   Crafting unforgettable Himalayan journeys.
 </PageHero>
 <section className="ht-about-band ht-about-intro"><div className="ht-about-inner"><div className="ht-about-brand"><img src="/himalayan-trails-logo.png.png" alt="Himalayan Trail Co." width="180" height="180"/></div><div><p>At Himalayan Trail Co., we believe travel is more than just visiting places — it’s about creating unforgettable experiences and meaningful memories.</p><p>Based in the heart of the Himalayas, we specialize in curated travel experiences across Himachal Pradesh and nearby destinations. From peaceful mountain escapes to adventurous road trips, we aim to provide journeys that combine comfort, adventure and authentic local experiences.</p><p>Whether you’re planning a family vacation, honeymoon, group trip or solo adventure, we are here to help you explore with ease and confidence.</p></div></div></section>
 <section className="ht-about-band"><div className="ht-about-inner"><img className="ht-about-photo" src={photos[0]} alt="Mountain landscape" loading="lazy" decoding="async"/><div><h2>Our mission.</h2><p>Our mission is to make Himalayan travel more accessible, memorable and personalized for every traveler.</p></div></div></section>
 <section className="ht-about-band"><div className="ht-about-inner"><img className="ht-about-photo" src={photos[1]} alt="Scenic natural landscape" loading="lazy" decoding="async"/><div><h2>Our story.</h2><p>Himalayan Trail Co. was created with a passion for the mountains and a love for travel. Our goal is to help travelers experience the beauty, culture and adventure of the Himalayas through carefully planned and memorable journeys.</p><p>From scenic hill stations to remote mountain valleys, we believe every destination has a story waiting to be explored.</p></div></div></section>
 <section className="ht-about-band"><div className="ht-about-inner"><img className="ht-about-photo" src={photos[2]} alt="Peaceful natural scenery" loading="lazy" decoding="async"/><div><h2>A note from us.</h2><p>At Himalayan Trail Co., we believe travel is more than just visiting places — it’s about creating memories, finding peace in the mountains and experiencing journeys that stay with you forever.</p><p>Every trip we design is planned with care, comfort and authenticity to help travelers experience the true beauty of the Himalayas.</p><p>We look forward to being a part of your next adventure.</p><p className="ht-about-signature">Purvi Kashyap<small>Founder, Himalayan Trail Co.</small></p></div></div></section>
 <section className="ht-about-band ht-about-destinations"><div className="ht-about-list"><span className="section-label">FIND YOUR NEXT JOURNEY</span><h2>Our destinations.</h2><div className="ht-about-links">{inDestinationOrder(places, ([, slug]) => slug).map(([name,slug])=><Link key={slug} to={"/destinations/"+slug}>{name}<span aria-hidden="true">→</span></Link>)}</div><Link className="primary-button" to="/plan-your-trip">Plan Your Trip →</Link><p><a href="https://wa.me/918091138255">Connect with us on WhatsApp</a></p></div></section>
 </main>;
}
function EnquiryForm({trip=false,packageName=""}){
 const [params]=useSearchParams();
 const [status,setStatus]=useState({type:"idle",message:""});
 const busy=useRef(false);
 async function submit(e){
 e.preventDefault(); if(busy.current)return;
 const form=e.currentTarget; const data=Object.fromEntries(new FormData(form));
 busy.current=true;setStatus({type:"pending",message:"Submitting your enquiry…"});
 try{
 const res=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
 const result=await res.json();
 if(!res.ok||result.success!==true)throw new Error(result.message||"Submission could not be confirmed.");
 form.reset();setStatus({type:"success",message:"Thank you! Your enquiry has been received. Reference: "+result.leadId});
 }catch(error){setStatus({type:"error",message:error.message+" If unsure, please contact us before submitting again."});}
 finally{busy.current=false;}
 }
 return <form className="enquiry-form" onSubmit={submit}>
 <label>Your name<input name="name" autoComplete="name" maxLength="100" required/></label>
 <label>Email<input name="email" type="email" autoComplete="email" maxLength="150" required/></label>
 <label>Phone<input name="phone" type="tel" autoComplete="tel" minLength="10" maxLength="20" required/></label>
 {trip&&<><label>Destination or package<input name="destination" defaultValue={packageName||params.get("destination")||""} maxLength="200" required/></label><label>Preferred travel date<input name="travelDate" type="date"/></label><label>Travellers<input name="travellers" type="number" min="1" defaultValue="2" required/></label><label>Approximate total budget (INR)<input name="budget" type="number" min="0"/></label></>}
 <label className="enquiry-wide">Your requirements<textarea name="requirements" rows="5" maxLength="2000" required={!trip}/></label>
 <div hidden><input name="website" tabIndex={-1} autoComplete="off"/></div>
 <label className="enquiry-wide"><span><input type="checkbox" required style={{width:"auto"}}/> I agree that Himalayan Trail Co. may store my enquiry details and contact me about my trip.</span></label>
 <p className="enquiry-wide">Your details are used to respond to your enquiry. No booking or payment is made here.</p>
 <button className="primary-button" type="submit" disabled={status.type==="pending"}>{status.type==="pending"?"Submitting…":"Submit Enquiry →"}</button>
 <div className="enquiry-wide" role="status" aria-live="polite" style={{color:status.type==="error"?"#a12626":"#1d4937"}}>{status.message}</div>
 </form>;
}
export function Contact(){return <main><PageHero photo="contact" label="GET IN TOUCH" title="The mountains are calling.">Have a question about your Himachal journey? Tell us how we can help.</PageHero><section className="dedicated-content enquiry-layout"><div><h2>Contact Himalayan Trail Co.</h2><p>For trip enquiries, itineraries and travel planning, email us at:</p><p><a href={"mailto:"+email}>{email}</a></p><p><a href="tel:+918091138255">+91 80911 38255</a><br/><a href="tel:+918219142502">+91 82191 42502</a></p><p><a href="https://wa.me/918091138255">WhatsApp: 80911 38255 →</a><br/><a href="https://wa.me/918219142502">WhatsApp: 82191 42502 →</a></p><SocialLinks /><Link className="primary-button" to="/plan-your-trip">Plan Your Trip →</Link></div><EnquiryForm/></section></main>;}
export function PlanTrip(){return <main><PageHero photo="plan-your-trip" label="YOUR JOURNEY, YOUR WAY" title="Let's plan your trip.">Share your preferences and we'll help shape a journey around you.</PageHero><section className="dedicated-content enquiry-layout"><div><h2>Make it your own.</h2><p>Choose your destination, travel dates, group size and budget. We can discuss suitable routes, stays and experiences before confirming your itinerary.</p><Link to="/packages">Explore our packages →</Link></div><EnquiryForm trip/></section></main>;}
