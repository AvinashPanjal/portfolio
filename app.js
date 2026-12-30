const repositories = [
  "academyflow-hub",
  "ai-pms",
  "aipms",
  "aurora-engineering-hub",
  "bdwish",
  "campaign-catalyst",
  "classroom-downloder",
  "collage-project",
  "collage-project-main",
  "college-project-manager",
  "fish",
  "id-perfect",
  "imusic",
  "pet-mat",
  "project",
  "project_management_system",
  "Project-evaluation-system-",
  "Slice",
  "story",
  "terabot",
  "thiruvillamala",
  "vido",
  "whatsapp_bot"
];
const archive = document.querySelector('#archive');
archive.querySelector('sup').textContent = repositories.length;
for (const name of repositories) {
  const link = document.createElement('a');
  link.href = 'https://github.com/AvinashPanjal/' + name;
  link.textContent = name;
  archive.querySelector('div').append(link);
}
document.querySelector('[href="#archive"]').addEventListener('click', () => archive.open = true);
if(location.hash === '#archive') archive.open = true;

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const nameText = document.querySelector('h1 text');
if (motion.matches) {
  const letters = [...nameText.textContent].map(letter => {
    const glyph = document.createElementNS(nameText.namespaceURI, 'tspan');
    glyph.textContent = letter;
    glyph.setAttribute('y', 760);
    return glyph;
  });
  nameText.replaceChildren(...letters);
  let start;
  function lift() {
    const now = performance.now();
    if (start === undefined) {
      start = now;
      document.documentElement.classList.add("ready");
    }
    letters.forEach((glyph, i) => {
      const t = Math.min(1, Math.max(0, (now - start - i * 68) / 740));
      glyph.setAttribute('y', 360 + 400 * (1-t)**3 - 44 * Math.sin(Math.PI*t)**2);
    });
    if (now - start < 1160) requestAnimationFrame(lift);
    else nameText.textContent = 'AVINASH';
  }
  const loaded = document.readyState === "complete" ? Promise.resolve() :
    new Promise(resolve => window.addEventListener("load", resolve, {once:true}));
  Promise.all([loaded, document.fonts.ready]).then(() => requestAnimationFrame(lift));
}

