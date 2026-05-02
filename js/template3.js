/* =========================================
   TEMPLATE3.JS – Modern Sidebar Builder Logic
   ========================================= */

// ── State ─────────────────────────────────
const state = {
  theme: 'purple',
  photo: '',
  about: { name:'', role:'', email:'', phone:'', location:'', linkedin:'', github:'', website:'' },
  profile: '',
  experience: [],
  education: [],
  skills: [],
  languages: [],
  interests: ''
};
let expId=0, eduId=0, skId=0, langId=0;

const SKILL_LEVELS = { 'Beginner':20, 'Elementary':40, 'Intermediate':60, 'Advanced':80, 'Expert':100 };

// ── Theme ─────────────────────────────────
document.querySelectorAll('.color-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.theme = btn.dataset.color;
    document.getElementById('resumePreview').className = `resume-t3 theme-${state.theme}`;
  });
});

// ── Tabs ──────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// ── Photo ─────────────────────────────────
document.getElementById('t3PhotoInput')?.addEventListener('change', function() {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.photo = e.target.result;
    document.getElementById('t3PhotoPreview').src = e.target.result;
    document.getElementById('t3PhotoPreview').classList.remove('hidden');
    document.getElementById('t3RemoveBtn').classList.remove('hidden');
    document.getElementById('t3UploadLabel').style.display = 'none';
    renderAll();
  };
  reader.readAsDataURL(file);
});
function removeT3Photo() {
  state.photo = '';
  document.getElementById('t3PhotoInput').value = '';
  document.getElementById('t3PhotoPreview').classList.add('hidden');
  document.getElementById('t3RemoveBtn').classList.add('hidden');
  document.getElementById('t3UploadLabel').style.display = '';
  renderAll();
}

// ── About Fields ──────────────────────────
[['t3Name','name'],['t3Role','role'],['t3Email','email'],['t3Phone','phone'],
 ['t3Location','location'],['t3Linkedin','linkedin'],['t3Github','github'],['t3Website','website']
].forEach(([id,key]) => {
  document.getElementById(id)?.addEventListener('input', e => { state.about[key]=e.target.value; renderAll(); });
});

// ── Profile ───────────────────────────────
document.getElementById('t3Profile')?.addEventListener('input', e => { state.profile = e.target.value; renderAll(); });

// ── Interests ─────────────────────────────
document.getElementById('t3Interests')?.addEventListener('input', e => { state.interests = e.target.value; renderAll(); });

