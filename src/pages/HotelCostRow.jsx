import {chooseHotel,chooseHotelRate,availableRate,isRateValid,hotelCost,hotelIssue,normalizeHotelItem,updateHotelStay,hotelPlace} from './quotationHotels';
export default function HotelCostRow({item,hotels,travelDate,money,onUpdate,onRemove}){
 const hotel=hotels.find(h=>h.id===item.hotelId), rates=hotel?.rates||[];
 const set=patch=>onUpdate(normalizeHotelItem({...item,...patch}));
 const updateStay=patch=>onUpdate(normalizeHotelItem(updateHotelStay(item,patch,hotel)));
 const selected=rates[Number(item.rateIndex)];
 const matches=item.rateIndex!==''&&selected&&selected.room===item.room&&selected.plan===item.plan&&String(selected.from||'')===item.validFrom&&String(selected.to||'')===item.validTo&&Number(selected.amount)===Number(item.masterRate);
 const rateValue=matches?item.rateIndex:item.rateIndex!==''?'saved':'';
 const issue=hotelIssue(item);
 const manuallyPriced=item.masterRate===''||item.masterRate==null;
 return <div className="ht-hotel-cost-row">
  <div className="ht-itinerary-heading"><strong>Hotel stay</strong><button type="button" onClick={onRemove}>Remove</button></div>
  <div className="ht-builder-grid">
   <label>Hotel<select value={item.hotelId} onChange={e=>onUpdate(normalizeHotelItem(chooseHotel(item,hotels.find(h=>h.id===e.target.value),travelDate)))}>
    <option value="">Manual / select hotel from master</option>
    {item.hotelId&&!hotel&&<option value={item.hotelId}>{item.hotelName} (saved hotel)</option>}
    {hotels.map(h=><option key={h.id} value={h.id}>{h.name} — {hotelPlace(h)||'Location not set'}</option>)}
   </select></label>
   {!item.hotelId&&<label>Hotel name<input value={item.hotelName} placeholder="Enter hotel name" onChange={e=>set({hotelName:e.target.value,description:e.target.value})}/></label>}
   <label>Hotel location / place<input list="ht-hotel-location-options" value={item.destination} placeholder={hotelPlace(hotel)||"Type city or locality"} onChange={e=>set({destination:e.target.value})}/>{hotel&&!item.destination&&hotelPlace(hotel)&&<button type="button" onClick={()=>set({destination:hotelPlace(hotel)})}>Use master location</button>}</label>
   <label>Check-in date<input type="date" value={item.checkIn} onChange={e=>updateStay({checkIn:e.target.value})}/></label>
   <label>Rooms<input type="number" min="1" step="1" value={item.rooms} onChange={e=>set({rooms:e.target.value})}/></label>
   <label>Nights<input type="number" min="1" step="1" value={item.nights} onChange={e=>updateStay({nights:e.target.value})}/></label>
   {item.hotelId&&<label>Room / meal plan rate<select value={rateValue} onChange={e=>{const value=e.target.value;if(value==='saved')return;if(value===''){set({rateIndex:'',masterRate:'',validFrom:'',validTo:'',tax:''});return;}onUpdate(normalizeHotelItem(chooseHotelRate(item,rates[Number(value)],Number(value))));}}>
    <option value="">Manual confirmed rate</option>{rateValue==='saved'&&<option value="saved">Saved rate snapshot</option>}
    {rates.map((r,i)=>{const valid=isRateValid(r,item.checkIn,item.nights),known=availableRate(r);return <option key={i} value={i} disabled={!known||!valid}>{r.room} / {r.plan} — {known?money(Number(r.amount)):'Rate pending'}{r.from||r.to?' ('+(r.from||'Any')+' to '+(r.to||'Any')+')':''}{known&&!valid?' · Outside stay dates':''}</option>;})}
   </select></label>}
   {(manuallyPriced||!item.hotelId)&&<><label>Room category<input value={item.room} onChange={e=>set({room:e.target.value})}/></label><label>Meal plan<select value={item.plan} onChange={e=>set({plan:e.target.value})}><option value="">To be confirmed</option>{[['EP','EP — Room only'],['CP','CP — Breakfast'],['MAP','MAP — Breakfast & dinner'],['AP','AP — All meals']].map(([v,label])=><option key={v} value={v}>{label}</option>)}</select></label></>}
   <label>Editable rate per room / night (₹)<input type="number" min="0" step="any" value={item.rate} onChange={e=>set({rate:e.target.value})}/></label>
  </div>
  {hotel?.address&&<p className="ht-quote-hint">Hotel Master address: {hotel.address}</p>}
  {!manuallyPriced&&<div className="ht-hotel-rate-reference"><span>Master rate: <strong>{money(Number(item.masterRate))}</strong> / room / night · GST: {item.tax||'To be confirmed'}</span>{Number(item.rate)!==Number(item.masterRate)&&item.rate!==''&&<button type="button" onClick={()=>set({rate:item.masterRate})}>Reset to master rate</button>}</div>}
  {item.hotelId&&!rates.length&&<p className="ht-quote-hint">No master rates available. Enter a confirmed manual rate.</p>}
  {item.hotelId&&rates.length>0&&!item.checkIn&&<p className="ht-quote-hint">Enter check-in date to see seasonal rates.</p>}
  {issue&&<p role="alert" className="ht-quote-status ht-quote-status--error">{issue}</p>}
  <div className="ht-hotel-cost-total"><span>{Number(item.rooms)||0} rooms × {Number(item.nights)||0} nights</span><strong>{money(hotelCost(item))}</strong></div>
 </div>;
}
