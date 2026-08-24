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

/* ---------- helper: tidy primitives ---------- */
function _contactLine(p, sep=' · '){
  const parts=[];
  if(p.email) parts.push(text(p.email));
  if(p.phone) parts.push(text(p.phone));
  if(p.location) parts.push(text(p.location));
  if(p.website) parts.push(text(p.website));
  return parts.join(sep);
}
function _monoLabel(t, color){ return `<div class="mono text-[9.5px] tracking-[0.14em] font-semibold" style="color:${color}">`+t+`</div>`; }
function _sectionHead(title, color){
  return `<div class="flex items-center gap-2.5 mt-[22px] mb-[10px]"><div class="h-[1px] w-[18px]" style="background:${color}"></div><div class="mono text-[9.5px] tracking-[0.14em] font-semibold" style="color:${color}">${title}</div><div class="flex-1 h-[1px] bg-[#ece9e3]"></div></div>`;
}
function _photoCircle(p, size=68){
  if(!state.showPhoto) return '';
  if(p.photo) return `<img src="${p.photo}" class="object-cover border border-white/40 shrink-0" style="width:${size}px;height:${size}px;border-radius:50%">`;
  return `<div class="flex items-center justify-center font-bold text-white shrink-0" style="width:${size}px;height:${size}px;border-radius:50%;background:${state.color};font-size:${Math.round(size*0.36)}px">${(p.fullName||'?').charAt(0).toUpperCase()}</div>`;
}
function _photoSquare(p, size=68, r=10){
  if(!state.showPhoto) return '';
  if(p.photo) return `<img src="${p.photo}" class="object-cover border border-white/30 shrink-0" style="width:${size}px;height:${size}px;border-radius:${r}px">`;
  return `<div class="flex items-center justify-center font-bold text-white shrink-0" style="width:${size}px;height:${size}px;border-radius:${r}px;background:${state.color}">${(p.fullName||'?').charAt(0).toUpperCase()}</div>`;
}

function templateModern(){
  const p=state.personal;
  const c = state.color;
  const skills = state.skills.map(s=>{
    if(state.skillBars){
      return `<div class="py-[4px]"><div class="flex justify-between mono text-[10px] leading-none"><span class="text-[#2a2a2a]">${text(s.name)}</span><span class="text-[#9a9a9a]">${s.level}%</span></div><div class="h-[3px] bg-[#f0ede8] rounded-full mt-[5px] overflow-hidden"><div class="h-full rounded-full" style="width:${s.level}%;background:${c}"></div></div></div>`;
    }
    return `<div class="mono text-[11px] py-[3px] border-b border-white/10 last:border-0 flex gap-2"><span class="opacity-60">·</span><span>${text(s.name)}</span></div>`;
  }).join('');
  const edu = state.educations.map(e=>`<div class="cv-section mb-[14px] last:mb-0"><div class="font-semibold text-[11px] leading-tight text-white">${text(e.school)}</div><div class="mono text-[10px] leading-tight mt-[2px] text-white/70">${text(e.major)} · ${text(e.start)} — ${text(e.end)}</div>${e.desc?`<div class="text-[10.5px] leading-[1.5] mt-[4px] text-white/65">${text(e.desc)}</div>`:''}</div>`).join('') || '<div class="mono text-[10px] text-white/50">—</div>';
  const exp = state.noExperience ? '' : state.experiences.map(e=>`
    <div class="cv-section mb-[16px] last:mb-0">
      <div class="flex justify-between items-baseline gap-3"><div class="font-semibold text-[11.5px] leading-tight">${text(e.position)} <span class="font-normal text-[#6b6b6b]">— ${text(e.company)}</span></div><div class="mono text-[10px] text-[#9a9a9a] whitespace-nowrap">${text(e.start)} – ${text(e.end)}</div></div>
      <div class="mono text-[10px] text-[#9a9a9a] mt-[1px]">${text(e.location)}</div>
      <div class="text-[10.5px] leading-[1.6] mt-[5px] text-[#2a2a2a]">${text(e.desc)}</div>
    </div>`).join('');
  const proj = state.projects.map(pr=>`
    <div class="cv-section mb-[12px] last:mb-0 border border-[#ece9e3] p-[11px] last:mb-0">
      <div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div>
      <div class="text-[10.5px] leading-[1.6] mt-[4px] text-[#2a2a2a]">${text(pr.desc)}</div>
      ${pr.tech?`<div class="mono text-[10px] mt-[5px]"><span class="mono text-[9px] tracking-[0.08em] text-[#9a9a9a]">STACK</span> <span style="color:${c}">${text(pr.tech)}</span></div>`:''}
      ${(pr.url||pr.github)?`<div class="mono text-[9px] mt-[3px] text-[#9a9a9a] flex gap-3">${pr.url?`<span>${text(pr.url)}</span>`:''}${pr.github?`<span>${text(pr.github)}</span>`:''}</div>`:''}
    </div>`).join('');
  const cert = state.certificates.map(x=>`<div class="cv-section py-[5px] border-b border-[#f2efe9] last:border-0"><div class="font-medium text-[11px] leading-tight">${text(x.name)}</div><div class="mono text-[10px] text-[#7a7a7a]">${text(x.issuer)} · ${text(x.year)}</div>${x.url?`<div class="mono text-[9px] text-[#9a9a9a] truncate">${text(x.url)}</div>`:''}</div>`).join('');
  const lang = state.languages.map(l=>`<div class="flex justify-between mono text-[10.5px] py-[3px] border-b border-white/10 last:border-0"><span>${text(l.name)}</span><span class="text-white/60">${text(l.level)}</span></div>`).join('');

  const left = `
    <div class="text-white flex flex-col p-[26px] sm:p-[28px]" style="background:#141414">
      <div class="flex flex-col items-center text-center">
        ${_photoCircle(p,72)}
        <h1 class="serif text-[19px] leading-none tracking-[-0.01em] mt-[14px] font-semibold">${text(p.fullName)||'Nama Lengkap'}</h1>
        <div class="mono text-[10px] tracking-[0.14em] mt-[6px] text-white/60 uppercase">${text(p.jobTitle)||'Job Title'}</div>
        <div class="w-8 h-[1px] bg-white/20 mt-[14px]"></div>
      </div>
      <div class="mt-[18px] space-y-[4px] mono text-[10px] leading-[1.7] text-white/80 text-center break-words">
        ${p.email?`<div>${text(p.email)}</div>`:''}
        ${p.phone?`<div>${text(p.phone)}</div>`:''}
        ${p.location?`<div>${text(p.location)}</div>`:''}
        ${p.website?`<div>${text(p.website)}</div>`:''}
        ${p.linkedin?`<div class="truncate">${text(p.linkedin)}</div>`:''}
        ${p.github?`<div class="truncate">${text(p.github)}</div>`:''}
      </div>
      <div class="mt-[22px]">${_monoLabel('KEAHLIAN','rgba(255,255,255,0.45)')}<div class="mt-[8px]">${skills || '<div class="mono text-[10px] text-white/40">—</div>'}</div></div>
      <div class="mt-[22px]">${_monoLabel('PENDIDIKAN','rgba(255,255,255,0.45)')}<div class="mt-[8px]">${edu}</div></div>
      <div class="mt-[22px]">${_monoLabel('BAHASA','rgba(255,255,255,0.45)')}<div class="mt-[8px]">${lang || ''}</div></div>
    </div>`;

  const right = `
    <div class="bg-white text-[#1a1a1a] p-[26px] sm:p-[28px]">
      <div class="cv-section">
        ${_sectionHead('RINGKASAN', c)}
        <p class="text-[11px] leading-[1.7] text-[#2a2a2a]">${text(p.about)||'Tulis ringkasan 2–3 kalimat yang menjelaskan keahlian dan fokus kamu.'}</p>
      </div>
      ${state.noExperience ? '' : `<div class="cv-section">${_sectionHead('PENGALAMAN', c)}<div class="mt-[8px]">${exp || '<div class="mono text-[10px] text-[#9a9a9a]">Belum ada pengalaman.</div>'}</div></div>`}
      <div class="cv-section">${_sectionHead('PROYEK', c)}<div class="mt-[8px]">${proj || '<div class="mono text-[10px] text-[#9a9a9a]">Belum ada proyek.</div>'}</div></div>
      <div class="cv-section">${_sectionHead('SERTIFIKAT', c)}<div class="mt-[4px]">${cert || '<div class="mono text-[10px] text-[#9a9a9a]">—</div>'}</div></div>
    </div>`;

  if(state.layout==='single'){
    return `<div class="flex flex-col">${left.replace('p-[26px] sm:p-[28px]','p-[24px] sm:p-[26px]')}${right}</div>`;
  }
  return `<div class="grid" style="grid-template-columns:248px 1fr; min-height:297mm">${left}${right}</div>`;
}

