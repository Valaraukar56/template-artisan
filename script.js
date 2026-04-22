const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service, .real, .review, .guarantee, .faq-item').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-item').forEach(o => { if (o !== item) o.open = false; });
    }
  });
});

document.querySelector('.devis__form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.innerHTML = '✓ Demande envoyée — je vous rappelle sous 24h';
  btn.disabled = true;
  setTimeout(() => { btn.innerHTML = original; btn.disabled = false; e.target.reset(); }, 3500);
});
