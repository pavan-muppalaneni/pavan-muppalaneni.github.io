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

  /* ---------- Typing sound (synthesised with Web Audio — no audio file needed) ----------
     Browsers block sound until the visitor interacts, so it is OFF by default and
     switched on with the "Sound" button. The choice is remembered for return visits. */
  const soundBtn = $('#soundToggle');
  let audioCtx = null;
  let soundOn = false;
  try { soundOn = localStorage.getItem('typingSound') === 'on'; } catch (_) {}

  const ensureAudio = () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  };

  // A short mechanical-keyboard "tick": filtered noise burst + tiny low thump
  const keyClick = (isDelete = false) => {
    if (!soundOn || !audioCtx || audioCtx.state !== 'running') return;
    const t = audioCtx.currentTime;
    const len = 0.03;
    const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * len), audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const src = audioCtx.createBufferSource(); src.buffer = buf;
    const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.value = (isDelete ? 1800 : 2600) + Math.random() * 900; bp.Q.value = 1.2;
    const g = audioCtx.createGain(); g.gain.setValueAtTime(isDelete ? 0.08 : 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    src.connect(bp).connect(g).connect(audioCtx.destination); src.start(t);

    const osc = audioCtx.createOscillator(); const og = audioCtx.createGain();
    osc.frequency.value = 140 + Math.random() * 40;
    og.gain.setValueAtTime(0.05, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    osc.connect(og).connect(audioCtx.destination); osc.start(t); osc.stop(t + 0.05);
  };

  const renderSoundBtn = () => {
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundBtn.querySelector('.sound-label').textContent = soundOn ? 'Sound on' : 'Sound off';
  };
  renderSoundBtn();
  soundBtn?.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) ensureAudio();
    try { localStorage.setItem('typingSound', soundOn ? 'on' : 'off'); } catch (_) {}
    renderSoundBtn();
  });
  // Returning visitor who chose "on": unlock audio on their first interaction
  if (soundOn) {
    const unlock = () => { ensureAudio(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
    window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock);
  }

  /* ---------- Rotating hero phrase (typewriter) ---------- */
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
      // pause typing while the hero is off-screen (saves CPU and avoids sound while reading elsewhere)
      if (window.scrollY > window.innerHeight) { setTimeout(tick, 400); return; }
      rotator.textContent = phrases[p].slice(0, i);
      if (deleting) {
        i--;
        if (i % 2 === 0) keyClick(true);
        if (i < 0) { deleting = false; p = (p + 1) % phrases.length; i = 0; setTimeout(tick, 350); return; }
        setTimeout(tick, 32);
      } else {
        i++;
        if (i <= phrases[p].length && phrases[p][i - 1] !== ' ') keyClick(false);
        if (i > phrases[p].length) { deleting = true; i = phrases[p].length; setTimeout(tick, 2300); return; }
        setTimeout(tick, 55 + Math.random() * 55);   // human-like rhythm
      }
    };
    setTimeout(tick, 2600);
  }

  /* ---------- Scroll progress bar ---------- */
  const bar = $('#progress');
  if (bar) {
    const upd = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    upd(); window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
  }

  /* ---------- Mouse-follow spotlight on cards ---------- */
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.card, .contact-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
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
