/* =========================================
   ATS.JS – ATS Resume Scoring Engine
   ========================================= */

// ── Navbar ────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 20));
hamburger?.addEventListener('click', () => { hamburger.classList.toggle('open'); navLinks.classList.toggle('open'); });

// ── Word count ────────────────────────────
document.getElementById('resumeText').addEventListener('input', function() {
  updateWordCount(this, 'resumeWordCount');
});
document.getElementById('jdText').addEventListener('input', function() {
  updateWordCount(this, 'jdWordCount');
});
function updateWordCount(el, countId) {
  const words = el.value.trim().split(/\s+/).filter(Boolean).length;
  document.getElementById(countId).textContent = words + ' words';
}
function clearField(id) { document.getElementById(id).value = ''; updateWordCount(document.getElementById(id), id === 'resumeText' ? 'resumeWordCount' : 'jdWordCount'); }

// ── Sample Data ───────────────────────────
function loadSampleResume() {
  document.getElementById('resumeText').value = `John Smith
Senior Software Engineer | john.smith@email.com | +1-555-0100 | LinkedIn: in/johnsmith | San Francisco, CA

PROFESSIONAL SUMMARY
Results-driven software engineer with 6+ years of experience designing and building scalable web applications. Proven track record of delivering high-performance solutions using React, Node.js, and AWS. Passionate about clean code, mentorship, and agile methodologies.

WORK EXPERIENCE
Senior Software Engineer – TechCorp Inc. (Jan 2021 – Present)
• Led migration of monolithic application to microservices architecture, reducing deployment time by 65%
• Built real-time dashboard using React and WebSocket, improving user engagement by 40%
• Mentored a team of 5 junior engineers through code reviews and pair programming sessions
• Optimized PostgreSQL queries reducing average response time from 800ms to 120ms
• Implemented CI/CD pipelines using GitHub Actions, cutting release cycles from 2 weeks to 2 days

Software Engineer – StartupXYZ (Mar 2018 – Dec 2020)
• Developed RESTful APIs using Node.js and Express serving 50,000+ daily active users
• Built automated testing suite with Jest achieving 85% code coverage
• Integrated third-party payment gateway processing $2M+ monthly transactions
• Collaborated with cross-functional teams in agile sprints using JIRA

EDUCATION
Bachelor of Science in Computer Science – University of California, Berkeley (2017)
GPA: 3.8 / 4.0

SKILLS
Languages: JavaScript, TypeScript, Python, Java, SQL
Frontend: React, Next.js, Vue.js, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express, Django, REST APIs, GraphQL
Databases: PostgreSQL, MongoDB, Redis, MySQL
Cloud & DevOps: AWS (EC2, S3, Lambda, RDS), Docker, Kubernetes, CI/CD, Terraform
Tools: Git, JIRA, Figma, VS Code, Postman

CERTIFICATIONS
AWS Certified Solutions Architect – Associate (2022)
Google Cloud Professional Developer (2023)

PROJECTS
E-Commerce Platform (github.com/johnsmith/ecommerce)
• Full-stack application with React frontend and Node.js backend
• Handles 10,000+ concurrent users with 99.9% uptime`;
  updateWordCount(document.getElementById('resumeText'), 'resumeWordCount');
}

function loadSampleJD() {
  document.getElementById('jdText').value = `Senior Software Engineer – InnovateTech

About the Role:
We are seeking an experienced Senior Software Engineer to join our growing engineering team. You will design, build, and maintain high-performance web applications that serve millions of users worldwide.

Requirements:
• 5+ years of experience in software development
• Strong proficiency in JavaScript, TypeScript, and React
• Backend experience with Node.js and RESTful API design
• Experience with AWS cloud services (EC2, S3, Lambda)
• Proficiency with Docker and Kubernetes for containerization
• Database experience with PostgreSQL and MongoDB
• Familiarity with CI/CD pipelines and DevOps practices
• Experience with microservices architecture
• Strong understanding of agile/scrum methodologies
• Excellent problem-solving and communication skills
• Experience mentoring junior developers is a plus
• Bachelor's degree in Computer Science or related field

Nice to Have:
• GraphQL experience
• Redis caching knowledge
• Terraform or infrastructure as code experience
• Open source contributions

Responsibilities:
• Design and implement scalable, maintainable software solutions
• Collaborate with product managers and designers in agile sprints
• Conduct thorough code reviews and enforce best practices
• Optimize application performance and resolve technical debt
• Participate in on-call rotations for production systems
• Document technical decisions and architecture

We offer: Competitive salary, equity, full benefits, remote-first culture.`;
  updateWordCount(document.getElementById('jdText'), 'jdWordCount');
}

