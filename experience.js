(() => {
const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
function node(tag,label,parent) {
  const el=document.createElement(tag);
  el.textContent=label;
  parent.append(el);
  return el;
}
function show(id) {
  const modal=document.getElementById(id);
  if(!modal)return;
  $('dialog[open]')?.close();
  const iframe=modal.querySelector('[data-src]');
  if(iframe&&!iframe.hasAttribute('src'))iframe.src=iframe.dataset.src;
  modal.showModal();
  modal.scrollTop=0;
  if(id==='assistant')$('#assistant input').focus();
}
all('.extra').forEach(d=>{
  const x=node('button','×',d);
  d.prepend(x);
  x.className='close';
  x.setAttribute('aria-label','Close dialog');
  x.onclick=()=>d.close();
  d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  };
});
all('[data-open]').forEach(el=>el.onclick=()=>show(el.dataset.open));
addEventListener('keydown',e=>{
  if(!e.altKey||e.ctrlKey||e.metaKey)return;
  const key=e.key.toLowerCase();
  if(!['k','a','d'].includes(key))return;
  e.preventDefault();
  if(key==='d'){$('dialog[open]')?.close();$('header .dev-open').click()}
  else show(key==='k'?'menu':'assistant');
});
$('.read-more').onclick=()=>$('.read-study').click();
const projectRows=all('.projects article');
const groupings = {'All':[0,1,2,3,4,5],'AI':[0],'Frontend':[0,1,2,4,5],'Backend':[0,3,5],'Personal':[1,2,5]};
for(const [label,ids] of Object.entries(groupings)){
  const btn=node('button',label,$('.categories'));
  btn.setAttribute('aria-pressed',label==='All');
  btn.onclick=()=>{
    all('.categories button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    projectRows.forEach((row,i)=>{
      row.hidden=!ids.includes(i);
      row.style.setProperty('--index',ids.indexOf(i));
    });
    if(motion.matches) $('.projects').animate([{opacity:.35},{opacity:1}],{duration:450});
  };
}
const stages=[
  ['Team and guide assignments','Proposal similarity checks','Progress reports and AI viva'],
  ['Town and stop directory','Ordered route matching','Mobile timetable and illustrated local guide'],
  ['Browser playback','Mobile-first player','Library and high-resolution streaming'],
  ['Student batches and groups','Weighted review stages','Feedback and Excel exports'],
  ['Client onboarding','Content scheduling','Approval workflow'],
  ['Personal loan records','Balance summaries','Payment reminders']
];
const player=$('#play'), device=$('.device');
function play(i) {
  const p=projects[i];
  $('#play h2').textContent=p.title;
  $('#play ol').replaceChildren();
  stages[i].forEach(t=>node('li',t,$('#play ol')));
  const link=$('.device-switch a');
  link.href=p.url||'https://github.com/AvinashPanjal/'+p.repo;
  link.textContent=p.url?'Open site ↗':'Source code ↗';
  device.replaceChildren();
  device.style.height='auto';
  if(p.url) {
    const frame=node('iframe','',device);
    frame.title=p.title+' live preview';
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups');
    frame.referrerPolicy='no-referrer';
    frame.src=p.url;
  } else {
    const demo=node('div','',device);
    demo.className='showcase '+p.theme;
    demo.innerHTML='<div class="scene">'+p.art+'</div>';
    node('small','Illustrated preview',demo).className='concept';
  }
  all('.device-switch button')[innerWidth<650?1:0].click();
  show('play');
}
player.onclose=()=>device.replaceChildren();
new ResizeObserver(()=>{
  const frame=device.querySelector('iframe');
  if (!frame || device.clientWidth<1) return;
  const phone=device.classList.contains('phone');
  const scale=phone ? 1 : device.clientWidth/1280;
  frame.style.width=phone?'100%':'1280px';
  frame.style.height=phone?'min(62vh,730px)':'850px';
  frame.style.transform='scale('+scale+')';
  device.style.height=phone?'auto':(850*scale+16)+'px';
}).observe(device);
all('.device-switch button').forEach((el,i)=>el.onclick=()=>{
  device.classList.toggle('phone',i===1);
  if(device.querySelector('iframe'))device.style.height=i===1?'auto':(850*device.clientWidth/1280+16)+'px';
  all('.device-switch button').forEach(b=>b.setAttribute('aria-pressed',b===el));
});
projectRows.forEach((row,i)=>{
  const b=node('button',projects[i].url?'Playground ↗':'Timeline ↗',row.querySelector('.info'));
  b.className='case-link';
  b.onclick=()=>play(i);
});
all('[data-project]').forEach(b=>b.onclick=()=>play(+b.dataset.project));
const flow=[
  ['01 Submission','Students submit an idea. The React interface passes the proposal to the Django API.'],
  ['02 Similarity','SBERT represents each abstract as a vector. Similarity scores flag proposals to review.'],
  ['03 Decision','Gemini reviews borderline cases. Faculty decide which eligible proposals to approve.'],
  ['04 Viva','Progress logs and submitted work provide context for questions about the project.']
];
flow.forEach(([label,text])=>{
  const btn=node('button',label,$('.flow'));
  btn.onclick=()=>{
    all('.flow button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    $('.flow-copy').textContent=text;
  };
});
$('.flow button').click();
const locations=[
  'My hometown in Thrissur district, Kerala.',
  'I studied computer science at IHRD College of Applied Science here.',
  'The town behind my local bus timetable and travel guide.'
];
all('.map-grid button').forEach((el,i)=>el.onclick=()=>{
  all('.map-grid button').forEach(b=>b.setAttribute('aria-pressed',b===el));
  $('.map-grid p').textContent=locations[i];
  $('.map-grid a').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(el.textContent+', Thrissur, Kerala');
});
$('.map-grid button').click();

// Five one-minute stops. Navigation restarts the current minute.
const guide=$('.guide');
let stop=0, timer, remaining;
const tour=['top','work','pass','skills','hire'];
const [prev,next,quit]=guide.querySelectorAll('button');
function end(){clearInterval(timer);guide.hidden=true}
function go(i) {
  if(i===tour.length)return end();
  stop=Math.max(i,0);
  remaining=60;
  guide.hidden=false;
  prev.disabled=stop===0;
  next.textContent=stop===4?'Finish':'Next →';
  const section=document.getElementById(tour[stop]);
  section.scrollIntoView({block:'start'});
  function update(){guide.querySelector('b').textContent=(stop+1)+'/5 · '+remaining+'s'}
  update();
  clearInterval(timer);
  timer=setInterval(()=>{
    if(document.hidden||$('dialog[open]'))return;
    if(--remaining<=0)go(stop+1);else update();
  },1000);
}
prev.onclick=()=>go(stop-1);
next.onclick=()=>go(stop+1);
quit.onclick=end;
$('#guided').onclick=$('#tour-start').onclick=()=>{$('#menu').close();go(0)};

// A local nearest-neighbour text classifier. Only reviewed answers are returned.
const faq=[
  ['Who is Avinash?','who are you bio name profile developer about introduce yourself background avinash suresh babu','Avinash Suresh Babu is a full-stack developer from Panjal in Kerala. He works with Python, TypeScript and applied AI.'],
  ['College project','college project final year capstone viva plagiarism sbert embeddings machine learning project management system','His final-year project checks college proposals for semantic similarity, supports faculty reviews and generates project-specific viva questions. It uses React, Django, SBERT and Gemini.'],
  ['Skills','technologies languages tech stack programming skills frontend backend framework python django react typescript javascript sql ai','He builds interfaces with React and TypeScript, APIs with Django and FastAPI, and AI features with Gemini and SBERT.'],
  ['Education','degree university graduation education school study studying studied attend attended graduate qualifications qualification graduate course bsc class college year','He earned a B.Sc. in Computer Science in 2026 at IHRD Chelakkara, University of Calicut.'],
  ['Contact','contact reach hire email available job employment work collaboration opportunity','Email avinashpanjal5@gmail.com to discuss the role, timeline and availability.'],
  ['Projects','projects github portfolio built apps repositories source code','His projects include a college project manager, a Kerala bus guide, a music player and a loan tracker. Browse github.com/AvinashPanjal.'],
  ['Location','home hometown location lives live based kerala district','Avinash is from Panjal, Thrissur district, Kerala, India.'],
  ...projects.map(p=>[p.title,p.title+' '+p.repo+' '+p.description,p.description.replace('I built','Avinash built')])
];
const tokens=s=>s.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['the','his','and','what','how','did','does','you','can','your','about','avinash','from','with','was','has','are','for','tell','any'].includes(w));
const docs=faq.map(([q,t])=>new Set(tokens(q+' '+t)));
function answer(q){
  const direct=faq.find(([label])=>label.toLowerCase()===q.toLowerCase());
  if(direct)return direct[2];
  const words=[...new Set(tokens(q))];
  if(/where.*(study|studied|graduate|college|education)/i.test(q))return faq[3][2];
  if(/where.*(from|live|based)/i.test(q))return faq[6][2];
  if(/who.*(you|avinash)|tell me about yourself/i.test(q))return faq[0][2];
  if(/college.*project|final.year/i.test(q))return faq[1][2];
  const ranked=docs.map((doc,i)=>{
    let score=0;
    for(const w of words){
      if(doc.has(w))score+=Math.log(1+docs.length/docs.filter(d=>d.has(w)).length);
    }
    return [score/Math.sqrt(doc.size),i];
  }).sort((a,b)=>b[0]-a[0]);
  return ranked[0][0]?faq[ranked[0][1]][2]:'I don’t have a verified answer for that. Try a topic below or email Avinash directly.';
}
function ask(q){
  const log=$('#answers');
  node('b',q,log);
  node('p',answer(q),log);
  log.scrollTop=log.scrollHeight;
}
for(const [q] of faq.slice(0,6)) node('button',q,$('.suggest')).onclick=()=>ask(q);
$('#assistant form').onsubmit=e=>{e.preventDefault();const f=$('#assistant input');if(f.value.trim())ask(f.value.trim());f.value=''};

