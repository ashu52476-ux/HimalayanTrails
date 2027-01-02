// A hotel rate is a private snapshot for one package; edits never update Hotel Master.
export const quoteSignoff={name:'Purvi Kashyap',company:'Himalayan Trail Co.'};
export const hotelPlaces=['Shimla','Manali','Dharamshala','Dalhousie','Spiti Valley','Kinnaur','Kasol','Chamba','Jibhi & Tirthan Valley','Bir Billing','Kufri','Naldehra','Mashobra','Solang Valley','Naggar','McLeod Ganj','Kullu','Kasauli','Palampur','Kalpa','Sangla','Kaza','Jibhi','Tirthan Valley','Bir','Chandigarh','Amritsar'];
export function hotelPlace(hotel){
 if(!hotel)return '';
 const clean=value=>' '+String(value||'').toLowerCase().replace(/[^a-z]+/g,' ').trim()+' ';
 const address=clean(hotel.address);
 // Recognise specific towns first, without guessing from arbitrary street or postal text.
 const matches=hotelPlaces.filter(place=>address.includes(clean(place)));
 const detail=matches.find(place=>!['Shimla','Manali','Dharamshala','Dalhousie','Spiti Valley','Kinnaur','Chamba','Kullu'].includes(place));
 return detail||matches[0]||(hotel.destination&&hotel.destination!=='Other'?String(hotel.destination):'');
}
export function hotelMealLabel(plan){
 const plans={EP:'Room only',CP:'Breakfast',MAP:'Breakfast and dinner',AP:'All meals'};
 return plans[String(plan||'').toUpperCase()]||plan||'';
}
export function hotelStayLabel(h){
 return Number(h.rooms)+' room'+(Number(h.rooms)===1?'':'s')+' · '+Number(h.nights)+' night'+(Number(h.nights)===1?'':'s');
}
export const emptyHotel=()=>({kind:'hotel',description:'',hotelId:'',hotelName:'',destination:'',room:'',plan:'',rooms:1,nights:1,checkIn:'',rate:'',masterRate:'',validFrom:'',validTo:'',tax:'',rateIndex:'',quantity:1});
export function hotelCost(item){
 const quantity=Number(item.rooms)*Number(item.nights),rate=Number(item.rate);
 return Number.isFinite(quantity)&&quantity>=0&&Number.isFinite(rate)&&rate>=0?quantity*rate:0;
}
export function lastNight(checkIn,nights){
 if(!checkIn||!Number.isInteger(Number(nights))||Number(nights)<1)return '';
 const d=new Date(checkIn+'T00:00:00Z');
 if(!Number.isFinite(d.valueOf()))return '';
 d.setUTCDate(d.getUTCDate()+Number(nights)-1);
 return d.toISOString().slice(0,10);
}
export function isRateValid(rate,checkIn,nights){
 if(!checkIn)return !rate.from&&!rate.to;
 const end=lastNight(checkIn,nights);
 return !!end&&(!rate.from||checkIn>=rate.from)&&(!rate.to||end<=rate.to);
}
export function availableRate(rate){
 return rate.amount!==''&&rate.amount!=null&&Number.isFinite(Number(rate.amount))&&Number(rate.amount)>=0;
}
export function chooseHotel(item,hotel,travelDate=''){
 const base={...emptyHotel(),rooms:item.rooms,nights:item.nights,checkIn:item.checkIn||travelDate};
 if(!hotel)return base;
 const next={...base,hotelId:hotel.id,hotelName:hotel.name,description:hotel.name,destination:hotelPlace(hotel)};
 const candidates=(hotel.rates||[]).map((r,i)=>({r,i})).filter(({r})=>availableRate(r)&&isRateValid(r,next.checkIn,next.nights));
 return candidates.length===1?chooseHotelRate(next,candidates[0].r,candidates[0].i):next;
}
export function updateHotelStay(item,patch,hotel){
 const next={...item,...patch};
 if(hotel&&(next.rate===''||next.rate==null)&&next.rateIndex===''){
  const candidates=(hotel.rates||[]).map((r,i)=>({r,i})).filter(({r})=>availableRate(r)&&isRateValid(r,next.checkIn,next.nights));
  if(candidates.length===1)return chooseHotelRate(next,candidates[0].r,candidates[0].i);
 }
 return next;
}
export function chooseHotelRate(item,rate,index){
 if(!rate)return {...item,room:'',plan:'',rate:'',masterRate:'',validFrom:'',validTo:'',tax:'',rateIndex:''};
 const amount=availableRate(rate)?Number(rate.amount):'';
 return {...item,room:rate.room||'',plan:rate.plan||'',rate:amount,masterRate:amount,validFrom:rate.from||'',validTo:rate.to||'',tax:rate.tax||'',rateIndex:String(index)};
}
export function hotelIssue(item){
 const used=Boolean(item.hotelId||item.hotelName||item.rate!==''&&item.rate!=null);
 if(!used)return '';
 if(!item.hotelName?.trim())return 'Enter the hotel name.';
 if(!Number.isInteger(Number(item.rooms))||Number(item.rooms)<1||!Number.isInteger(Number(item.nights))||Number(item.nights)<1)return 'Enter positive whole numbers for rooms and nights.';
 if(item.rate===''||item.rate==null||!Number.isFinite(Number(item.rate))||Number(item.rate)<0)return 'Select a confirmed room rate or enter a negotiated rate.';
 if(item.masterRate!==''&&item.masterRate!=null&&(item.validFrom||item.validTo)&&!isRateValid({from:item.validFrom,to:item.validTo},item.checkIn,item.nights))return 'Selected master rate does not cover this stay. Choose a valid rate or use a manually confirmed rate.';
 return '';
}
export function normalizeHotelItem(item){
 const next={...emptyHotel(),...item};
 const qty=Number(next.rooms)*Number(next.nights);
 return {...next,description:next.hotelName||next.description||'',quantity:Number.isFinite(qty)&&qty>=0?qty:0};
}
export function customerHotels(items){
 return items.filter(i=>i.kind==='hotel'&&i.hotelName?.trim()).map(i=>({name:i.hotelName,destination:i.destination||'',room:i.room||'',plan:i.plan||'',rooms:i.rooms,nights:i.nights,checkIn:i.checkIn||''}));
}
export function hotelSummary(h){
 return [h.name,h.destination,h.room,hotelMealLabel(h.plan),hotelStayLabel(h),h.checkIn&&'Check-in: '+h.checkIn].filter(Boolean).join(' · ');
}
