// Customer-only A4 PDF. No external services or internal costing data.
import {normalizeDay,dayDescription} from './quotationDays.js';
import {hotelSummary,quoteSignoff} from './quotationHotels.js';
const W = 794, H = 1123, M = 56, SCALE = 2;
const GREEN = '#203b31', GOLD = '#b89b65';
const encoder = new TextEncoder();

export function makePdf(images) {
  const chunks = [], offsets = [0];
  let length = 0;
  const add = value => {const bytes = typeof value === 'string' ? encoder.encode(value) : value; chunks.push(bytes); length += bytes.length;};
  const obj = (id, ...parts) => {offsets[id] = length; add(id+' 0 obj\n'); parts.forEach(add); add('\nendobj\n');};
  add('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
  images.forEach((image,i)=>{
    const page = 3+i*3, picture = page+1, contents = page+2;
    obj(page,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+picture+' 0 R >> >> /Contents '+contents+' 0 R >>');
    obj(picture,'<< /Type /XObject /Subtype /Image /Width '+W*SCALE+' /Height '+H*SCALE+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.length+' >>\nstream\n',image,'\nendstream');
    const stream='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
    obj(contents,'<< /Length '+encoder.encode(stream).length+' >>\nstream\n'+stream+'endstream');
  });
  const xref=length;
  add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));
  add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(chunks,{type:'application/pdf'});
}

export function quoteFilename(name) {
  return (String(name).normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,70)||'Travel')+'-Quotation.pdf';
}

export function wrapLines(ctx, value, width) {
  const lines=[];
  for(const paragraph of String(value).split(/\r?\n/)){
    let line='';
    for(const word of paragraph.trim().split(/\s+/)){
      const next=line?line+' '+word:word;
      if(ctx.measureText(next).width<=width){line=next;continue;}
      if(line){lines.push(line);line='';}
      for(const char of word){
        if(line&&ctx.measureText(line+char).width>width){lines.push(line);line='';}
        line+=char;
      }
    }
    lines.push(line);
  }
  return lines;
}

async function loadImage(src){
  const image=new Image();
  image.src=src;
  await image.decode();
  return image;
}

export async function buildQuotationPdf({name,customer,date,adults,children,days,accommodations=[],subtotal,taxAmount,total,note,money}){
  const logo=await loadImage('/himalayan-trails-logo.png.png'), images=[];
  let canvas, ctx, y, page=0;
  const font=(size,bold=false)=>{ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';};
  const text=(value,x,baseline,size=16,bold=false,color=GREEN)=>{font(size,bold);ctx.fillStyle=color;ctx.fillText(String(value),x,baseline);};
  const rule=(at,color=GOLD)=>{ctx.fillStyle=color;ctx.fillRect(M,at,W-2*M,2);};
  function begin(){
    canvas=document.createElement('canvas');canvas.width=W*SCALE;canvas.height=H*SCALE;
    ctx=canvas.getContext('2d');ctx.scale(SCALE,SCALE);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
    ctx.fillStyle=GREEN;ctx.fillRect(M,34,W-2*M,90);
    ctx.fillStyle='#fff';ctx.fillRect(M+12,45,68,68);
    const ratio=Math.min(62/logo.width,62/logo.height);
    ctx.drawImage(logo,M+46-logo.width*ratio/2,79-logo.height*ratio/2,logo.width*ratio,logo.height*ratio);
    text('Himalayan Trail Co.',M+98,72,27,true,'#fff');text('Your Journey, Our Passion',M+98,96,15,false,'#e9f1eb');
    rule(124);y=145;page++;
  }
  async function finish(){
    rule(H-70);text('Himalayan Trail Co. · +91 80911 38255 · +91 82191 42502',M,H-47,12);
    text('himalayantrailco@gmail.com · himalayantrailco.in',M,H-29,12);
    ctx.textAlign='right';text(String(page),W-M,H-29,12);ctx.textAlign='left';
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PDF rendering failed')),'image/jpeg',0.94));
    images.push(new Uint8Array(await blob.arrayBuffer()));
    canvas.width=0;canvas.height=0;
  }
  async function space(height){if(y+height>H-90){await finish();begin();}}
  async function block(value,{size=17,bold=false,color=GREEN,gap=12,x=M,width=W-2*M}={}){
    font(size,bold);const lines=wrapLines(ctx,value,width), step=Math.ceil(size*1.38);
    const startPage=page;
    for(const line of lines){await space(step);text(line,page===startPage?x:M,y+size,size,bold,color);y+=step;}
    y+=gap;
  }
  async function heading(label){await space(65);await block(label,{size:22,bold:true,gap:8});}
  begin();
  await block('TAILOR-MADE TRAVEL QUOTATION',{size:13,bold:true,color:'#76613d',gap:5});
  await block(name,{size:30,bold:true,gap:6});
  await block('Prepared for '+customer+' · '+new Date().toLocaleDateString('en-IN'),{gap:10});
  await block((days.length-1)+' nights / '+days.length+' days · '+adults+' adults · '+children+' children',{bold:true,gap:5});
  await block('Travel date: '+(date||'To be confirmed'),{gap:20});
  await heading('Day-wise itinerary');
  for(const [i,raw] of days.entries()){
    const day=normalizeDay(raw);
    const photo=day.photo?await loadImage(day.photo):null;
    const photoW=186,photoH=139,offset=photo?photoW+18:0;
    await space(photo?photoH+38:85);
    const firstPage=page,top=y;
    if(photo){
      const ratio=Math.max(photoW/photo.width,photoH/photo.height);
      const sw=photoW/ratio,sh=photoH/ratio;
      ctx.drawImage(photo,(photo.width-sw)/2,(photo.height-sh)/2,sw,sh,M,top,photoW,photoH);
    }
    const layout={x:M+offset,width:W-2*M-offset};
    await block('DAY '+String(i+1).padStart(2,'0'),{...layout,size:14,bold:true,color:'#76613d',gap:3});
    if(day.title)await block(day.title,{...layout,size:21,bold:true,gap:4});
    await block(dayDescription(day),{...(page===firstPage?layout:{}),gap:8});
    if(photo&&page===firstPage)y=Math.max(y,top+photoH+8);
    if(y+10<=H-90){rule(y,'#dce4df');y+=16;}
  }
  if(accommodations.length){await heading('Accommodation');for(const hotel of accommodations)await block(hotelSummary(hotel),{gap:10});}
  await space(190);await heading('Package quotation');
  await block('Package price before taxes: '+money(subtotal),{gap:6});
  await block('Estimated applicable taxes: '+money(taxAmount),{gap:8});
  await space(48);ctx.fillStyle=GREEN;ctx.fillRect(M,y,W-2*M,45);text('Total package price: '+money(total),M+12,y+30,23,true,'#fff');y+=60;
  await heading('Inclusions, exclusions & terms');
  await block(note||'Inclusions and exclusions to be confirmed in writing before booking.');
  await block('Subject to availability and final confirmation. This quotation is not a booking confirmation.',{size:14});
  await space(95);await block('Regards,',{size:16,gap:2});await block(quoteSignoff.name,{size:20,bold:true,gap:1});await block(quoteSignoff.company,{size:15,gap:8});
  await finish();
  return makePdf(images);
}
