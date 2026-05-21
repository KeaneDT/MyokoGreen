document.addEventListener('DOMContentLoaded', () => {

  // Nav scroll
  const nav = document.querySelector('nav');
  if (nav) window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Hero entrance
  setTimeout(() => {
    document.querySelector('.hero-img')?.classList.add('loaded');
    document.querySelectorAll('.hero-eyebrow,.hero-h1,.hero-sub,.hero-btns')
      .forEach(el => el.classList.add('show'));
  }, 100);

  // Fade on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.fade').forEach(el => obs.observe(el));

  // Capacity bars
  const capObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.cap-fill').forEach(b => b.style.width = b.dataset.fill + '%');
        capObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.dashboard').forEach(el => capObs.observe(el));

  // Counter animation
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('[data-count]').forEach(el => {
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1600; const start = performance.now();
        const tick = now => {
          const p = Math.min((now - start) / dur, 1);
          const v = target * (1 - Math.pow(1 - p, 4));
          el.textContent = (Number.isInteger(target) ? Math.floor(v) : v.toFixed(0)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      countObs.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.impact-grid').forEach(el => countObs.observe(el));

});
