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
  Promise.all([loaded, document.fonts.ready, new Promise(done=>setTimeout(done,850))]).then(() => requestAnimationFrame(lift));
}

// Read the published cards so the terminal, filters and demos share their content.
const stack = document.querySelector('.projects');
const projects = [...stack.querySelectorAll('article')].map(row => {
  const preview = row.querySelector('.preview');
  if (preview) {
    preview.onclick = () => {
      const hidden = row.querySelector('.screen').toggleAttribute('hidden');
      preview.textContent = hidden ? 'Show screenshot' : 'Show illustration';
    };
  }
  return {
    title: row.querySelector('h3').textContent,
    description: row.querySelector('.info p').textContent,
    repo: row.querySelector('.repo').pathname.split('/').pop(),
    url: row.querySelector('.live')?.href,
    theme: row.dataset.theme,
    art: row.querySelector('.scene').innerHTML
  };
});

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
  document.querySelectorAll('.heading,.projects article,#about > *,footer h2').forEach(el => reveal.observe(el));
}
const study = document.querySelector('dialog[aria-labelledby]');
document.querySelector('.case-link').onclick = () => {
  study.showModal();
  study.scrollTop = 0;
};
study.querySelector('.close').onclick = () => study.close();
study.addEventListener('click', event => {
  const box = study.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) study.close();
});
