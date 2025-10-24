// Clean, defensive DOM scripting for portfolio

// set footer year (if element exists)
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// mobile nav toggle
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));
  // close mobile nav on link click
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.add('hidden')));
}

// theme toggle persistence (only if toggle button exists)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
try {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark') root.classList.add('dark');
} catch (e) { /* ignore storage errors */ }

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e){ }
  });
}

// contact form (demo) — only attach if elements exist
const sendBtn = document.getElementById('sendBtn');
const formMsg = document.getElementById('formMsg');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const nameEl = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const messageEl = document.getElementById('message');
    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const message = messageEl ? messageEl.value.trim() : '';

    if (!name || !email) {
      if (formMsg) {
        formMsg.textContent = 'Please fill out name and email.';
        formMsg.classList.remove('hidden');
        formMsg.classList.add('text-red-500');
      }
      return;
    }
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent(message + '\n\n— ' + name + '\n' + email);
    window.location.href = `mailto:riskiadipangestu1@gmail.com?subject=${subject}&body=${body}`;
    if (formMsg) {
      formMsg.textContent = 'Opening mail client…';
      formMsg.classList.remove('hidden');
      formMsg.classList.remove('text-red-500');
      formMsg.classList.add('text-slate-500');
    }
  });
}

// profile image visibility (IntersectionObserver)
(function(){
  const img = document.querySelector('.profile-img');
  if (!img) return;
  if (!('IntersectionObserver' in window)) {
    img.classList.add('visible');
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0) img.classList.add('visible');
      else img.classList.remove('visible');
    });
  }, { threshold: [0, 0.15, 0.5] });
  io.observe(img);
})();

// helper: add .has-value class for inputs (fallback for :placeholder-shown)
(function(){
  const form = document.getElementById('contactForm');
  if (!form) return;
  const fields = form.querySelectorAll('input[placeholder], textarea[placeholder]');
  fields.forEach(f => {
    const update = () => {
      if (f.value && f.value.trim() !== '') f.classList.add('has-value');
      else f.classList.remove('has-value');
    };
    f.addEventListener('input', update);
    update();
  });
})();