// ── EXPERIENCE ────────────────────────────
function addT3Experience() {
  expId++;
  state.experience.push({ id:expId, title:'', company:'', startDate:'', endDate:'', description:'' });
  renderT3ExpForms(); renderAll();
}
function deleteT3Experience(id) {
  state.experience = state.experience.filter(e => e.id !== id);
  renderT3ExpForms(); renderAll();
}
function renderT3ExpForms() {
  const c = document.getElementById('t3ExperienceList');
  c.innerHTML = '';
  state.experience.forEach(exp => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-briefcase" style="color:var(--primary);margin-right:6px"></i> Experience</span>
        <button class="entry-delete-btn" onclick="deleteT3Experience(${exp.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Job Title</label>
          <input type="text" id="t3eTitle_${exp.id}" value="${esc(exp.title)}" placeholder="e.g. Frontend Engineer" /></div>
        <div class="form-group" style="grid-column:1/-1"><label>Company</label>
          <input type="text" id="t3eCompany_${exp.id}" value="${esc(exp.company)}" placeholder="Company Name" /></div>
        <div class="form-group"><label>Start</label>
          <input type="month" id="t3eStart_${exp.id}" value="${exp.startDate}" /></div>
        <div class="form-group"><label>End</label>
          <input type="month" id="t3eEnd_${exp.id}" value="${exp.endDate}" /></div>
        <div class="form-group" style="grid-column:1/-1"><label>Description</label>
          <textarea id="t3eDesc_${exp.id}" rows="4" placeholder="Describe your role and key achievements...">${esc(exp.description)}</textarea></div>
      </div>`;
    c.appendChild(card);
    bind(`t3eTitle_${exp.id}`,   v => { exp.title=v; renderAll(); });
    bind(`t3eCompany_${exp.id}`, v => { exp.company=v; renderAll(); });
    bind(`t3eStart_${exp.id}`,   v => { exp.startDate=v; renderAll(); });
    bind(`t3eEnd_${exp.id}`,     v => { exp.endDate=v; renderAll(); });
    bind(`t3eDesc_${exp.id}`,    v => { exp.description=v; renderAll(); });
  });
}

// ── EDUCATION ─────────────────────────────
function addT3Education() {
  eduId++;
  state.education.push({ id:eduId, degree:'', school:'', startYear:'', endYear:'' });
  renderT3EduForms(); renderAll();
}
function deleteT3Education(id) {
  state.education = state.education.filter(e => e.id !== id);
  renderT3EduForms(); renderAll();
}
function renderT3EduForms() {
  const c = document.getElementById('t3EducationList');
  c.innerHTML = '';
  state.education.forEach(edu => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-graduation-cap" style="color:var(--primary);margin-right:6px"></i> Education</span>
        <button class="entry-delete-btn" onclick="deleteT3Education(${edu.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Degree</label>
          <input type="text" id="t3eDeg_${edu.id}" value="${esc(edu.degree)}" placeholder="e.g. B.Sc. Computer Science" /></div>
        <div class="form-group" style="grid-column:1/-1"><label>School / University</label>
          <input type="text" id="t3eSch_${edu.id}" value="${esc(edu.school)}" placeholder="University Name" /></div>
        <div class="form-group"><label>Start Year</label>
          <input type="text" id="t3eSY_${edu.id}" value="${esc(edu.startYear)}" placeholder="2018" /></div>
        <div class="form-group"><label>End Year</label>
          <input type="text" id="t3eEY_${edu.id}" value="${esc(edu.endYear)}" placeholder="2022" /></div>
      </div>`;
    c.appendChild(card);
    bind(`t3eDeg_${edu.id}`, v => { edu.degree=v; renderAll(); });
    bind(`t3eSch_${edu.id}`, v => { edu.school=v; renderAll(); });
    bind(`t3eSY_${edu.id}`,  v => { edu.startYear=v; renderAll(); });
    bind(`t3eEY_${edu.id}`,  v => { edu.endYear=v; renderAll(); });
  });
}

// ── SKILLS ────────────────────────────────
function addT3Skill() {
  skId++;
  state.skills.push({ id:skId, name:'', level:'Intermediate' });
  renderT3SkillForms(); renderAll();
}
function deleteT3Skill(id) {
  state.skills = state.skills.filter(s => s.id !== id);
  renderT3SkillForms(); renderAll();
}
function renderT3SkillForms() {
  const c = document.getElementById('t3SkillList');
  c.innerHTML = '';
  state.skills.forEach(sk => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.style.marginBottom = '10px';
    card.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center">
        <input type="text" id="t3skName_${sk.id}" value="${esc(sk.name)}" placeholder="Skill name"
          style="flex:1;padding:9px 12px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" />
        <select id="t3skLevel_${sk.id}"
          style="padding:9px 10px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none;cursor:pointer">
          <option ${sk.level==='Beginner'    ?'selected':''}>Beginner</option>
          <option ${sk.level==='Elementary'  ?'selected':''}>Elementary</option>
          <option ${sk.level==='Intermediate'?'selected':''}>Intermediate</option>
          <option ${sk.level==='Advanced'    ?'selected':''}>Advanced</option>
          <option ${sk.level==='Expert'      ?'selected':''}>Expert</option>
        </select>
        <button class="entry-delete-btn" style="flex-shrink:0" onclick="deleteT3Skill(${sk.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>`;
    c.appendChild(card);
    bind(`t3skName_${sk.id}`,  v => { sk.name=v; renderAll(); });
    bind(`t3skLevel_${sk.id}`, v => { sk.level=v; renderAll(); });
  });
}

