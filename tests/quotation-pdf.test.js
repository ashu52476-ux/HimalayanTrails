import {Buffer} from 'node:buffer';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makePdf,quoteFilename,wrapLines} from '../src/pages/quotationPdf.js';
test('PDF has correct A4 page count, byte offsets and JPEG streams',async()=>{
 const pdf=makePdf([new Uint8Array([255,216,255,217]),new Uint8Array([255,216,255,217])]);
 assert.equal(pdf.type,'application/pdf');
 const content=Buffer.from(await pdf.arrayBuffer()).toString('latin1');
 assert.ok(content.includes('/Count 2'));
 assert.ok(content.includes('/MediaBox [0 0 595.28 841.89]'));
 const xref=Number(content.match(/startxref\n(\d+)/)[1]);
 assert.equal(content.slice(xref,xref+4),'xref');
 const entries=content.slice(xref).split('\n').slice(3,11);
 entries.forEach((entry,i)=>assert.ok(content.startsWith((i+1)+' 0 obj',Number(entry.slice(0,10)))));
});
test('filename and long itinerary wrapping',()=>{
 assert.equal(quoteFilename('Shimla / Manali'),'Shimla-Manali-Quotation.pdf');
 assert.equal(quoteFilename(''),'Travel-Quotation.pdf');
 assert.deepEqual(wrapLines({measureText:s=>({width:s.length})},'Longword\nHi there',4),['Long','word','Hi','ther','e']);
});
test('customer-only renderer includes branding and totals and paginates long itinerary',async()=>{
 const {buildQuotationPdf}=await import('../src/pages/quotationPdf.js');
 const drawn=[];
 let oldImage=globalThis.Image,oldDocument=globalThis.document;
 globalThis.Image=class{width=200;height=100;async decode(){}};
 globalThis.document={createElement:()=>({
  getContext:()=>({scale(){},fillRect(){},drawImage(img){drawn.push(img.src);},fillText(value){drawn.push(value);},measureText(value){return {width:value.length*9};}}),
  toBlob(callback){callback(new Blob([new Uint8Array([255,216,255,217])]));},
 })};
 try{
  const result=await buildQuotationPdf({name:'Shimla Manali',customer:'Test Guest',date:'2027-02-03',adults:2,children:0,days:[{title:'Arrival in Shimla',description:'Sightseeing and transfers',hotel:'Hotel in Shimla',meals:'Breakfast',photo:'/images/shimla/mall-road-png.webp'}, 'Long itinerary '.repeat(500), 'Departure'],accommodations:[{name:'Example Hotel',destination:'Shimla',room:'Deluxe',plan:'MAP',rooms:1,nights:2,checkIn:'2027-02-03'}],subtotal:29900,taxAmount:1495,total:31395,note:'Breakfast included',money:n=>'₹'+n,items:[{description:'SECRET INTERNAL COST',rate:26000}],profit:3900,markup:15});
  const contents=Buffer.from(await result.arrayBuffer()).toString('latin1');
  assert.ok(Number(contents.match(/\/Count (\d+)/)[1])>1);
  assert.ok(drawn.includes('/himalayan-trails-logo.png.png'));
  assert.ok(drawn.includes('/images/shimla/mall-road-png.webp'));
  assert.ok(drawn.includes('Arrival in Shimla'));
  assert.ok(drawn.join(' ').includes('Hotel / overnight: Hotel in Shimla'));
  assert.ok(drawn.includes('Meals: Breakfast'));
  assert.ok(drawn.includes('Total package price'));assert.ok(drawn.includes('₹31395'));
  assert.ok(drawn.includes('Breakfast included'));
  assert.ok(drawn.includes('Regards,'));assert.ok(drawn.includes('Purvi Kashyap'));
  assert.ok(drawn.join(' ').includes('Example Hotel'));
  assert.ok(drawn.join(' ').includes('Breakfast and dinner'));assert.ok(drawn.includes('HOTEL / PLACE'));assert.ok(drawn.join(' ').includes('03 Feb 2027'));
  assert.ok(!drawn.join(' ').includes('SECRET INTERNAL COST'));
  assert.ok(!drawn.join(' ').includes('26000'));
 }finally{globalThis.Image=oldImage;globalThis.document=oldDocument;}
});

test('old and new itinerary data round trips without changing legacy descriptions',async()=>{
 const {restoreDays,saveDays,normalizeDay,dayDescription,validDayPhoto,customPhotoSize}=await import('../src/pages/quotationDays.js');
 const old=restoreDays(['Arrival','Departure']);
 assert.equal(old[0].description,'Arrival');
 assert.equal(old[0].photo,'');
 const updated={...old[0],title:'Explore Shimla',hotel:'Hotel',meals:'Breakfast',photo:'/images/shimla/kufri-png.webp'};
 const saved=saveDays([updated,old[1]]);
 assert.deepEqual(saved.days,['Arrival','Departure']);
 assert.deepEqual(restoreDays(saved.days,saved.dayDetails)[0],updated);
 assert.ok(dayDescription(updated).includes('Hotel / overnight: Hotel'));
 assert.equal(validDayPhoto('https://example.com/image.jpg'),'');
 assert.equal(validDayPhoto('data:image/svg+xml;base64,ABCD'),'');
 assert.equal(normalizeDay({photo:'invalid'}).photo,'');
 assert.equal(customPhotoSize([{photo:'data:image/jpeg;base64,AAAA'}]),27);
});