// ── STOP WORDS ────────────────────────────
const STOP_WORDS = new Set(['a','an','the','and','or','but','in','on','at','to','for','of','with','by','from','is','are','was','were','be','been','being','have','has','had','do','does','did','will','would','could','should','may','might','must','shall','can','that','this','these','those','we','you','your','our','their','its','as','if','when','which','who','what','how','all','any','each','more','most','other','some','such','no','not','only','same','so','than','too','very','just','also','about','into','through','during','before','after','above','below','between','out','off','over','under','again','further','then','once','here','there','both','few','now','i','my','me','he','she','they','his','her','it','we','us']);

// ── SKILL DATABASES ───────────────────────
const TECH_SKILLS = ['javascript','typescript','python','java','c++','c#','go','ruby','swift','kotlin','php','r','scala','rust','dart','html','css','html5','css3','sql','bash','shell','powershell','react','angular','vue','nextjs','nuxt','svelte','jquery','bootstrap','tailwind','tailwindcss','nodejs','express','django','flask','fastapi','spring','laravel','rails','asp.net','graphql','rest','restful','api','grpc','websocket','postgresql','mysql','sqlite','mongodb','redis','cassandra','dynamodb','elasticsearch','firebase','oracle','mariadb','aws','azure','gcp','docker','kubernetes','terraform','ansible','jenkins','ci/cd','github actions','linux','nginx','apache','kafka','rabbitmq','celery','webpack','vite','babel','jest','mocha','cypress','selenium','playwright','git','jira','confluence','figma','photoshop','agile','scrum','tdd','bdd','microservices','devops','devsecops','machine learning','ml','ai','data science','pandas','numpy','tensorflow','pytorch','scikit-learn','opencv'];

const SOFT_SKILLS = ['leadership','communication','teamwork','collaboration','problem-solving','analytical','management','mentoring','mentorship','presentation','negotiation','adaptability','creativity','innovation','time management','critical thinking','attention to detail','interpersonal','decision making','conflict resolution','strategic thinking'];

const SECTION_PATTERNS = {
  contact:      { regex: /(\b[\w.+-]+@[\w-]+\.\w+\b|\+?[\d\s\-().]{10,}|linkedin\.com)/i, label: 'Contact Information', tip: 'Add email, phone and LinkedIn' },
  summary:      { regex: /\b(summary|objective|profile|about me|overview|professional statement)\b/i, label: 'Professional Summary', tip: 'Add a 3-5 sentence summary at the top' },
  experience:   { regex: /\b(experience|employment|work history|professional experience|career history|positions?|roles?)\b/i, label: 'Work Experience', tip: 'Add a dedicated Work Experience section' },
  education:    { regex: /\b(education|academic|degree|university|college|bachelor|master|phd|mba|diploma|qualification)\b/i, label: 'Education', tip: 'Add your education history' },
  skills:       { regex: /\b(skills|technical skills|competencies|expertise|technologies|proficiencies)\b/i, label: 'Skills Section', tip: 'Add a dedicated Skills section' },
  achievements: { regex: /(\d+%|\$[\d,]+|\d+x|\d+k\b|\d+\s*million|\d+\s*users|\d+\s*team|\d+\s*engineers?)/i, label: 'Quantified Achievements', tip: 'Add numbers, percentages and metrics to experience bullets' },
  certifications:{ regex: /\b(certif|certified|certification|license|accreditation|credential)\b/i, label: 'Certifications', tip: '(Optional) Add relevant certifications' },
};

const ACTION_VERBS = ['achieved','accelerated','accomplished','administered','analyzed','architected','automated','built','collaborated','coordinated','created','decreased','delivered','designed','developed','directed','drove','enhanced','engineered','established','exceeded','executed','expanded','grew','implemented','improved','increased','initiated','integrated','launched','led','managed','mentored','migrated','optimized','oversaw','owned','partnered','pioneered','reduced','refactored','resolved','scaled','shipped','spearheaded','streamlined','transformed','upgraded'];