// ── LANGUAGES ─────────────────────────────
function addT3Language() {
  langId++;
  state.languages.push({ id:langId, name:'', proficiency:'Fluent' });
  renderT3LangForms(); renderAll();
}
function deleteT3Language(id) {
  state.languages = state.languages.filter(l => l.id !== id);
  renderT3LangForms(); renderAll();
}
function renderT3LangForms() {
  const c = document.getElementById('t3LangList');
  c.innerHTML = '';
  state.languages.forEach(lang => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.style.marginBottom = '10px';
    card.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center">
        <input type="text" id="t3lName_${lang.id}" value="${esc(lang.name)}" placeholder="Language"
          style="flex:1;padding:9px 12px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" />
        <select id="t3lProf_${lang.id}"
          style="padding:9px 10px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none;cursor:pointer">
          <option ${lang.proficiency==='Native'        ?'selected':''}>Native</option>
          <option ${lang.proficiency==='Fluent'        ?'selected':''}>Fluent</option>
          <option ${lang.proficiency==='Advanced'      ?'selected':''}>Advanced</option>
          <option ${lang.proficiency==='Intermediate'  ?'selected':''}>Intermediate</option>
          <option ${lang.proficiency==='Basic'         ?'selected':''}>Basic</option>
        </select>
        <button class="entry-delete-btn" style="flex-shrink:0" onclick="deleteT3Language(${lang.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>`;
    c.appendChild(card);
    bind(`t3lName_${lang.id}`, v => { lang.name=v; renderAll(); });
    bind(`t3lProf_${lang.id}`, v => { lang.proficiency=v; renderAll(); });
  });
}

// ── RENDER ALL ────────────────────────────
function renderAll() {
  renderSidebar();
  renderMainContent();
  saveState();
}

function renderSidebar() {
  const { name, role, email, phone, location, linkedin, github, website } = state.about;

  // Photo
  const ph = document.getElementById('t3SidebarPhoto');
  const phPl = document.getElementById('t3SidebarPlaceholder');
  if (state.photo) { ph.src=state.photo; ph.classList.remove('hidden'); phPl.style.display='none'; }
  else { ph.classList.add('hidden'); phPl.style.display=''; }

  // Name & Role
  document.getElementById('t3SidebarName').textContent = name || 'Your Name';
  document.getElementById('t3SidebarRole').textContent = role || 'Your Role';

  // Contact items
  setSbCI('t3CiEmail',    'fas fa-envelope',        email);
  setSbCI('t3CiPhone',    'fas fa-phone',            phone);
  setSbCI('t3CiLocation', 'fas fa-map-marker-alt',   location);
  setSbCI('t3CiLinkedin', 'fab fa-linkedin',         linkedin);
  setSbCI('t3CiGithub',   'fab fa-github',           github);
  setSbCI('t3CiWebsite',  'fas fa-globe',            website);

  // Skills (bars)
  const sbSkills = document.getElementById('t3SbSkills');
  const validSkills = state.skills.filter(s => s.name.trim());
  sbSkills.innerHTML = validSkills.length
    ? validSkills.map(s => `
        <div class="t3-skill-item">
          <div class="t3-skill-name">${esc(s.name)}</div>
          <div class="t3-skill-bar">
            <div class="t3-skill-fill" style="width:${SKILL_LEVELS[s.level]||60}%"></div>
          </div>
        </div>`).join('')
    : '<p class="t3-empty">No skills added</p>';

  // Languages
  const sbLangs = document.getElementById('t3SbLangs');
  const validLangs = state.languages.filter(l => l.name.trim());
  sbLangs.innerHTML = validLangs.length
    ? validLangs.map(l => `
        <div class="t3-lang-item">
          <span>${esc(l.name)}</span>
          <span class="t3-lang-level">${esc(l.proficiency)}</span>
        </div>`).join('')
    : '<p class="t3-empty">No languages added</p>';

  // Interests
  const sbInterests = document.getElementById('t3SbInterests');
  const tags = state.interests.split(',').map(i=>i.trim()).filter(Boolean);
  sbInterests.innerHTML = tags.length
    ? tags.map(t => `<span class="t3-interest-tag">${esc(t)}</span>`).join('')
    : '<p class="t3-empty">No interests added</p>';
}

