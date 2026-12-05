const endpoint = "https://script.google.com/macros/s/AKfycbwOgG8n_rzb0bckqBXF5IZBfLXuoe-RdYRMRd8AVd-XQ8GrH6xwN-ESuW9iljXN9YdUJA/exec";
export default async function handler(req,res) {
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST") return res.status(405).json({success:false});
 try {
 const d=typeof req.body==="string"?JSON.parse(req.body):req.body;
 if(!d || typeof d!=="object" || d.website) return res.status(400).json({success:false,message:"Invalid enquiry."});
 const limits={name:100,phone:30,email:150,destination:200,travelDate:30,travellers:10,budget:30,requirements:2000};
 const payload={};
 for(const [k,n] of Object.entries(limits)) payload[k]=String(d[k]??"").trim().slice(0,n);
 if(!payload.name || !/^[+\d\s()-]{10,20}$/.test(payload.phone) || payload.phone.replace(/\D/g,"").length<10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return res.status(400).json({success:false,message:"Please enter a valid name, phone and email."});
 const upstream=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
 const result=await upstream.json();
 if(!upstream.ok || result.success!==true || !result.leadId) return res.status(502).json({success:false,message:"Submission could not be confirmed."});
 return res.status(200).json({success:true,leadId:result.leadId});
 } catch {return res.status(502).json({success:false,message:"Submission could not be confirmed. Please contact us before retrying."});}
}