// ── MAIN ANALYSIS ─────────────────────────
function runAnalysis() {
  const resume = document.getElementById('resumeText').value.trim();
  const jd     = document.getElementById('jdText').value.trim();
  if (!resume || !jd) { alert('Please paste both your resume and the job description.'); return; }

  const btn = document.getElementById('analyzeBtn');
  btn.classList.add('loading');
  btn.querySelector('span').textContent = 'Analyzing…';
  btn.disabled = true;

  setTimeout(() => {
    const result = analyze(resume, jd);
    displayResults(result);
    btn.classList.remove('loading');
    btn.querySelector('span').textContent = 'Analyze My Resume';
    btn.disabled = false;
    document.getElementById('atsResults').classList.remove('hidden');
    document.getElementById('atsResults').scrollIntoView({ behavior:'smooth', block:'start' });
  }, 800);
}

function reAnalyze() {
  document.getElementById('atsResults').classList.add('hidden');
  document.getElementById('atsInputs').scrollIntoView({ behavior:'smooth' });
}

// ── CORE ENGINE ───────────────────────────
function analyze(resume, jd) {
  const resumeLower = resume.toLowerCase();
  const jdLower     = jd.toLowerCase();

  // 1. Extract JD keywords
  const jdKeywords  = extractKeywords(jd, 60);
  const jdKeySet    = new Set(jdKeywords.map(k => k.word));
  const matched     = jdKeywords.filter(k => resumeLower.includes(k.word));
  const missing     = jdKeywords.filter(k => !resumeLower.includes(k.word));

  // 2. Keyword score
  const kwScore = Math.round((matched.length / Math.max(jdKeywords.length, 1)) * 100);

  // 3. Skills analysis
  const jdSkills      = TECH_SKILLS.filter(s => jdLower.includes(s));
  const resumeSkills  = TECH_SKILLS.filter(s => resumeLower.includes(s));
  const matchedSkills = jdSkills.filter(s => resumeLower.includes(s));
  const missingSkills = jdSkills.filter(s => !resumeLower.includes(s));
  const extraSkills   = resumeSkills.filter(s => !jdSkills.includes(s));
  const skillScore    = jdSkills.length ? Math.round((matchedSkills.length / jdSkills.length) * 100) : 70;

  // 4. Soft skills
  const jdSoft      = SOFT_SKILLS.filter(s => jdLower.includes(s));
  const resumeSoft  = SOFT_SKILLS.filter(s => resumeLower.includes(s));
  const matchedSoft = jdSoft.filter(s => resumeLower.includes(s));

  // 5. Section completeness
  const sections = {};
  let sectionScore = 0;
  const weights = { contact:20, summary:15, experience:25, education:15, skills:15, achievements:10 };
  for (const [key, cfg] of Object.entries(SECTION_PATTERNS)) {
    if (key === 'certifications') { sections[key] = { found: cfg.regex.test(resume), cfg, weight:0 }; continue; }
    const found = cfg.regex.test(resume);
    sections[key] = { found, cfg, weight: weights[key] || 0 };
    if (found) sectionScore += weights[key] || 0;
  }

  // 6. Quantification score
  const numbers = (resume.match(/\d+%|\$[\d,]+|\d[\d,]*\+?\s*(users?|clients?|engineers?|team|projects?|people|months?|years?|million|billion|k\b)/gi) || []).length;
  const quantScore = Math.min(100, numbers * 12);

  // 7. Action verbs score
  const verbMatches = ACTION_VERBS.filter(v => new RegExp(`\\b${v}ed?\\b|\\b${v}s\\b|\\b${v}ing\\b`, 'i').test(resume));
  const verbScore   = Math.min(100, verbMatches.length * 14);

  // 8. Formatting score
  const wordCount    = resume.split(/\s+/).filter(Boolean).length;
  const lineCount    = resume.split('\n').length;
  const tooShort     = wordCount < 200;
  const tooLong      = wordCount > 1200;
  const goodLength   = !tooShort && !tooLong;
  const hasEmail     = /[\w.+-]+@[\w-]+\.\w+/.test(resume);
  const hasPhone     = /\+?[\d\s\-().]{10,}/.test(resume);
  let fmtScore = 40;
  if (goodLength)  fmtScore += 30;
  else if (tooShort) fmtScore += 5;
  else fmtScore += 15;
  if (hasEmail)  fmtScore += 15;
  if (hasPhone)  fmtScore += 15;

  // 9. Weighted overall
  const weights2 = { kw:0.30, skill:0.25, section:0.20, quant:0.10, verb:0.08, fmt:0.07 };
  const overall = Math.round(
    kwScore    * weights2.kw    +
    skillScore * weights2.skill +
    sectionScore               * weights2.section +
    quantScore * weights2.quant+
    verbScore  * weights2.verb +
    fmtScore   * weights2.fmt
  );

  return {
    overall: Math.min(100, overall),
    breakdown: [
      { label:'Keyword Match',         icon:'fa-key',        score: kwScore,     max:100, weight:'30%' },
      { label:'Skills Alignment',      icon:'fa-tools',      score: skillScore,  max:100, weight:'25%' },
      { label:'Section Completeness',  icon:'fa-list-check', score: sectionScore,max:100, weight:'20%' },
      { label:'Quantified Achievements',icon:'fa-chart-line',score: quantScore,  max:100, weight:'10%' },
      { label:'Action Verbs',          icon:'fa-bolt',       score: verbScore,   max:100, weight:'8%' },
      { label:'Formatting & Length',   icon:'fa-file-alt',   score: fmtScore,    max:100, weight:'7%' },
    ],
    matched, missing,
    sections,
    matchedSkills, missingSkills, extraSkills,
    matchedSoft, jdSoft,
    verbMatches, numbers, wordCount,
    tooShort, tooLong,
    suggestions: buildSuggestions({ kwScore, skillScore, sectionScore, quantScore, verbScore, fmtScore, missing, missingSkills, sections, tooShort, tooLong, verbMatches, numbers, matchedSoft, jdSoft })
  };
}

