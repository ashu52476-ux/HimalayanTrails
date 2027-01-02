// Shared itinerary data for the editor, printed proposal and downloaded PDF.
export const itineraryPhotos = [
  {label:'Shimla — overview',src:'/heroes/shimla-video-poster.webp'},
  {label:'Shimla — Mall Road',src:'/images/shimla/mall-road-png.webp'},
  {label:'Shimla — Christ Church',src:'/images/shimla/christ-church-png.webp'},
  {label:'Shimla — Jakhoo',src:'/images/shimla/jakhoo-png.webp'},
  {label:'Kufri',src:'/images/shimla/kufri-png.webp'},
  {label:'Naldehra',src:'/images/shimla/naldehra-png.webp'},
  {label:'Manali — overview',src:'/heroes/manali-video-poster.webp'},
  {label:'Spiti Valley',src:'/spiti-jpg.webp'},
  {label:'Pangi Valley',src:'/pangi-sunset.webp'},
];
export const MAX_CUSTOM_PHOTOS = 600000;
const MAX_PHOTO = 92000;
export const emptyDay = (description='')=>({title:'',description,hotel:'',meals:'',photo:''});
export function validDayPhoto(value){
  return typeof value==='string' && (itineraryPhotos.some(p=>p.src===value) || (value.length<=MAX_PHOTO && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value))) ? value:'';
}
export function normalizeDay(day, details={}){
  const source=typeof day==='string'?{...details,description:day}:day||{};
  return {title:String(source.title||''),description:String(source.description||''),hotel:String(source.hotel||''),meals:String(source.meals||''),photo:validDayPhoto(source.photo)};
}
export function restoreDays(days, details){
  return (Array.isArray(days)&&days.length?days:['Arrival','','Departure']).map((d,i)=>normalizeDay(d,details?.[i]));
}
export function saveDays(days){
  const normalized=days.map(d=>normalizeDay(d));
  return {days:normalized.map(d=>d.description),dayDetails:normalized.map(({title,hotel,meals,photo})=>({title,hotel,meals,photo}))};
}
export function dayDescription(day){
  const d=normalizeDay(day);
  return [d.description||'To be confirmed',d.hotel&&'Hotel / overnight: '+d.hotel,d.meals&&'Meals: '+d.meals].filter(Boolean).join('\n');
}
export function customPhotoSize(days){
  return days.reduce((sum,d)=>sum+(d.photo?.startsWith('data:')?d.photo.length:0),0);
}
export async function prepareDayPhoto(file){
  if(!file||!/^image\/(jpeg|png|webp|avif|heic|heif)$/.test(file.type)||file.size>20*1024*1024)
    throw new Error('Choose a JPG, PNG or WebP image under 20 MB.');
  const url=URL.createObjectURL(file);
  let canvas;
  try{
    const img=new Image();img.src=url;await img.decode();
    const ratio=Math.min(1,800/img.naturalWidth,600/img.naturalHeight);
    canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    for(const quality of [.84,.72,.6,.48,.36,.24]){
      const data=canvas.toDataURL('image/jpeg',quality);
      if(validDayPhoto(data))return data;
    }
    throw new Error('Photo is too large after compression. Choose a smaller image.');
  }finally{URL.revokeObjectURL(url);if(canvas){canvas.width=0;canvas.height=0;}}
}
