/* =========================================
   BUILDER.JS – Resume Builder Core Logic
   ========================================= */

// ─────────────────────────────────────────
// 1. STATE
// ─────────────────────────────────────────
const state = {
  theme: 'purple',
  photo: '',
  about: {
    name: '', role: '', email: '',
    phone: '', address: '', linkedin: ''
  },
  education: [],   // { id, degree, school, startYear, endYear, gpa }
  skills: [],      // strings
  work: [],        // { id, title, company, type, startDate, endDate, description }
  projects: []     // { id, name, url, tech, points: [] }
};

let eduIdCounter  = 0;
let workIdCounter = 0;
let projIdCounter = 0;

// ─────────────────────────────────────────
// 2. THEME
// ─────────────────────────────────────────
const THEMES = {
  purple: '#805ad5', green: '#38a169', cyan: '#00b5d8',
  gray: '#718096',   red: '#e53e3e',   orange: '#dd6b20', pink: '#d53f8c'
};

document.querySelectorAll('.color-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const theme = btn.dataset.color;
    state.theme = theme;
    const resume = document.getElementById('resumePreview');
    resume.className = `resume theme-${theme}`;
    renderAll();
  });
});

// ─────────────────────────────────────────
// 3. TABS
// ─────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// ─────────────────────────────────────────
// 4. PHOTO UPLOAD
// ─────────────────────────────────────────
const photoInput   = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const uploadLabel  = document.getElementById('uploadLabel');
const removeBtn    = document.getElementById('removePhotoBtn');

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.photo = e.target.result;
    photoPreview.src = e.target.result;
    photoPreview.classList.remove('hidden');
    removeBtn.classList.remove('hidden');
    uploadLabel.style.display = 'none';
    renderAll();
  };
  reader.readAsDataURL(file);
});

function removePhoto() {
  state.photo = '';
  photoInput.value = '';
  photoPreview.classList.add('hidden');
  photoPreview.src = '';
  removeBtn.classList.add('hidden');
  uploadLabel.style.display = '';
  renderAll();
}

// ─────────────────────────────────────────
// 5. ABOUT FORM – live binding
// ─────────────────────────────────────────
function bindAboutField(inputId, key) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.addEventListener('input', () => {
    state.about[key] = el.value.trim();
    renderAll();
  });
}
bindAboutField('fullName', 'name');
bindAboutField('role',     'role');
bindAboutField('email',    'email');
bindAboutField('phone',    'phone');
bindAboutField('address',  'address');
bindAboutField('linkedin', 'linkedin');

// ─────────────────────────────────────────
// 6. EDUCATION
// ─────────────────────────────────────────
function addEducation() {
  const id = ++eduIdCounter;
  state.education.push({ id, degree: '', school: '', startYear: '', endYear: '', gpa: '' });
  renderEducationForms();
  renderAll();
}

function deleteEducation(id) {
  state.education = state.education.filter(e => e.id !== id);
  renderEducationForms();
  renderAll();
}