// ── KEYWORD EXTRACTION ───────────────────
function extractKeywords(text, limit=50) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s.#+]/g,' ').split(/\s+/);
  const freq  = {};
  // 1-grams
  words.forEach(w => { if (w.length > 2 && !STOP_WORDS.has(w)) freq[w] = (freq[w]||0) + 1; });
  // 2-grams
  for (let i=0;i<words.length-1;i++) {
    const bi = `${words[i]} ${words[i+1]}`;
    if (!STOP_WORDS.has(words[i]) && !STOP_WORDS.has(words[i+1]) && words[i].length>2 && words[i+1].length>2) {
      freq[bi] = (freq[bi]||0) + 0.8;
    }
  }
  // Tech skills always important
  TECH_SKILLS.forEach(s => { if (text.toLowerCase().includes(s)) freq[s] = (freq[s]||0) + 3; });

  return Object.entries(freq)
    .sort((a,b) => b[1]-a[1])
    .slice(0, limit)
    .map(([word, count]) => ({
      word,
      count,
      isTech: TECH_SKILLS.includes(word),
      isImportant: count >= 2
    }));
}

// ── SUGGESTIONS ENGINE ───────────────────
function buildSuggestions({ kwScore, skillScore, sectionScore, quantScore, verbScore, fmtScore, missing, missingSkills, sections, tooShort, tooLong, verbMatches, numbers, matchedSoft, jdSoft }) {
  const sugs = [];
  if (!sections.summary?.found)
    sugs.push({ priority:'high', text:'<strong>Add a Professional Summary</strong> — ATS and recruiters look for this first. Write 3–5 sentences summarizing your expertise and value.' });
  if (kwScore < 60)
    sugs.push({ priority:'high', text:`<strong>Keyword match is low (${kwScore}%)</strong> — Add more terms from the job description naturally into your resume. Missing top keywords: <em>${missing.slice(0,5).map(k=>k.word).join(', ')}</em>.` });
  if (missingSkills.length > 0)
    sugs.push({ priority:'high', text:`<strong>Missing required skills</strong>: ${missingSkills.slice(0,6).map(s=>`<em>${s}</em>`).join(', ')}. Add these to your Skills section if you have experience with them.` });
  if (!sections.achievements?.found || numbers < 3)
    sugs.push({ priority:'high', text:`<strong>Add quantified achievements</strong> — Use numbers, percentages and dollar amounts (e.g., "reduced load time by 40%", "managed $500K budget"). Found only ${numbers} metric(s).` });
  if (verbScore < 50)
    sugs.push({ priority:'medium', text:`<strong>Strengthen action verbs</strong> — Start bullet points with powerful verbs like <em>Led, Engineered, Launched, Optimized</em>. Only ${verbMatches.length} strong verbs found.` });
  if (tooShort)
    sugs.push({ priority:'medium', text:'<strong>Resume is too short</strong> — Aim for 450–800 words. Add more detail to your experience bullets and skills sections.' });
  if (tooLong)
    sugs.push({ priority:'medium', text:'<strong>Resume may be too long</strong> — Keep it under 800 words (1–2 pages). ATS parsers can struggle with very long resumes.' });
  if (jdSoft.length > 0 && matchedSoft.length < jdSoft.length / 2)
    sugs.push({ priority:'medium', text:`<strong>Soft skills gap</strong> — The job requires: <em>${jdSoft.slice(0,4).join(', ')}</em>. Weave these into your summary and experience bullets.` });
  if (!sections.certifications?.found)
    sugs.push({ priority:'low', text:'<strong>Consider adding Certifications</strong> — Relevant certifications can boost your score significantly for competitive roles.' });
  if (skillScore >= 80 && kwScore >= 75)
    sugs.push({ priority:'low', text:'<strong>Great match!</strong> — Your resume aligns well with this role. Make sure your LinkedIn profile mirrors these keywords too.' });
  if (sugs.length === 0)
    sugs.push({ priority:'low', text:'<strong>Excellent resume!</strong> — Your resume is highly optimized for this position. Continue tailoring for each application.' });
  return sugs;
}

