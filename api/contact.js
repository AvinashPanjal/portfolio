// Configure RESEND_API_KEY and CONTACT_FROM (verified sender) in Vercel.
const recent = new Map();
module.exports = async function contact(req,res) {
  const { RESEND_API_KEY:key, CONTACT_FROM:from } = process.env;
  res.setHeader('Cache-Control','no-store');
  const ready=Boolean(key&&from);
  if(req.method==='GET')return res.json({ready});
  if(req.method!=='POST'||!ready)return res.status(405).end();
  if(req.headers.origin!=='https://'+req.headers.host||!req.headers['content-type']?.startsWith('application/json'))return res.status(403).end();
  const {name,email,message,companyUrl}=req.body||{};
  if(companyUrl||![name,email,message].every(v=>typeof v==='string'&&v.trim())||
    name.length>80||email.length>200||message.length>2400||!/^\S+@\S+\.\S+$/.test(email)||/[\r\n]/.test(name))return res.status(400).end();
  const ip=req.headers['x-real-ip']||req.socket.remoteAddress;
  const now=Date.now();
  for(const [id,t] of recent)if(now-t>60000)recent.delete(id);
  if(recent.has(ip))return res.status(429).end();
  recent.set(ip,now);
  try{
    const result=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from,to:['avinashpanjal5@gmail.com'],reply_to:email,subject:'Portfolio enquiry',text:name+' <'+email+'>\n\n'+message}),
      signal:AbortSignal.timeout(10000)
    });
    return res.status(result.ok?202:502).end();
  }catch{return res.status(502).end()}
};