const now=node('div','',$('#about>div'));
now.className='local-now';
const clock=node('time','',now);
const tick=()=>clock.textContent='Thrissur · '+new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'})+' IST';
tick();setInterval(tick,15000);
const weather=node('a','Local weather ↗',now);
weather.href='https://open-meteo.com/';
fetch('https://api.open-meteo.com/v1/forecast?latitude=10.53&longitude=76.21&current=temperature_2m,weather_code',{signal:AbortSignal.timeout(8500)})
.then(r=>r.json()).then(({current:c})=>{
  const n=c.weather_code;
  weather.textContent=Math.round(c.temperature_2m)+'°C · '+(n===0?'Clear':n<4?'Cloudy':n<50?'Fog':n<95?'Rain':'Thunderstorms')+' · Open-Meteo ↗';
}).catch(()=>weather.textContent='Weather unavailable');
const feeds=node('details','',$('#activity'));
node('summary','Recent public activity',feeds);
const list=node('section','',feeds);
async function refresh(){
  try{
    const r=await fetch('https://api.github.com/users/AvinashPanjal/events/public?per_page=8');
    if(!r.ok)throw Error();
    const events=await r.json();
    list.replaceChildren();
    for(const event of events){
      const a=node('a',event.created_at.slice(0,10)+'  /  '+event.type.replace('Event','')+'  ·  '+event.repo.name,list);
      a.href='https://github.com/'+event.repo.name;
    }
    if(!events.length)node('p','No recent public events.',list);
  }catch{list.replaceChildren();node('a','See activity on GitHub ↗',list).href='https://github.com/AvinashPanjal'}
}
feeds.ontoggle=()=>{if(feeds.open)refresh()};
setInterval(()=>{if(feeds.open&&!document.hidden)refresh()},300000);

const msg=$('#message form'), status=$('#message output'), send=msg.querySelector('button');
let delivery=false;
if(location.protocol==='https:')fetch('/api/contact').then(r=>r.json()).then(d=>{
  if(d.ready){delivery=true;send.textContent='Send message ↗'}
}).catch(()=>{});
msg.onsubmit=async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(msg));
  if(!delivery){
    status.textContent='Review and send the draft in your email app.';
    location.href='mailto:avinashpanjal5@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+data.name)+'&body='+encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email);
    return;
  }
  send.disabled=true;
  try{
    const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    if(!r.ok)throw Error();
    status.textContent='Message accepted for delivery.';msg.reset();
  }catch{status.textContent='Could not send. Please use the email link below.'}
  finally{send.disabled=false}
};
})();
