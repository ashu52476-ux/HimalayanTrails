export default async function handler(req,res){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
 const key=process.env.FIREBASE_WEB_API_KEY, project=process.env.FIREBASE_PROJECT_ID;
 const allowed=(process.env.ADMIN_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!key||!project||!allowed.length) return res.status(503).json({error:"Admin setup pending"});
 const token=(req.headers.authorization||"").match(/^Bearer (\S+)$/)?.[1];
 if(!token||token.length>8192) return res.status(401).json({error:"Sign in required"});
 try{
 const payload=JSON.parse(Buffer.from(token.split(".")[1],"base64url").toString());
 if(payload.aud!==project||payload.iss!=="https://securetoken.google.com/"+project||payload.exp<=Date.now()/1000||payload.firebase?.sign_in_provider!=="google.com") return res.status(401).json({error:"Invalid session"});
 const upstream=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:token}),signal:AbortSignal.timeout(10000)});
 if(!upstream.ok) return res.status(401).json({error:"Invalid session"});
 const user=(await upstream.json()).users?.[0];
 if(!user||user.disabled||!user.emailVerified||user.localId!==payload.sub||!allowed.includes(user.email?.toLowerCase())) return res.status(403).json({error:"Account not authorized"});
 return res.status(200).json({email:user.email});
 }catch{return res.status(401).json({error:"Session could not be verified"});}
}