function renderEducationForms() {
  const container = document.getElementById('educationList');
  container.innerHTML = '';
  state.education.forEach(edu => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title">
          <i class="fas fa-graduation-cap" style="color:var(--primary);margin-right:6px"></i>
          Education Entry
        </span>
        <button class="entry-delete-btn" onclick="deleteEducation(${edu.id})" aria-label="Delete education">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1">
          <label>Degree / Qualification</label>
          <input type="text" id="eduDegree_${edu.id}" value="${escHtml(edu.degree)}" placeholder="e.g. B.Tech Computer Engineering" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>School / College</label>
          <input type="text" id="eduSchool_${edu.id}" value="${escHtml(edu.school)}" placeholder="e.g. MIT" />
        </div>
        <div class="form-group">
          <label>Start Year</label>
          <input type="text" id="eduStart_${edu.id}" value="${escHtml(edu.startYear)}" placeholder="2018" />
        </div>
        <div class="form-group">
          <label>End Year</label>
          <input type="text" id="eduEnd_${edu.id}" value="${escHtml(edu.endYear)}" placeholder="2022" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>GPA / Percentage (optional)</label>
          <input type="text" id="eduGpa_${edu.id}" value="${escHtml(edu.gpa)}" placeholder="e.g. 8.5 CGPA" />
        </div>
      </div>`;
    container.appendChild(card);

    // Bind live updates
    bindEntry(`eduDegree_${edu.id}`,  v => { edu.degree = v; renderAll(); });
    bindEntry(`eduSchool_${edu.id}`,  v => { edu.school = v; renderAll(); });
    bindEntry(`eduStart_${edu.id}`,   v => { edu.startYear = v; renderAll(); });
    bindEntry(`eduEnd_${edu.id}`,     v => { edu.endYear = v; renderAll(); });
    bindEntry(`eduGpa_${edu.id}`,     v => { edu.gpa = v; renderAll(); });
  });
}

// ─────────────────────────────────────────
// 7. SKILLS
// ─────────────────────────────────────────
function addSkill() {
  const input = document.getElementById('skillInput');
  const val   = input.value.trim();
  if (!val) return;
  if (state.skills.includes(val)) { input.value = ''; return; }
  state.skills.push(val);
  input.value = '';
  renderSkillsForm();
  renderAll();
}

function removeSkill(name) {
  state.skills = state.skills.filter(s => s !== name);
  renderSkillsForm();
  renderAll();
}

document.getElementById('skillInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); addSkill(); }
});

function renderSkillsForm() {
  const container = document.getElementById('skillsList');
  container.innerHTML = '';
  if (state.skills.length === 0) {
    container.innerHTML = '<p class="empty-placeholder">No skills added yet</p>';
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'skills-list-display';
  state.skills.forEach(skill => {
    const tag = document.createElement('span');
    tag.className = 'skill-tag';
    tag.innerHTML = `${escHtml(skill)} <button class="skill-remove" onclick="removeSkill('${escHtml(skill).replace(/'/g,"\\'")}')">×</button>`;
    wrap.appendChild(tag);
  });
  container.appendChild(wrap);
}

// ─────────────────────────────────────────
// 8. WORK EXPERIENCE
// ─────────────────────────────────────────
function addWork() {
  const id = ++workIdCounter;
  state.work.push({ id, title: '', company: '', type: 'Full-time', startDate: '', endDate: '', description: '' });
  renderWorkForms();
  renderAll();
}

function deleteWork(id) {
  state.work = state.work.filter(w => w.id !== id);
  renderWorkForms();
  renderAll();
}

