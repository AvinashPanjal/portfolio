(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  function theme(dark) {
    document.body.classList.toggle('night',dark);
    all('.theme').forEach(el=>el.setAttribute('aria-pressed',dark));
    $('meta[name="theme-color"]').content = dark ? '#1a1918' : '#f6f4ed';
    try {localStorage.setItem('avi-theme',dark?'night':'day')} catch {}
  }
  try {theme(localStorage.getItem('avi-theme')==='night')} catch {}
  all('.theme').forEach(button=>button.onclick = e=>{
    const rect = button.getBoundingClientRect();
    root.style.setProperty('--tx',(e.clientX || rect.left)+'px');
    root.style.setProperty('--ty',(e.clientY || rect.top)+'px');
    const update = ()=>theme(!document.body.classList.contains('night'));
    if (motion.matches && document.startViewTransition) document.startViewTransition(update);
    else update();
  });
  const dock = $('.dock'), hero = $('.hero'), portrait = $('.portrait');
  function scrollHero() {
    const t = Math.min(1,scrollY/hero.offsetHeight);
    dock.inert = t<.66;
    if (t<1 || !motion.matches) portrait.style.setProperty('--shrink',motion.matches ? 1-.68*t*t : 1);
  }
  scrollHero();
  addEventListener('scroll',scrollHero,{passive:true});
  addEventListener('resize',scrollHero);
  motion.addEventListener('change',scrollHero);
  stack.addEventListener('focusin',e=>{
    if(e.target.matches(':focus-visible')) e.target.closest('article').scrollIntoView({block:'center',behavior:'instant'});
  });
  const face = $('.color-trigger');
  face.onclick=()=>face.setAttribute('aria-pressed',face.getAttribute('aria-pressed')!=='true');
  $('.read-study').onclick = () => {study.showModal();study.scrollTop=0};
  all('.path details').forEach(el=>el.name='milestone');

  const graph = $('.heatmap');
  const format = i => new Date(Date.parse(calendarStart)+i*86400000)
    .toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  $('#activity h3').textContent = calendar.reduce((sum,[n])=>sum+n,0)+' contributions';
  $('.legend small').textContent = format(0)+' – '+format(calendar.length-1);
  const palette = ['#343431','#894029','#c34b23','#fa622f','#ffab75'];
  let picked = calendar.length-1;
  function pick(i) {
    const day = graph.children[i];
    graph.children[picked]?.classList.remove('picked');
    graph.children[picked]?.setAttribute('tabindex','-1');
    picked=i;
    day.tabIndex=0;
    day.classList.add('picked');
    $('.legend output').textContent=day.title;
  }
  calendar.forEach(([n,level],i)=>{
    const cell = document.createElement('button');
    cell.style.setProperty('--dot',palette[level]);
    cell.style.setProperty('--delay',Math.floor(i/7)*12+'ms');
    cell.title = format(i)+' · '+n+' contribution'+(n===1?'':'s');
    cell.setAttribute('aria-label',cell.title);
    cell.tabIndex=-1;
    cell.onfocus=cell.onclick=()=>pick(i);
    cell.onpointerenter=e=>{if (e.pointerType==='mouse' && !graph.contains(document.activeElement)) pick(i)};
    cell.onkeydown=e=>{
      const jump = {ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key];
      if (!jump) return;
      e.preventDefault();
      graph.children[i+jump]?.focus();
    };
    graph.append(cell);
  });
  pick(picked);
  graph.scrollLeft=graph.scrollWidth;
  new IntersectionObserver(([entry],observer)=>{
    if(entry.isIntersecting){graph.classList.add('visible');observer.disconnect()}
  }).observe(graph);

  const card=$('.identity');
  let start, angle=0, moved=false;
  function rotate(x,y) {
    card.style.setProperty('--ax',x+'deg');
    card.style.setProperty('--ay',y+'deg');
  }
  function settle() {
    const back = Math.abs(angle%360)===180;
    card.setAttribute('aria-pressed',back);
    rotate(0,angle);
  }
  card.onpointerdown=e=>{
    moved=false;
    start=[e.clientX,e.clientY];
    card.setPointerCapture(e.pointerId);
  };
  card.onpointermove=e=>{
    if (!start) return;
    const dx=e.clientX-start[0];
    if(Math.abs(dx)>5)moved=true;
    if(moved)rotate(Math.max(-35,Math.min(35,(start[1]-e.clientY)/3)),angle+dx*.85);
  };
  card.onpointerup=e=>{
    if(moved) angle+=180*Math.round((e.clientX-start[0])*.85/180);
    start=null;
    settle();
  };
  card.onpointercancel=()=>{start=null;settle()};
  card.onclick=e=>{
    if(!moved || !e.detail){angle+=180;settle()}
    moved=false;
  };

  const studio=$('#studio'), input=$('#command'), log=$('#log'), panel=$('#panel');
  const commands=['whoami','projects','skills','architecture','code','contact','help','clear','exit'];
  function write(text,tag='div',parent=log) {
    const line=document.createElement(tag);
    line.textContent=text;
    parent.append(line);
    return line;
  }
  function link(text,url){write(text+' ↗','a',panel).href=url}
  function run(raw) {
    const cmd=raw.trim().toLowerCase();
    if(!cmd)return;
    write('avi ~ $ '+raw,'b');
    if(['projects','skills','architecture','code','contact','whoami'].includes(cmd)) panel.replaceChildren();
    switch(cmd) {
      case 'whoami':
        write('Avinash Suresh Babu\nFull-stack developer in Kerala, India.\nB.Sc. Computer Science, 2026.');
        write('AvinashPanjal','h3',panel);
        link('GitHub','https://github.com/AvinashPanjal');
        link('Résumé','Avinash-Resume.pdf');
        break;
      case 'projects':
        write(projects.map((p,i)=>(i+1)+'. '+p.title).join('\n'));
        projects.forEach(p=>link(p.repo,'https://github.com/AvinashPanjal/'+p.repo));
        break;
      case 'skills':
        toolsByArea.forEach((area,i)=>{
          write(controls[i].textContent+' → '+area);
          write(area,'p',panel);
        });
        break;
      case 'architecture':
        write('AI Project Manager\nStudents submit proposals. Teachers review them. Administrators assign teams and guides.');
        write('Proposal workflow','h3',panel);
        ['React + TypeScript','↓ Django REST API · JWT','↓ SBERT similarity check','↓ 0.60–0.85 → Gemini review','↓ Eligible proposals → teacher decision'].forEach(x=>write(x,'p',panel));
        break;
      case 'code':
        write('Showing this portfolio’s similarity demo from effects.js.');
        write(showDecision.toString(),'pre',panel);
        link('Portfolio source','https://github.com/AvinashPanjal/portfolio');
        break;
      case 'contact':
        write('avinashpanjal5@gmail.com');
        link('Send email','mailto:avinashpanjal5@gmail.com');
        break;
      case 'help':write(commands.join('   '));break;
      case 'clear':log.replaceChildren();break;
      case 'exit':studio.close();break;
      default:write('Unknown command. Type help to see the list.');
    }
    log.scrollTop=log.scrollHeight;
    $('.inspector').scrollTop=0;
  }
  const historyList=[];
  let index=0;
  studio.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const line=input.value.trim();
    if(line)historyList.push(line);
    index=historyList.length;
    input.value='';
    run(line);
  };
  input.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    index=Math.max(0,Math.min(historyList.length,index+(e.key==='ArrowUp'?-1:1)));
    input.value=historyList[index]||'';
  };
  for(const cmd of commands.slice(0,6))write(cmd,'button',$('.shortcuts')).onclick=()=>run(cmd);
  $('.exit').onclick=()=>studio.close();
  all('.dev-open').forEach(el=>el.onclick=()=>{
    studio.showModal();
    if(!log.childElementCount){run('whoami');run('help');run('architecture')}
    if(matchMedia('(pointer:fine)').matches)input.focus();
  });
})();
