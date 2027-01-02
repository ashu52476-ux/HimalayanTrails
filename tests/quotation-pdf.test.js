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
  getContext:()=>({scale(){},fillRect(){},drawImage(){drawn.push('LOGO');},fillText(value){drawn.push(value);},measureText(value){return {width:value.length*9};}}),
  toBlob(callback){callback(new Blob([new Uint8Array([255,216,255,217])]));},
 })};
 try{
  const result=await buildQuotationPdf({name:'Shimla Manali',customer:'Test Guest',date:'2027-02-03',adults:2,children:0,days:['Arrival', 'Long itinerary '.repeat(500), 'Departure'],subtotal:29900,taxAmount:1495,total:31395,note:'Breakfast included',money:n=>'₹'+n,items:[{description:'SECRET INTERNAL COST',rate:26000}],profit:3900,markup:15});
  const contents=Buffer.from(await result.arrayBuffer()).toString('latin1');
  assert.ok(Number(contents.match(/\/Count (\d+)/)[1])>1);
  assert.ok(drawn.includes('LOGO'));
  assert.ok(drawn.includes('Total package price: ₹31395'));
  assert.ok(drawn.includes('Breakfast included'));
  assert.ok(!drawn.join(' ').includes('SECRET INTERNAL COST'));
  assert.ok(!drawn.join(' ').includes('26000'));
 }finally{globalThis.Image=oldImage;globalThis.document=oldDocument;}
});
