// Customer-only A4 PDF. No external services or internal costing data.
import {normalizeDay,dayDescription} from './quotationDays.js';
import {hotelMealLabel,hotelStayLabel,quoteSignoff} from './quotationHotels.js';
import {quoteSans,quoteSerif,loadQuoteFonts,formatQuoteDate,quoteToday} from './quotationStyle.js';
const W = 794, H = 1123, M = 48, SCALE = 2;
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
  await loadQuoteFonts().catch(()=>{});
  const logo=await loadImage('/himalayan-trails-logo.png.png'), images=[];
  const C=W-2*M, LIMIT=H-82, INK='#2e3b36', MUTED='#566660', LINE='#dce4df', TINT='#f0f4f0';
  let canvas, ctx, y, page=0;
  const font=(size,bold=false,serif=false)=>{ctx.font=(bold?'700 ':'400 ')+size+'px '+(serif?quoteSerif:quoteSans);};
  const text=(value,x,baseline,size=15,bold=false,color=INK,serif=false,align='left')=>{font(size,bold,serif);ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(String(value),x,baseline);ctx.textAlign='left';};
  const rect=(x,at,width,height,fill)=>{ctx.fillStyle=fill;ctx.fillRect(x,at,width,height);};
  const rule=(at,color=GOLD)=>rect(M,at,C,1.5,color);
  const lines=(value,width,size=15,bold=false,serif=false)=>{font(size,bold,serif);return wrapLines(ctx,value,width);};
  function begin(){
    canvas=document.createElement('canvas');canvas.width=W*SCALE;canvas.height=H*SCALE;
    ctx=canvas.getContext('2d');ctx.scale(SCALE,SCALE);rect(0,0,W,H,'#fff');
    rect(M,27,C,68,GREEN);rect(M+10,33,56,56,'#fff');
    const ratio=Math.min(54/logo.width,54/logo.height);
    ctx.drawImage(logo,M+38-logo.width*ratio/2,61-logo.height*ratio/2,logo.width*ratio,logo.height*ratio);
    text('Himalayan Trail Co.',M+81,56,23,true,'#fff',true);
    text('Your Journey, Our Passion',M+81,77,12,false,'#edf4ed');
    rule(95);y=110;page++;
  }
  async function finish(){
    rule(H-59);text('Himalayan Trail Co. · +91 80911 38255 · +91 82191 42502',M,H-39,10.5,false,MUTED);
    text('himalayantrailco@gmail.com · himalayantrailco.in',M,H-22,10.5,false,MUTED);
    text(String(page),W-M,H-22,11,true,MUTED,false,'right');
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PDF rendering failed')),'image/jpeg',0.96));
    images.push(new Uint8Array(await blob.arrayBuffer()));canvas.width=0;canvas.height=0;
  }
  async function space(height){if(y+height>LIMIT){await finish();begin();}}
  async function block(value,{size=15,bold=false,serif=false,color=INK,gap=8,x=M,width=C,step=Math.ceil(size*1.38)}={}){
    const list=lines(value,width,size,bold,serif), firstPage=page;
    for(const line of list){await space(step);text(line,page===firstPage?x:M,y+size,size,bold,color,serif);y+=step;}
    y+=gap;
  }
  async function heading(label){await space(48);await block(label,{size:20,bold:true,serif:true,color:GREEN,gap:4,step:25});}
  function drawCell(value,x,top,width,size=13.5,bold=false,color=INK){
    const list=lines(value,width,size,bold),step=Math.ceil(size*1.33);
    list.forEach((line,i)=>text(line,x,top+size+i*step,size,bold,color));
    return list.length*step;
  }
  begin();
  await block('TAILOR-MADE TRAVEL QUOTATION',{size:11,bold:true,color:'#80663f',gap:3});
  await block(name,{size:28,bold:true,serif:true,color:GREEN,gap:1,step:36});
  await block('Prepared for '+customer+'  ·  '+quoteToday(),{size:14,color:MUTED,gap:6,step:18});
  const facts=[['DURATION',(days.length-1)+' nights / '+days.length+' days'],['TRAVELLERS',adults+' adults'+(Number(children)?' · '+children+' children':'')],['TRAVEL DATE',formatQuoteDate(date)]];
  const col=C/3, factsHeight=10+12+Math.max(...facts.map(f=>lines(f[1],col-24,13.5,true).length*18))+7;
  await space(factsHeight);rect(M,y,C,factsHeight,TINT);
  facts.forEach(([label,value],i)=>{const x=M+i*col+12;if(i)rect(M+i*col,y+10,1,factsHeight-20,LINE);text(label,x,y+15,10,true,MUTED);drawCell(value,x,y+20,col-24,13.5,true,GREEN);});
  y+=factsHeight+8;
  await heading('Day-wise itinerary');
  for(const [i,raw] of days.entries()){
    const day=normalizeDay(raw);
    const photo=day.photo?await loadImage(day.photo):null;
    const photoW=136,photoH=102,offset=photo?photoW+15:0;
    await space(photo?photoH+12:60);
    const firstPage=page,top=y;
    if(photo){
      const ratio=Math.max(photoW/photo.width,photoH/photo.height),sw=photoW/ratio,sh=photoH/ratio;
      ctx.drawImage(photo,(photo.width-sw)/2,(photo.height-sh)/2,sw,sh,M,top,photoW,photoH);
    }
    const layout={x:M+offset,width:C-offset};
    await block('DAY '+String(i+1).padStart(2,'0'),{...layout,size:10.5,bold:true,color:'#80663f',gap:1,step:14});
    if(day.title)await block(day.title,{...layout,size:16,bold:true,color:GREEN,gap:2,step:20});
    await block(dayDescription(day),{...(page===firstPage?layout:{}),size:14,gap:2,step:18});
    if(photo&&page===firstPage)y=Math.max(y,top+photoH);
    if(y+10<=LIMIT){rule(y+4,LINE);y+=11;}
  }
  if(accommodations.length){
    const widths=[C*.4,C*.33,C*.27], starts=[M,M+widths[0],M+widths[0]+widths[1]];
    const tableHeader=()=>{rect(M,y,C,22,TINT);['HOTEL / PLACE','ROOM / MEALS','STAY'].forEach((label,i)=>text(label,starts[i]+8,y+15,10.5,true,GREEN));y+=24;};
    await space(85);await heading('Accommodation');tableHeader();
    for(const h of accommodations){
      const cells=[[h.name,h.destination||'Location to be confirmed'],[h.room||'Room to be confirmed',hotelMealLabel(h.plan)||'Meals to be confirmed'],[hotelStayLabel(h),h.checkIn?'Check-in: '+formatQuoteDate(h.checkIn):'']];
      const rendered=cells.map(([first,second],i)=>[...lines(first,widths[i]-16,13.5,true).map(s=>({s,bold:true})),...(second?lines(second,widths[i]-16,12.5,false).map(s=>({s,bold:false})):[])]);
      const count=Math.max(...rendered.map(a=>a.length)), rowHeight=count*17+5;
      if(rowHeight<=LIMIT-160&&y+rowHeight>LIMIT){await finish();begin();tableHeader();}
      for(let j=0;j<count;j++){if(y+17>LIMIT){await finish();begin();tableHeader();}rendered.forEach((a,i)=>{const l=a[j];if(l)text(l.s,starts[i]+8,y+14,l.bold?13.5:12.5,l.bold,l.bold?GREEN:MUTED);});y+=17;}
      rule(y+1,LINE);y+=5;
    }
    y+=4;
  }
  await space(108);await heading('Package quotation');
  for(const [label,amount] of [['Package price before taxes',money(subtotal)],['Estimated applicable taxes',money(taxAmount)]]){
    text(label,M+9,y+15,14,false,INK);text(amount,W-M-9,y+15,14,true,INK,false,'right');y+=19;
  }
  await space(39);rect(M,y,C,32,GREEN);text('Total package price',M+10,y+22,15,true,'#fff');text(money(total),W-M-10,y+22,18,true,'#fff',false,'right');y+=38;
  await space(100);await heading('Inclusions, exclusions & terms');
  await block(note||'Inclusions and exclusions to be confirmed in writing before booking.',{size:14,gap:2,step:18});
  await block('Subject to availability and final confirmation. This quotation is not a booking confirmation.',{size:12.5,color:MUTED,gap:3,step:17});
  await space(53);await block('Regards,',{size:12,gap:1,step:14});await block(quoteSignoff.name,{size:16,bold:true,serif:true,color:GREEN,gap:0,step:19});await block(quoteSignoff.company,{size:12,color:MUTED,gap:2,step:16});
  await finish();return makePdf(images);
}
