import { useState, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
const email = "himalayantrailco@gmail.com";
const tours = [
 ["4 DAYS / 3 NIGHTS","Shimla & Manali Escape","package-shimla","A short mountain escape with scenic drives and local sightseeing.","Discuss a practical route and travel time before booking."],
 ["5+ DAYS","Spiti Valley Adventure","package-spiti","High-altitude landscapes, monasteries and mountain villages.","Route and duration depend on road conditions and acclimatisation."],
 ["CUSTOM JOURNEY","Himachal Your Way","package-temple","A personalised journey based on your dates, interests and budget.","Choose destinations, stays and experiences with our team."]
];
function Heading({label,title,children}) {return <section className="dedicated-heading"><span className="section-label">{label}</span><h1>{title}</h1><p>{children}</p></section>;}
export function Packages(){return <main><Heading label="TRAVEL WITH US" title="Find your mountain escape.">Explore our suggested journeys. Final itineraries, inclusions and prices are confirmed individually.</Heading><section className="packages dedicated-content"><div className="package-grid">{tours.map(([duration,name,image,description,note])=><article className="package-card" key={name}><div className={"package-image "+image}/><div className="package-body"><span>{duration}</span><h3>{name}</h3><p>{description}</p><p>{note}</p><Link to={"/plan-your-trip?destination="+encodeURIComponent(name)}>Enquire Now →</Link></div></article>)}</div></section></main>;}
export function About(){return <main><Heading label="OUR STORY" title="Born in the Himalayas.">Personal journeys through the mountains we call home.</Heading><section className="about"><div className="about-image"/><div className="about-content"><h2>Travel beyond the ordinary.</h2><p>Himalayan Trails Co. is a Himachal-focused travel company. We help travellers discover mountain towns, remote valleys, local culture and scenic routes at their own pace.</p><p>Our approach is simple: thoughtful planning, practical itineraries and personal service, from the first enquiry to your journey home.</p><Link className="primary-button" to="/plan-your-trip">Start Your Journey →</Link></div></section></main>;}
function EnquiryForm({trip=false}){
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
 {trip&&<><label>Destination or package<input name="destination" defaultValue={params.get("destination")||""} maxLength="200" required/></label><label>Preferred travel date<input name="travelDate" type="date"/></label><label>Travellers<input name="travellers" type="number" min="1" defaultValue="2" required/></label><label>Approximate total budget (INR)<input name="budget" type="number" min="0"/></label></>}
 <label className="enquiry-wide">Your requirements<textarea name="requirements" rows="5" maxLength="2000" required={!trip}/></label>
 <div hidden><input name="website" tabIndex={-1} autoComplete="off"/></div>
 <label className="enquiry-wide"><span><input type="checkbox" required style={{width:"auto"}}/> I agree that Himalayan Trails Co. may store my enquiry details and contact me about my trip.</span></label>
 <p className="enquiry-wide">Your details are used to respond to your enquiry. No booking or payment is made here.</p>
 <button className="primary-button" type="submit" disabled={status.type==="pending"}>{status.type==="pending"?"Submitting…":"Submit Enquiry →"}</button>
 <div className="enquiry-wide" role="status" aria-live="polite" style={{color:status.type==="error"?"#a12626":"#1d4937"}}>{status.message}</div>
 </form>;
}
export function Contact(){return <main><Heading label="GET IN TOUCH" title="The mountains are calling.">Have a question about your Himachal journey? Tell us how we can help.</Heading><section className="dedicated-content enquiry-layout"><div><h2>Contact Himalayan Trails</h2><p>For trip enquiries, itineraries and travel planning, email us at:</p><p><a href={"mailto:"+email}>{email}</a></p><p><a href="tel:+918091138255">+91 80911 38255</a><br/><a href="tel:+918219142502">+91 82191 42502</a></p><p><a href="https://wa.me/918091138255">WhatsApp: 80911 38255 →</a><br/><a href="https://wa.me/918219142502">WhatsApp: 82191 42502 →</a></p><Link className="primary-button" to="/plan-your-trip">Plan Your Trip →</Link></div><EnquiryForm/></section></main>;}
export function PlanTrip(){return <main><Heading label="YOUR JOURNEY, YOUR WAY" title="Let's plan your trip.">Share your preferences and we'll help shape a journey around you.</Heading><section className="dedicated-content enquiry-layout"><div><h2>Make it your own.</h2><p>Choose your destination, travel dates, group size and budget. We can discuss suitable routes, stays and experiences before confirming your itinerary.</p><Link to="/packages">Explore our packages →</Link></div><EnquiryForm trip/></section></main>;}