function templateMinimal(){
  const p=state.personal;
  const c = state.color;
  const skills = state.skills.map(s=>`<span class="inline-flex items-center gap-1.5 mono text-[10.5px] border border-[#ece9e3] px-[8px] py-[3px] mr-[6px] mb-[6px]">${text(s.name)}</span>`).join('');
  return `
  <div class="bg-white text-[#1a1a1a] p-[32px] sm:p-[36px]">
    <!-- header centered, generous air -->
    <div class="text-center">
      <h1 class="serif text-[28px] leading-none tracking-[-0.02em] font-semibold">${text(p.fullName)||'Nama Lengkap'}</h1>
      <div class="mono text-[10.5px] tracking-[0.16em] mt-[7px] uppercase" style="color:${c}">${text(p.jobTitle)||'Job Title'}</div>
      <div class="mono text-[10px] leading-[1.6] mt-[10px] text-[#6b6b6b] flex flex-wrap justify-center gap-x-[10px] gap-y-1">
        ${p.email?`<span>${text(p.email)}</span>`:''}
        ${p.phone?`<span class="text-[#d6d0c2]">·</span><span>${text(p.phone)}</span>`:''}
        ${p.location?`<span class="text-[#d6d0c2]">·</span><span>${text(p.location)}</span>`:''}
        ${p.website?`<span class="text-[#d6d0c2]">·</span><span>${text(p.website)}</span>`:''}
        ${p.linkedin?`<span class="text-[#d6d0c2]">·</span><span>${text(p.linkedin)}</span>`:''}
        ${p.github?`<span class="text-[#d6d0c2]">·</span><span>${text(p.github)}</span>`:''}
      </div>
      <div class="h-[1px] bg-[#ece9e3] mt-[18px]"></div>
      <div class="h-[2px] w-[28px] mx-auto -mt-[1px]" style="background:${c}"></div>
    </div>
    ${state.showPhoto && p.photo ? `<div class="flex justify-center mt-[18px]"><img src="${p.photo}" class="w-[72px] h-[72px] rounded-full object-cover border border-[#ece9e3]"></div>`:''}
    <div class="cv-section mt-[20px]">
      ${_monoLabel('RINGKASAN', c)}
      <p class="text-[11px] leading-[1.7] mt-[6px] text-[#2a2a2a]">${text(p.about)||'—'}</p>
    </div>
    <div class="grid sm:grid-cols-[1.15fr_0.85fr] gap-[28px] mt-[8px]">
      <div class="cv-section">
        ${_monoLabel('PENDIDIKAN', c)}
        <div class="mt-[10px] space-y-[14px]">${state.educations.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="mono text-[10px] text-[#6b6b6b] mt-[2px]">${text(e.major)} · ${text(e.start)} — ${text(e.end)}</div>${e.desc?`<div class="text-[10.5px] leading-[1.6] mt-[4px] text-[#2a2a2a]">${text(e.desc)}</div>`:''}</div>`).join('')||'<span class="mono text-[10px] text-[#9a9a9a]">—</span>'}</div>
        ${state.noExperience?'':`
        <div class="mt-[18px]">${_monoLabel('PENGALAMAN', c)}<div class="mt-[10px] space-y-[14px]">${state.experiences.map(e=>`<div><div class="flex justify-between gap-2 items-baseline"><span class="font-semibold text-[11px] leading-tight">${text(e.position)}<span class="font-normal text-[#6b6b6b]"> — ${text(e.company)}</span></span><span class="mono text-[10px] text-[#9a9a9a] whitespace-nowrap">${text(e.start)} – ${text(e.end)}</span></div><div class="mono text-[10px] text-[#9a9a9a]">${text(e.location)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
      </div>
      <div class="cv-section">
        ${_monoLabel('KEAHLIAN', c)}
        <div class="mt-[8px] leading-[1.7]">${skills || '<span class="mono text-[10px] text-[#9a9a9a]">—</span>'}</div>
        <div class="mt-[16px]">${_monoLabel('BAHASA', c)}<div class="mt-[8px] space-y-[4px]">${state.languages.map(l=>`<div class="flex justify-between mono text-[10.5px]"><span>${text(l.name)}</span><span class="text-[#6b6b6b]">${text(l.level)}</span></div>`).join('')}</div></div>
        <div class="mt-[16px]">${_monoLabel('SERTIFIKAT', c)}<div class="mt-[8px] space-y-[6px]">${state.certificates.map(x=>`<div class="text-[11px] leading-tight"><span class="font-medium">${text(x.name)}</span><div class="mono text-[10px] text-[#6b6b6b]">${text(x.issuer)} · ${text(x.year)}</div></div>`).join('')||'<span class="mono text-[10px]">—</span>'}</div></div>
      </div>
    </div>
    <div class="cv-section mt-[18px]">
      ${_monoLabel('PROYEK', c)}
      <div class="mt-[10px] grid sm:grid-cols-2 gap-[10px]">${state.projects.map(pr=>`<div class="border border-[#ece9e3] p-[10px]"><div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px] text-[#2a2a2a]">${text(pr.desc)}</div>${pr.tech?`<div class="mono text-[9.5px] mt-[6px] tracking-[0.04em] text-[#6b6b6b]">${text(pr.tech)}</div>`:''}</div>`).join('')||'<span class="mono text-[10px]">—</span>'}</div>
    </div>
  </div>`;
}

function templateCreative(){
  const p=state.personal;
  const c = state.color;
  return `
  <div class="bg-white text-[#1a1a1a] overflow-hidden">
    <div class="px-[28px] sm:px-[32px] pt-[22px] pb-[18px] text-white flex gap-[18px] items-center" style="background:${c}">
      ${_photoSquare(p,64,12)}
      <div class="min-w-0">
        <h1 class="serif text-[22px] leading-none tracking-[-0.01em] font-semibold truncate">${text(p.fullName)||'Nama Lengkap'}</h1>
        <div class="mono text-[10.5px] tracking-[0.08em] mt-[4px] text-white/85 uppercase">${text(p.jobTitle)||'Job Title'}</div>
        <div class="mono text-[10px] mt-[8px] flex flex-wrap gap-1.5">
          ${p.email?`<span class="bg-white/15 border border-white/15 px-[7px] py-[2px] rounded-full">${text(p.email)}</span>`:''}
          ${p.phone?`<span class="bg-white/15 border border-white/15 px-[7px] py-[2px] rounded-full">${text(p.phone)}</span>`:''}
          ${p.location?`<span class="bg-white/15 border border-white/15 px-[7px] py-[2px] rounded-full">${text(p.location)}</span>`:''}
        </div>
      </div>
    </div>
    <div class="p-[26px] sm:p-[28px]">
      <div class="grid sm:grid-cols-[1.65fr_0.9fr] gap-[24px]">
        <div>
          <div class="cv-section">${_monoLabel('RINGKASAN', c)}<p class="text-[11px] leading-[1.7] mt-[6px] text-[#2a2a2a]">${text(p.about)||'—'}</p></div>
          ${state.noExperience ? '' : `<div class="cv-section">${_monoLabel('PENGALAMAN', c)}<div class="mt-[8px] space-y-[12px]">${state.experiences.map(e=>`<div class="border-l-[2px] pl-[10px]" style="border-color:${c}"><div class="font-semibold text-[11px] leading-tight">${text(e.position)} <span class="font-normal text-[#6b6b6b]">@ ${text(e.company)}</span></div><div class="mono text-[10px] text-[#6b6b6b]">${text(e.start)} – ${text(e.end)} · ${text(e.location)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
          <div class="cv-section">${_monoLabel('PROYEK', c)}<div class="mt-[8px] space-y-[10px]">${state.projects.map(pr=>`<div class="border border-[#ece9e3] p-[11px]"><div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(pr.desc)}</div>${pr.tech?`<div class="mono text-[9.5px] mt-[5px] font-medium" style="color:${c}">${text(pr.tech)}</div>`:''}</div>`).join('')||'<span class="mono text-[10px] text-[#9a9a9a]">—</span>'}</div></div>
        </div>
        <div class="space-y-[18px]">
          <div class="cv-section bg-[#fcfaf7] border border-[#ece9e3] p-[12px]">
            ${_monoLabel('KONTAK', c)}
            <div class="mono text-[10.5px] mt-[6px] space-y-[3px] text-[#2a2a2a] break-words">
              ${p.website?`<div>${text(p.website)}</div>`:''}
              ${p.linkedin?`<div>${text(p.linkedin)}</div>`:''}
              ${p.github?`<div>${text(p.github)}</div>`:''}
              ${!p.website&&!p.linkedin&&!p.github?'<span class="text-[#9a9a9a]">—</span>':''}
            </div>
          </div>
          <div class="cv-section">${_monoLabel('KEAHLIAN', c)}<div class="mt-[8px] flex flex-wrap gap-[6px]">${state.skills.map(s=>`<span class="mono text-[10px] px-[8px] py-[3px] border" style="border-color:${c}; color:${c}">${text(s.name)}</span>`).join('')}</div></div>
          <div class="cv-section">${_monoLabel('PENDIDIKAN', c)}<div class="mt-[8px] space-y-[10px]">${state.educations.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(e.major)}</div><div class="mono text-[10px] text-[#9a9a9a]">${text(e.start)} — ${text(e.end)}</div>${e.desc?`<div class="text-[10.5px] leading-[1.5] mt-[3px]">${text(e.desc)}</div>`:''}</div>`).join('')}</div></div>
          <div class="cv-section">${_monoLabel('SERTIFIKAT', c)}<div class="mt-[8px] space-y-[8px]">${state.certificates.map(x=>`<div><div class="font-medium text-[11px] leading-tight">${text(x.name)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(x.issuer)} · ${text(x.year)}</div></div>`).join('')}</div></div>
          <div class="cv-section">${_monoLabel('BAHASA', c)}<div class="mt-[8px] space-y-[3px] mono text-[10.5px]">${state.languages.map(l=>`<div class="flex justify-between"><span>${text(l.name)}</span><span class="text-[#6b6b6b]">${text(l.level)}</span></div>`).join('')}</div></div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ========== POLISHED TEMPLATES 04-09 ========== */
function templateExecutive(){
  const p=state.personal; const c=state.color;
  const photo = state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-[64px] h-[64px] rounded-full object-cover border border-[#ece9e3]">` : `<div class="w-[64px] h-[64px] rounded-full flex items-center justify-center font-bold text-white" style="background:${c}">${(p.fullName||'?')[0]}</div>`) : '';
  return `<div class="bg-white text-[#1a1a1a] p-[30px] sm:p-[34px]">
    <div class="h-[3px] -mx-[30px] sm:-mx-[34px] -mt-[30px] sm:-mt-[34px] mb-[20px]" style="background:${c}"></div>
    <div class="flex gap-[18px] items-start">
      ${photo}
      <div class="flex-1 min-w-0">
        <h1 class="serif text-[24px] leading-none tracking-[-0.02em] font-semibold">${text(p.fullName)||'Nama Lengkap'}</h1>
        <div class="mono text-[10px] tracking-[0.14em] mt-[5px] uppercase" style="color:${c}">${text(p.jobTitle)||'Job Title'}</div>
        <div class="mono text-[10px] leading-[1.6] mt-[8px] text-[#6b6b6b] flex flex-wrap gap-x-[10px]">${p.email?`<span>${text(p.email)}</span>`:''}${p.phone?`<span>· ${text(p.phone)}</span>`:''}${p.location?`<span>· ${text(p.location)}</span>`:''}${p.website?`<span>· ${text(p.website)}</span>`:''}</div>
      </div>
    </div>
    <div class="h-[1px] bg-[#ece9e3] my-[18px]"></div>
    <div class="grid sm:grid-cols-[1.55fr_0.9fr] gap-[26px]">
      <div>
        <div class="cv-section">${_monoLabel('RINGKASAN', c)}<p class="text-[11px] leading-[1.7] mt-[6px] text-[#2a2a2a]">${text(p.about)||'—'}</p></div>
        ${state.noExperience?'':`<div class="cv-section">${_monoLabel('PENGALAMAN', c)}<div class="mt-[10px] space-y-[14px]">${state.experiences.map(e=>`<div class="flex gap-[10px]"><div class="w-[6px] h-[6px] rounded-full mt-[6px] shrink-0" style="background:${c}"></div><div><div class="font-semibold text-[11px] leading-tight">${text(e.position)}<span class="font-normal text-[#6b6b6b]"> · ${text(e.company)}</span></div><div class="mono text-[10px] text-[#9a9a9a]">${text(e.start)} – ${text(e.end)} · ${text(e.location)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(e.desc)}</div></div></div>`).join('')}</div></div>`}
        <div class="cv-section">${_monoLabel('PROYEK', c)}<div class="mt-[10px] space-y-[10px]">${state.projects.map(pr=>`<div class="border border-[#ece9e3] p-[11px]"><div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(pr.desc)}</div>${pr.tech?`<div class="mono text-[9.5px] mt-[5px] tracking-[0.04em]" style="color:${c}">${text(pr.tech)}</div>`:''}</div>`).join('')||'<span class="mono text-[10px] text-[#9a9a9a]">—</span>'}</div></div>
      </div>
      <div class="space-y-[18px]">
        <div class="cv-section">${_monoLabel('PENDIDIKAN', c)}<div class="mt-[8px] space-y-[10px]">${state.educations.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(e.major)}</div><div class="mono text-[10px] text-[#9a9a9a]">${text(e.start)} — ${text(e.end)}</div>${e.desc?`<div class="text-[10.5px] leading-[1.5] mt-[3px]">${text(e.desc)}</div>`:''}</div>`).join('')}</div></div>
        <div class="cv-section">${_monoLabel('KEAHLIAN', c)}<div class="mt-[8px] space-y-[6px]">${state.skills.map(s=> state.skillBars ? `<div class="flex items-center gap-[8px] mono text-[10.5px]"><span class="w-[72px] truncate">${text(s.name)}</span><div class="flex-1 h-[3px] bg-[#ece9e3] rounded-full overflow-hidden"><div class="h-full rounded-full" style="width:${s.level}%;background:${c}"></div></div></div>` : `<span class="mono text-[10px] border border-[#ece9e3] px-[7px] py-[2px] mr-[4px] mb-[4px] inline-block">${text(s.name)}</span>`).join(state.skillBars?'':'')}</div></div>
        <div class="cv-section">${_monoLabel('SERTIFIKAT', c)}<div class="mt-[8px] space-y-[7px]">${state.certificates.map(x=>`<div><div class="font-medium text-[11px] leading-tight">${text(x.name)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(x.issuer)} · ${text(x.year)}</div></div>`).join('')}</div></div>
        <div class="cv-section">${_monoLabel('BAHASA', c)}<div class="mt-[8px] space-y-[3px]">${state.languages.map(l=>`<div class="flex justify-between mono text-[10.5px]"><span>${text(l.name)}</span><span class="text-[#6b6b6b]">${text(l.level)}</span></div>`).join('')}</div></div>
      </div>
    </div>
  </div>`;
}
function templateSwiss(){
  const p=state.personal; const c=state.color;
  return `<div class="bg-white text-[#1a1a1a] grid" style="grid-template-columns:52px 1fr; min-height:297mm">
      <div class="flex flex-col items-center py-[18px] gap-[14px]" style="background:${c}">
        <div class="mono text-[9px] tracking-[0.18em] font-semibold text-white" style="writing-mode:vertical-rl; transform:rotate(180deg)">CVFORGE — 2026</div>
        <div class="w-[1px] h-[24px] bg-white/30"></div>
        ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-[36px] h-[36px] rounded-full object-cover border border-white/40">` : `<div class="w-[36px] h-[36px] rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-[13px]">${(p.fullName||'?')[0]}</div>`}
      </div>
      <div class="p-[28px] sm:p-[32px]">
        <div class="flex justify-between gap-[16px] items-start">
          <div><h1 class="serif text-[26px] leading-none tracking-[-0.02em] font-semibold uppercase">${text(p.fullName)||'Nama Lengkap'}</h1><div class="mono text-[10px] tracking-[0.14em] mt-[5px] font-semibold" style="color:${c}">${text(p.jobTitle)||'Job Title'}</div></div>
          <div class="mono text-[10px] leading-[1.6] text-[#6b6b6b] text-right hidden sm:block">${p.email?`<div>${text(p.email)}</div>`:''}${p.phone?`<div>${text(p.phone)}</div>`:''}${p.location?`<div>${text(p.location)}</div>`:''}</div>
        </div>
        <div class="h-[2px] mt-[14px]" style="background:${c}"></div>
        <div class="grid sm:grid-cols-2 gap-[24px] mt-[18px]">
          <div class="space-y-[16px]">
            <div class="cv-section"><div class="inline-flex items-center gap-[6px]"><span class="w-[3px] h-[10px]" style="background:${c}"></span><span class="mono text-[9.5px] tracking-[0.14em] font-semibold">RINGKASAN</span></div><p class="text-[11px] leading-[1.7] mt-[6px] text-[#2a2a2a]">${text(p.about)||'—'}</p></div>
            ${state.noExperience?'':`<div class="cv-section"><div class="inline-flex items-center gap-[6px]"><span class="w-[3px] h-[10px]" style="background:${c}"></span><span class="mono text-[9.5px] tracking-[0.14em] font-semibold">PENGALAMAN</span></div><div class="mt-[8px] space-y-[12px]">${state.experiences.map(e=>`<div class="border-l-[2px] pl-[10px]" style="border-color:${c}"><div class="font-semibold text-[11px] leading-tight uppercase tracking-[0.02em]">${text(e.position)}</div><div class="mono text-[10px] font-semibold" style="color:${c}">${text(e.company)} · ${text(e.start)} – ${text(e.end)}</div><div class="text-[10.5px] leading-[1.6] mt-[3px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
            <div class="cv-section"><div class="inline-flex items-center gap-[6px]"><span class="w-[3px] h-[10px]" style="background:${c}"></span><span class="mono text-[9.5px] tracking-[0.14em] font-semibold">PROYEK</span></div><div class="mt-[8px] space-y-[10px]">${state.projects.map(pr=>`<div class="border border-[#ece9e3] p-[10px]"><div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[3px]">${text(pr.desc)}</div>${pr.tech?`<div class="mono text-[9.5px] mt-[4px] tracking-[0.04em]" style="color:${c}">${text(pr.tech)}</div>`:''}</div>`).join('')}</div></div>
          </div>
          <div class="space-y-[16px]">
            <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.14em] font-semibold border-b border-[#ece9e3] pb-[5px]">PENDIDIKAN</div><div class="mt-[8px] space-y-[8px]">${state.educations.map(e=>`<div class="bg-[#fcfaf7] border border-[#ece9e3] p-[9px]"><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(e.major)} · ${text(e.start)}–${text(e.end)}</div></div>`).join('')}</div></div>
            <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.14em] font-semibold border-b border-[#ece9e3] pb-[5px]">KEAHLIAN</div><div class="mt-[8px] flex flex-wrap gap-[6px]">${state.skills.map(s=>`<span class="mono text-[10px] border px-[7px] py-[2px]" style="border-color:${c}; color:${c}">${text(s.name)}</span>`).join('')}</div></div>
            <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.14em] font-semibold border-b border-[#ece9e3] pb-[5px]">SERTIFIKAT & BAHASA</div><div class="mt-[8px] mono text-[10.5px] space-y-[4px]">${state.certificates.map(x=>`<div>· ${text(x.name)} — <span class="text-[#6b6b6b]">${text(x.issuer)} (${text(x.year)})</span></div>`).join('')}${state.languages.map(l=>`<div>· ${text(l.name)} — <span class="text-[#6b6b6b]">${text(l.level)}</span></div>`).join('')}</div></div>
          </div>
        </div>
      </div>
    </div>`;
}
function templateProfessional(){
  const p=state.personal; const c=state.color;
  const photo = state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-[72px] h-[72px] rounded-[10px] object-cover border border-[#ece9e3]">` : `<div class="w-[72px] h-[72px] rounded-[10px] flex items-center justify-center font-bold text-white" style="background:${c}">${(p.fullName||'?')[0]}</div>`) : '';
  return `<div class="bg-white text-[#1a1a1a] grid" style="grid-template-columns:228px 1fr; min-height:297mm">
      <div class="p-[22px] border-r border-[#ece9e3]" style="background:#fcfaf7">
        <div class="flex flex-col items-center text-center">
          ${photo}
          <h2 class="serif text-[15px] leading-tight font-semibold mt-[12px]">${text(p.fullName)||'Nama Lengkap'}</h2>
          <div class="mono text-[10px] tracking-[0.1em] mt-[4px] uppercase" style="color:${c}">${text(p.jobTitle)||'Job Title'}</div>
        </div>
        <div class="mono text-[10px] leading-[1.7] mt-[16px] space-y-[3px] text-[#2a2a2a] break-words text-center">
          ${p.email?`<div>${text(p.email)}</div>`:''}
          ${p.phone?`<div>${text(p.phone)}</div>`:''}
          ${p.location?`<div>${text(p.location)}</div>`:''}
          ${p.website?`<div>${text(p.website)}</div>`:''}
          ${p.linkedin?`<div class="truncate">${text(p.linkedin)}</div>`:''}
          ${p.github?`<div class="truncate">${text(p.github)}</div>`:''}
        </div>
        <div class="h-[1px] bg-[#ece9e3] my-[14px]"></div>
        <div class="cv-section">${_monoLabel('KEAHLIAN', c)}<div class="mt-[8px] space-y-[5px]">${state.skills.map(s=>`<div class="flex justify-between items-center mono text-[10.5px]"><span>${text(s.name)}</span><span class="mono text-[9px] px-[5px] py-[1px] rounded text-white" style="background:${c}">${s.level}%</span></div>`).join('')}</div></div>
        <div class="cv-section mt-[16px]">${_monoLabel('BAHASA', c)}<div class="mt-[6px] space-y-[3px]">${state.languages.map(l=>`<div class="flex justify-between mono text-[10.5px]"><span>${text(l.name)}</span><span class="text-[#6b6b6b]">${text(l.level)}</span></div>`).join('')}</div></div>
        <div class="cv-section mt-[16px]">${_monoLabel('SERTIFIKAT', c)}<div class="mt-[6px] space-y-[7px]">${state.certificates.map(x=>`<div><div class="font-medium text-[11px] leading-tight">${text(x.name)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(x.issuer)} · ${text(x.year)}</div></div>`).join('')}</div></div>
      </div>
      <div class="p-[26px] sm:p-[28px]">
        <div class="cv-section">${_sectionHead('RINGKASAN', c)}<p class="text-[11px] leading-[1.7] text-[#2a2a2a]">${text(p.about)||'—'}</p></div>
        <div class="cv-section">${_sectionHead('PENDIDIKAN', c)}<div class="mt-[8px] space-y-[12px]">${state.educations.map(e=>`<div class="flex gap-[10px]"><div class="mono text-[9px] px-[6px] py-[2px] h-fit rounded text-white font-semibold mt-[1px]" style="background:${c}">${text(e.start)}–${text(e.end)}</div><div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="mono text-[10px] text-[#6b6b6b]">${text(e.major)}</div>${e.desc?`<div class="text-[10.5px] leading-[1.6] mt-[3px]">${text(e.desc)}</div>`:''}</div></div>`).join('')}</div></div>
        ${state.noExperience?'':`<div class="cv-section">${_sectionHead('PENGALAMAN', c)}<div class="mt-[8px] space-y-[12px]">${state.experiences.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.position)} <span class="font-normal" style="color:${c}">— ${text(e.company)}</span></div><div class="mono text-[10px] text-[#9a9a9a]">${text(e.location)} · ${text(e.start)} – ${text(e.end)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="cv-section">${_sectionHead('PROYEK', c)}<div class="mt-[8px] space-y-[10px]">${state.projects.map(pr=>`<div class="border-l-[2px] pl-[10px]" style="border-color:${c}"><div class="font-semibold text-[11px] leading-tight">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[3px]">${text(pr.desc)}</div>${pr.tech?`<div class="mono text-[9.5px] mt-[4px]" style="color:${c}">${text(pr.tech)}</div>`:''}</div>`).join('')}</div></div>
      </div>
    </div>`;
}
function templateCompact(){
  const p=state.personal; const c=state.color;
  return `<div class="bg-white text-[#1a1a1a] p-[26px] sm:p-[28px]">
    <div class="flex justify-between gap-[16px] items-start border-b-[2px] pb-[14px]" style="border-color:${c}">
      <div class="min-w-0">
        <h1 class="serif text-[20px] leading-none tracking-[-0.01em] font-semibold">${text(p.fullName)||'Nama Lengkap'} <span class="mono text-[10px] tracking-[0.08em] font-normal ml-[8px] align-middle" style="color:${c}">${text(p.jobTitle)||'Job Title'}</span></h1>
        <div class="mono text-[10px] leading-[1.6] mt-[6px] text-[#6b6b6b] flex flex-wrap gap-x-[8px]">${p.email?`<span>${text(p.email)}</span>`:''}${p.phone?`<span>· ${text(p.phone)}</span>`:''}${p.location?`<span>· ${text(p.location)}</span>`:''}${p.website?`<span>· ${text(p.website)}</span>`:''}${p.linkedin?`<span>· ${text(p.linkedin)}</span>`:''}</div>
      </div>
      ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-[52px] h-[52px] rounded-[6px] object-cover border border-[#ece9e3] shrink-0">` : ''}
    </div>
    <div class="mono text-[10.5px] leading-[1.6] mt-[12px] bg-[#fcfaf7] border border-[#ece9e3] p-[10px]"><span class="mono text-[9px] tracking-[0.1em] font-semibold" style="color:${c}">RINGKASAN — </span>${text(p.about)||'—'}</div>
    <div class="grid sm:grid-cols-2 gap-[20px] mt-[14px]">
      <div class="space-y-[14px]">
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold border-b border-[#ece9e3] pb-[4px]" style="color:${c}">PENDIDIKAN</div><div class="mt-[8px] space-y-[10px]">${state.educations.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}<span class="font-normal text-[#6b6b6b]"> — ${text(e.major)}</span> <span class="mono text-[10px] text-[#9a9a9a]">(${text(e.start)}–${text(e.end)})</span></div>${e.desc?`<div class="text-[10.5px] leading-[1.5] mt-[2px] text-[#2a2a2a]">${text(e.desc)}</div>`:''}</div>`).join('')}</div></div>
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold border-b border-[#ece9e3] pb-[4px]" style="color:${c}">KEAHLIAN · BAHASA</div><div class="mt-[8px] flex flex-wrap gap-[5px]">${state.skills.map(s=>`<span class="mono text-[10px] border border-[#ece9e3] px-[6px] py-[1px]">${text(s.name)}</span>`).join('')}</div><div class="mono text-[10px] mt-[6px] text-[#6b6b6b]">${state.languages.map(l=>`${text(l.name)} (${text(l.level)})`).join(' · ')}</div></div>
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold border-b border-[#ece9e3] pb-[4px]" style="color:${c}">SERTIFIKAT</div><div class="mt-[8px] space-y-[4px] mono text-[10.5px]">${state.certificates.map(x=>`<div>· ${text(x.name)} — <span class="text-[#6b6b6b]">${text(x.issuer)} (${text(x.year)})</span></div>`).join('')}</div></div>
      </div>
      <div class="space-y-[14px]">
        ${state.noExperience?'':`<div class="cv-section"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold border-b border-[#ece9e3] pb-[4px]" style="color:${c}">PENGALAMAN</div><div class="mt-[8px] space-y-[10px]">${state.experiences.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.position)}<span class="font-normal text-[#6b6b6b]"> @ ${text(e.company)}</span> <span class="mono text-[10px] text-[#9a9a9a]">· ${text(e.start)}–${text(e.end)}</span></div><div class="text-[10.5px] leading-[1.6] mt-[2px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold border-b border-[#ece9e3] pb-[4px]" style="color:${c}">PROYEK</div><div class="mt-[8px] space-y-[8px]">${state.projects.map(pr=>`<div class="text-[10.5px] leading-[1.5]"><span class="font-semibold">${text(pr.name)}</span> — ${text(pr.desc)} <span class="mono text-[9.5px]" style="color:${c}">[${text(pr.tech)}]</span></div>`).join('')}</div></div>
      </div>
    </div>
    <div class="mono text-[8.5px] tracking-[0.08em] text-[#9a9a9a] text-center border-t border-[#ece9e3] mt-[16px] pt-[8px]">CVForge · Compact — dirancang untuk 1 halaman A4</div>
  </div>`;
}
function templateElegant(){
  const p=state.personal; const c=state.color;
  return `<div class="bg-white text-[#1a1a1a] p-[30px] sm:p-[36px]">
    <div class="text-center">
      <div class="mono text-[9px] tracking-[0.28em] font-semibold" style="color:${c}">CURRICULUM VITAE</div>
      <h1 class="serif text-[30px] leading-none tracking-[-0.01em] mt-[8px] font-light">${text(p.fullName)||'Nama Lengkap'}</h1>
      <div class="w-[28px] h-[1px] mx-auto mt-[10px]" style="background:${c}"></div>
      <div class="mono text-[10px] tracking-[0.16em] mt-[8px] uppercase text-[#6b6b6b]">${text(p.jobTitle)||'Job Title'}</div>
      <div class="mono text-[10px] leading-[1.6] mt-[8px] text-[#6b6b6b] flex flex-wrap justify-center gap-x-[10px]">${p.email?`<span>${text(p.email)}</span>`:''}${p.phone?`<span>· ${text(p.phone)}</span>`:''}${p.location?`<span>· ${text(p.location)}</span>`:''}${p.website?`<span>· ${text(p.website)}</span>`:''}</div>
      ${state.showPhoto && p.photo ? `<img src="${p.photo}" class="w-[72px] h-[72px] rounded-full object-cover mx-auto mt-[14px] border" style="border-color:${c}30">` : ''}
      <div class="h-[1px] bg-[#ece9e3] mt-[18px]"></div>
    </div>
    <div class="text-center max-w-[520px] mx-auto mt-[14px]"><p class="serif text-[12px] leading-[1.7] italic text-[#2a2a2a]">“${text(p.about)||'—'}”</p></div>
    <div class="grid sm:grid-cols-2 gap-[28px] mt-[20px]">
      <div class="space-y-[16px]">
        ${state.noExperience?'':`<div class="cv-section"><div class="mono text-[9.5px] tracking-[0.16em] font-semibold text-center pb-[6px] border-b" style="color:${c}; border-color:${c}20">PENGALAMAN</div><div class="mt-[10px] space-y-[12px] text-center">${state.experiences.map(e=>`<div><div class="serif text-[11.5px] font-semibold leading-tight">${text(e.position)}</div><div class="mono text-[9.5px] tracking-[0.08em] mt-[2px]" style="color:${c}">${text(e.company)} · ${text(e.start)} – ${text(e.end)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px]">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.16em] font-semibold text-center pb-[6px] border-b" style="color:${c}; border-color:${c}20">PENDIDIKAN</div><div class="mt-[10px] space-y-[10px] text-center">${state.educations.map(e=>`<div><div class="font-semibold text-[11px] leading-tight">${text(e.school)}</div><div class="serif text-[11px] italic text-[#6b6b6b]">${text(e.major)}</div><div class="mono text-[9.5px] tracking-[0.08em]" style="color:${c}">${text(e.start)} — ${text(e.end)}</div></div>`).join('')}</div></div>
      </div>
      <div class="space-y-[16px]">
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.16em] font-semibold text-center pb-[6px] border-b" style="color:${c}; border-color:${c}20">KEAHLIAN</div><div class="mt-[8px] flex flex-wrap justify-center gap-[6px]">${state.skills.map(s=>`<span class="mono text-[10px] border border-[#ece9e3] px-[7px] py-[2px]">${text(s.name)}</span>`).join('')}</div></div>
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.16em] font-semibold text-center pb-[6px] border-b" style="color:${c}; border-color:${c}20">PROYEK</div><div class="mt-[10px] space-y-[10px] text-center">${state.projects.map(pr=>`<div><div class="serif text-[11.5px] font-semibold leading-tight">${text(pr.name)}</div><div class="mono text-[9.5px] tracking-[0.04em]" style="color:${c}">${text(pr.tech)}</div><div class="text-[10.5px] leading-[1.6] mt-[3px]">${text(pr.desc)}</div></div>`).join('')}</div></div>
        <div class="cv-section"><div class="mono text-[9.5px] tracking-[0.16em] font-semibold text-center pb-[6px] border-b" style="color:${c}; border-color:${c}20">SERTIFIKAT & BAHASA</div><div class="mt-[8px] mono text-[10.5px] text-center space-y-[3px]">${state.certificates.map(x=>`<div>${text(x.name)} · <span class="text-[#6b6b6b]">${text(x.issuer)} (${text(x.year)})</span></div>`).join('')}<div class="mono text-[9.5px] tracking-[0.04em] mt-[6px]" style="color:${c}">${state.languages.map(l=>`${text(l.name)} — ${text(l.level)}`).join(' · ')}</div></div></div>
      </div>
    </div>
  </div>`;
}
function templateTech(){
  const p=state.personal; const c=state.color;
  return `<div class="bg-[#0B1220] text-[#d6dde8] p-[0]">
    <div class="px-[24px] sm:px-[28px] py-[18px] flex gap-[16px] items-center border-b border-white/10">
      ${state.showPhoto ? (p.photo ? `<img src="${p.photo}" class="w-[52px] h-[52px] rounded-[8px] object-cover border border-white/15">` : `<div class="w-[52px] h-[52px] rounded-[8px] flex items-center justify-center mono font-bold text-[13px] border border-white/15" style="background:${c}18;color:${c}">&lt;/&gt;</div>`) : ''}
      <div class="flex-1 min-w-0">
        <div class="mono text-[10px] tracking-[0.08em] text-white/50">~/cv/${text(p.fullName).toLowerCase().replace(/\s+/g,'-') || 'rayhand'} — ${text(p.jobTitle).toLowerCase() || 'student'}</div>
        <h1 class="mono text-[16px] leading-none font-bold mt-[4px] tracking-[-0.01em] text-white"><span style="color:${c}">❯</span> ${text(p.fullName)||'Nama Lengkap'}<span class="opacity-40">_</span></h1>
        <div class="mono text-[10px] mt-[4px] text-white/40">${p.email?text(p.email):''} ${p.github?`· ${text(p.github)}`:''}</div>
      </div>
      <div class="hidden sm:block mono text-[10px] leading-[1.6] text-white/40 text-right">${p.location?`<div>${text(p.location)}</div>`:''}${p.phone?`<div>${text(p.phone)}</div>`:''}</div>
    </div>
    <div class="grid sm:grid-cols-[190px_1fr] gap-0">
      <div class="p-[18px] border-r border-white/10 bg-white/[0.03]">
        <div class="mono text-[9.5px] tracking-[0.1em] font-semibold" style="color:${c}">$ cat skills.json</div>
        <div class="mt-[8px] mono text-[10.5px] leading-[1.7]">${state.skills.map(s=>`<div><span class="text-white/35">"${text(s.name)}"</span><span class="text-white/20">:</span> <span style="color:${c}">${s.level}</span></div>`).join('')}</div>
        <div class="mono text-[9.5px] tracking-[0.1em] font-semibold mt-[16px]" style="color:${c}">$ cat contact</div>
        <div class="mt-[6px] mono text-[10px] leading-[1.6] break-all text-white/70">${p.website?`<div>${text(p.website)}</div>`:''}${p.linkedin?`<div>${text(p.linkedin)}</div>`:''}</div>
        <div class="mono text-[9.5px] tracking-[0.1em] font-semibold mt-[16px]" style="color:${c}">$ cat lang</div>
        <div class="mt-[6px] mono text-[10.5px] leading-[1.6]">${state.languages.map(l=>`<div>${text(l.name)}<span class="text-white/30"> — ${text(l.level)}</span></div>`).join('')}</div>
        <div class="mono text-[9.5px] tracking-[0.1em] font-semibold mt-[16px]" style="color:${c}">$ cat edu</div>
        <div class="mt-[6px] space-y-[8px] mono text-[10.5px] leading-[1.5]">${state.educations.map(e=>`<div><div class="font-semibold text-white">${text(e.school)}</div><div class="text-white/40">${text(e.major)} · ${text(e.start)}–${text(e.end)}</div></div>`).join('')}</div>
      </div>
      <div class="p-[20px] sm:p-[24px]">
        <div class="mono text-[10px] tracking-[0.08em] font-semibold" style="color:${c}">/** RINGKASAN */</div><p class="text-[11px] leading-[1.7] mt-[6px] text-[#d6dde8] border-l-[2px] pl-[10px]" style="border-color:${c}40">${text(p.about)||'—'}</p>
        ${state.noExperience?'':`<div class="mt-[18px]"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold flex items-center gap-[8px]" style="color:${c}"><span>── PENGALAMAN</span><span class="flex-1 h-[1px] bg-white/10"></span></div><div class="mt-[10px] space-y-[10px]">${state.experiences.map(e=>`<div class="border border-white/10 rounded-[6px] p-[10px] bg-white/[0.04]"><div class="mono text-[11px] font-semibold text-white">${text(e.position)} <span class="font-normal" style="color:${c}">@ ${text(e.company)}</span></div><div class="mono text-[10px] text-white/40">${text(e.start)} → ${text(e.end)} · ${text(e.location)}</div><div class="text-[10.5px] leading-[1.6] mt-[4px] text-white/80">${text(e.desc)}</div></div>`).join('')}</div></div>`}
        <div class="mt-[18px]"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold flex items-center gap-[8px]" style="color:${c}"><span>── PROYEK</span><span class="flex-1 h-[1px] bg-white/10"></span></div><div class="mt-[10px] space-y-[10px]">${state.projects.map(pr=>`<div class="border border-white/10 rounded-[6px] p-[10px] bg-white/[0.04]"><div class="mono text-[11px] font-semibold" style="color:${c}">${text(pr.name)}</div><div class="text-[10.5px] leading-[1.6] mt-[3px] text-white/80">${text(pr.desc)}</div><div class="mono text-[9.5px] mt-[4px] text-white/40">stack: ${text(pr.tech)}</div></div>`).join('')}</div></div>
        <div class="mt-[18px]"><div class="mono text-[9.5px] tracking-[0.1em] font-semibold flex items-center gap-[8px]" style="color:${c}"><span>── SERTIFIKAT</span><span class="flex-1 h-[1px] bg-white/10"></span></div><div class="mt-[8px] mono text-[10.5px] space-y-[3px]">${state.certificates.map(x=>`<div><span style="color:${c}">▸</span> ${text(x.name)} <span class="text-white/40">— ${text(x.issuer)} (${text(x.year)})</span></div>`).join('')}</div></div>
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