function setSbCI(id, iconClass, val) {
  const el = document.getElementById(id);
  if (!el) return;
  const sp = el.querySelector('span');
  if (val && val.trim()) {
    el.innerHTML = `<i class="${iconClass}"></i><span>${esc(val)}</span>`;
    el.classList.remove('hidden');
  } else el.classList.add('hidden');
}

function renderMainContent() {
  // Profile
  const profEl = document.getElementById('t3PreviewProfile');
  profEl.innerHTML = state.profile.trim()
    ? esc(state.profile).replace(/\n/g,'<br>')
    : '<span class="t3-empty">Add your profile summary...</span>';

  // Experience
  const expEl = document.getElementById('t3PreviewExperience');
  expEl.innerHTML = state.experience.length
    ? state.experience.map(e => {
        const dates = [fmtM(e.startDate), e.endDate ? fmtM(e.endDate) : 'Present'].filter(Boolean).join(' – ');
        return `<div class="t3-exp-entry">
          <div class="t3-exp-header">
            <div class="t3-exp-title">${esc(e.title)||'<em style="color:#bbb">Job Title</em>'}</div>
            ${dates ? `<div class="t3-exp-dates">${dates}</div>` : ''}
          </div>
          ${e.company ? `<div class="t3-exp-company">${esc(e.company)}</div>` : ''}
          ${e.description.trim() ? `<div class="t3-exp-desc">${esc(e.description).replace(/\n/g,'<br>')}</div>` : ''}
        </div>`;
      }).join('')
    : '<p class="t3-empty">No experience added yet</p>';

  // Education
  const eduEl = document.getElementById('t3PreviewEducation');
  eduEl.innerHTML = state.education.length
    ? state.education.map(e => {
        const yrs = [e.startYear, e.endYear].filter(Boolean).join(' – ');
        return `<div class="t3-edu-entry">
          <div class="t3-edu-degree">${esc(e.degree)||'<em style="color:#bbb">Degree</em>'}</div>
          ${e.school ? `<div class="t3-edu-school">${esc(e.school)}</div>` : ''}
          ${yrs ? `<div class="t3-edu-years">${yrs}</div>` : ''}
        </div>`;
      }).join('')
    : '<p class="t3-empty">No education added yet</p>';
}

