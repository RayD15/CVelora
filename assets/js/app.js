const LS_KEY = 'cvforge_v1';
const defaultData = {
  template:'modern',
  color:'#16A34A',
  font:'Inter',
  layout:'two',
  showPhoto:true,
  skillBars:true,
  noExperience:false,
  personal:{
    fullName:'Rayhand Ayandrie',
    jobTitle:'Software Engineering Student',
    email:'rayhand@email.com',
    phone:'0812-3456-7890',
    location:'Jakarta, Indonesia',
    website:'rayhand.dev',
    linkedin:'linkedin.com/in/rayhand',
    github:'github.com/rayhand',
    about:'Siswa Rekayasa Perangkat Lunak dengan minat pada pengembangan aplikasi web dan pengalaman membangun project menggunakan teknologi web modern. Antusias belajar hal baru dan siap berkontribusi di lingkungan profesional.',
    photo:''
  },
  educations:[
    {school:'SMK Taman Siswa 2 Jakarta', major:'Rekayasa Perangkat Lunak', start:'2025', end:'2028', desc:'Fokus pada web development, basis data, dan rekayasa perangkat lunak.'}
  ],
  skills:[
    {name:'HTML', level:90},
    {name:'CSS', level:80},
    {name:'JavaScript', level:75},
    {name:'PHP', level:70},
    {name:'Laravel', level:60},
    {name:'Python', level:70}
  ],
  experiences:[
    {position:'Frontend Intern', company:'Tech Studio', location:'Jakarta', start:'Jan 2026', end:'Mar 2026', desc:'Membangun landing page responsif dan mengoptimasi performa website.'}
  ],
  projects:[
    {name:'School Inventory System', desc:'Aplikasi web untuk mengelola data inventaris sekolah dengan fitur CRUD, login, dan laporan.', tech:'PHP, MySQL, Bootstrap', url:'https://example.com', github:'https://github.com/rayhand/inventory'}
  ],
  certificates:[
    {name:'Python Programming Certificate', issuer:'Dicoding', year:'2026', url:'https://dicoding.com/cert'}
  ],
  languages:[
    {name:'Indonesian', level:'Native'},
    {name:'English', level:'Intermediate'}
  ]
};

let state = loadState();

function loadState(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(raw){ const parsed = JSON.parse(raw); return {...JSON.parse(JSON.stringify(defaultData)), ...parsed, personal:{...defaultData.personal, ...(parsed.personal||{})}}; }
  }catch(e){}
  const params = new URLSearchParams(location.search);
  const t = params.get('template');
  if(t && ['modern','minimal','creative'].includes(t)){
    const d = JSON.parse(JSON.stringify(defaultData));
    d.template=t; return d;
  }
  return JSON.parse(JSON.stringify(defaultData));
}
function saveState(){ localStorage.setItem(LS_KEY, JSON.stringify(state)); }

function el(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }

// Render form lists
function renderForms(){
  // personal
  for(const k of ['fullName','jobTitle','email','phone','location','website','linkedin','github','about']){
    const input=document.getElementById(k);
    if(input) input.value = state.personal[k]||'';
  }
  document.getElementById('font-select').value = state.font;
  document.getElementById('layout-select').value = state.layout;
  document.getElementById('show-photo').checked = state.showPhoto;
  document.getElementById('skill-bars').checked = state.skillBars;
  document.getElementById('no-exp').checked = state.noExperience;
  document.getElementById('custom-color').value = state.color;
  updateTemplateUI();

  renderEducation();
  renderSkills();
  renderExperiences();
  renderProjects();
  renderCertificates();
  renderLanguages();
}

