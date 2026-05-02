// ── Session Memory & Theme Switcher ─────────────

(function() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const lastVisited = localStorage.getItem('resumegen-last-page');
  
  if (!sessionStorage.getItem('resumegen-session-active')) {
    sessionStorage.setItem('resumegen-session-active', 'true');
    
    if (lastVisited && lastVisited !== currentPath) {
      const validPages = ['index.html', 'builder.html', 'template2.html', 'template3.html', 'ats.html'];
      if (validPages.includes(lastVisited)) {
        window.location.href = lastVisited;
      }
    }
  }

  // Save current page
  if (currentPath.endsWith('.html') || currentPath === 'index.html') {
    localStorage.setItem('resumegen-last-page', currentPath);
  }
})();

function initTheme() {
  const savedTheme = localStorage.getItem('resumegen-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

// Run immediately to avoid Flash of Unstyled Content (FOUC)
initTheme();

document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  // Set initial icon
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (themeIcon) {
    themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('resumegen-theme', 'light');
      if (themeIcon) themeIcon.className = 'fas fa-moon';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('resumegen-theme', 'dark');
      if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
});