function renderWorkForms() {
  const container = document.getElementById('workList');
  container.innerHTML = '';
  state.work.forEach(work => {
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title">
          <i class="fas fa-briefcase" style="color:var(--primary);margin-right:6px"></i>
          Work Entry
        </span>
        <button class="entry-delete-btn" onclick="deleteWork(${work.id})" aria-label="Delete work">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1">
          <label>Job Title</label>
          <input type="text" id="workTitle_${work.id}" value="${escHtml(work.title)}" placeholder="e.g. Full Stack Developer" />
        </div>
        <div class="form-group">
          <label>Company</label>
          <input type="text" id="workCompany_${work.id}" value="${escHtml(work.company)}" placeholder="Company Name" />
        </div>
        <div class="form-group">
          <label>Type</label>
          <select id="workType_${work.id}">
            <option value="Full-time"   ${work.type==='Full-time'   ?'selected':''}>Full-time</option>
            <option value="Part-time"   ${work.type==='Part-time'   ?'selected':''}>Part-time</option>
            <option value="Internship"  ${work.type==='Internship'  ?'selected':''}>Internship</option>
            <option value="Freelance"   ${work.type==='Freelance'   ?'selected':''}>Freelance</option>
            <option value="Contract"    ${work.type==='Contract'    ?'selected':''}>Contract</option>
          </select>
        </div>
        <div class="form-group">
          <label>Start Date</label>
          <input type="month" id="workStart_${work.id}" value="${work.startDate}" />
        </div>
        <div class="form-group">
          <label>End Date</label>
          <input type="month" id="workEnd_${work.id}" value="${work.endDate}" placeholder="Present" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Description / Achievements</label>
          <textarea id="workDesc_${work.id}" rows="4" placeholder="Describe your responsibilities and achievements...">${escHtml(work.description)}</textarea>
        </div>
      </div>`;
    container.appendChild(card);

    bindEntry(`workTitle_${work.id}`,   v => { work.title = v; renderAll(); });
    bindEntry(`workCompany_${work.id}`, v => { work.company = v; renderAll(); });
    bindEntry(`workType_${work.id}`,    v => { work.type = v; renderAll(); });
    bindEntry(`workStart_${work.id}`,   v => { work.startDate = v; renderAll(); });
    bindEntry(`workEnd_${work.id}`,     v => { work.endDate = v; renderAll(); });
    bindEntry(`workDesc_${work.id}`,    v => { work.description = v; renderAll(); });
  });
}

// ─────────────────────────────────────────
// 9. PROJECTS
// ─────────────────────────────────────────
function addProject() {
  const id = ++projIdCounter;
  state.projects.push({ id, name: '', url: '', tech: '', points: [''] });
  renderProjectForms();
  renderAll();
}

function deleteProject(id) {
  state.projects = state.projects.filter(p => p.id !== id);
  renderProjectForms();
  renderAll();
}

function addProjectPoint(projId) {
  const proj = state.projects.find(p => p.id === projId);
  if (!proj) return;
  proj.points.push('');
  renderProjectForms();
  renderAll();
}

function removeProjectPoint(projId, index) {
  const proj = state.projects.find(p => p.id === projId);
  if (!proj) return;
  proj.points.splice(index, 1);
  if (proj.points.length === 0) proj.points.push('');
  renderProjectForms();
  renderAll();
}

function renderProjectForms() {
  const container = document.getElementById('projectsList');
  container.innerHTML = '';
  state.projects.forEach(proj => {
    const pointsHtml = proj.points.map((pt, idx) => `
      <div class="point-row" style="display:flex;gap:6px;align-items:center;margin-bottom:6px">
        <input type="text"
          id="projPoint_${proj.id}_${idx}"
          value="${escHtml(pt)}"
          placeholder="Bullet point..."
          style="flex:1;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" />
        <button class="entry-delete-btn" style="flex-shrink:0"
          onclick="removeProjectPoint(${proj.id},${idx})" aria-label="Remove point">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join('');

    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-card-header">
        <span class="entry-card-title">
          <i class="fas fa-code" style="color:var(--primary);margin-right:6px"></i>
          Project Entry
        </span>
        <button class="entry-delete-btn" onclick="deleteProject(${proj.id})" aria-label="Delete project">
          <i class="fas fa-trash"></i>
        </button>
      </div>
      <div class="form-grid">
        <div class="form-group" style="grid-column:1/-1">
          <label>Project Name</label>
          <input type="text" id="projName_${proj.id}" value="${escHtml(proj.name)}" placeholder="e.g. Portfolio Website" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Live URL (optional)</label>
          <input type="url" id="projUrl_${proj.id}" value="${escHtml(proj.url)}" placeholder="https://yourproject.com" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Technologies Used</label>
          <input type="text" id="projTech_${proj.id}" value="${escHtml(proj.tech)}" placeholder="e.g. React, Node.js, MongoDB" />
        </div>
        <div class="form-group" style="grid-column:1/-1">
          <label>Bullet Points</label>
          <div id="projPoints_${proj.id}">${pointsHtml}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:6px"
            onclick="addProjectPoint(${proj.id})">
            <i class="fas fa-plus"></i> Add Point
          </button>
        </div>
      </div>`;
    container.appendChild(card);

    bindEntry(`projName_${proj.id}`, v => { proj.name = v; renderAll(); });
    bindEntry(`projUrl_${proj.id}`,  v => { proj.url  = v; renderAll(); });
    bindEntry(`projTech_${proj.id}`, v => { proj.tech = v; renderAll(); });

    proj.points.forEach((_, idx) => {
      bindEntry(`projPoint_${proj.id}_${idx}`, v => {
        proj.points[idx] = v;
        renderAll();
      });
    });
  });
}

// ─────────────────────────────────────────
// 10. RENDER ALL (Preview)
// ─────────────────────────────────────────
function renderAll() {
  renderHeader();
  renderContactBar();
  renderEducationPreview();
  renderSkillsPreview();
  renderWorkPreview();
  renderProjectsPreview();
  saveState();
}

/* --- Header --- */
function renderHeader() {
  const { name, role } = state.about;

  // Photo
  const resumePhoto = document.getElementById('resumePhoto');
  if (state.photo) {
    resumePhoto.src = state.photo;
    resumePhoto.classList.remove('hidden');
  } else {
    resumePhoto.classList.add('hidden');
  }

  // Name & Role
  document.getElementById('previewName').textContent = name || 'Your Name';
  document.getElementById('previewRole').textContent = role || 'Your Role';
}

/* --- Contact Bar --- */
function renderContactBar() {
  const { email, phone, address, linkedin } = state.about;
  setContactItem('previewEmail',   email,   email);
  setContactItem('previewPhone',   phone,   phone);
  setContactItem('previewAddress', address, address);
  setContactItem('previewLinkedin', linkedin,
    linkedin ? (linkedin.replace('https://','').replace('http://','').split('/')[1] || 'LinkedIn') : '');
}

function setContactItem(id, raw, display) {
  const el = document.getElementById(id);
  if (!el) return;
  const valEl = el.querySelector('.contact-val');
  if (raw && raw.trim()) {
    valEl.textContent = display;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

/* --- Education Preview --- */
function renderEducationPreview() {
  const container = document.getElementById('previewEducation');
  if (state.education.length === 0) {
    container.innerHTML = '<p class="empty-placeholder">No education added</p>';
    return;
  }
  container.innerHTML = state.education.map(edu => `
    <div class="edu-entry">
      <div class="edu-degree">${escHtml(edu.degree) || '<em style="color:#a0aec0">Degree</em>'}</div>
      <div class="edu-school">${escHtml(edu.school) || ''}</div>
      <div class="edu-meta">
        <span>${[edu.startYear, edu.endYear].filter(Boolean).join(' – ')}</span>
        ${edu.gpa ? `<span>${escHtml(edu.gpa)}</span>` : ''}
      </div>
    </div>`).join('');
}

/* --- Skills Preview --- */
function renderSkillsPreview() {
  const container = document.getElementById('previewSkills');
  if (state.skills.length === 0) {
    container.innerHTML = '<p class="empty-placeholder">No skills added</p>';
    return;
  }
  container.innerHTML = state.skills.map(s =>
    `<span class="skill-pill">${escHtml(s)}</span>`
  ).join('');
}

/* --- Work Preview --- */
function renderWorkPreview() {
  const container = document.getElementById('previewWork');
  if (state.work.length === 0) {
    container.innerHTML = '<p class="empty-placeholder">No work experience added</p>';
    return;
  }
  container.innerHTML = state.work.map(w => {
    const dates = [fmtMonth(w.startDate), w.endDate ? fmtMonth(w.endDate) : 'Present']
      .filter(Boolean).join(' – ');
    const descLines = w.description.trim()
      ? w.description.split('\n').filter(l => l.trim())
      : [];
    const descHtml = descLines.length
      ? `<div class="work-desc">${descLines.map(l => escHtml(l)).join('<br>')}</div>`
      : '';
    return `
      <div class="work-entry">
        <div class="work-title">${escHtml(w.title) || '<em style="color:#a0aec0">Job Title</em>'}</div>
        ${w.company ? `<div class="work-company">${escHtml(w.company)}${w.type ? ' · ' + escHtml(w.type) : ''}</div>` : ''}
        ${dates ? `<div class="work-dates">${dates}</div>` : ''}
        ${descHtml}
      </div>`;
  }).join('');
}

/* --- Projects Preview --- */
function renderProjectsPreview() {
  const container = document.getElementById('previewProjects');
  if (state.projects.length === 0) {
    container.innerHTML = '<p class="empty-placeholder">No projects added</p>';
    return;
  }
  container.innerHTML = state.projects.map(p => {
    const nameHtml = p.url
      ? `<a href="${escHtml(p.url)}" target="_blank" rel="noopener">${escHtml(p.name) || 'Project'}</a>
         <i class="fas fa-external-link-alt project-link-icon"></i>`
      : (escHtml(p.name) || '<em style="color:#a0aec0">Project Name</em>');

    const validPoints = p.points.filter(pt => pt.trim());
    const pointsHtml  = validPoints.length
      ? `<div class="project-desc"><ul>${validPoints.map(pt => `<li>${escHtml(pt)}</li>`).join('')}</ul></div>`
      : '';

    return `
      <div class="project-entry">
        <div class="project-name">${nameHtml}</div>
        ${p.tech ? `<div class="project-tech">${escHtml(p.tech)}</div>` : ''}
        ${pointsHtml}
      </div>`;
  }).join('');
}

// ─────────────────────────────────────────
// 11. DOWNLOAD (Print-to-PDF)
// ─────────────────────────────────────────
function downloadResume() {
  const btn = document.getElementById('downloadBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing…';
  btn.disabled = true;

  setTimeout(() => {
    window.print();
    btn.innerHTML = '<i class="fas fa-download"></i> Download';
    btn.disabled = false;
  }, 300);
}

// ─────────────────────────────────────────
// 11.5 RESET RESUME
// ─────────────────────────────────────────
function resetResume() {
  if (confirm("Are you sure you want to clear all data and start fresh?")) {
    localStorage.setItem('resume_builder_state', JSON.stringify({
      state: {
        theme: 'purple',
        photo: '',
        about: { name: '', role: '', email: '', phone: '', address: '', linkedin: '' },
        education: [],
        skills: [],
        work: [],
        projects: []
      },
      eduIdCounter: 0,
      workIdCounter: 0,
      projIdCounter: 0
    }));
    location.reload();
  }
}

// ─────────────────────────────────────────
// 12. UTILITIES
// ─────────────────────────────────────────

/** Bind an input/textarea/select to a callback */
function bindEntry(id, callback) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => callback(el.value));
  el.addEventListener('change', () => callback(el.value));
}

/** Escape HTML to prevent XSS in innerHTML */
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/** Format YYYY-MM month input to MMM YYYY */
function fmtMonth(val) {
  if (!val) return '';
  const [y, m] = val.split('-');
  if (!y) return val;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return m ? `${months[parseInt(m,10)-1]} ${y}` : y;
}

// ─────────────────────────────────────────
// 13. NAVBAR (builder page)
// ─────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// ─────────────────────────────────────────
// 14. SEED DEMO DATA (so preview is not blank)
// ─────────────────────────────────────────
function seedDemo() {
  // About
  const about = { name:'Jhon Doe', role:'Full Stack Web Developer',
    email:'jhondoe@gmail.com', phone:'+918559584846',
    address:'Pune, MH', linkedin:'https://linkedin.com/in/jhondoe' };
  Object.entries(about).forEach(([k,v]) => {
    state.about[k] = v;
    const el = document.getElementById(k === 'name' ? 'fullName' : k);
    if (el) el.value = v;
  });

  // Education
  state.education = [{
    id: ++eduIdCounter,
    degree: 'B.Tech Computer Engineering',
    school: 'College of Engineering Pune',
    startYear: '2014', endYear: '2018', gpa: '8.7 CGPA'
  }];
  renderEducationForms();

  // Skills
  state.skills = ['JavaScript','ReactJS','NodeJS','MongoDB','ExpressJS',
    'PHP','.Net','Java','RestAPI','jQuery','MySQL','Ajax','GitHub','HTML','CSS'];
  renderSkillsForm();

  // Work
  state.work = [{
    id: ++workIdCounter,
    title: 'Full Stack Developer',
    company: 'XYZ Infotech Services',
    type: 'Full-time',
    startDate: '2018-03',
    endDate: '2021-12',
    description: 'Fixed bugs from existing websites and implemented enhancements that significantly improved web functionality and speed.'
  }];
  renderWorkForms();

  // Projects
  state.projects = [{
    id: ++projIdCounter,
    name: 'Portfolio Website',
    url: 'https://example.com',
    tech: 'React, Node.js, MongoDB',
    points: ['Built a responsive portfolio showcasing projects and skills.',
             'Integrated a contact form with email notifications.']
  }];
  renderProjectForms();

  renderAll();
}

// ─────────────────────────────────────────
// 14.5 LOCAL STORAGE
// ─────────────────────────────────────────
function saveState() {
  localStorage.setItem('resume_builder_state', JSON.stringify({
    state, eduIdCounter, workIdCounter, projIdCounter
  }));
}

function loadState() {
  const saved = localStorage.getItem('resume_builder_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed.state);
      eduIdCounter = parsed.eduIdCounter || 0;
      workIdCounter = parsed.workIdCounter || 0;
      projIdCounter = parsed.projIdCounter || 0;

      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.querySelector(`.color-btn[data-color="${state.theme}"]`);
      if (activeBtn) activeBtn.classList.add('active');
      const resume = document.getElementById('resumePreview');
      if (resume) resume.className = `resume theme-${state.theme}`;

      Object.entries(state.about).forEach(([k, v]) => {
        const el = document.getElementById(k === 'name' ? 'fullName' : k);
        if (el) el.value = v;
      });

      if (state.photo) {
        const photoPreview = document.getElementById('photoPreview');
        const removeBtn    = document.getElementById('removePhotoBtn');
        const uploadLabel  = document.getElementById('uploadLabel');
        photoPreview.src = state.photo;
        photoPreview.classList.remove('hidden');
        if(removeBtn) removeBtn.classList.remove('hidden');
        if(uploadLabel) uploadLabel.style.display = 'none';
      }

      renderEducationForms();
      renderSkillsForm();
      renderWorkForms();
      renderProjectForms();
      // Need to run render without calling saveState recursively 
      // but saveState isn't an issue since it just overwrites.
      renderAll();
      return true;
    } catch(e) { console.error('Failed to load state', e); }
  }
  return false;
}

// ─────────────────────────────────────────
// 15. INIT
// ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (!loadState()) {
    seedDemo();
  }
});
