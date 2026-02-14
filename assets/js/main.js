
// Quote rotator for hero
const quotes = [
  '“Data becomes decisions when pipelines are reliable.”',
  '“Automate the routine, amplify the insight.”',
  '“Right data, right time, right impact.”',
  '“From raw to refined—ETL that scales.”'
];
const rotator = document.querySelector('.quote-rotator');
if (rotator) {
  let i = 0; const tick = () => { rotator.textContent = quotes[i % quotes.length]; i++; }; tick(); setInterval(tick, 4000);
}

// AJAX helper for forms
function wireAjaxForm(formId, statusId){
  const form = document.getElementById(formId); if (!form) return; const status = document.getElementById(statusId);
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (status) status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: form.method, body: new FormData(form), headers: { 'Accept': 'application/json' }});
      if (res.ok) { if (status) status.textContent = 'Thanks! We will get back to you soon.'; form.reset(); }
      else { const data = await res.json().catch(()=>({})); if (status) status.textContent = data.errors ? data.errors.map(e=>e.message).join(', ') : 'Something went wrong.'; }
    } catch(err){ if (status) status.textContent = 'Network error. Please try again.'; }
  });
}
wireAjaxForm('contactForm','contactStatus');
wireAjaxForm('applyForm','applyStatus');

// Intersection-based reveal animations
const revealEls = document.querySelectorAll('.feature-tile');
const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('shadow-sm'); io.unobserve(e.target); } }) }, {threshold: 0.1});
revealEls.forEach(el=>io.observe(el));