// ── Download ──────────────────────────────
function downloadResume() {
  const btn = document.getElementById('downloadBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing…'; btn.disabled = true;
  setTimeout(() => { window.print(); btn.innerHTML = '<i class="fas fa-download"></i> Download'; btn.disabled = false; }, 300);
}

// ── Reset ─────────────────────────────────
function resetResume() {
  if (confirm("Are you sure you want to clear all data and start fresh?")) {
    localStorage.setItem('resume_t3_state', JSON.stringify({
      state: {
        theme: 'purple',
        photo: '',
        about: { name:'', role:'', email:'', phone:'', location:'', linkedin:'', github:'', website:'' },
        profile: '',
        experience: [],
        education: [],
        skills: [],
        languages: [],
        interests: ''
      },
      expId: 0,
      eduId: 0,
      skId: 0,
      langId: 0
    }));
    location.reload();
  }
}

// ── Navbar ────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY>20));
hamburger?.addEventListener('click', () => { hamburger.classList.toggle('open'); navLinks.classList.toggle('open'); });

// ── Utils ─────────────────────────────────
function bind(id, cb) { const el=document.getElementById(id); if(!el) return; el.addEventListener('input', ()=>cb(el.value)); el.addEventListener('change', ()=>cb(el.value)); }
function esc(s) { return !s ? '' : String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;'); }
function fmtM(v) { if(!v) return ''; const [y,m]=v.split('-'); if(!y) return v; const mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; return m ? `${mo[parseInt(m,10)-1]} ${y}` : y; }

// ── Seed Demo ─────────────────────────────
function seedDemo() {
  state.about = { name:'Alex Rivera', role:'Full Stack Developer', email:'alex@example.com',
    phone:'+1 555-0123', location:'San Francisco, CA', linkedin:'in/alexrivera',
    github:'github.com/alexrivera', website:'alexrivera.dev' };
  ['t3Name','t3Role','t3Email','t3Phone','t3Location','t3Linkedin','t3Github','t3Website'].forEach((id,i) => {
    const keys = ['name','role','email','phone','location','linkedin','github','website'];
    const el = document.getElementById(id); if(el) el.value = state.about[keys[i]];
  });

  state.profile = 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Strong expertise in React, Node.js and cloud infrastructure. Love crafting clean, performant code and delightful user experiences.';
  document.getElementById('t3Profile').value = state.profile;

  state.experience = [
    { id:++expId, title:'Senior Frontend Engineer', company:'Stripe', startDate:'2022-01', endDate:'', description:'Led the redesign of the Stripe Dashboard, improving task completion rates by 28%.\nBuilt a reusable component library adopted by 12 teams across the org.' },
    { id:++expId, title:'Full Stack Developer', company:'Startup Hub', startDate:'2019-06', endDate:'2021-12', description:'Developed and shipped 4 B2B SaaS products from scratch using React and Node.js.' }
  ];
  renderT3ExpForms();

  state.education = [
    { id:++eduId, degree:'B.Sc. Computer Science', school:'Stanford University', startYear:'2015', endYear:'2019' }
  ];
  renderT3EduForms();

  state.skills = [
    { id:++skId, name:'React / Next.js', level:'Expert' },
    { id:++skId, name:'Node.js',         level:'Advanced' },
    { id:++skId, name:'TypeScript',      level:'Advanced' },
    { id:++skId, name:'PostgreSQL',      level:'Intermediate' },
    { id:++skId, name:'Docker / AWS',    level:'Intermediate' },
    { id:++skId, name:'Figma / UI/UX',   level:'Elementary' }
  ];
  renderT3SkillForms();

  state.languages = [
    { id:++langId, name:'English',  proficiency:'Native' },
    { id:++langId, name:'Spanish',  proficiency:'Fluent' },
    { id:++langId, name:'Japanese', proficiency:'Basic' }
  ];
  renderT3LangForms();

  state.interests = 'Open Source, Photography, Hiking, Chess';
  document.getElementById('t3Interests').value = state.interests;

  renderAll();
}

// ── Local Storage ─────────────────────────
function saveState() {
  localStorage.setItem('resume_t3_state', JSON.stringify({
    state, expId, eduId, skId, langId
  }));
}

function loadState() {
  const saved = localStorage.getItem('resume_t3_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed.state);
      expId = parsed.expId || 0;
      eduId = parsed.eduId || 0;
      skId = parsed.skId || 0;
      langId = parsed.langId || 0;

      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.querySelector(`.color-btn[data-color="${state.theme}"]`);
      if (activeBtn) activeBtn.classList.add('active');
      const resume = document.getElementById('resumePreview');
      if (resume) resume.className = `resume-t3 theme-${state.theme}`;

      ['t3Name','t3Role','t3Email','t3Phone','t3Location','t3Linkedin','t3Github','t3Website'].forEach((id,i) => {
        const keys = ['name','role','email','phone','location','linkedin','github','website'];
        const el = document.getElementById(id); if(el) el.value = state.about[keys[i]] || '';
      });
      document.getElementById('t3Profile').value = state.profile || '';
      document.getElementById('t3Interests').value = state.interests || '';

      if (state.photo) {
        const ph = document.getElementById('t3PhotoPreview');
        const rm = document.getElementById('t3RemoveBtn');
        const ul = document.getElementById('t3UploadLabel');
        if (ph) { ph.src = state.photo; ph.classList.remove('hidden'); }
        if (rm) rm.classList.remove('hidden');
        if (ul) ul.style.display = 'none';
      }

      renderT3ExpForms();
      renderT3EduForms();
      renderT3SkillForms();
      renderT3LangForms();
      renderAll();
      return true;
    } catch(e) { console.error('Failed to load state', e); }
  }
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  if (!loadState()) {
    seedDemo();
  }
});
