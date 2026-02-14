
// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal, .reveal-up');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, {threshold: 0.12});
revealEls.forEach(el => io.observe(el));

// Animated counters
const counters = document.querySelectorAll('.stat .num');
const io2 = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target; const target = +el.dataset.count; let n = 0; const step = Math.max(1, Math.floor(target/80));
      const t = setInterval(() => { n += step; if (n >= target) { n = target; clearInterval(t); } el.textContent = n; }, 20);
      io2.unobserve(el);
    }
  })
}, {threshold: 0.6});
counters.forEach(el => io2.observe(el));

// Simple form validation + fake submit
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.field').forEach(f => {
      const input = f.querySelector('input, textarea');
      const error = f.querySelector('.error');
      if (!input.checkValidity()) { error.style.display = 'block'; valid = false; }
      else { error.style.display = 'none'; }
    });
    const status = document.getElementById('form-status');
    if (valid) {
      status.textContent = 'Thanks! We'll reach out shortly.';
      status.style.color = '#16a34a';
      form.reset();
    } else {
      status.textContent = 'Please fix the highlighted fields.';
      status.style.color = '#b91c1c';
    }
  });
}
