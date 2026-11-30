/* Portfolio interactions — vanilla JS, no dependencies */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky header style on scroll */
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  const toggle = $('#menuToggle');
  const nav = $('#nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  /* Active nav link while scrolling */
  const links = $$('#nav a[href^="#"]');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => navObs.observe(s));

    /* Reveal on scroll */
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(el => revObs.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }

  /* Rotating hero phrase (typewriter) */
  const rotator = $('#rotator');
  const phrases = [
    'ship to production.',
    'automate the busywork.',
    'scale with the business.',
    'stay upgrade-safe.',
    'users actually adopt.'
  ];
  if (rotator && !reduceMotion) {
    let p = 0, i = phrases[0].length, deleting = true;
    const tick = () => {
      const word = phrases[p];
      rotator.textContent = word.slice(0, i);
      if (deleting) {
        i--;
        if (i < 0) { deleting = false; p = (p + 1) % phrases.length; i = 0; }
        setTimeout(tick, 35);
      } else {
        i++;
        if (i > phrases[p].length) { deleting = true; i = phrases[p].length; setTimeout(tick, 2200); return; }
        setTimeout(tick, 65);
      }
    };
    setTimeout(tick, 2600);
  }

  /* Count-up stats */
  const counters = $$('[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, target = +el.dataset.count;
        let n = 0;
        const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 1000 / target / 1.5); };
        el.textContent = 0; step();
        cObs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(c => cObs.observe(c));
  }

  /* Skill tabs */
  const tabs = $$('.tab');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
    $$('.chips').forEach(c => c.classList.toggle('active', c.dataset.panel === tab.dataset.tab));
  }));

  /* Work filters */
  const filters = $$('.filter');
  const works = $$('.work');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const cat = f.dataset.filter;
    works.forEach(w => { w.hidden = cat !== 'all' && w.dataset.category !== cat; });
  }));

  /* Copy email */
  const toast = $('#toast');
  const showToast = msg => {
    toast.textContent = msg; toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  };
  $('#copyEmail')?.addEventListener('click', async e => {
    const email = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(email); showToast('Email copied ✓'); }
    catch { window.location.href = 'mailto:' + email; }
  });

  /* Footer year */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
