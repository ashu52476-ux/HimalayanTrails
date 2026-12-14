export default async function handler(req,res){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
 const key=process.env.FIREBASE_WEB_API_KEY?.trim(), project=process.env.FIREBASE_PROJECT_ID?.trim();
 const allowed=(process.env.ADMIN_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!key||!project||!allowed.length) return res.status(503).json({error:"Admin setup pending"});
 const token=(req.headers.authorization||"").match(/^Bearer (\S+)$/)?.[1];
 if(!token||token.length>8192) return res.status(401).json({error:"Sign in required"});
 try{
 const payload=JSON.parse(Buffer.from(token.split(".")[1],"base64url").toString());
 if(payload.aud!==project||payload.iss!=="https://securetoken.google.com/"+project) return res.status(401).json({error:"Session project mismatch (ADMIN_PROJECT)"});
 if(!Number.isFinite(payload.exp)||payload.exp<=Date.now()/1000||!["google.com","password"].includes(payload.firebase?.sign_in_provider)) return res.status(401).json({error:"Session expired or unsupported provider (ADMIN_TOKEN)"});
 const upstream=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:token}),signal:AbortSignal.timeout(10000)});
 if(!upstream.ok){
 const detail=await upstream.json().catch(()=>({}));
 const reason=String(detail.error?.message||"");
 const code=/API_KEY|API key/i.test(reason)?"ADMIN_API_KEY":/PROJECT_NUMBER_MISMATCH|PROJECT_ID_MISMATCH/i.test(reason)?"ADMIN_KEY_PROJECT":"ADMIN_LOOKUP";
 return res.status(401).json({error:"Firebase session verification failed ("+code+")"});
 }
 const user=(await upstream.json()).users?.[0];
 if(!user||user.disabled||!user.emailVerified||user.localId!==payload.sub||!allowed.includes(user.email?.toLowerCase())) return res.status(403).json({error:"Account not authorized"});
 return res.status(200).json({email:user.email});
 }catch{return res.status(401).json({error:"Session could not be verified"});}
}