// ── DISPLAY RESULTS ──────────────────────
function displayResults(r) {
  // Score gauge
  animateGauge(r.overall);
  setGradeVerdict(r.overall);

  // Breakdown
  const bdList = document.getElementById('breakdownList');
  bdList.innerHTML = '';
  r.breakdown.forEach(item => {
    const color = scoreColor(item.score);
    bdList.innerHTML += `
      <div class="breakdown-item">
        <div class="bd-header">
          <div class="bd-label"><i class="fas ${item.icon}"></i> ${item.label} <span style="font-size:10px;color:rgba(255,255,255,0.3);font-weight:400">(${item.weight})</span></div>
          <div class="bd-score" style="color:${color}">${item.score}<span style="font-size:10px;color:rgba(255,255,255,0.3)">/100</span></div>
        </div>
        <div class="bd-bar-track">
          <div class="bd-bar-fill" data-width="${item.score}" style="background:${color}"></div>
        </div>
      </div>`;
  });
  setTimeout(() => {
    document.querySelectorAll('.bd-bar-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  }, 100);

  // Matched keywords
  document.getElementById('matchedCount').textContent = r.matched.length;
  document.getElementById('matchedKeywords').innerHTML = r.matched.length
    ? r.matched.map(k => `<span class="kw-tag kw-matched ${k.isImportant?'kw-important':''}"><i class="fas fa-check" style="font-size:9px"></i>${k.word}</span>`).join('')
    : '<span style="color:rgba(255,255,255,0.3);font-size:13px">No keyword matches found</span>';

  // Missing keywords
  document.getElementById('missingCount').textContent = r.missing.slice(0,30).length;
  document.getElementById('missingKeywords').innerHTML = r.missing.length
    ? r.missing.slice(0,30).map(k => `<span class="kw-tag kw-missing ${k.isImportant?'kw-important':''}"><i class="fas fa-times" style="font-size:9px"></i>${k.word}</span>`).join('')
    : '<span style="color:#68d391;font-size:13px"><i class="fas fa-check-circle"></i> All key terms matched!</span>';

  // Section checklist
  const secList = document.getElementById('sectionChecklist');
  secList.innerHTML = '';
  for (const [key, val] of Object.entries(r.sections)) {
    const isCert = key === 'certifications';
    const status = val.found ? 'ok' : isCert ? 'warn' : 'missing';
    const icon   = val.found ? 'fa-check' : 'fa-times';
    const note   = val.found ? '' : val.cfg.tip;
    secList.innerHTML += `
      <div class="section-check-item">
        <div class="check-icon check-${status}"><i class="fas ${icon}"></i></div>
        <div class="check-label">${val.cfg.label}</div>
        ${note ? `<div class="check-note">${note}</div>` : ''}
      </div>`;
  }

  // Skills
  const skillsEl = document.getElementById('skillsSplit');
  skillsEl.innerHTML = `
    ${r.matchedSkills.length ? `<div><div class="skill-section-title">✅ Matched Skills (${r.matchedSkills.length})</div><div class="skill-tags">${r.matchedSkills.map(s=>`<span class="stag stag-match">${s}</span>`).join('')}</div></div>` : ''}
    ${r.missingSkills.length ? `<div><div class="skill-section-title">❌ Missing Skills (${r.missingSkills.length})</div><div class="skill-tags">${r.missingSkills.map(s=>`<span class="stag stag-missing">${s}</span>`).join('')}</div></div>` : ''}
    ${r.extraSkills.length  ? `<div><div class="skill-section-title">➕ Additional Skills (${r.extraSkills.length})</div><div class="skill-tags">${r.extraSkills.slice(0,12).map(s=>`<span class="stag stag-extra">${s}</span>`).join('')}</div></div>` : ''}
    ${!r.matchedSkills.length && !r.missingSkills.length ? '<p style="color:rgba(255,255,255,0.3);font-size:13px">No tech skills detected in job description</p>' : ''}`;

  // Suggestions
  const sugList = document.getElementById('suggestionsList');
  sugList.innerHTML = r.suggestions.map(s => `
    <div class="suggestion-item">
      <div class="sug-icon sug-${s.priority}"><i class="fas ${s.priority==='high'?'fa-exclamation':s.priority==='medium'?'fa-exclamation-triangle':'fa-lightbulb'}"></i></div>
      <div class="sug-text">${s.text}</div>
      <div class="sug-priority pri-${s.priority}">${s.priority.toUpperCase()}</div>
    </div>`).join('');

  // Quick tips in score card
  const tips = r.suggestions.slice(0,3);
  document.getElementById('scoreTips').innerHTML = tips.map(t => {
    const cls = t.priority === 'high' ? 'tip-red' : t.priority === 'medium' ? 'tip-yellow' : 'tip-green';
    const icon = t.priority === 'high' ? 'fa-exclamation-circle' : t.priority === 'medium' ? 'fa-exclamation-triangle' : 'fa-check-circle';
    const plain = t.text.replace(/<[^>]+>/g,'').substring(0,80) + '…';
    return `<div class="score-tip ${cls}"><i class="fas ${icon}"></i> ${plain}</div>`;
  }).join('');
}

// ── GAUGE ANIMATION ──────────────────────
function animateGauge(score) {
  const fill         = document.getElementById('gaugeFill');
  const numEl        = document.getElementById('scoreNumber');
  const circumference = 2 * Math.PI * 80; // r=80
  const offset       = circumference - (score / 100) * circumference;
  fill.style.stroke  = gaugeColor(score);
  fill.style.strokeDasharray  = circumference;
  fill.style.strokeDashoffset = circumference;
  setTimeout(() => { fill.style.strokeDashoffset = offset; }, 100);
  let current = 0;
  const step  = score / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, score);
    numEl.textContent = Math.round(current);
    if (current >= score) clearInterval(timer);
  }, 16);
}

