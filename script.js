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

// Formulaire de devis : envoi vers Formspree sans rechargement de page
const devisForm = document.querySelector('.devis__form');
if (devisForm) {
  devisForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = devisForm.querySelector('button[type="submit"]');
    const error = devisForm.querySelector('.form__error');
    const success = devisForm.querySelector('.form__success');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Envoi en cours...';
    error.hidden = true;
    try {
      const res = await fetch(devisForm.action, {
        method: 'POST',
        body: new FormData(devisForm),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      Array.from(devisForm.children).forEach(el => { el.hidden = (el !== success); });
      devisForm.reset();
    } catch (err) {
      error.hidden = false;
      btn.disabled = false;
      btn.textContent = original;
    }
  });
}

// Menu mobile : ouverture/fermeture du burger (clic, lien, Echap, clic en dehors)
const navBurger = document.querySelector('.nav__burger');
const navRoot = document.querySelector('.nav');
if (navBurger && navRoot) {
  const isOpen = () => navRoot.classList.contains('nav--open');
  const setOpen = (open) => {
    navRoot.classList.toggle('nav--open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    navBurger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  navBurger.addEventListener('click', () => setOpen(!isOpen()));
  navRoot.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); navBurger.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !navRoot.contains(e.target)) setOpen(false);
  });
}