const projects = [
  {
    title:'AI Project Manager', repo:'college-project-manager', type:'Final-year project · IHRD Chelakkara · 2026',
    description:'I built a platform that checks proposals for similar ideas, tracks team progress and generates project-specific viva questions.',
    theme:'campus',
    art:`<div class="window"><div class="bar">● ● ● <b>Project workspace</b></div><div class="dashboard"><small>STUDENT DASHBOARD</small><strong>My project</strong><div class="progress"><i></i><b>Checkpoint progress<br>3 of 4 complete</b></div><div class="line">✓ &nbsp; Proposal approved</div><div class="line">✓ &nbsp; Code review</div><div class="line">○ &nbsp; Final presentation</div></div></div><b class="float">✦ &nbsp; AI viva ↗</b>`
  },
  {
    title:'Thiruvilwamala Live', repo:'thiruvillamala', url:'https://thiruvillamala.vercel.app', type:'Local transit · TypeScript',
    description:'A local guide to bus departures, connections and community information in Thiruvilwamala, Kerala.',
    theme:'transit',
    art:`<div class="ticket"><small>KERALA &nbsp; / &nbsp; LOCAL TRANSIT</small><strong>Thiruvilwamala</strong><div class="route">● ━━━━━ ○ ━━━━━ ●</div><b>Bus timetable &nbsp; &nbsp; &nbsp; ↗</b><div class="barcode"></div></div>`
  },
  {
    title:'iMusic', repo:'imusic', type:'Music · Progressive web app',
    description:'A music player designed for the iPhone browser, with high-resolution streaming and a library that travels with you.',
    theme:'music',
    art:`<div class="vinyl"></div><div class="album"><b>iMusic</b><svg><use href="#star"/></svg></div><div class="player">◀◀ &nbsp; ▶ &nbsp; ▶▶</div>`
  },
  {
    title:'Project Review System', repo:'Project-evaluation-system-', type:'Education · Django & Python',
    description:'Teachers grade individual contributions and group work across review stages. Students can see their scores and feedback in one place.',
    theme:'review',
    art:`<div class="paper"><small>PROJECT REVIEW &nbsp; / &nbsp; 03</small><strong>Evaluation</strong><div class="line">Implementation <b>18 / 20</b></div><div class="line">Presentation <b>9 / 10</b></div><div class="line">Teamwork <b>10 / 10</b></div><em>37/40</em></div>`
  },
  {
    title:'StoryCat', repo:'story', url:'https://story-peach-ten.vercel.app', type:'Creative workflow · TypeScript',
    description:'A shared production calendar for marketing teams to plan social posts, assign work and follow client approvals.',
    theme:'story',
    art:`<div class="window"><div class="bar">● ● ● <b>StoryCat</b></div><div class="dashboard"><strong>Content calendar</strong><div class="schedule"><b>MON</b><b>TUE</b><b>WED</b><b>THU</b><i>Creative brief</i><i>Photo shoot</i><i>Client approval</i></div></div></div>`
  },
  {
    title:'LendWise', repo:'Slice', type:'Finance · Next.js & Supabase',
    description:'A personal loan tracker that puts outstanding balances, upcoming payments and reminders on one dashboard.',
    theme:'lend',
    art:`<div class="balance"><b>LendWise</b><small>OUTSTANDING BALANCE</small><strong>₹24,500</strong><svg viewBox="0 0 300 90"><path d="M0 75L35 56 64 61 95 40 120 54 165 18 190 34 216 29 240 36 294 4" stroke="#bdff88" stroke-width="4" fill="none"/></svg></div><b class="float">✓ &nbsp; Payment received</b>`
  }
];
const list = document.querySelector('.project-list');
const showcase = document.querySelector('.showcase');
const narrow = matchMedia('(max-width: 760px)');
let active = 0;
projects.forEach(({title,description,type,repo,url},i) => {
  const row = document.createElement('article');
  row.innerHTML = `<h3><button aria-controls="info-${i}"><small>0${i+1}</small>${title}</button></h3>
    <div class="info" id="info-${i}"><small>${type}</small><p>${description}</p>
    ${i===0 ? '<button class="case-link">Case study ↗</button>' : ""}<a href="https://github.com/AvinashPanjal/${repo}">Source code ↗</a>
    ${url ? `<a href="${url}">Live site ↗</a>` : ''}</div>`;
  list.append(row);
  row.querySelector('button').onclick = () => {
    if (active === i) {
      const opening = row.querySelector(".info").hidden;
      row.querySelector(".info").hidden = !opening;
      row.querySelector("button").setAttribute("aria-expanded",opening);
      showcase.hidden = narrow.matches && !opening;
      return;
    }
    selectProject(i);
    if (narrow.matches) row.scrollIntoView({block:'start'});
  };
});
function selectProject(index) {
  active = index;
  showcase.hidden = false;
  [...list.children].forEach((row,i) => {
    const selected = index === i;
    row.querySelector('button').setAttribute('aria-expanded', selected);
    row.querySelector('.info').hidden = !selected;
  });
  const project = projects[index];
  if (narrow.matches) list.children[index].append(showcase);
  else list.after(showcase);
  showcase.className = 'showcase '+project.theme;
  showcase.innerHTML = '<div class="scene">'+project.art+'</div>';
}
narrow.addEventListener('change', () => selectProject(active));
selectProject(0);

if (motion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([
        {opacity:0,transform:'translateY(45px)'},
        {opacity:1,transform:'translateY(0)'}
      ], {duration:850, easing:'cubic-bezier(.2,.75,.3,1)'});
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.heading,.projects,#about > *,footer h2').forEach(el => reveal.observe(el));
}
const study = document.querySelector('dialog');
document.querySelector('.case-link').onclick = () => {
  study.showModal();
  study.scrollTop = 0;
};
study.querySelector('.close').onclick = () => study.close();
study.addEventListener('click', event => {
  const box = study.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) study.close();
});




