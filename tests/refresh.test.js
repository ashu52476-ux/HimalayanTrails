import {test} from "node:test";
import assert from "node:assert/strict";
import { watchLeads } from "../src/pages/crmData.js";
test("refresh receives new website enquiries and stops while editing", async t => {
  let tick, calls = 0, rows;
  global.document = Object.assign(new EventTarget(), {hidden:false});
  global.window = { setInterval(fn,ms){assert.equal(ms,60000);tick=fn}, clearInterval(){} };
  t.after(()=>{delete global.document; delete global.window});
  t.mock.method(globalThis,"fetch",async (url,opts)=>{
    assert.equal(url,"/api/admin-crm");
    assert.equal(JSON.parse(opts.body).action,"list");
    return {ok:true,json:async()=>({leads:[{leadId:"HT-"+(++calls), name:"Sample",status:"New"}]})};
  });
  const stop=watchLeads(async()=>({auth:{currentUser:{getIdToken:async()=>"mock"}}}),r=>{rows=r},assert.fail);
  await new Promise(r=>setImmediate(r));
  assert.equal(rows[0].leadId,"HT-1");
  document.hidden=true;await tick();assert.equal(calls,1);
  document.hidden=false;await tick();assert.equal(rows[0].leadId,"HT-2");
  stop();await tick();assert.equal(calls,2);
});
