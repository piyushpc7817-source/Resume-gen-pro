/* =========================================
   MAIN.JS – Landing page interactions
   ========================================= */

// ── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNavLink();
});

// ── Hamburger menu ────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Active nav link on scroll ─────────────
function updateActiveNavLink() {
  const sections  = ['home', 'features', 'builderDashboard', 'templates', 'about', 'contact'];
  const navMap    = { home: 'navHome', templates: 'navTemplates', about: 'navAbout', contact: 'navContact' };
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (navMap[current]) document.getElementById(navMap[current])?.classList.add('active');
}

// ── Scroll reveal animations ──────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.feature-card, .template-card, .ac-step, .about-card, .dp-panel'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

// ── Contact form ──────────────────────────
function handleContactSubmit(e) {
  e.preventDefault();
  const btn     = document.getElementById('cfSubmitBtn');
  const success = document.getElementById('cfSuccess');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    success.classList.remove('hidden');
    document.getElementById('contactForm').reset();
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    setTimeout(() => success.classList.add('hidden'), 4000);
  }, 1000);
}
