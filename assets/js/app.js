const LS_KEY = 'cvforge_v1';
const defaultData = {
  template:'modern',
  color:'#0A0A0B',
  font:'Geist',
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
  const ALL_TEMPLATES = ['modern','minimal','creative','executive','swiss','professional','compact','elegant','tech'];
  const params = new URLSearchParams(location.search);
  const t = params.get('template');
  if(t && ALL_TEMPLATES.includes(t)){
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
    const wrap=el('div','border border-line bg-[#FFFBF5] p-3 space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between items-center"><span class="mono text-[10px] tracking-[0.08em] text-stone">#${i+1} — EDUCATION</span><button data-del="education" data-i="${i}" class="mono text-[10px] text-red-600 hover:underline">HAPUS</button></div>
      <input data-k="school" data-i="${i}" data-t="education" class="form-input" placeholder="School / University" value="${esc(edu.school)}">
      <input data-k="major" data-i="${i}" data-t="education" class="form-input" placeholder="Major" value="${esc(edu.major)}">
      <div class="grid grid-cols-2 gap-2"><input data-k="start" data-i="${i}" data-t="education" class="form-input" placeholder="Start Year" value="${esc(edu.start)}"><input data-k="end" data-i="${i}" data-t="education" class="form-input" placeholder="End Year" value="${esc(edu.end)}"></div>
      <input data-k="desc" data-i="${i}" data-t="education" class="form-input" placeholder="Description" value="${esc(edu.desc)}">
    `;
    c.appendChild(wrap);
  });
  if(state.educations.length===0) c.innerHTML='<p class="mono text-[11px] text-stone text-center py-2">Belum ada pendidikan — klik + TAMBAH.</p>';
}
function renderSkills(){
  const c=document.getElementById('skill-list'); c.innerHTML='';
  state.skills.forEach((s,i)=>{
    const wrap=el('div','flex gap-2 items-center border border-line bg-[#FFFBF5] p-2');
    wrap.innerHTML=`
      <input data-k="name" data-i="${i}" data-t="skill" class="form-input flex-1" placeholder="Skill" value="${esc(s.name)}">
      <input data-k="level" data-i="${i}" data-t="skill" type="range" min="0" max="100" value="${s.level}" class="range w-20">
      <span class="mono text-[11px] w-8">${s.level}%</span>
      <button data-del="skill" data-i="${i}" class="text-red-600 text-sm px-1">×</button>
    `;
    c.appendChild(wrap);
  });
}
function renderExperiences(){
  const c=document.getElementById('experience-list'); c.innerHTML='';
  if(state.noExperience){ c.innerHTML='<p class="mono text-[11px] text-amber-800 bg-amber-50 border border-amber-200 p-3">Mode Student aktif — Experience disembunyikan di preview. Fokus ke Project & Sertifikat.</p>'; return; }
  state.experiences.forEach((e,i)=>{
    const wrap=el('div','border border-line bg-[#FFFBF5] p-3 space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="mono text-[10px] tracking-[0.08em] text-stone">#${i+1}</span><button data-del="experience" data-i="${i}" class="mono text-[10px] text-red-600">HAPUS</button></div>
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
    const wrap=el('div','border border-line bg-[#FFFBF5] p-3 space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="mono text-[10px] tracking-[0.08em] text-stone">#${i+1}</span><button data-del="project" data-i="${i}" class="mono text-[10px] text-red-600">HAPUS</button></div>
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
    const wrap=el('div','border border-line bg-[#FFFBF5] p-3 space-y-2');
    wrap.innerHTML=`
      <div class="flex justify-between"><span class="mono text-[10px] tracking-[0.08em] text-stone">#${i+1}</span><button data-del="certificate" data-i="${i}" class="mono text-[10px] text-red-600">HAPUS</button></div>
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
    const wrap=el('div','flex gap-2 items-center border border-line bg-[#FFFBF5] p-2');
    wrap.innerHTML=`
      <input data-k="name" data-i="${i}" data-t="language" class="form-input flex-1" placeholder="Language" value="${esc(l.name)}">
      <select data-k="level" data-i="${i}" data-t="language" class="form-input w-28 mono text-[12px]">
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
const TEMPLATE_META = {
  modern: {label:'Modern', desc:'Dua kolom tegas'},
  minimal: {label:'Minimal ATS', desc:'Clean & aman ATS'},
  creative: {label:'Creative', desc:'Header warna'},
  executive: {label:'Executive', desc:'Corporate premium'},
  swiss: {label:'Swiss Grid', desc:'Geometric bold'},
  professional: {label:'Professional', desc:'Sidebar terang'},
  compact: {label:'Compact', desc:'Padat 1 halaman'},
  elegant: {label:'Elegant', desc:'Serif mewah'},
  tech: {label:'Tech', desc:'Developer dark'}
};
function renderPreview(){
  const root=document.getElementById('cv-preview');
  root.style.fontFamily = state.font + ", Inter, sans-serif";
  root.style.setProperty('--primary', state.color);
  const map = {
    modern: templateModern,
    minimal: templateMinimal,
    creative: templateCreative,
    executive: templateExecutive,
    swiss: templateSwiss,
    professional: templateProfessional,
    compact: templateCompact,
    elegant: templateElegant,
    tech: templateTech
  };
  const fn = map[state.template] || templateModern;
  root.innerHTML = fn();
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

/* ========== NEW TEMPLATES ========== */
function templateExecutive(){
  const p=state.personal;
  const photo = state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-[72px] h-[72px] rounded-full object-cover border-2 border-white shadow">` : `<div class="w-[72px] h-[72px] rounded-full bg-[#0F172A] text-white flex items-center justify-center font-bold text-lg">${(p.fullName||'?')[0]}</div>`) : '';
  const skills = state.skills.map(s=> state.skillBars ? `<div class="flex items-center gap-2 text-[11px]"><span class="w-20 truncate">${text(s.name)}</span><div class="flex-1 h-1.5 bg-slate-200 rounded-full"><div class="h-1.5 rounded-full" style="width:${s.level}%;background:${state.color}"></div></div></div>` : `<span class="px-2 py-0.5 border rounded-full text-[10px]">${text(s.name)}</span>` ).join(state.skillBars?'':' ');
  return `<div class="bg-white text-slate-800">
    <div class="h-2" style="background:${state.color}"></div>
    <div class="p-7 sm:p-8">
      <div class="flex gap-5 items-start border-b pb-6" style="border-color:#e2e8f0">
        ${photo}
        <div class="flex-1">
          <h1 class="text-[24px] font-extrabold tracking-tight leading-none">${text(p.fullName)||'Nama Lengkap'}</h1>
          <p class="text-[11px] tracking-[0.18em] font-bold mt-1" style="color:${state.color}">${text(p.jobTitle)||'Job Title'}</p>
          <div class="flex flex-wrap gap-2 mt-3 text-[10px] text-slate-600">${p.email?`<span>✉ ${text(p.email)}</span>`:''}${p.phone?`<span>• ${text(p.phone)}</span>`:''}${p.location?`<span>• ${text(p.location)}</span>`:''}${p.website?`<span>• ${text(p.website)}</span>`:''}${p.linkedin?`<span>• ${text(p.linkedin)}</span>`:''}${p.github?`<span>• ${text(p.github)}</span>`:''}</div>
        </div>
      </div>
      <div class="grid sm:grid-cols-[1fr_220px] gap-7 mt-6">
        <div>
          <h2 class="text-[10px] font-extrabold tracking-[0.2em] pb-1 border-b-2 inline-block pr-6" style="color:${state.color};border-color:${state.color}">ABOUT</h2>
          <p class="text-[11.5px] leading-6 mt-2 text-slate-600">${text(p.about)||'-'}</p>
          ${state.noExperience?'':`<h2 class="text-[10px] font-extrabold tracking-[0.2em] pb-1 border-b-2 inline-block pr-6 mt-6" style="color:${state.color};border-color:${state.color}">EXPERIENCE</h2><div class="mt-3 space-y-3">${state.experiences.map(e=>`<div class="flex gap-3"><div class="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style="background:${state.color}"></div><div><div class="font-bold text-[12px]">${text(e.position)} <span class="font-normal text-slate-500">· ${text(e.company)}</span></div><div class="text-[10px] text-slate-500">${text(e.start)} – ${text(e.end)} • ${text(e.location)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div></div>`).join('')}</div>`}
          <h2 class="text-[10px] font-extrabold tracking-[0.2em] pb-1 border-b-2 inline-block pr-6 mt-6" style="color:${state.color};border-color:${state.color}">PROJECTS</h2>
          <div class="mt-3 space-y-2">${state.projects.map(pr=>`<div class="p-3 bg-slate-50 rounded-xl border"><div class="font-bold text-[12px]">${text(pr.name)}</div><div class="text-[11px] mt-1 text-slate-600">${text(pr.desc)}</div><div class="text-[10px] mt-1" style="color:${state.color}">${text(pr.tech)}</div></div>`).join('')||'<span class="text-[11px]">-</span>'}</div>
        </div>
        <div class="space-y-5">
          <div><h2 class="text-[10px] font-extrabold tracking-[0.2em]" style="color:${state.color}">EDUCATION</h2><div class="mt-2 space-y-3">${state.educations.map(e=>`<div><div class="font-bold text-[11px]">${text(e.school)}</div><div class="text-[10px] text-slate-500">${text(e.major)}</div><div class="text-[10px] text-slate-500">${text(e.start)} — ${text(e.end)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div></div>
          <div><h2 class="text-[10px] font-extrabold tracking-[0.2em]" style="color:${state.color}">SKILLS</h2><div class="mt-2 ${state.skillBars?'space-y-2':'flex flex-wrap gap-1'}">${skills}</div></div>
          <div><h2 class="text-[10px] font-extrabold tracking-[0.2em]" style="color:${state.color}">CERTIFICATES</h2><div class="mt-2 space-y-2 text-[11px]">${state.certificates.map(c=>`<div><span class="font-semibold">${text(c.name)}</span><div class="text-[10px] text-slate-500">${text(c.issuer)} • ${text(c.year)}</div></div>`).join('')}</div></div>
          <div><h2 class="text-[10px] font-extrabold tracking-[0.2em]" style="color:${state.color}">LANGUAGES</h2><div class="mt-2 text-[11px] space-y-1">${state.languages.map(l=>`<div class="flex justify-between"><span>${text(l.name)}</span><span class="text-slate-500">${text(l.level)}</span></div>`).join('')}</div></div>
        </div>
      </div>
    </div>
  </div>`;
}

function templateSwiss(){
  const p=state.personal;
  return `<div class="bg-white text-slate-900">
    <div class="grid grid-cols-[56px_1fr] gap-0">
      <div class="flex flex-col items-center py-6 gap-3" style="background:${state.color}">
        <div class="w-8 h-8 bg-white text-slate-900 flex items-center justify-center font-black text-xs -rotate-90 tracking-widest" style="writing-mode:vertical-lr">CVFORGE</div>
        ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-10 h-10 rounded object-cover border border-white/30">` : `<div class="w-10 h-10 bg-white/20 flex items-center justify-center text-white font-bold">${(p.fullName||'?')[0]}</div>`}
      </div>
      <div class="p-6 sm:p-7">
        <div class="flex justify-between items-start gap-4">
          <div><h1 class="text-[28px] font-black leading-none tracking-tight uppercase">${text(p.fullName)||'Nama Lengkap'}</h1><p class="text-[12px] font-bold mt-1 tracking-widest" style="color:${state.color}">${text(p.jobTitle)||'Job Title'}</p></div>
          <div class="text-right text-[10px] leading-4 text-slate-500 hidden sm:block">${p.email?`<div>${text(p.email)}</div>`:''}${p.phone?`<div>${text(p.phone)}</div>`:''}${p.location?`<div>${text(p.location)}</div>`:''}</div>
        </div>
        <div class="grid grid-cols-3 gap-2 mt-4 text-[10px] sm:hidden text-slate-500"><span>${text(p.email)}</span><span>${text(p.phone)}</span><span>${text(p.location)}</span></div>
        <div class="h-1 mt-4" style="background:${state.color}"></div>
        <div class="grid sm:grid-cols-2 gap-6 mt-5">
          <div>
            <div class="text-[10px] font-black tracking-[0.2em] px-2 py-1 inline-block text-white" style="background:${state.color}">ABOUT</div>
            <p class="text-[11px] leading-5 mt-2">${text(p.about)||'-'}</p>
            <div class="text-[10px] font-black tracking-[0.2em] px-2 py-1 inline-block text-white mt-5" style="background:#0F172A">EXPERIENCE</div>
            ${state.noExperience?'<div class="text-[11px] mt-2 text-slate-500">Student — fokus Project</div>':`<div class="mt-2 space-y-3">${state.experiences.map(e=>`<div class="border-l-2 pl-3" style="border-color:${state.color}"><div class="font-black text-[11px] uppercase">${text(e.position)}</div><div class="text-[10px] font-bold" style="color:${state.color}">${text(e.company)} • ${text(e.start)} – ${text(e.end)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div>`}
          </div>
          <div class="space-y-5">
            <div><div class="text-[10px] font-black tracking-[0.2em] border-b-2 pb-1" style="border-color:${state.color}">EDUCATION</div><div class="mt-2 space-y-2">${state.educations.map(e=>`<div class="bg-slate-50 p-2.5 rounded"><div class="font-black text-[11px]">${text(e.school)}</div><div class="text-[10px]">${text(e.major)} • ${text(e.start)}–${text(e.end)}</div></div>`).join('')}</div></div>
            <div><div class="text-[10px] font-black tracking-[0.2em] border-b-2 pb-1" style="border-color:${state.color}">SKILLS</div><div class="mt-2 flex flex-wrap gap-1">${state.skills.map(s=>`<span class="text-[10px] font-bold border px-2 py-1" style="border-color:${state.color}; color:${state.color}">${text(s.name)}</span>`).join('')}</div></div>
            <div><div class="text-[10px] font-black tracking-[0.2em] border-b-2 pb-1" style="border-color:${state.color}">PROJECTS</div><div class="mt-2 space-y-2">${state.projects.map(pr=>`<div class="text-[11px]"><span class="font-black">${text(pr.name)}</span> — ${text(pr.desc)}<div class="text-[10px] font-bold" style="color:${state.color}">${text(pr.tech)}</div></div>`).join('')}</div></div>
            <div><div class="text-[10px] font-black tracking-[0.2em] border-b-2 pb-1" style="border-color:${state.color}">CERTS & LANG</div><div class="mt-2 text-[11px] space-y-1">${state.certificates.map(c=>`<div>▸ ${text(c.name)} (${text(c.year)})</div>`).join('')}${state.languages.map(l=>`<div>▸ ${text(l.name)} — ${text(l.level)}</div>`).join('')}</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function templateProfessional(){
  const p=state.personal;
  const photo = state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-20 h-20 rounded-xl object-cover border shadow-sm">` : `<div class="w-20 h-20 rounded-xl flex items-center justify-center font-bold text-white" style="background:${state.color}">${(p.fullName||'?')[0]}</div>`) : '';
  return `<div class="bg-white text-slate-800">
    <div class="grid" style="grid-template-columns:230px 1fr">
      <div class="p-6" style="background:#f1f5f9; border-right:1px solid #e2e8f0">
        <div class="flex flex-col items-center text-center">
          ${photo}
          <h2 class="font-extrabold text-[14px] mt-3 leading-tight">${text(p.fullName)||'Nama Lengkap'}</h2>
          <p class="text-[11px] font-semibold mt-1" style="color:${state.color}">${text(p.jobTitle)||'Job Title'}</p>
        </div>
        <div class="mt-6 space-y-2 text-[11px]">
          ${p.email?`<div class="flex gap-2"><span>✉</span><span class="break-all">${text(p.email)}</span></div>`:''}
          ${p.phone?`<div class="flex gap-2"><span>☎</span><span>${text(p.phone)}</span></div>`:''}
          ${p.location?`<div class="flex gap-2"><span>📍</span><span>${text(p.location)}</span></div>`:''}
          ${p.website?`<div class="flex gap-2"><span>🌐</span><span>${text(p.website)}</span></div>`:''}
          ${p.linkedin?`<div class="flex gap-2"><span>in</span><span class="break-all">${text(p.linkedin)}</span></div>`:''}
          ${p.github?`<div class="flex gap-2"><span>gh</span><span class="break-all">${text(p.github)}</span></div>`:''}
        </div>
        <div class="mt-6"><h3 class="text-[10px] font-extrabold tracking-[0.16em] pb-1 border-b" style="color:${state.color};border-color:${state.color}40">SKILLS</h3><div class="mt-2 space-y-1.5">${state.skills.map(s=>`<div class="text-[11px] flex justify-between"><span>${text(s.name)}</span><span class="text-[10px] px-1.5 py-0.5 rounded text-white" style="background:${state.color}">${s.level}%</span></div>`).join('')}</div></div>
        <div class="mt-6"><h3 class="text-[10px] font-extrabold tracking-[0.16em] pb-1 border-b" style="color:${state.color};border-color:${state.color}40">LANGUAGES</h3><div class="mt-2 text-[11px] space-y-1">${state.languages.map(l=>`<div class="flex justify-between"><span>${text(l.name)}</span><span class="text-slate-500">${text(l.level)}</span></div>`).join('')}</div></div>
        <div class="mt-6"><h3 class="text-[10px] font-extrabold tracking-[0.16em] pb-1 border-b" style="color:${state.color};border-color:${state.color}40">CERTIFICATES</h3><div class="mt-2 text-[11px] space-y-2">${state.certificates.map(c=>`<div><div class="font-semibold">${text(c.name)}</div><div class="text-[10px] text-slate-500">${text(c.issuer)} • ${text(c.year)}</div></div>`).join('')}</div></div>
      </div>
      <div class="p-6 sm:p-7">
        <div>
          <h2 class="text-[11px] font-extrabold tracking-[0.16em] flex items-center gap-2" style="color:${state.color}"><span class="w-8 h-0.5" style="background:${state.color}"></span> PROFIL</h2>
          <p class="text-[11.5px] leading-6 mt-2 text-slate-600">${text(p.about)||'-'}</p>
        </div>
        <div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] flex items-center gap-2" style="color:${state.color}"><span class="w-8 h-0.5" style="background:${state.color}"></span> EDUCATION</h2><div class="mt-3 space-y-3">${state.educations.map(e=>`<div class="flex gap-3"><div class="text-[10px] font-bold px-2 py-1 rounded h-fit text-white" style="background:${state.color}">${text(e.start)}–${text(e.end)}</div><div><div class="font-bold text-[12px]">${text(e.school)}</div><div class="text-[11px] text-slate-500">${text(e.major)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div></div>`).join('')}</div></div>
        ${state.noExperience?'':`<div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] flex items-center gap-2" style="color:${state.color}"><span class="w-8 h-0.5" style="background:${state.color}"></span> EXPERIENCE</h2><div class="mt-3 space-y-3">${state.experiences.map(e=>`<div><div class="font-bold text-[12px]">${text(e.position)} — <span class="font-normal" style="color:${state.color}">${text(e.company)}</span></div><div class="text-[10px] text-slate-500">${text(e.location)} • ${text(e.start)} – ${text(e.end)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="mt-6"><h2 class="text-[11px] font-extrabold tracking-[0.16em] flex items-center gap-2" style="color:${state.color}"><span class="w-8 h-0.5" style="background:${state.color}"></span> PROJECTS</h2><div class="mt-3 grid gap-3">${state.projects.map(pr=>`<div class="border rounded-xl p-3 flex gap-3"><div class="w-1 rounded-full shrink-0" style="background:${state.color}"></div><div><div class="font-bold text-[12px]">${text(pr.name)}</div><div class="text-[11px] text-slate-600">${text(pr.desc)}</div><div class="text-[10px] mt-1 font-medium" style="color:${state.color}">${text(pr.tech)}</div></div></div>`).join('')}</div></div>
      </div>
    </div>
  </div>`;
}

function templateCompact(){
  const p=state.personal;
  return `<div class="p-6 sm:p-7 bg-white text-slate-800 text-[11px] leading-5">
    <div class="flex justify-between gap-4 border-b-2 pb-4" style="border-color:${state.color}">
      <div>
        <h1 class="text-[20px] font-black leading-none">${text(p.fullName)||'Nama Lengkap'} <span class="font-normal text-[11px] ml-2" style="color:${state.color}">${text(p.jobTitle)||'Job Title'}</span></h1>
        <div class="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[10px] text-slate-500">${p.email?`<span>${text(p.email)}</span>`:''}${p.phone?`<span>• ${text(p.phone)}</span>`:''}${p.location?`<span>• ${text(p.location)}</span>`:''}${p.website?`<span>• ${text(p.website)}</span>`:''}${p.linkedin?`<span>• ${text(p.linkedin)}</span>`:''}</div>
      </div>
      ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-14 h-14 rounded object-cover border shrink-0">` : ''}
    </div>
    <div class="grid sm:grid-cols-2 gap-4 mt-4">
      <div class="sm:col-span-2"><span class="font-black text-[10px] tracking-[0.16em] px-2 py-1 text-white" style="background:${state.color}">ABOUT</span><span class="ml-2">${text(p.about)||'-'}</span></div>
      <div>
        <h2 class="font-black text-[10px] tracking-[0.16em] border-b pb-1" style="color:${state.color};border-color:${state.color}">EDUCATION</h2>
        <div class="mt-2 space-y-2">${state.educations.map(e=>`<div><span class="font-bold">${text(e.school)}</span> — ${text(e.major)} <span class="text-slate-500">(${text(e.start)}–${text(e.end)})</span><div class="text-slate-600">${text(e.desc)}</div></div>`).join('')}</div>
        <h2 class="font-black text-[10px] tracking-[0.16em] border-b pb-1 mt-4" style="color:${state.color};border-color:${state.color}">SKILLS • LANGUAGES</h2>
        <div class="mt-2">${state.skills.map(s=>`<span class="inline-block border px-1.5 py-0.5 rounded text-[10px] mr-1 mb-1">${text(s.name)}</span>`).join('')}<div class="mt-1 text-slate-500">${state.languages.map(l=>`${text(l.name)} (${text(l.level)})`).join(' • ')}</div></div>
      </div>
      <div>
        ${state.noExperience?'':`<h2 class="font-black text-[10px] tracking-[0.16em] border-b pb-1" style="color:${state.color};border-color:${state.color}">EXPERIENCE</h2><div class="mt-2 space-y-2">${state.experiences.map(e=>`<div><span class="font-bold">${text(e.position)}</span> @ ${text(e.company)} <span class="text-slate-500">• ${text(e.start)}–${text(e.end)}</span><div>${text(e.desc)}</div></div>`).join('')}</div>`}
        <h2 class="font-black text-[10px] tracking-[0.16em] border-b pb-1 ${state.noExperience?'':'mt-4'}" style="color:${state.color};border-color:${state.color}">PROJECTS</h2>
        <div class="mt-2 space-y-2">${state.projects.map(pr=>`<div><span class="font-bold">${text(pr.name)}</span> — ${text(pr.desc)} <span class="font-medium" style="color:${state.color}">[${text(pr.tech)}]</span></div>`).join('')}</div>
        <h2 class="font-black text-[10px] tracking-[0.16em] border-b pb-1 mt-4" style="color:${state.color};border-color:${state.color}">CERTIFICATES</h2>
        <div class="mt-2 space-y-1">${state.certificates.map(c=>`<div>• ${text(c.name)} — ${text(c.issuer)} (${text(c.year)})</div>`).join('')}</div>
      </div>
    </div>
    <div class="mt-4 text-center text-[9px] tracking-widest text-slate-400 border-t pt-2">CVForge • Compact — 1 page optimized</div>
  </div>`;
}

function templateElegant(){
  const p=state.personal;
  return `<div class="bg-white text-slate-800">
    <div class="text-center pt-8 pb-6 px-8" style="border-bottom:1px solid ${state.color}40">
      <div class="text-[10px] tracking-[0.4em] font-semibold" style="color:${state.color}">CURRICULUM VITAE</div>
      <h1 class="text-[30px] font-serif font-light tracking-wide mt-2" style="font-family:'Playfair Display',serif">${text(p.fullName)||'Nama Lengkap'}</h1>
      <div class="w-12 h-0.5 mx-auto mt-3" style="background:${state.color}"></div>
      <p class="text-[11px] tracking-[0.2em] uppercase mt-3 text-slate-500">${text(p.jobTitle)||'Job Title'}</p>
      <div class="flex justify-center gap-3 mt-3 text-[10px] text-slate-500 flex-wrap">${p.email?`<span>${text(p.email)}</span>`:''}${p.phone?`<span>· ${text(p.phone)}</span>`:''}${p.location?`<span>· ${text(p.location)}</span>`:''}${p.website?`<span>· ${text(p.website)}</span>`:''}</div>
      ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-20 h-20 rounded-full object-cover mx-auto mt-4 border-2" style="border-color:${state.color}40">` : ''}
    </div>
    <div class="px-8 py-6">
      <div class="text-center max-w-[520px] mx-auto"><p class="text-[11.5px] leading-6 italic text-slate-600">“${text(p.about)||'-'}”</p></div>
      <div class="grid sm:grid-cols-2 gap-8 mt-8">
        <div>
          ${state.noExperience?'':`<div><h2 class="text-[10px] tracking-[0.24em] font-bold text-center pb-2 border-b" style="color:${state.color};border-color:${state.color}30">EXPERIENCE</h2><div class="mt-3 space-y-4 text-center">${state.experiences.map(e=>`<div><div class="font-serif font-semibold text-[12px]">${text(e.position)}</div><div class="text-[10px] tracking-widest" style="color:${state.color}">${text(e.company)} — ${text(e.start)} to ${text(e.end)}</div><div class="text-[11px] mt-1">${text(e.desc)}</div></div>`).join('')}</div></div>`}
          <div class="${state.noExperience?'':'mt-6'}"><h2 class="text-[10px] tracking-[0.24em] font-bold text-center pb-2 border-b" style="color:${state.color};border-color:${state.color}30">EDUCATION</h2><div class="mt-3 space-y-3 text-center">${state.educations.map(e=>`<div><div class="font-semibold text-[11px]">${text(e.school)}</div><div class="text-[11px] italic text-slate-500">${text(e.major)}</div><div class="text-[10px] tracking-widest" style="color:${state.color}">${text(e.start)} — ${text(e.end)}</div></div>`).join('')}</div></div>
        </div>
        <div>
          <div><h2 class="text-[10px] tracking-[0.24em] font-bold text-center pb-2 border-b" style="color:${state.color};border-color:${state.color}30">EXPERTISE</h2><div class="mt-3 flex flex-wrap justify-center gap-1.5">${state.skills.map(s=>`<span class="w-px h-3 self-center" style="background:${state.color}40"></span><span class="text-[11px] px-1">${text(s.name)}</span>`).join('').replace(/^.*?<span class="w-px/,'<span class="text-[11px] px-1">'+state.skills[0]?.name+'</span><span class="w-px')}</div><div class="flex flex-wrap justify-center gap-1.5 mt-2">${state.skills.map(s=>`<span class="text-[11px]">${text(s.name)}</span>`).join(' • ')}</div></div>
          <div class="mt-6"><h2 class="text-[10px] tracking-[0.24em] font-bold text-center pb-2 border-b" style="color:${state.color};border-color:${state.color}30">PROJECTS</h2><div class="mt-3 space-y-3 text-center">${state.projects.map(pr=>`<div><div class="font-serif font-semibold text-[12px]">${text(pr.name)}</div><div class="text-[10px] tracking-wide" style="color:${state.color}">${text(pr.tech)}</div><div class="text-[11px] mt-1">${text(pr.desc)}</div></div>`).join('')}</div></div>
          <div class="mt-6"><h2 class="text-[10px] tracking-[0.24em] font-bold text-center pb-2 border-b" style="color:${state.color};border-color:${state.color}30">CERTIFICATES & LANGUAGES</h2><div class="mt-3 text-[11px] text-center space-y-1">${state.certificates.map(c=>`<div>${text(c.name)} · ${text(c.issuer)} (${text(c.year)})</div>`).join('')}<div class="pt-2 flex flex-wrap justify-center gap-2 text-[10px] tracking-wide" style="color:${state.color}">${state.languages.map(l=>`<span>${text(l.name)} — ${text(l.level)}</span>`).join(' · ')}</div></div></div>
        </div>
      </div>
    </div>
  </div>`;
}

function templateTech(){
  const p=state.personal;
  return `<div class="bg-[#0B1220] text-slate-200">
    <div class="p-6 sm:p-7 flex gap-5 items-center border-b border-white/10">
      ${state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-16 h-16 rounded-lg object-cover border border-white/20">` : `<div class="w-16 h-16 rounded-lg flex items-center justify-center font-mono font-bold text-lg border border-white/20" style="background:${state.color}20;color:${state.color}">&lt;/&gt;</div>`) : ''}
      <div class="flex-1">
        <div class="font-mono text-[10px] tracking-widest" style="color:${state.color}">~/cv • ${text(p.fullName).toLowerCase().replace(/\s+/g,'-') || 'rayhand'}</div>
        <h1 class="text-[22px] font-bold font-mono leading-none mt-1"><span style="color:${state.color}">&gt;</span> ${text(p.fullName)||'Nama Lengkap'}<span class="animate-pulse">_</span></h1>
        <p class="font-mono text-[11px] mt-1 text-slate-400">// ${text(p.jobTitle)||'Software Engineering Student'}</p>
      </div>
      <div class="hidden sm:block font-mono text-[10px] text-slate-400 text-right leading-4">${p.email?`<div>${text(p.email)}</div>`:''}${p.github?`<div>${text(p.github)}</div>`:''}${p.location?`<div>${text(p.location)}</div>`:''}</div>
    </div>
    <div class="grid sm:grid-cols-[200px_1fr] gap-0">
      <div class="p-5 border-r border-white/10 bg-white/[0.03]">
        <div class="font-mono text-[10px] tracking-widest" style="color:${state.color}">$ cat skills.json</div>
        <div class="mt-2 font-mono text-[11px] leading-5 text-slate-300">${state.skills.map(s=>`<div><span class="text-slate-500">"${text(s.name)}"</span>: <span style="color:${state.color}">${s.level}%</span></div>`).join('')}</div>
        <div class="font-mono text-[10px] tracking-widest mt-5" style="color:${state.color}">$ cat contact.txt</div>
        <div class="mt-2 font-mono text-[10px] leading-5 break-all">${p.phone?`<div>${text(p.phone)}</div>`:''}${p.website?`<div>${text(p.website)}</div>`:''}${p.linkedin?`<div>${text(p.linkedin)}</div>`:''}</div>
        <div class="font-mono text-[10px] tracking-widest mt-5" style="color:${state.color}">$ cat languages</div>
        <div class="mt-2 font-mono text-[11px]">${state.languages.map(l=>`<div>${text(l.name)}: <span class="text-slate-500">${text(l.level)}</span></div>`).join('')}</div>
        <div class="font-mono text-[10px] tracking-widest mt-5" style="color:${state.color}">$ cat education</div>
        <div class="mt-2 space-y-2 font-mono text-[11px]">${state.educations.map(e=>`<div><div class="font-bold">${text(e.school)}</div><div class="text-slate-500">${text(e.major)} • ${text(e.start)}-${text(e.end)}</div></div>`).join('')}</div>
      </div>
      <div class="p-5 sm:p-6">
        <div class="font-mono text-[11px]"><span style="color:${state.color}">/**</span> <span class="text-slate-400">About me</span> <span style="color:${state.color}">*/</span><p class="mt-2 text-[11.5px] leading-6 text-slate-300 border-l-2 pl-3" style="border-color:${state.color}40">${text(p.about)||'-'}</p></div>
        ${state.noExperience?'':`<div class="mt-6"><div class="font-mono text-[10px] tracking-widest flex items-center gap-2" style="color:${state.color}">── EXPERIENCE <span class="flex-1 h-px bg-white/10"></span></div><div class="mt-3 space-y-3">${state.experiences.map(e=>`<div class="border border-white/10 rounded-lg p-3 bg-white/[0.04]"><div class="font-mono font-bold text-[11px]">${text(e.position)} <span class="font-normal" style="color:${state.color}">@ ${text(e.company)}</span></div><div class="font-mono text-[10px] text-slate-500">${text(e.start)} → ${text(e.end)} • ${text(e.location)}</div><div class="text-[11px] mt-1 text-slate-300">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="mt-6"><div class="font-mono text-[10px] tracking-widest flex items-center gap-2" style="color:${state.color}">── PROJECTS <span class="flex-1 h-px bg-white/10"></span></div><div class="mt-3 grid gap-3">${state.projects.map(pr=>`<div class="border border-white/10 rounded-lg p-3 bg-white/[0.04]"><div class="font-mono font-bold text-[12px]" style="color:${state.color}">${text(pr.name)}</div><div class="text-[11px] mt-1 text-slate-300">${text(pr.desc)}</div><div class="font-mono text-[10px] mt-1 text-slate-500">stack: ${text(pr.tech)}</div></div>`).join('')}</div></div>
        <div class="mt-6"><div class="font-mono text-[10px] tracking-widest flex items-center gap-2" style="color:${state.color}">── CERTIFICATES <span class="flex-1 h-px bg-white/10"></span></div><div class="mt-2 font-mono text-[11px] space-y-1">${state.certificates.map(c=>`<div><span style="color:${state.color}">▸</span> ${text(c.name)} — <span class="text-slate-500">${text(c.issuer)} (${text(c.year)})</span></div>`).join('')}</div></div>
      </div>
    </div>
  </div>`;
}

function updateTemplateUI(){
  document.querySelectorAll('.template-btn').forEach(b=>{
    const active = b.dataset.template===state.template;
    b.classList.toggle('border-ink', active);
    b.classList.toggle('bg-[#FFFBF5]', active);
    b.classList.toggle('border-line', !active);
    b.style.boxShadow = active ? 'inset 0 0 0 1px #0A0A0B' : '';
  });
  document.querySelectorAll('.color-btn').forEach(b=>{
    const active = b.dataset.color===state.color;
    b.style.outline = active ? '2px solid #0A0A0B' : 'none';
    b.style.outlineOffset='2px';
    b.style.borderColor = active ? '#0A0A0B' : '#E8E0D5';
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