function renderEducation(){
  const c=document.getElementById('education-list'); c.innerHTML='';
  state.educations.forEach((edu,i)=>{
    const wrap=el('div','border border-border rounded-xl p-3 bg-soft space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between items-center"><span class="text-xs font-bold text-muted">#${i+1}</span><button data-del="education" data-i="${i}" class="text-xs text-red-600 hover:underline">Hapus</button></div>
      <input data-k="school" data-i="${i}" data-t="education" class="form-input" placeholder="School / University" value="${esc(edu.school)}">
      <input data-k="major" data-i="${i}" data-t="education" class="form-input" placeholder="Major" value="${esc(edu.major)}">
      <div class="grid grid-cols-2 gap-2"><input data-k="start" data-i="${i}" data-t="education" class="form-input" placeholder="Start Year" value="${esc(edu.start)}"><input data-k="end" data-i="${i}" data-t="education" class="form-input" placeholder="End Year" value="${esc(edu.end)}"></div>
      <input data-k="desc" data-i="${i}" data-t="education" class="form-input" placeholder="Description" value="${esc(edu.desc)}">
    `;
    c.appendChild(wrap);
  });
  if(state.educations.length===0) c.innerHTML='<p class="text-xs text-muted text-center py-2">Belum ada pendidikan.</p>';
}
function renderSkills(){
  const c=document.getElementById('skill-list'); c.innerHTML='';
  state.skills.forEach((s,i)=>{
    const wrap=el('div','flex gap-2 items-center bg-soft border border-border rounded-xl p-2');
    wrap.innerHTML=`
      <input data-k="name" data-i="${i}" data-t="skill" class="form-input flex-1" placeholder="Skill" value="${esc(s.name)}">
      <input data-k="level" data-i="${i}" data-t="skill" type="range" min="0" max="100" value="${s.level}" class="range w-24">
      <span class="text-xs w-8">${s.level}%</span>
      <button data-del="skill" data-i="${i}" class="text-red-600 text-sm px-1">×</button>
    `;
    c.appendChild(wrap);
  });
}
function renderExperiences(){
  const c=document.getElementById('experience-list'); c.innerHTML='';
  if(state.noExperience){ c.innerHTML='<p class="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">Mode tanpa pengalaman aktif — bagian Experience tidak ditampilkan di preview. Tonjolkan Project & Sertifikat.</p>'; return; }
  state.experiences.forEach((e,i)=>{
    const wrap=el('div','border border-border rounded-xl p-3 bg-soft space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="text-xs font-bold text-muted">#${i+1}</span><button data-del="experience" data-i="${i}" class="text-xs text-red-600">Hapus</button></div>
      <div class="grid grid-cols-2 gap-2"><input data-k="position" data-i="${i}" data-t="experience" class="form-input" placeholder="Position" value="${esc(e.position)}"><input data-k="company" data-i="${i}" data-t="experience" class="form-input" placeholder="Company" value="${esc(e.company)}"></div>
      <div class="grid grid-cols-3 gap-2"><input data-k="location" data-i="${i}" data-t="experience" class="form-input" placeholder="Location" value="${esc(e.location)}"><input data-k="start" data-i="${i}" data-t="experience" class="form-input" placeholder="Start" value="${esc(e.start)}"><input data-k="end" data-i="${i}" data-t="experience" class="form-input" placeholder="End" value="${esc(e.end)}"></div>
      <textarea data-k="desc" data-i="${i}" data-t="experience" class="form-input" rows="2" placeholder="Description">${esc(e.desc)}</textarea>
    `;
    c.appendChild(wrap);
  });
}
function renderProjects(){
  const c=document.getElementById('project-list'); c.innerHTML='';
  state.projects.forEach((p,i)=>{
    const wrap=el('div','border border-border rounded-xl p-3 bg-soft space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="text-xs font-bold text-muted">#${i+1}</span><button data-del="project" data-i="${i}" class="text-xs text-red-600">Hapus</button></div>
      <input data-k="name" data-i="${i}" data-t="project" class="form-input" placeholder="Project Name" value="${esc(p.name)}">
      <textarea data-k="desc" data-i="${i}" data-t="project" class="form-input" rows="2" placeholder="Description">${esc(p.desc)}</textarea>
      <input data-k="tech" data-i="${i}" data-t="project" class="form-input" placeholder="Technologies (comma)" value="${esc(p.tech)}">
      <div class="grid grid-cols-2 gap-2"><input data-k="url" data-i="${i}" data-t="project" class="form-input" placeholder="Project URL" value="${esc(p.url)}"><input data-k="github" data-i="${i}" data-t="project" class="form-input" placeholder="GitHub URL" value="${esc(p.github)}"></div>
    `;
    c.appendChild(wrap);
  });
}
function renderCertificates(){
  const c=document.getElementById('certificate-list'); c.innerHTML='';
  state.certificates.forEach((cert,i)=>{
    const wrap=el('div','border border-border rounded-xl p-3 bg-soft space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="text-xs font-bold text-muted">#${i+1}</span><button data-del="certificate" data-i="${i}" class="text-xs text-red-600">Hapus</button></div>
      <input data-k="name" data-i="${i}" data-t="certificate" class="form-input" placeholder="Certificate Name" value="${esc(cert.name)}">
      <div class="grid grid-cols-2 gap-2"><input data-k="issuer" data-i="${i}" data-t="certificate" class="form-input" placeholder="Issuer" value="${esc(cert.issuer)}"><input data-k="year" data-i="${i}" data-t="certificate" class="form-input" placeholder="Year" value="${esc(cert.year)}"></div>
      <input data-k="url" data-i="${i}" data-t="certificate" class="form-input" placeholder="Credential URL" value="${esc(cert.url)}">
    `;
    c.appendChild(wrap);
  });
}
function renderLanguages(){
  const c=document.getElementById('language-list'); c.innerHTML='';
  state.languages.forEach((l,i)=>{
    const wrap=el('div','flex gap-2 items-center bg-soft border border-border rounded-xl p-2');
    wrap.innerHTML=`
      <input data-k="name" data-i="${i}" data-t="language" class="form-input flex-1" placeholder="Language" value="${esc(l.name)}">
      <select data-k="level" data-i="${i}" data-t="language" class="form-input w-36">
        <option ${l.level==='Native'?'selected':''}>Native</option><option ${l.level==='Fluent'?'selected':''}>Fluent</option><option ${l.level==='Intermediate'?'selected':''}>Intermediate</option><option ${l.level==='Beginner'?'selected':''}>Beginner</option>
      </select>
      <button data-del="language" data-i="${i}" class="text-red-600 px-1">×</button>
    `;
    c.appendChild(wrap);
  });
}

function esc(s){ return (s||'').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function text(s){ return (s||'').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// Preview templates
function renderPreview(){
  const root=document.getElementById('cv-preview');
  root.style.fontFamily = state.font + ", Inter, sans-serif";
  root.style.setProperty('--primary', state.color);
  if(state.template==='minimal') root.innerHTML = templateMinimal();
  else if(state.template==='creative') root.innerHTML = templateCreative();
  else root.innerHTML = templateModern();
}

function templateModern(){
  const p=state.personal;
  const photoHtml = state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-20 h-20 rounded-full object-cover border-2 border-white/30 mx-auto">` : `<div class="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center text-xl font-bold">${(p.fullName||'?').charAt(0).toUpperCase()}</div>`;
  const skillsHtml = state.skills.map(s=> state.skillBars
    ? `<div class="mb-2"><div class="flex justify-between text-[11px]"><span>${text(s.name)}</span><span class="opacity-60">${s.level}%</span></div><div class="h-1.5 bg-white/15 rounded-full mt-1"><div class="h-1.5 rounded-full" style="width:${s.level}%;background:${state.color}"></div></div></div>`
    : `<div class="text-[11px] py-1 border-b border-white/10 last:border-0">• ${text(s.name)}</div>`
  ).join('');
  const eduHtml = state.educations.map(e=>`<div class="mb-3"><div class="font-semibold text-[12px]">${text(e.school)}</div><div class="text-[11px] opacity-80">${text(e.major)} • ${text(e.start)} — ${text(e.end)}</div><div class="text-[11px] opacity-70 mt-1">${text(e.desc)}</div></div>`).join('') || '<div class="text-[11px] opacity-60">-</div>';
  const expHtml = state.noExperience ? '' : state.experiences.map(e=>`
    <div class="mb-4">
      <div class="flex justify-between gap-2"><span class="font-semibold text-[12px]">${text(e.position)} — ${text(e.company)}</span><span class="text-[10px] opacity-60 whitespace-nowrap">${text(e.start)} – ${text(e.end)}</span></div>
      <div class="text-[11px] opacity-60">${text(e.location)}</div>
      <div class="text-[11px] mt-1 leading-5">${text(e.desc)}</div>
    </div>`).join('');
  const projHtml = state.projects.map(pr=>`
    <div class="mb-4 border border-slate-200 rounded-xl p-3">
      <div class="font-semibold text-[12px]">${text(pr.name)}</div>
      <div class="text-[11px] leading-5 mt-1">${text(pr.desc)}</div>
      <div class="text-[11px] mt-1"><span class="font-semibold">Tech:</span> ${text(pr.tech)}</div>
      <div class="text-[10px] mt-1 flex gap-3 opacity-70"><span>${text(pr.url)}</span><span>${text(pr.github)}</span></div>
    </div>`).join('');
  const certHtml = state.certificates.map(c=>`<div class="mb-2 text-[11px]"><span class="font-semibold">${text(c.name)}</span> — ${text(c.issuer)} (${text(c.year)})<br><span class="opacity-60 text-[10px]">${text(c.url)}</span></div>`).join('');
  const langHtml = state.languages.map(l=>`<div class="text-[11px]">• ${text(l.name)} — <span class="opacity-70">${text(l.level)}</span></div>`).join('');

  const left = `
    <div class="bg-[#0F172A] text-white p-6 sm:p-7 flex flex-col" style="background:${state.layout==='single' ? state.color : '#0F172A'}">
      ${photoHtml}
      <h1 class="text-center font-extrabold text-[18px] leading-tight mt-4">${text(p.fullName)||'Nama Lengkap'}</h1>
      <p class="text-center text-[11px] tracking-widest opacity-70 mt-1 uppercase">${text(p.jobTitle)||'Job Title'}</p>
      <div class="mt-6 space-y-1.5 text-[11px] opacity-90">
        ${p.email?`<div>✉ ${text(p.email)}</div>`:''}
        ${p.phone?`<div>☎ ${text(p.phone)}</div>`:''}
        ${p.location?`<div>📍 ${text(p.location)}</div>`:''}
        ${p.website?`<div>🔗 ${text(p.website)}</div>`:''}
        ${p.linkedin?`<div>in ${text(p.linkedin)}</div>`:''}
        ${p.github?`<div>gh ${text(p.github)}</div>`:''}
      </div>
      <div class="mt-6"><div class="text-[10px] tracking-[0.18em] opacity-60 font-bold">SKILLS</div><div class="mt-2">${skillsHtml || '<div class="text-[11px] opacity-60">-</div>'}</div></div>
      <div class="mt-6"><div class="text-[10px] tracking-[0.18em] opacity-60 font-bold">EDUCATION</div><div class="mt-2">${eduHtml}</div></div>
      <div class="mt-6"><div class="text-[10px] tracking-[0.18em] opacity-60 font-bold">LANGUAGES</div><div class="mt-2 space-y-1">${langHtml}</div></div>
    </div>`;

  const right = `
    <div class="p-6 sm:p-7 bg-white text-slate-800">
      <div>
        <h2 class="text-[12px] font-extrabold tracking-[0.14em] flex items-center gap-2" style="color:${state.color}"><span class="w-6 h-[2px]" style="background:${state.color}"></span> ABOUT ME</h2>
        <p class="text-[11.5px] leading-6 mt-2 text-slate-600">${text(p.about)||'Tulis deskripsi diri singkat yang profesional.'}</p>
      </div>
      ${state.noExperience ? '' : `<div class="mt-6"><h2 class="text-[12px] font-extrabold tracking-[0.14em] flex items-center gap-2" style="color:${state.color}"><span class="w-6 h-[2px]" style="background:${state.color}"></span> EXPERIENCE</h2><div class="mt-3">${expHtml || '<div class="text-[11px] text-slate-400">Belum ada pengalaman.</div>'}</div></div>`}
      <div class="mt-6"><h2 class="text-[12px] font-extrabold tracking-[0.14em] flex items-center gap-2" style="color:${state.color}"><span class="w-6 h-[2px]" style="background:${state.color}"></span> PROJECTS</h2><div class="mt-3">${projHtml || '<div class="text-[11px] text-slate-400">Belum ada project.</div>'}</div></div>
      <div class="mt-6"><h2 class="text-[12px] font-extrabold tracking-[0.14em] flex items-center gap-2" style="color:${state.color}"><span class="w-6 h-[2px]" style="background:${state.color}"></span> CERTIFICATES</h2><div class="mt-3">${certHtml || '<div class="text-[11px] text-slate-400">-</div>'}</div></div>
    </div>`;

  if(state.layout==='single'){
    return `<div class="flex flex-col">${left.replace('flex flex-col','')}${right}</div>`;
  }
  return `<div class="grid" style="grid-template-columns:260px 1fr; min-height:900px">${left}${right}</div>`;
}

function templateMinimal(){
  const p=state.personal;
  const skillsInline = state.skills.map(s=>s.name).join(' • ');
  return `
  <div class="p-8 sm:p-10 bg-white text-slate-800">
    <div class="text-center border-b-2 pb-6" style="border-color:${state.color}">
      <h1 class="text-[26px] font-extrabold tracking-tight">${text(p.fullName)||'Nama Lengkap'}</h1>
      <p class="text-[13px] tracking-widest uppercase mt-1" style="color:${state.color}">${text(p.jobTitle)||'Job Title'}</p>
      <div class="flex flex-wrap justify-center gap-3 mt-3 text-[11px] text-slate-600">
        ${p.email?`<span>${text(p.email)}</span>`:''}
        ${p.phone?`<span>• ${text(p.phone)}</span>`:''}
        ${p.location?`<span>• ${text(p.location)}</span>`:''}
        ${p.website?`<span>• ${text(p.website)}</span>`:''}
        ${p.linkedin?`<span>• ${text(p.linkedin)}</span>`:''}
        ${p.github?`<span>• ${text(p.github)}</span>`:''}
      </div>
    </div>
    ${state.showPhoto && p.photo ? `<div class="flex justify-center mt-6"><img src="${p.photo}" class="w-20 h-20 rounded-full object-cover border"></div>`:''}
    <div class="mt-6">
      <h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">ABOUT ME</h2>
      <p class="text-[11.5px] leading-6 mt-2 text-slate-600">${text(p.about)||'-'}</p>
    </div>
    <div class="mt-6 grid sm:grid-cols-2 gap-6">
      <div>
        <h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">EDUCATION</h2>
        <div class="mt-3 space-y-3">${state.educations.map(e=>`<div><div class="font-semibold text-[12px]">${text(e.school)}</div><div class="text-[11px] text-slate-500">${text(e.major)} • ${text(e.start)} — ${text(e.end)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')||'<span class="text-[11px] text-slate-400">-</span>'}</div>
      </div>
      <div>
        <h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">SKILLS</h2>
        <div class="mt-3 text-[11px] leading-6">${text(skillsInline)||'-'}</div>
        <h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1 mt-5" style="color:${state.color}; border-color:${state.color}20">LANGUAGES</h2>
        <div class="mt-3 text-[11px] space-y-1">${state.languages.map(l=>`<div>${text(l.name)} — ${text(l.level)}</div>`).join('')}</div>
      </div>
    </div>
    ${state.noExperience ? '' : `<div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">EXPERIENCE</h2><div class="mt-3 space-y-4">${state.experiences.map(e=>`<div><div class="flex justify-between"><span class="font-semibold text-[12px]">${text(e.position)} — ${text(e.company)}</span><span class="text-[10px] text-slate-500">${text(e.start)} – ${text(e.end)}</span></div><div class="text-[11px] text-slate-500">${text(e.location)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div></div>`}
    <div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">PROJECTS</h2><div class="mt-3 grid sm:grid-cols-2 gap-3">${state.projects.map(pr=>`<div class="border rounded-xl p-3"><div class="font-semibold text-[12px]">${text(pr.name)}</div><div class="text-[11px] mt-1">${text(pr.desc)}</div><div class="text-[10px] mt-1 text-slate-500">${text(pr.tech)}</div></div>`).join('')||'<span class="text-[11px]">-</span>'}</div></div>
    <div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] border-b pb-1" style="color:${state.color}; border-color:${state.color}20">CERTIFICATES</h2><div class="mt-3 space-y-2 text-[11px]">${state.certificates.map(c=>`<div><span class="font-semibold">${text(c.name)}</span> — ${text(c.issuer)} (${text(c.year)})</div>`).join('')||'-'}</div></div>
  </div>`;
}

function templateCreative(){
  const p=state.personal;
  return `
  <div class="bg-white text-slate-800 overflow-hidden">
    <div class="p-7 sm:p-8 text-white flex gap-5 items-center" style="background:${state.color}">
      ${state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-20 h-20 rounded-2xl object-cover border-2 border-white/40 shrink-0">` : `<div class="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-xl font-bold shrink-0">${(p.fullName||'?').charAt(0)}</div>`) : ''}
      <div>
        <h1 class="text-[22px] font-extrabold leading-none">${text(p.fullName)||'Nama Lengkap'}</h1>
        <p class="text-[12px] opacity-90 mt-1 tracking-wide">${text(p.jobTitle)||'Job Title'}</p>
        <div class="flex flex-wrap gap-2 mt-2 text-[10px] opacity-90">
          ${p.email?`<span class="bg-white/15 px-2 py-1 rounded-full">${text(p.email)}</span>`:''}
          ${p.phone?`<span class="bg-white/15 px-2 py-1 rounded-full">${text(p.phone)}</span>`:''}
          ${p.location?`<span class="bg-white/15 px-2 py-1 rounded-full">${text(p.location)}</span>`:''}
        </div>
      </div>
    </div>
    <div class="p-6 sm:p-7">
      <div class="grid sm:grid-cols-3 gap-6">
        <div class="sm:col-span-2">
          <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">ABOUT ME</h2><p class="text-[11.5px] leading-6 mt-2 text-slate-600">${text(p.about)||'-'}</p>
          ${state.noExperience ? '' : `<h2 class="text-[11px] font-extrabold tracking-[0.16em] mt-6" style="color:${state.color}">EXPERIENCE</h2><div class="mt-3 space-y-3">${state.experiences.map(e=>`<div class="border-l-2 pl-3" style="border-color:${state.color}"><div class="font-semibold text-[12px]">${text(e.position)} @ ${text(e.company)}</div><div class="text-[10px] text-slate-500">${text(e.start)} – ${text(e.end)} • ${text(e.location)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div>`}
          <h2 class="text-[11px] font-extrabold tracking-[0.16em] mt-6" style="color:${state.color}">PROJECTS</h2>
          <div class="mt-3 space-y-3">${state.projects.map(pr=>`<div class="rounded-xl p-3 border" style="border-color:${state.color}20; background:${state.color}08"><div class="font-semibold text-[12px]">${text(pr.name)}</div><div class="text-[11px] mt-1">${text(pr.desc)}</div><div class="text-[10px] mt-1 font-medium" style="color:${state.color}">${text(pr.tech)}</div></div>`).join('')||'<span class="text-[11px]">-</span>'}</div>
        </div>
        <div class="space-y-6">
          <div>
            <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">CONTACT</h2>
            <div class="text-[11px] mt-2 space-y-1 text-slate-600">
              ${p.website?`<div>🌐 ${text(p.website)}</div>`:''}
              ${p.linkedin?`<div>🔗 ${text(p.linkedin)}</div>`:''}
              ${p.github?`<div>💻 ${text(p.github)}</div>`:''}
            </div>
          </div>
          <div>
            <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">SKILLS</h2>
            <div class="flex flex-wrap gap-1.5 mt-2">${state.skills.map(s=>`<span class="px-2.5 py-1 rounded-full text-[11px] text-white" style="background:${state.color}">${text(s.name)}</span>`).join('')}</div>
          </div>
          <div>
            <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">EDUCATION</h2>
            <div class="mt-2 space-y-3">${state.educations.map(e=>`<div class="text-[11px]"><div class="font-semibold">${text(e.school)}</div><div class="text-slate-500">${text(e.major)}</div><div class="text-slate-500">${text(e.start)} — ${text(e.end)}</div></div>`).join('')}</div>
          </div>
          <div>
            <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">CERTIFICATES</h2>
            <div class="mt-2 space-y-2 text-[11px]">${state.certificates.map(c=>`<div><span class="font-semibold">${text(c.name)}</span><br><span class="text-slate-500">${text(c.issuer)} • ${text(c.year)}</span></div>`).join('')}</div>
          </div>
          <div>
            <h2 class="text-[11px] font-extrabold tracking-[0.16em]" style="color:${state.color}">LANGUAGES</h2>
            <div class="mt-2 text-[11px] space-y-1">${state.languages.map(l=>`<div>${text(l.name)} — ${text(l.level)}</div>`).join('')}</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function updateTemplateUI(){
  document.querySelectorAll('.template-btn').forEach(b=>{
    b.classList.toggle('border-primary', b.dataset.template===state.template);
    b.classList.toggle('border-border', b.dataset.template!==state.template);
    b.classList.toggle('ring-2', b.dataset.template===state.template);
    b.classList.toggle('ring-primary/20', b.dataset.template===state.template);
  });
  document.querySelectorAll('.color-btn').forEach(b=>{
    b.style.outline = b.dataset.color===state.color ? '2px solid '+state.color : 'none';
    b.style.outlineOffset='2px';
  });
}

// Event wiring
function bindEvents(){
  // personal
  ['fullName','jobTitle','email','phone','location','website','linkedin','github','about'].forEach(id=>{
    document.getElementById(id).addEventListener('input', e=>{
      state.personal[id]=e.target.value; saveState(); renderPreview();
    });
  });
  document.getElementById('font-select').addEventListener('change', e=>{state.font=e.target.value; saveState(); renderPreview();});
  document.getElementById('layout-select').addEventListener('change', e=>{state.layout=e.target.value; saveState(); renderPreview();});
  document.getElementById('show-photo').addEventListener('change', e=>{state.showPhoto=e.target.checked; saveState(); renderPreview();});
  document.getElementById('skill-bars').addEventListener('change', e=>{state.skillBars=e.target.checked; saveState(); renderPreview();});
  document.getElementById('no-exp').addEventListener('change', e=>{state.noExperience=e.target.checked; saveState(); renderForms(); renderPreview();});
  document.getElementById('photo-input').addEventListener('change', e=>{
    const f=e.target.files[0]; if(!f) return;
    if(f.size>2*1024*1024){ alert('Maks 2MB'); return;}
    const r=new FileReader(); r.onload=()=>{state.personal.photo=r.result; saveState(); renderPreview();}; r.readAsDataURL(f);
  });
  // template
  document.querySelectorAll('.template-btn').forEach(b=> b.addEventListener('click', ()=>{state.template=b.dataset.template; saveState(); renderForms(); renderPreview();}));
  document.querySelectorAll('.color-btn').forEach(b=> b.addEventListener('click', ()=>{state.color=b.dataset.color; document.getElementById('custom-color').value=state.color; saveState(); renderPreview(); updateTemplateUI();}));
  document.getElementById('custom-color').addEventListener('input', e=>{state.color=e.target.value; saveState(); renderPreview(); updateTemplateUI();});

  // delegated inputs
  document.addEventListener('input', e=>{
    const t=e.target; if(!t.dataset.t) return;
    const idx=parseInt(t.dataset.i), key=t.dataset.k, type=t.dataset.t;
    const arr = mapType(type);
    if(!arr[idx]) return;
    arr[idx][key] = t.type==='range' ? parseInt(t.value) : t.value;
    if(t.type==='range') t.nextElementSibling.textContent = t.value + '%';
    saveState(); renderPreview();
  });
  document.addEventListener('change', e=>{
    const t=e.target; if(!t.dataset.t) return;
    const idx=parseInt(t.dataset.i), key=t.dataset.k, type=t.dataset.t;
    const arr = mapType(type);
    if(type==='language' && key==='level'){ arr[idx][key]=t.value; saveState(); renderPreview();}
  });
  document.addEventListener('click', e=>{
    const del=e.target.closest('[data-del]');
    if(del){
      const type=del.dataset.del, i=parseInt(del.dataset.i);
      const arr=mapType(type); arr.splice(i,1); saveState(); renderForms(); renderPreview();
    }
    const add=e.target.closest('[data-add]');
    if(add){ handleAdd(add.dataset.add); }
  });

  document.getElementById('btn-download').addEventListener('click', doDownload);
  const mob=document.getElementById('btn-download-mobile'); if(mob) mob.addEventListener('click', doDownload);
  document.getElementById('btn-print').addEventListener('click', ()=>window.print());
  document.getElementById('btn-reset').addEventListener('click', ()=>{
    if(confirm('Reset semua data?')){ localStorage.removeItem(LS_KEY); state=JSON.parse(JSON.stringify(defaultData)); saveState(); renderForms(); renderPreview();}
  });
  document.getElementById('btn-save').addEventListener('click', ()=>{saveState(); alert('Tersimpan ✓');});
  document.getElementById('btn-load-sample').addEventListener('click', ()=>{
    state=JSON.parse(JSON.stringify(defaultData)); saveState(); renderForms(); renderPreview();
  });
  document.getElementById('ai-improve').addEventListener('click', ()=>{
    const cur=state.personal.about||'';
    if(!cur.trim()){ alert('Isi About Me terlebih dahulu.'); return;}
    // local "AI" improve: capitalize, trim, add professional suffix if short
    let improved = cur.trim();
    // simple polish: ensure starts capital, ends with period
    improved = improved.charAt(0).toUpperCase() + improved.slice(1);
    if(!/[.!?]$/.test(improved)) improved+='.';
    // replace "saya" informal tweaks
    improved = improved.replace(/\bsaya\b/gi,'Saya').replace(/\bgw\b/gi,'saya').replace(/\bsuka\b/gi,'memiliki ketertarikan pada');
    // inject professional flavor if very short
    if(improved.split(' ').length < 15){
      improved += ' Berkomitmen untuk terus belajar, bekerja secara kolaboratif, dan memberikan kontribusi terbaik.';
    }
    state.personal.about = improved;
    document.getElementById('about').value = improved;
    saveState(); renderPreview();
  });
}

function mapType(t){
  if(t==='education') return state.educations;
  if(t==='skill') return state.skills;
  if(t==='experience') return state.experiences;
  if(t==='project') return state.projects;
  if(t==='certificate') return state.certificates;
  if(t==='language') return state.languages;
}
function handleAdd(type){
  if(type==='education') state.educations.push({school:'',major:'',start:'',end:'',desc:''});
  if(type==='skill') state.skills.push({name:'',level:70});
  if(type==='experience') state.experiences.push({position:'',company:'',location:'',start:'',end:'',desc:''});
  if(type==='project') state.projects.push({name:'',desc:'',tech:'',url:'',github:''});
  if(type==='certificate') state.certificates.push({name:'',issuer:'',year:'',url:''});
  if(type==='language') state.languages.push({name:'',level:'Intermediate'});
  saveState(); renderForms(); renderPreview();
}

function doDownload(){
  const name=(state.personal.fullName||'CV').trim().replace(/\s+/g,'_') + '_CV.pdf';
  const el=document.getElementById('cv-preview');
  const opt={
    margin:0,
    filename:name,
    image:{type:'jpeg', quality:0.98},
    html2canvas:{scale:2, useCORS:true, backgroundColor:'#ffffff'},
    jsPDF:{unit:'mm', format:'a4', orientation:'portrait'},
    pagebreak:{mode:['css','legacy']}
  };
  // use html2pdf if available else print
  if(window.html2pdf){
    window.html2pdf().set(opt).from(el).save();
  } else {
    window.print();
  }
}

// init
renderForms();
renderPreview();
bindEvents();
// auto-save debounce also handled per input via saveState