function gaugeColor(s) {
  if (s >= 85) return '#68d391';
  if (s >= 70) return '#f6e05e';
  if (s >= 50) return '#f6ad55';
  return '#fc8181';
}
function scoreColor(s) {
  if (s >= 80) return '#68d391';
  if (s >= 60) return '#f6e05e';
  if (s >= 40) return '#f6ad55';
  return '#fc8181';
}

function setGradeVerdict(score) {
  const gradeEl   = document.getElementById('scoreGrade');
  const verdictEl = document.getElementById('scoreVerdict');
  let grade, verdict, color;
  if      (score >= 85) { grade='Excellent'; verdict='Your resume is highly ATS-optimized and likely to pass automated filters.'; color='#68d391'; }
  else if (score >= 70) { grade='Good';      verdict='Your resume will likely pass ATS filters. A few improvements can boost your chances.'; color='#f6e05e'; }
  else if (score >= 50) { grade='Fair';      verdict='Your resume may be filtered out. Significant improvements are recommended.'; color='#f6ad55'; }
  else                  { grade='Poor';      verdict='Your resume needs major revision to pass ATS filters for this role.'; color='#fc8181'; }
  gradeEl.textContent   = grade;
  gradeEl.style.color   = color;
  verdictEl.textContent = verdict;
}
