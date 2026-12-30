const progress = document.querySelector('.read-progress');
function trackScroll() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  progress.style.scale = Math.min(1, Math.max(0, scrollY / Math.max(distance,1))) + ' 1';
}
addEventListener('scroll', trackScroll, {passive:true});
new ResizeObserver(trackScroll).observe(document.body);

const headline = document.querySelector('h1 svg');
const lens = headline.querySelector('#spot');
const cta = document.querySelector('.button');
function pointerEffect(element, update, reset) {
  element.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !motion.matches) return;
    const box = element.getBoundingClientRect();
    update((event.clientX-box.left)/box.width-.5,(event.clientY-box.top)/box.height-.5);
  });
  element.addEventListener('pointerleave',reset);
  motion.addEventListener('change',reset);
}
pointerEffect(headline, (x,y) => {
  lens.setAttribute('cx', 600+1200*x);
  lens.setAttribute('cy', 185+370*y);

}, () => lens.setAttribute('cx',-200));
pointerEffect(cta,(x,y) => cta.style.translate = x*15+'px '+y*12+'px',()=>cta.style.translate='');
for (const showcase of document.querySelectorAll('.showcase')) {
  function tilt(x,y) {
    showcase.style.setProperty('--rx',-y*18+'deg');
    showcase.style.setProperty('--ry',x*21+'deg');
  }
  pointerEffect(showcase, tilt, () => tilt(0,0));
}

const search = archive.querySelector('input');
search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  let matches = 0;
  for (const item of archive.querySelectorAll('a')) {
    item.hidden = !item.textContent.toLowerCase().includes(q);
    if (!item.hidden) matches++;
  }
  archive.querySelector('p').textContent = q ? (matches ? matches+' match'+(matches===1?'':'es') : 'No matches. Try another name.') : '';
});
const score = document.querySelector('#score');
function showDecision(){
  const n = Number(score.value)/100;
  const result = n < .6 ? 'Pass similarity check' : n <= .85 ? 'Review with Gemini' : 'Block duplicate';
  score.setAttribute('aria-valuetext',n.toFixed(2));
  document.querySelector('.demo output').value = n.toFixed(2)+' → '+result;
}
score.oninput = showDecision;
showDecision();

const copy = document.querySelector('.copy');
let restore;
copy.onclick = async () => {
  const mail = document.querySelector('a[href^="mailto:"]');
  try {
    await navigator.clipboard.writeText(mail.getAttribute('href').slice(7));
    copy.textContent = 'Copied ✓';
  } catch {
    const range = document.createRange();
    range.setStart(mail.firstChild,0);
    range.setEnd(mail.firstChild,mail.textContent.indexOf(' '));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copy.textContent = 'Email selected — use Copy';
  }
  clearTimeout(restore);
  restore = setTimeout(()=>copy.textContent='Copy email',2600);
};

// Sample each surface on the same grid so that dots travel between disciplines.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const {sin,cos,PI} = Math;
const toolsByArea = [
  'React, TypeScript, Chakra UI, Redux Toolkit and Vite',
  'Python, Django REST Framework, FastAPI, SQL and JWT',
  'Gemini, SBERT, Hugging Face, semantic search and OCR',
  'Git, GitHub, Vercel, Render and Cloudflare Workers'
];
const clouds = [[],[],[],[]];
for (let i=0;i<100;i++) {
  const u = 2*PI*i/100;
  for (let j=0;j<36;j++) {
    const v = 2*PI*j/36;
    const r = 210+99*cos(v);
    clouds[0].push([r*cos(u),r*sin(u),99*sin(v)]);
    const z = (j%12-5.5)*8 + (Math.floor(j/12)-1)*155;
    clouds[1].push([222*cos(u),222*sin(u),z]);
    const a = (j+.5)*PI/36;
    const radius = 245+38*sin(5*u+3*a)*sin(a);
    clouds[2].push([radius*sin(a)*cos(u),radius*sin(a)*sin(u),radius*cos(a)]);
    const w = (j-18)*7;
    clouds[3].push([(215+w*cos(u/2))*cos(u),(215+w*cos(u/2))*sin(u),w*sin(u/2)]);
  }
}
const controls = [...document.querySelectorAll('.tools button')];
const pause = document.querySelector('.pause');
const caption = document.querySelector('figcaption');
let shape = 0, points = clouds[0], origin = points, changed = -1000;
let turn = -.65, pitch = .95, running = true, visible = false, frame, last = 0;
function draw(now) {
  frame = null;
  const t = motion.matches ? Math.min(1,Math.max(0,(now-changed)/750)) : 1;
  const blend = t*t*(3-2*t);
  points = t===1 ? clouds[shape] : origin.map((p,i)=>p.map((x,k)=>x+(clouds[shape][i][k]-x)*blend));
  if (motion.matches && running && !drag) turn += Math.min(48,now-last)*.00032;
  last = now;
  const c = cos(turn), s = sin(turn), a = cos(pitch), b = sin(pitch);
  ctx.clearRect(0,0,900,760);
  ctx.fillStyle='#171513';
  for (const [x,y,z] of points) {
    const h = y*a-z*b;
    const d = y*b+z*a;
    const depth = d*c-x*s;
    const scale = 1200/(1200-depth);
    const size = 2.55*scale*scale;
    ctx.globalAlpha = Math.max(.15,.62+depth/690);
    ctx.beginPath();
    ctx.arc(450+(x*c+d*s)*scale,380+h*scale,size,0,PI*2);
    ctx.fill();
  }
  if (visible && motion.matches && (running || t<1)) schedule();
}
function schedule(){
  if (!frame && visible) frame = requestAnimationFrame(draw);
}
function choose(index) {
  controls.forEach((button,i)=>button.setAttribute('aria-pressed',index===i));
  origin = points;
  shape = index;
  caption.textContent = toolsByArea[index];
  changed = performance.now();
  schedule();
}
let drag;
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX,e.clientY,turn,pitch];
};
canvas.onpointermove = e => {
  if (!drag) return;
  turn = drag[2]+(e.clientX-drag[0])*.012;
  pitch = drag[3]+(e.clientY-drag[1])*.009;
  schedule();
};
canvas.onlostpointercapture = ()=> drag = null;
controls.forEach((button,i)=>button.onclick=()=>choose(i));
pause.onclick = () => {
  running = !running;
  pause.textContent = running ? 'Ⅱ' : '▶';
  pause.setAttribute('aria-label',running ? 'Pause rotation' : 'Resume rotation');
  schedule();
};
motion.addEventListener('change',schedule);
choose(0);
new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting;
  schedule();
}).observe(canvas);
