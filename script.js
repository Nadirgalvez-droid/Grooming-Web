// Smooth reveal on scroll + simple contact form handler
document.addEventListener('DOMContentLoaded', function() {
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.transitionDelay = (entry.target.dataset.delay || '0s');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});

  revealEls.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(24px)';
    el.dataset.delay = (i * 0.06) + 's';
    revealObserver.observe(el);
  });

  // Slight parallax effect for hero overlay on scroll
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    if (!hero) return;
    const sc = window.scrollY;
    hero.style.backgroundPosition = `center ${Math.max(-20, -sc * 0.12)}px`;
  });

  // Contact form - simple frontend handler (no backend). Shows success message.
  window.handleContact = function(e) {
    e.preventDefault();
    const form = e.target;
    const note = document.getElementById('formNote');
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      note.textContent = 'Please complete all fields.';
      note.style.color = 'crimson';
      return false;
    }
    note.style.color = 'green';
    note.textContent = 'Thanks — your message has been received. We will email you shortly.';
    form.reset();
    return false;
  };
});