import {normalizeDay,dayDescription} from "./quotationDays";
import {hotelMealLabel,hotelStayLabel,quoteSignoff} from "./quotationHotels";
import {formatQuoteDate,quoteToday} from "./quotationStyle";
import "./quotationFonts.css";
import "./QuotationPrint.css";
export default function QuotationPrint({name,customer,date,adults,children,days,accommodations=[],subtotal,taxAmount,total,note,money}){
 return <article className="ht-print-quote" aria-hidden="true">
  <header><img src="/himalayan-trails-logo.png.png" alt="Himalayan Trail Co. logo" loading="eager"/><div><h1>Himalayan Trail Co.</h1><p>Your Journey, Our Passion</p></div></header>
  <div className="ht-print-title"><small>TAILOR-MADE TRAVEL QUOTATION</small><h2>{name||"Customized Himachal Package"}</h2><p>Prepared for {customer||"Guest"} · {quoteToday()}</p></div>
  <div className="ht-print-facts"><div><small>DURATION</small><strong>{days.length-1} nights / {days.length} days</strong></div><div><small>TRAVELLERS</small><strong>{adults} adults{Number(children)>0?" · "+children+" children":""}</strong></div><div><small>TRAVEL DATE</small><strong>{formatQuoteDate(date)}</strong></div></div>
  <h2>Day-wise itinerary</h2>{days.map((raw,i)=>{const d=normalizeDay(raw);return <div className="ht-print-day" key={i}>{d.photo&&<img className="ht-print-day-photo" src={d.photo} alt={d.title||"Day "+(i+1)+" destination"} loading="eager"/>}<strong className="ht-print-day-label">DAY {String(i+1).padStart(2,"0")}</strong>{d.title&&<h3>{d.title}</h3>}<p>{dayDescription(d)}</p></div>;})}
  {accommodations.length>0&&<div className="ht-print-accommodation"><h2>Accommodation</h2><table><thead><tr><th>Hotel / place</th><th>Room / meals</th><th>Stay</th></tr></thead><tbody>{accommodations.map((h,i)=><tr key={i}><td><strong>{h.name}</strong><span>{h.destination||"Location to be confirmed"}</span></td><td><strong>{h.room||"Room to be confirmed"}</strong><span>{hotelMealLabel(h.plan)||"Meals to be confirmed"}</span></td><td><strong>{hotelStayLabel(h)}</strong>{h.checkIn&&<span>Check-in: {formatQuoteDate(h.checkIn)}</span>}</td></tr>)}</tbody></table></div>}
  <div className="ht-print-price"><h2>Package quotation</h2><p>Package price before taxes <strong>{money(subtotal)}</strong></p><p>Estimated applicable taxes <strong>{money(taxAmount)}</strong></p><p className="ht-print-total">Total package price <strong>{money(total)}</strong></p></div>
  <h2>Inclusions, exclusions & terms</h2><p className="ht-print-note">{note||"Inclusions and exclusions to be confirmed in writing before booking."}</p><p className="ht-print-disclaimer">Subject to availability and final confirmation. This quotation is not a booking confirmation.</p>
  <div className="ht-print-signoff"><p>Regards,</p><strong>{quoteSignoff.name}</strong><p>{quoteSignoff.company}</p></div>
  <footer>Himalayan Trail Co. · +91 80911 38255 · +91 82191 42502<br/>himalayantrailco@gmail.com · himalayantrailco.in</footer>
 </article>;
}
