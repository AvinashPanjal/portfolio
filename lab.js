(() => {
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
// Angular spring with gravity and a damped spin after release.
const badge=$('.badge'), hanger=$('.hanger');
let theta=0, speed=0, grip, last=0, frame, flipped=false;
function paint(){
  badge.style.setProperty('--angle',theta+'rad');
  badge.style.setProperty('--turn',(flipped?180:0)+Math.min(26,Math.max(-26,speed*7))+'deg');
}
function swing(t){
  frame=null;
  const dt=Math.max(0,Math.min(.034,(t-last)/1000));
  last=t;
  if(grip)return;
  speed+=(-20*Math.sin(theta)-2.2*speed)*dt;
  theta+=speed*dt;
  if(!motion.matches||Math.abs(theta)+Math.abs(speed)<.003){theta=0;speed=0}
  else frame=requestAnimationFrame(swing);
  paint();
}
function launch(){if(!frame)frame=requestAnimationFrame(swing)}
let dragged=false;
badge.onpointerdown=e=>{
  const r=hanger.getBoundingClientRect();
  grip={x:r.left+r.width/2,y:r.top,start:e.clientX,time:e.timeStamp};
  badge.setPointerCapture(e.pointerId);
  dragged=false;
};
badge.onpointermove=e=>{
  if(!grip)return;
  if(Math.abs(e.clientX-grip.start)>5)dragged=true;
  if(!dragged)return;
  const next=Math.min(.96,Math.max(-.96,Math.atan2(grip.x-e.clientX,e.clientY-grip.y)));
  speed=Math.min(3,Math.max(-3,1000*(next-theta)/Math.max(10,e.timeStamp-grip.time)));
  grip.time=e.timeStamp;
  theta=next;paint();
};
badge.onlostpointercapture=()=>{grip=null;launch()};
badge.onclick=e=>{
  if(!dragged||e.detail===0){
    flipped=!flipped;badge.setAttribute('aria-pressed',flipped);paint();
  }
  dragged=false;
};
new IntersectionObserver(([entry],observer)=>{
  if(entry.isIntersecting&&motion.matches){theta=-.36;launch();observer.disconnect()}
}).observe(hanger);

const room=$('#room'), arena=$('.arena');
let g=900,balls=[],bounceFrame;
function makeBalls(){
  arena.replaceChildren();
  balls=['JS','TS','Git','SQL','API','Py','CSS','AI'].map((name,i)=>{
    const el=document.createElement('button');
    el.textContent=name;el.className='ball';arena.append(el);
    const ball={el,x:32+i%4*(arena.clientWidth-64)/3,y:40+Math.floor(i/4)*90,vx:(i%3-1)*70,vy:0};
    el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);ball.held=true};
    el.onpointermove=e=>{
      if(!ball.held)return;
      const box=arena.getBoundingClientRect();
      ball.x=e.clientX-box.left;ball.y=e.clientY-box.top;
      ball.vx=Math.min(700,Math.max(-700,e.movementX*45));ball.vy=e.movementY*35;
    };
    el.onlostpointercapture=()=>ball.held=false;
    el.onclick=e=>{if(!e.detail)ball.vy=-500*Math.sign(g)};
    return ball;
  });
  cancelAnimationFrame(bounceFrame);
  let before=performance.now();
  function step(now){
    if(!room.open)return;
    const dt=Math.min(.025,Math.max(0,(now-before)*.001));before=now;
    const w=arena.clientWidth,h=arena.clientHeight;
    for(const a of balls){
      if(!a.held){a.vy+=g*dt;a.y+=a.vy*dt;a.x+=a.vx*dt}
      for(const b of balls){
        if(a===b)continue;
        const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1;
        if(d>=54)continue;
        const nx=dx/d,ny=dy/d;
        const impact=Math.min(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*.83;
        if(!a.held){a.x+=nx*(54-d)*.5;a.y+=ny*(54-d)*.5;a.vx-=impact*nx;a.vy-=impact*ny}
        if(!b.held){b.vx+=impact*nx;b.vy+=impact*ny}
      }
      if(a.x<27||a.x>w-27){a.x=Math.max(27,Math.min(w-27,a.x));a.vx*=-.72}
      if(a.y<27||a.y>h-27){a.y=Math.max(27,Math.min(h-27,a.y));a.vy*=-.66;a.vx*=.98}
      a.el.style.transform='translate('+(a.x-27)+'px,'+(a.y-27)+'px)';
    }
    bounceFrame=requestAnimationFrame(step);
  }
  bounceFrame=requestAnimationFrame(step);
}
room.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  if(room.querySelector('input').value!=='2026'){room.querySelector('output').textContent='Hint — check the Education section.';return}
  room.querySelector('output').textContent='';
  room.querySelector('form').hidden=room.querySelector('p').hidden=true;
  room.querySelector('section').hidden=false;
  makeBalls();
};
room.querySelector('section button').onclick=()=>g=-g;
new MutationObserver(()=>{if(room.open&&balls.length)makeBalls()}).observe(room,{attributes:true,attributeFilter:['open']});

