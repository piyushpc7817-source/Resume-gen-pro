/* =========================================
   TEMPLATE2.JS – Executive Pro Builder Logic
   ========================================= */

// ── State ─────────────────────────────────
const state = {
  theme: 'gray',
  about: { name:'', location:'', email:'', phone:'', linkedin:'' },
  summary: '',
  experience: [],
  consultancy: [],
  education: [],
  skillGroups: []
};
let expId=0, conId=0, eduId=0, sgId=0;

// ── Theme ─────────────────────────────────
document.querySelectorAll('.color-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.theme = btn.dataset.color;
    document.getElementById('resumePreview').className = `resume-t2 theme-${state.theme}`;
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

// ── About Fields ──────────────────────────
[['t2Name','name'],['t2Location','location'],['t2Email','email'],
 ['t2Phone','phone'],['t2Linkedin','linkedin']].forEach(([id, key]) => {
  document.getElementById(id)?.addEventListener('input', e => {
    state.about[key] = e.target.value;
    renderAll();
  });
});

// ── Summary ───────────────────────────────
document.getElementById('t2Summary')?.addEventListener('input', e => {
  state.summary = e.target.value;
  renderAll();
});

// ── EXPERIENCE ────────────────────────────
function addExperience() {
  expId++;
  state.experience.push({ id:expId, title:'', company:'', startDate:'', endDate:'', location:'', bullets:[''] });
  renderExperienceForms();
  renderAll();
}
function deleteExperience(id) {
  state.experience = state.experience.filter(e => e.id !== id);
  renderExperienceForms(); renderAll();
}
function addExpBullet(id) {
  const e = state.experience.find(e=>e.id===id);
  if(e) { e.bullets.push(''); renderExperienceForms(); renderAll(); }
}
function removeExpBullet(id, idx) {
  const e = state.experience.find(e=>e.id===id);
  if(e) { e.bullets.splice(idx,1); if(!e.bullets.length) e.bullets.push(''); renderExperienceForms(); renderAll(); }
}
function renderExperienceForms() {
  const c = document.getElementById('experienceList');
  c.innerHTML = '';
  state.experience.forEach(exp => {
    const bulletsHtml = exp.bullets.map((b,i) => `
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:5px">
        <input type="text" id="expBullet_${exp.id}_${i}" value="${esc(b)}" placeholder="Bullet point..."
          style="flex:1;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" />
        <button class="entry-delete-btn" style="flex-shrink:0" onclick="removeExpBullet(${exp.id},${i})">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join('');
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-briefcase" style="color:var(--primary);margin-right:6px"></i> Experience</span>
        <button class="entry-delete-btn" onclick="deleteExperience(${exp.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Job Title</label>
          <input type="text" id="expTitle_${exp.id}" value="${esc(exp.title)}" placeholder="e.g. CEO & Founder" /></div>
        <div class="form-group"><label>Company</label>
          <input type="text" id="expCompany_${exp.id}" value="${esc(exp.company)}" placeholder="Company Name" /></div>
        <div class="form-group"><label>Location</label>
          <input type="text" id="expLoc_${exp.id}" value="${esc(exp.location)}" placeholder="e.g. Seoul, Korea" /></div>
        <div class="form-group"><label>Start</label>
          <input type="month" id="expStart_${exp.id}" value="${exp.startDate}" /></div>
        <div class="form-group"><label>End</label>
          <input type="month" id="expEnd_${exp.id}" value="${exp.endDate}" placeholder="Present" /></div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Bullet Points</label>
          <div id="expBullets_${exp.id}">${bulletsHtml}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:6px" onclick="addExpBullet(${exp.id})">
            <i class="fas fa-plus"></i> Add Point
          </button>
        </div>
      </div>`;
    c.appendChild(card);
    bind(`expTitle_${exp.id}`,  v => { exp.title=v; renderAll(); });
    bind(`expCompany_${exp.id}`,v => { exp.company=v; renderAll(); });
    bind(`expLoc_${exp.id}`,    v => { exp.location=v; renderAll(); });
    bind(`expStart_${exp.id}`,  v => { exp.startDate=v; renderAll(); });
    bind(`expEnd_${exp.id}`,    v => { exp.endDate=v; renderAll(); });
    exp.bullets.forEach((_,i) => bind(`expBullet_${exp.id}_${i}`, v => { exp.bullets[i]=v; renderAll(); }));
  });
}

// ── CONSULTANCY (same shape as experience) ─
function addConsultancy() {
  conId++;
  state.consultancy.push({ id:conId, title:'', company:'', type:'', startDate:'', endDate:'', bullets:[''] });
  renderConsultancyForms(); renderAll();
}
function deleteConsultancy(id) {
  state.consultancy = state.consultancy.filter(c => c.id !== id);
  renderConsultancyForms(); renderAll();
}
function addConBullet(id) {
  const c = state.consultancy.find(c=>c.id===id);
  if(c) { c.bullets.push(''); renderConsultancyForms(); renderAll(); }
}
function removeConBullet(id, idx) {
  const c = state.consultancy.find(c=>c.id===id);
  if(c) { c.bullets.splice(idx,1); if(!c.bullets.length) c.bullets.push(''); renderConsultancyForms(); renderAll(); }
}
function renderConsultancyForms() {
  const cont = document.getElementById('consultancyList');
  cont.innerHTML = '';
  state.consultancy.forEach(con => {
    const bulletsHtml = con.bullets.map((b,i) => `
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:5px">
        <input type="text" id="conBullet_${con.id}_${i}" value="${esc(b)}" placeholder="Bullet point..."
          style="flex:1;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" />
        <button class="entry-delete-btn" style="flex-shrink:0" onclick="removeConBullet(${con.id},${i})">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join('');
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-handshake" style="color:var(--primary);margin-right:6px"></i> Consultancy Role</span>
        <button class="entry-delete-btn" onclick="deleteConsultancy(${con.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Role / Title</label>
          <input type="text" id="conTitle_${con.id}" value="${esc(con.title)}" placeholder="e.g. Early-Stage Startup Architect" /></div>
        <div class="form-group"><label>Client / Company</label>
          <input type="text" id="conCompany_${con.id}" value="${esc(con.company)}" placeholder="Client / Organization" /></div>
        <div class="form-group"><label>Type</label>
          <input type="text" id="conType_${con.id}" value="${esc(con.type)}" placeholder="e.g. Independent Consultant" /></div>
        <div class="form-group"><label>Start</label>
          <input type="month" id="conStart_${con.id}" value="${con.startDate}" /></div>
        <div class="form-group"><label>End</label>
          <input type="month" id="conEnd_${con.id}" value="${con.endDate}" /></div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Bullet Points</label>
          <div id="conBullets_${con.id}">${bulletsHtml}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:6px" onclick="addConBullet(${con.id})">
            <i class="fas fa-plus"></i> Add Point
          </button>
        </div>
      </div>`;
    cont.appendChild(card);
    bind(`conTitle_${con.id}`,   v => { con.title=v; renderAll(); });
    bind(`conCompany_${con.id}`, v => { con.company=v; renderAll(); });
    bind(`conType_${con.id}`,    v => { con.type=v; renderAll(); });
    bind(`conStart_${con.id}`,   v => { con.startDate=v; renderAll(); });
    bind(`conEnd_${con.id}`,     v => { con.endDate=v; renderAll(); });
    con.bullets.forEach((_,i) => bind(`conBullet_${con.id}_${i}`, v => { con.bullets[i]=v; renderAll(); }));
  });
}

// ── EDUCATION ─────────────────────────────
function addEducation2() {
  eduId++;
  state.education.push({ id:eduId, degree:'', university:'', year:'', honor:'' });
  renderEducationForms(); renderAll();
}
function deleteEducation2(id) {
  state.education = state.education.filter(e => e.id !== id);
  renderEducationForms(); renderAll();
}
function renderEducationForms() {
  const c = document.getElementById('educationList2');
  c.innerHTML = '';
  state.education.forEach(edu => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-graduation-cap" style="color:var(--primary);margin-right:6px"></i> Education</span>
        <button class="entry-delete-btn" onclick="deleteEducation2(${edu.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Degree / Qualification</label>
          <input type="text" id="edu2Degree_${edu.id}" value="${esc(edu.degree)}" placeholder="e.g. Bachelor of Science in Economics" /></div>
        <div class="form-group" style="grid-column:1/-1"><label>University / Institution</label>
          <input type="text" id="edu2Uni_${edu.id}" value="${esc(edu.university)}" placeholder="e.g. University of Wisconsin – Madison" /></div>
        <div class="form-group"><label>Graduation Year</label>
          <input type="text" id="edu2Year_${edu.id}" value="${esc(edu.year)}" placeholder="2018" /></div>
        <div class="form-group"><label>Honor / Scholarship</label>
          <input type="text" id="edu2Honor_${edu.id}" value="${esc(edu.honor)}" placeholder="e.g. Powers-Knapp Scholar" /></div>
      </div>`;
    c.appendChild(card);
    bind(`edu2Degree_${edu.id}`, v => { edu.degree=v; renderAll(); });
    bind(`edu2Uni_${edu.id}`,    v => { edu.university=v; renderAll(); });
    bind(`edu2Year_${edu.id}`,   v => { edu.year=v; renderAll(); });
    bind(`edu2Honor_${edu.id}`,  v => { edu.honor=v; renderAll(); });
  });
}

// ── SKILL GROUPS ──────────────────────────
function addSkillGroup() {
  sgId++;
  state.skillGroups.push({ id:sgId, category:'', skills:'' });
  renderSkillGroupForms(); renderAll();
}
function deleteSkillGroup(id) {
  state.skillGroups = state.skillGroups.filter(s => s.id !== id);
  renderSkillGroupForms(); renderAll();
}
function renderSkillGroupForms() {
  const c = document.getElementById('skillGroupList');
  c.innerHTML = '';
  state.skillGroups.forEach(sg => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title"><i class="fas fa-layer-group" style="color:var(--primary);margin-right:6px"></i> Skill Group</span>
        <button class="entry-delete-btn" onclick="deleteSkillGroup(${sg.id})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1"><label>Category Name</label>
          <input type="text" id="sgCat_${sg.id}" value="${esc(sg.category)}" placeholder="e.g. Leadership, Technical, Tools" /></div>
        <div class="form-group" style="grid-column:1/-1"><label>Skills (comma separated)</label>
          <input type="text" id="sgSkills_${sg.id}" value="${esc(sg.skills)}" placeholder="e.g. Speaking, Product Management, React" /></div>
      </div>`;
    c.appendChild(card);
    bind(`sgCat_${sg.id}`,    v => { sg.category=v; renderAll(); });
    bind(`sgSkills_${sg.id}`, v => { sg.skills=v; renderAll(); });
  });
}

// ── RENDER ALL ────────────────────────────
function renderAll() {
  // Name
  document.getElementById('t2PreviewName').textContent = state.about.name || 'Your Name';
  // Contact bar
  setCI('t2PLocation', state.about.location);
  setCI('t2PEmail',    state.about.email);
  setCI('t2PPhone',    state.about.phone);
  setCI('t2PLinkedin', state.about.linkedin);
  // Summary
  const sumEl = document.getElementById('t2PreviewSummary');
  sumEl.innerHTML = state.summary.trim()
    ? esc(state.summary).replace(/\n/g,'<br>')
    : '<span class="t2-empty">Add your professional summary...</span>';
  // Experience
  const expEl = document.getElementById('t2PreviewExperience');
  expEl.innerHTML = state.experience.length
    ? state.experience.map(e => renderExpHtml(e)).join('')
    : '<p class="t2-empty">No experience added yet</p>';
  // Consultancy
  const conEl = document.getElementById('t2PreviewConsultancy');
  conEl.innerHTML = state.consultancy.length
    ? state.consultancy.map(c => renderConHtml(c)).join('')
    : '<p class="t2-empty">No consultancy roles added yet</p>';
  // Education
  const eduEl = document.getElementById('t2PreviewEducation');
  eduEl.innerHTML = state.education.length
    ? state.education.map(e => `
        <div class="t2-edu-entry">
          <div class="t2-edu-degree">${esc(e.degree)||'<em style="color:#bbb">Degree</em>'}</div>
          <div class="t2-edu-school">
            ${esc(e.university)||''}
            ${e.honor ? `<span>· ${esc(e.honor)}</span>` : ''}
            ${e.year  ? `<span>· ${esc(e.year)}</span>` : ''}
          </div>
        </div>`).join('')
    : '<p class="t2-empty">No education added yet</p>';
  // Skills
  const skEl = document.getElementById('t2PreviewSkills');
  skEl.innerHTML = state.skillGroups.filter(sg => sg.category||sg.skills).length
    ? state.skillGroups.map(sg => `
        <div class="t2-skill-group">
          <span class="t2-skill-category">${esc(sg.category)}: </span>${esc(sg.skills)}
        </div>`).join('')
    : '<p class="t2-empty">No skills added yet</p>';
  saveState();
}

function renderExpHtml(e) {
  const dates = [fmtM(e.startDate), e.endDate ? fmtM(e.endDate) : 'Present'].filter(Boolean).join('—');
  const meta  = [dates, e.location].filter(Boolean).join(',  ');
  const validBullets = e.bullets.filter(b => b.trim());
  return `<div class="t2-exp-entry">
    <div class="t2-exp-top">
      <div class="t2-exp-title">${esc(e.title)||'<em style="color:#bbb">Job Title</em>'}</div>
      ${meta ? `<div class="t2-exp-meta">${esc(meta)}</div>` : ''}
    </div>
    ${e.company ? `<div class="t2-exp-company">${esc(e.company)}</div>` : ''}
    ${validBullets.length ? `<ul class="t2-exp-bullets">${validBullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>` : ''}
  </div>`;
}

function renderConHtml(c) {
  const dates = [fmtM(c.startDate), c.endDate ? fmtM(c.endDate) : 'Present'].filter(Boolean).join(' – ');
  const meta  = [c.type, dates].filter(Boolean).join(' · ');
  const validBullets = c.bullets.filter(b => b.trim());
  return `<div class="t2-exp-entry">
    <div class="t2-exp-top">
      <div class="t2-exp-title">${esc(c.title)||'<em style="color:#bbb">Role Title</em>'}</div>
    </div>
    ${c.company ? `<div class="t2-exp-company">${esc(c.company)}${meta ? ' · ' + esc(meta) : ''}</div>` : ''}
    ${validBullets.length ? `<ul class="t2-exp-bullets">${validBullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>` : ''}
  </div>`;
}

function setCI(id, val) {
  const el = document.getElementById(id);
  if (!el) return;
  const sp = el.querySelector('span');
  if (val && val.trim()) { if(sp) sp.textContent = val; el.classList.remove('hidden'); }
  else el.classList.add('hidden');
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
    localStorage.setItem('resume_t2_state', JSON.stringify({
      state: {
        theme: 'gray',
        about: { name:'', location:'', email:'', phone:'', linkedin:'' },
        summary: '',
        experience: [],
        consultancy: [],
        education: [],
        skillGroups: []
      },
      expId: 0,
      conId: 0,
      eduId: 0,
      sgId: 0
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
  state.about = { name:'Charles Bloomberg', location:'Seoul, South Korea', email:'charlesbloomberg@gmail.com', phone:'(621) 709-5548', linkedin:'in/cbloomberg' };
  document.getElementById('t2Name').value = state.about.name;
  document.getElementById('t2Location').value = state.about.location;
  document.getElementById('t2Email').value = state.about.email;
  document.getElementById('t2Phone').value = state.about.phone;
  document.getElementById('t2Linkedin').value = state.about.linkedin;

  state.summary = 'Passion for building inspiring companies through industry-leading tech, design, and execution. An experienced early-stage global executive with an economics degree from the University of Wisconsin – Madison. Looking to join as a global startup consultant.';
  document.getElementById('t2Summary').value = state.summary;

  state.experience = [
    { id:++expId, title:'CEO & Founder', company:'Rezi', location:'Seoul, South Korea', startDate:'2015-08', endDate:'', bullets:[
      'Built Rezi – the most loved resume software in the world, trusted by over 124,000 users.',
      'Founded Rezi at the age of 22. At 23, successfully globalized into South Korea.',
      'Collaborated with the development team to engineer scalable partnership strategies.'
    ]},
    { id:++expId, title:'Web Developer', company:'Kaplan', location:'La Crosse, WI', startDate:'2015-05', endDate:'2015-11', bullets:[
      'Executed website redesign using Expression Engine as a CMS.',
      'Optimized 3 landing page variants using HTML, A/B testing software.'
    ]}
  ];
  renderExperienceForms();

  state.consultancy = [
    { id:++conId, title:'Early-Stage Startup Architect', company:'Independant Startup Consultant', type:'Independent Consultant', startDate:'2020-06', endDate:'', bullets:[
      'Worked with 3 global founders to bring well-executed MVPs to market.',
      'Flashfeed, a media creation platform; SharedHomes, a rental platform; LV Global, international business consultancy.'
    ]}
  ];
  renderConsultancyForms();

  state.education = [
    { id:++eduId, degree:'Bachelor of Science in Economics with a Mathematics Emphasis', university:'University of Wisconsin – Madison', year:'2014', honor:'Powers-Knapp Scholar' }
  ];
  renderEducationForms();

  state.skillGroups = [
    { id:++sgId, category:'Leadership', skills:'Speaking, Fundraising, Product Development, Communication, Partnerships, International Marketing' },
    { id:++sgId, category:'Front End', skills:'HTML, CSS, Bootstrap, Webflow | Design: Photoshop, Illustrator, Sketch' },
    { id:++sgId, category:'Fields of Interest', skills:'Early-Stage Fundraising, Global Entrepreneurship, Web Design, Growth' }
  ];
  renderSkillGroupForms();

  renderAll();
}

// ── Local Storage ─────────────────────────
function saveState() {
  localStorage.setItem('resume_t2_state', JSON.stringify({
    state, expId, conId, eduId, sgId
  }));
}

function loadState() {
  const saved = localStorage.getItem('resume_t2_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed.state);
      expId = parsed.expId || 0;
      conId = parsed.conId || 0;
      eduId = parsed.eduId || 0;
      sgId = parsed.sgId || 0;

      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.querySelector(`.color-btn[data-color="${state.theme}"]`);
      if (activeBtn) activeBtn.classList.add('active');
      const resume = document.getElementById('resumePreview');
      if (resume) resume.className = `resume-t2 theme-${state.theme}`;

      document.getElementById('t2Name').value = state.about.name || '';
      document.getElementById('t2Location').value = state.about.location || '';
      document.getElementById('t2Email').value = state.about.email || '';
      document.getElementById('t2Phone').value = state.about.phone || '';
      document.getElementById('t2Linkedin').value = state.about.linkedin || '';
      document.getElementById('t2Summary').value = state.summary || '';

      renderExperienceForms();
      renderConsultancyForms();
      renderEducationForms();
      renderSkillGroupForms();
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
