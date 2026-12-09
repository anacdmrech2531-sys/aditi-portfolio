(function () {
  const S = window.SITE || { recipes: [], gallery: [], contact: {} };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  else if (matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';
  $('.theme-toggle').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
  });

  /* ---------- contact links ---------- */
  $$('[data-contact]').forEach((a) => {
    const k = a.dataset.contact, v = (S.contact || {})[k];
    if (!v) { a.style.display = 'none'; return; }
    a.href = k === 'email' ? 'mailto:' + v : v;
  });
  const em = (S.contact || {}).email, cm = $('.contact-mail');
  if (cm) { if (em) cm.textContent = em; else cm.remove(); }
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- recipes ---------- */
  const R = S.recipes || [];
  R.forEach((r, i) => { r.slug = r.slug || 'recipe-' + i; });
  const grid = $('#recipes');
  grid.innerHTML = R.map((r) => `
    <a class="recipe" href="#recipe/${esc(r.slug)}" data-slug="${esc(r.slug)}" data-tags="${esc(r.tags.join(' '))}" aria-label="Open recipe: ${esc(r.title)}">
      <div class="recipe-inner">
        <div class="r-face r-front">
          ${r.img ? `<div class="r-img" style="background-image:url('${esc(r.img)}')"></div>` : `<div class="r-emoji">${r.emoji || '🍽️'}</div>`}
          <div class="r-shine"></div>
          <span class="r-open" aria-hidden="true">↗</span>
          <div class="r-cap"><small>${esc(r.kicker || '')}</small><h3>${esc(r.title)}</h3>
            <div class="r-info">${r.time ? `<span>⏱ ${esc(r.time)}</span>` : ''}${r.level ? `<span>${esc(r.level)}</span>` : ''}</div></div>
        </div>
      </div>
    </a>`).join('');
  $$('.filters button').forEach((b) => b.addEventListener('click', () => {
    $$('.filters button').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    const cards = $$('.recipe');
    cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && !c.dataset.tags.includes(f)));
    if (hasGSAP && !reduce) gsap.fromTo(cards.filter((c) => !c.classList.contains('hidden')),
      { opacity: 0, y: 40, scale: .94, rotateX: -12 }, { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: .8, stagger: .06, ease: 'expo.out' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  /* ---------- recipe page ---------- */
  const rp = $('.rp'), rpScroll = $('.rp-scroll');
  let lenisRef = null, rpOpen = false, lastFocus = null, rpObs = null;
  const CIRC = 2 * Math.PI * 70;
  const ringSVG = (pct, big, small, label) => `
    <div class="ring"><div class="ring-svg"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" class="ring-bg"/>
      <circle cx="80" cy="80" r="70" class="ring-fg" data-pct="${pct}" style="stroke-dasharray:${CIRC};stroke-dashoffset:${CIRC}"/></svg>
      <div><b data-to="${big}">0</b><small>${small}</small></div></div><span>${label}</span></div>`;
  const fillRings = (scope) => {
    $$('.ring', scope).forEach((ring, i) => {
      const fg = $('.ring-fg', ring), b = $('b', ring), pct = +fg.dataset.pct, to = +b.dataset.to;
      const dec = String(to).includes('.') ? 1 : 0;
      if (!hasGSAP || reduce) { fg.style.strokeDashoffset = CIRC * (1 - pct / 100); b.textContent = to; return; }
      gsap.to(fg, { strokeDashoffset: CIRC * (1 - pct / 100), duration: 1.6, delay: i * .12, ease: 'power3.out' });
      const o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, delay: i * .12, ease: 'power3.out', onUpdate: () => (b.textContent = o.v.toFixed(dec)) });
    });
  };
  const fillRecipe = (r) => {
    const i = R.indexOf(r);
    const hero = $('.rp-hero-img', rp);
    hero.className = 'rp-hero-img' + (r.img ? '' : ' emoji');
    hero.style.backgroundImage = r.img ? `url('${r.img}')` : '';
    hero.textContent = r.img ? '' : (r.emoji || '🍽️');
    $('.rp-kicker', rp).textContent = r.kicker || '';
    $('#rp-title').textContent = r.title;
    $('.rp-meta', rp).innerHTML = [r.time && '⏱ ' + r.time, r.yield && '🍽 ' + r.yield, r.level && '◆ ' + r.level].filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join('');
    $('.rp-blurb', rp).textContent = r.blurb || '';
    $('.rp-ing ul', rp).innerHTML = (r.ingredients || []).map((x) => `<li>${esc(x)}</li>`).join('');
    $('.rp-method ol', rp).innerHTML = (r.steps || []).map((x) => `<li>${esc(x)}</li>`).join('');
    $('.rp-tip', rp).innerHTML = r.tip ? `<b>Aditi's tip</b>${esc(r.tip)}` : '';
    $('.rp-tip', rp).style.display = r.tip ? '' : 'none';
    const n = r.nutrition;
    $('.rp-nut', rp).style.display = n ? '' : 'none';
    if (n) {
      $('.rp-nut h3 small', rp).textContent = n.serving ? 'per ' + n.serving : '';
      const e = n.protein * 4 + n.carbs * 4 + n.fat * 9 || 1;
      $('.rings', rp).innerHTML =
        ringSVG(Math.min(100, n.kcal / 20), n.kcal, 'kcal', `${Math.round(n.kcal / 20)}% of a 2,000 kcal day`) +
        ringSVG(Math.round(n.protein * 400 / e), n.protein, 'g protein', `${Math.round(n.protein * 400 / e)}% of energy`) +
        ringSVG(Math.round(n.carbs * 400 / e), n.carbs, 'g carbs', `${Math.round(n.carbs * 400 / e)}% of energy`) +
        ringSVG(Math.round(n.fat * 900 / e), n.fat, 'g fat', `${Math.round(n.fat * 900 / e)}% of energy`);
    }
    const prev = R[(i - 1 + R.length) % R.length], next = R[(i + 1) % R.length];
    const pa = $('.rp-prev', rp), na = $('.rp-next', rp);
    pa.href = '#recipe/' + prev.slug; pa.innerHTML = `<small>← Previous</small>${esc(prev.title)}`;
    na.href = '#recipe/' + next.slug; na.innerHTML = `<small>Next →</small>${esc(next.title)}`;
    rpScroll.scrollTop = 0;
    animateRecipe();
  };
  const animateRecipe = () => {
    if (rpObs) rpObs.disconnect();
    const ings = $$('.rp-ing li', rp), steps = $$('.rp-method li', rp);
    if (!hasGSAP || reduce) { fillRings(rp); return; }
    gsap.fromTo('.rp-hero-img', { scale: 1.3 }, { scale: 1.12, duration: 1.6, ease: 'expo.out' });
    gsap.fromTo(['.rp-kicker', '#rp-title', '.rp-meta span'], { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: .07, delay: .25, ease: 'expo.out' });
    gsap.fromTo('.rp-blurb', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: .5, ease: 'expo.out' });
    gsap.set(ings, { y: -40, opacity: 0, rotate: () => gsap.utils.random(-6, 6) });
    gsap.set(steps, { x: 40, opacity: 0 });
    gsap.set('.rp-tip', { y: 30, opacity: 0 });
    let ringsDone = false;
    rpObs = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const t = en.target; rpObs.unobserve(t);
      if (t.classList.contains('rp-ing')) gsap.to(ings, { y: 0, opacity: 1, rotate: 0, duration: .9, stagger: .07, ease: 'bounce.out' });
      else if (t.matches('.rp-method li')) gsap.to(t, { x: 0, opacity: 1, duration: .9, ease: 'expo.out' });
      else if (t.classList.contains('rp-tip')) gsap.to(t, { y: 0, opacity: 1, duration: .9, ease: 'expo.out' });
      else if (t.classList.contains('rings') && !ringsDone) { ringsDone = true; fillRings(rp); }
    }), { root: rpScroll, threshold: .2 });
    [$('.rp-ing', rp), ...steps, $('.rp-tip', rp), $('.rings', rp)].forEach((el) => el && rpObs.observe(el));
  };
  rpScroll.addEventListener('scroll', () => {
    if (!hasGSAP || reduce) return;
    gsap.set('.rp-hero-img', { y: rpScroll.scrollTop * .35 });
  }, { passive: true });
  rp.addEventListener('click', (e) => { const li = e.target.closest('.rp-ing li'); if (li) li.classList.toggle('done'); });
  const openRecipe = (slug, x, y) => {
    const r = R.find((q) => q.slug === slug); if (!r) return false;
    if (!rpOpen) {
      lastFocus = document.activeElement;
      rp.style.setProperty('--ox', (x ?? innerWidth / 2) + 'px'); rp.style.setProperty('--oy', (y ?? innerHeight / 2) + 'px');
      rp.hidden = false; rp.classList.remove('closing');
      requestAnimationFrame(() => requestAnimationFrame(() => rp.classList.add('open')));
      document.documentElement.style.overflow = 'hidden';
      if (lenisRef) lenisRef.stop();
      rpOpen = true;
      setTimeout(() => $('.rp-close').focus({ preventScroll: true }), 50);
    }
    fillRecipe(r);
    return true;
  };
  const closeRecipe = () => {
    if (!rpOpen) return;
    rpOpen = false;
    rp.classList.remove('open'); rp.classList.add('closing');
    const done = () => { rp.hidden = true; rp.classList.remove('closing'); };
    reduce ? done() : setTimeout(done, 700);
    document.documentElement.style.overflow = '';
    if (lenisRef) lenisRef.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  let clickPt = null;
  grid.addEventListener('click', (e) => { const c = e.target.closest('.recipe'); if (c) { const b = c.getBoundingClientRect(); clickPt = [b.left + b.width / 2, b.top + b.height / 2]; } });
  const route = () => {
    const m = location.hash.match(/^#recipe\/(.+)$/);
    if (m) { openRecipe(decodeURIComponent(m[1]), ...(clickPt || [])); clickPt = null; }
    else closeRecipe();
  };
  window.addEventListener('hashchange', route);
  $('.rp-close').addEventListener('click', () => { history.pushState('', document.title, location.pathname + location.search); closeRecipe(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && rpOpen) $('.rp-close').click(); });
  window.__setLenis = (l) => (lenisRef = l);

  /* ---------- contact form ---------- */
  const form = $('.cform');
  if (form) {
    const st = $('.cf-status', form), btn = $('button', form), lbl = $('.cf-label', form);
    if (!(S.contact || {}).formEndpoint) form.style.display = 'none';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      $$('.field', form).forEach((f) => { const inp = $('input,textarea', f); const bad = !inp.value.trim() || (inp.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)); f.classList.toggle('err', bad); if (bad) ok = false; });
      if (!ok) { st.className = 'cf-status'; st.textContent = 'Please fill in your name, a valid email and a message.'; if (hasGSAP) gsap.fromTo(form, { x: -8 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)' }); return; }
      if (form._honey.value) return;
      btn.disabled = true; lbl.textContent = 'Sending…'; st.textContent = '';
      try {
        const res = await fetch(S.contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: form.name.value, email: form.email.value, message: form.message.value, _subject: 'New message from your portfolio site', _template: 'table' }) });
        if (!res.ok) throw new Error(res.status);
        form.reset(); st.className = 'cf-status ok'; st.textContent = 'Thank you! Your message is on its way. I\'ll reply soon.'; lbl.textContent = 'Sent ✓';
        if (hasGSAP && !reduce) gsap.fromTo(st, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out' });
      } catch (err) {
        st.className = 'cf-status'; st.innerHTML = `Couldn't send right now. Please email <a class="link-arrow" href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a>.`; lbl.textContent = 'Send message';
      }
      btn.disabled = false;
    });
  }

  /* ---------- millet lab steps (works without GSAP) ---------- */
  const mlSteps = $$('.ml-step'), mlIcons = $$('.ml-icons span'), mlCur = $('.ml-cur');
  $$('.ml-grains i').forEach((g, i) => g.style.setProperty('--i', i));
  const setStep = (i) => {
    mlSteps.forEach((s, k) => s.classList.toggle('on', k === i));
    mlIcons.forEach((s, k) => s.classList.toggle('on', k === i));
    if (mlCur) mlCur.textContent = String(i + 1).padStart(2, '0');
  };
  const mlObs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) setStep(mlSteps.indexOf(en.target)); }), { rootMargin: '-45% 0px -45% 0px' });
  mlSteps.forEach((s) => mlObs.observe(s));

  /* ---------- gallery ---------- */
  $('#gallery-track').innerHTML = S.gallery.map((g) => `
    <figure class="g-item">${g.img ? `<img src="${esc(g.img)}" alt="${esc(g.caption)}" loading="lazy">` : `<div class="g-ph">${g.emoji}<small>Photo coming soon</small></div>`}
    <figcaption>${esc(g.caption)}</figcaption></figure>`).join('');

  /* ---------- split headings into words ---------- */
  $$('.split').forEach((el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'word';
            const i = document.createElement('span'); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  });

  /* ---------- mobile menu ---------- */
  $('.menu-btn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
  $$('.mobile-menu a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

  if (!hasGSAP || reduce) {
    root.classList.remove('anim');
    $$('[data-count]').forEach((b) => (b.textContent = b.dataset.count + (b.dataset.suffix || '')));
    $$('.case-ring .ring-fg').forEach((c) => { const L = 2 * Math.PI * 84; c.style.strokeDasharray = L; c.style.strokeDashoffset = L * (1 - c.dataset.pct / 100); });
    if (location.hash.startsWith('#recipe/')) route();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2 || id.startsWith('#recipe/')) return;
      const target = $(id); if (!target) return;
      e.preventDefault(); lenis.scrollTo(target, { offset: -60 });
    }));
  }

  /* ---------- loader + hero intro ---------- */
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro.to('.loader-word span', { y: 0, duration: .9, stagger: .06 })
    .to('.loader-bar i', { scaleX: 1, duration: .8, ease: 'power2.inOut' }, '-=.5')
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=.1')
    .set('.loader', { display: 'none' })
    .to('.hero-title .line > span', { y: 0, duration: 1.3, stagger: .12 }, '-=.55')
    .to('.hero-photo', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.inOut' }, '<')
    .to('.hero-photo img', { scale: 1, duration: 1.8 }, '<')
    .to('.hero .reveal-up', { opacity: 1, y: 0, duration: 1, stagger: .1 }, '-=1.2')
    .from('.hero-mini', { opacity: 0, scale: .6, rotate: 0, duration: 1.2, stagger: .15, ease: 'back.out(1.4)' }, '-=1.1')
    .from('.badge', { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.6)' }, '-=1')
    .from('.float-chip', { opacity: 0, y: 30, scale: .8, duration: .8, stagger: .12, ease: 'back.out(2)' }, '-=.9');

  // floating chips + blobs idle motion
  $$('.float-chip').forEach((c, i) => gsap.to(c, { y: i % 2 ? 14 : -14, duration: 2.6 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
  gsap.to('.b1', { x: -60, y: 50, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.b2', { x: 80, y: -40, duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.b3', { x: -40, y: -60, scale: 1.2, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // rotating words
  const rot = $$('.rotator span'); let ri = 0;
  gsap.set(rot[0], { y: 0, opacity: 1 });
  setInterval(() => {
    const cur = rot[ri]; ri = (ri + 1) % rot.length; const nxt = rot[ri];
    gsap.to(cur, { yPercent: -100, opacity: 0, duration: .7, ease: 'power3.inOut' });
    gsap.fromTo(nxt, { yPercent: 100, y: 0, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'power3.inOut' });
  }, 2600);

  // hero parallax on scroll
  gsap.to('.m1', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.m2', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-visual', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-text', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- scroll progress + nav ---------- */
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
  const nav = $('.nav'); let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: 'max', onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('menu-open'));
      lastY = y;
    }
  });
  $$('section[id]').forEach((sec) => {
    const link = $(`.nav-links a[href="#${sec.id}"]`); if (!link) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => link.classList.toggle('active', s.isActive) });
  });

  /* ---------- generic reveals ---------- */
  $$('.split').forEach((el) => gsap.to($$('.word > span', el), {
    y: 0, duration: 1.1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' }
  }));
  ScrollTrigger.batch('.reveal-up:not(.hero .reveal-up)', {
    start: 'top 88%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .08, ease: 'expo.out' })
  });

  /* ---------- counters ---------- */
  $$('[data-count]').forEach((b) => {
    const o = { v: 0 };
    gsap.to(o, { v: +b.dataset.count, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: b, start: 'top 90%' },
      onUpdate: () => (b.textContent = Math.round(o.v) + (b.dataset.suffix || '')) });
  });

  /* ---------- timeline ---------- */
  gsap.to('.tl-line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 60%', scrub: .4 } });
  $$('.tl-item').forEach((it, i) => {
    gsap.from(it.querySelector('.tl-card'), {
      opacity: 0, x: window.innerWidth > 860 ? (i % 2 ? 80 : -80) : 40, rotate: i % 2 ? 2 : -2,
      duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 82%' }
    });
    ScrollTrigger.create({ trigger: it, start: 'top 60%', onEnter: () => it.classList.add('on'), onLeaveBack: () => it.classList.remove('on') });
  });

  /* ---------- recipe cards ---------- */
  ScrollTrigger.batch('.recipe', {
    start: 'top 90%',
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 80, rotateX: -25, duration: 1.1, stagger: .1, ease: 'expo.out' })
  });
  $$('.recipe .r-img').forEach((img) => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.recipe'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* ---------- case studies ---------- */
  $$('.case-img').forEach((c) => {
    gsap.to(c, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 80%' } });
    gsap.fromTo($('img', c), { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.case-no').forEach((n) => gsap.from(n, { yPercent: 60, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: n, start: 'top 85%' } }));
  $$('.case-ring .ring-fg').forEach((c) => {
    const L = 2 * Math.PI * 84; gsap.set(c, { strokeDasharray: L, strokeDashoffset: L });
    gsap.to(c, { strokeDashoffset: L * (1 - c.dataset.pct / 100), duration: 2, ease: 'power3.out', scrollTrigger: { trigger: c.closest('.case-ring'), start: 'top 75%' } });
  });
  gsap.from('.case-ring', { scale: .7, rotate: -20, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.case-ring', start: 'top 85%' } });

  /* ---------- millet lab ---------- */
  const mlP = $('.ml-prog');
  if (mlP) {
    const L = 2 * Math.PI * 92; gsap.set(mlP, { strokeDasharray: L, strokeDashoffset: L });
    gsap.to(mlP, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.ml-steps', start: 'top 60%', end: 'bottom 70%', scrub: .5 } });
    gsap.to('.ml-orb', { rotate: 8, ease: 'none', scrollTrigger: { trigger: '.ml', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.ml-orb', { scale: .6, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ml', start: 'top 75%' } });
  }

  /* ---------- horizontal gallery ---------- */
  const track = $('#gallery-track');
  const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
  const hTween = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '.hscroll', pin: '.hscroll-pin', start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true }
  });
  $$('.g-item img').forEach((img) => gsap.fromTo(img, { scale: 1.15 }, {
    scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true }
  }));

  /* ---------- chips ---------- */
  gsap.from('.chip', { opacity: 0, y: 24, scale: .8, duration: .7, stagger: .04, ease: 'back.out(2)', scrollTrigger: { trigger: '.chips', start: 'top 85%' } });

  /* ---------- contact ---------- */
  gsap.from('.contact-big', { scale: .9, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 30%', scrub: true } });

  /* ---------- pointer effects (desktop only) ---------- */
  if (matchMedia('(hover:hover)').matches) {
    const cur = $('.cursor');
    const xTo = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    window.addEventListener('mousemove', (e) => { xTo(e.clientX); yTo(e.clientY); });
    $$('a, button, .recipe, .chip').forEach((el) => {
      el.addEventListener('mouseenter', () => cur.classList.add('big'));
      el.addEventListener('mouseleave', () => cur.classList.remove('big'));
    });
    $$('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .5, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }));
    });
    $$('.recipe').forEach((el) => {
      const inner = $('.recipe-inner', el);
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        inner.style.setProperty('--mx', px * 100 + '%'); inner.style.setProperty('--my', py * 100 + '%');
        $('.r-shine', el).style.setProperty('--mx', px * 100 + '%'); $('.r-shine', el).style.setProperty('--my', py * 100 + '%');
        gsap.to(inner, { rotateY: (px - .5) * 14, rotateX: -(py - .5) * 14, transformPerspective: 900, duration: .6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => gsap.to(inner, { rotateY: 0, rotateX: 0, duration: 1.1, ease: 'elastic.out(1,.45)' }));
    });
    $$('.tilt').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(el, { rotateY: px * 10, rotateX: -py * 10, transformPerspective: 900, duration: .6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,.5)' }));
    });
  }

  /* ---------- hero sprinkles ---------- */
  const cv = $('.sprinkles');
  if (cv) {
    const ctx = cv.getContext('2d');
    const mobile = innerWidth < 760;
    const N = mobile ? 22 : 46, dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cols = ['#D98E2B', '#C2603E', '#A9C4B3', '#E9C98A', '#F2B8A0', '#3E5C4E'];
    let W = 0, H = 0, parts = [], run = true, mx = -999, my = -999;
    const size = () => { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const mk = (init) => ({ x: Math.random() * W, y: init ? Math.random() * H : H + 20, vy: .15 + Math.random() * .45, vx: (Math.random() - .5) * .2,
      r: Math.random() * Math.PI, vr: (Math.random() - .5) * .02, l: 6 + Math.random() * 8, c: cols[(Math.random() * cols.length) | 0],
      dust: Math.random() < .35, a: .35 + Math.random() * .5, ox: 0, oy: 0 });
    size(); parts = Array.from({ length: N }, () => mk(true));
    addEventListener('resize', size);
    $('.hero').addEventListener('mousemove', (e) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
    new IntersectionObserver(([en]) => (run = en.isIntersecting)).observe($('.hero'));
    gsap.ticker.add(() => {
      if (!run || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.y -= p.vy; p.x += p.vx + Math.sin((p.y + i * 40) / 60) * .25; p.r += p.vr;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (1 - d2 / 14000) * 2.2; p.ox += dx / 120 * f; p.oy += dy / 120 * f; }
        p.ox *= .93; p.oy *= .93;
        if (p.y < -20) parts[i] = mk(false);
        ctx.save(); ctx.globalAlpha = p.a; ctx.translate(p.x + p.ox, p.y + p.oy); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.dust) { ctx.beginPath(); ctx.arc(0, 0, p.l / 5, 0, 6.283); ctx.fill(); }
        else { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-p.l / 2, -1.6, p.l, 3.2, 1.6) : ctx.rect(-p.l / 2, -1.6, p.l, 3.2); ctx.fill(); }
        ctx.restore();
      });
    });
  }

  if (location.hash.startsWith('#recipe/')) route();
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