// Opt-in procedural air and paper sounds. No recording or audio downloads.
let audio,ambience;
const sound=$('#sound');
sound.onclick=async()=>{
  if(audio){await audio.close();audio=null;sound.textContent='Sound off';sound.setAttribute('aria-pressed',false);return}
  audio=new AudioContext();
  await audio.resume();
  const buffer=audio.createBuffer(1,2*audio.sampleRate,audio.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  ambience=audio.createBufferSource();ambience.buffer=buffer;ambience.loop=true;
  const low=audio.createBiquadFilter(),gain=audio.createGain();
  low.frequency.value=370;gain.gain.value=.052;
  ambience.connect(low).connect(gain).connect(audio.destination);ambience.start();
  sound.textContent='Sound on';sound.setAttribute('aria-pressed',true);
};
document.addEventListener('click',e=>{
  if(!audio||!e.target.closest('button,a,summary'))return;
  const noise=audio.createBufferSource(),gain=audio.createGain();
  noise.buffer=ambience.buffer;
  gain.gain.value=.032;gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.07);
  noise.connect(gain).connect(audio.destination);noise.start();noise.stop(audio.currentTime+.08);
});
let canvasFX,gl,trail=[],raf;
const fluid=$('#fluid');
function createFX(){
  canvasFX=document.createElement('canvas');canvasFX.id='ink';
  gl=canvasFX.getContext('webgl',{alpha:true,premultipliedAlpha:false});
  if(!gl){fluid.textContent='WebGL unavailable';return}
  const program=gl.createProgram();
  function shader(kind,src){
    const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  shader(gl.FRAGMENT_SHADER,`precision mediump float;
    uniform vec3 path[12];uniform float h;
    void main(){
      vec2 p=vec2(gl_FragCoord.x,h-gl_FragCoord.y);
      float v=0.;
      for(int i=0;i<12;i++){
        vec3 a=path[i];vec2 d=p-a.xy;
        d.x+=3.*sin(.13*d.y+a.z*4.);
        v+=a.z*50./(10.+dot(d,d));
      }
      gl_FragColor=vec4(1.,.28,.05,.55*smoothstep(.18,1.,v));
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){fluid.textContent='WebGL unavailable';gl=null;return}
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(program,'a');
  gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const path=gl.getUniformLocation(program,'path[0]'),h=gl.getUniformLocation(program,'h');
  function resize(){
    canvasFX.width=innerWidth;canvasFX.height=innerHeight;
    gl.viewport(0,0,innerWidth,innerHeight);gl.uniform1f(h,innerHeight);
  }
  resize();addEventListener('resize',resize);
  function render(t){
    raf=null;
    trail=trail.filter(point=>t-point[2]<420);
    const data=new Float32Array(36);
    trail.forEach(([x,y,born],i)=>data.set([x,y,Math.max(0,1-(t-born)/420)],3*i));
    gl.uniform3fv(path,data);gl.drawArrays(gl.TRIANGLES,0,3);
    if(trail.length)raf=requestAnimationFrame(render);
  }
  document.body.append(canvasFX);
  addEventListener('pointermove',e=>{
    if(canvasFX.hidden||!motion.matches)return;
    trail.unshift([e.clientX,e.clientY,performance.now()]);trail.length=Math.min(12,trail.length);
    if(!raf)raf=requestAnimationFrame(render);
  });
}
fluid.onclick=()=>{
  if(!motion.matches){fluid.textContent='Reduced motion enabled';return}
  if(!canvasFX)createFX();else canvasFX.hidden=!canvasFX.hidden;
  if(gl){fluid.textContent=canvasFX.hidden?'Fluid cursor off':'Fluid cursor on';fluid.setAttribute('aria-pressed',!canvasFX.hidden)}
};
const mainName=$('h1');
pointerEffect(mainName,(x,y)=>{mainName.style.transform='translate('+x*12+'px,'+y*9+'px)'},()=>mainName.style.transform='');
const portrait=$('.portrait');
$('.color-trigger').addEventListener('click',()=>{
  if(!motion.matches)return;
  const rect=portrait.getBoundingClientRect();
  const bits=document.createElement('div');bits.className='burst';$('.hero').append(bits);
  for(let i=0;i<85;i++){
    const dot=document.createElement('i'),side=i%2?1:-1;
    dot.style.left=rect.left+rect.width*(.5+side*(.12+.09*Math.random()))+'px';
    dot.style.top=rect.top+rect.height*(.2+.45*Math.random())+'px';
    bits.append(dot);
    dot.animate([{opacity:.95},{opacity:0,transform:'translate('+side*(30+Math.random()*180)+'px,-'+Math.random()*140+'px) rotate(110deg)'}],{duration:500+Math.random()*550,fill:'forwards'});
  }
  setTimeout(()=>bits.remove(),1100);
});
function depth(){
  if(!motion.matches)return;
  const r=$('#skills').getBoundingClientRect();
  if(r.top<innerHeight&&r.bottom>0)$('#skills canvas').style.rotate=((r.top+r.height/2-innerHeight/2)/innerHeight)*38+'deg';
}
addEventListener('scroll',depth,{passive:true});
all('.journal details,.path details').forEach(d=>d.addEventListener('toggle',()=>{
  if(d.open&&motion.matches)d.querySelector('p').animate([{transform:'perspective(400px) rotateX(-76deg)',opacity:0},{transform:'none',opacity:1}],{duration:530,easing:'ease-out'});
}));
})();
