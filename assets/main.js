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
  const grid = $('#recipes');
  grid.innerHTML = S.recipes.map((r) => `
    <div class="recipe" data-tags="${esc(r.tags.join(' '))}">
      <div class="recipe-inner">
        <div class="r-face r-front">
          ${r.img ? `<div class="r-img" style="background-image:url('${esc(r.img)}')"></div>` : `<div class="r-emoji">${r.emoji || '🍽️'}</div>`}
          <div class="r-cap"><small>${esc(r.kicker || '')}</small><h3>${esc(r.title)}</h3></div>
        </div>
        <div class="r-face r-back">
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.blurb || '')}</p>
          <ul>${(r.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <div class="r-tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        </div>
      </div>
    </div>`).join('');
  $$('.recipe').forEach((c) => c.addEventListener('click', () => c.classList.toggle('flipped')));
  $$('.filters button').forEach((b) => b.addEventListener('click', () => {
    $$('.filters button').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    const cards = $$('.recipe');
    cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && !c.dataset.tags.includes(f)));
    if (hasGSAP && !reduce) gsap.fromTo(cards.filter((c) => !c.classList.contains('hidden')),
      { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .6, stagger: .06, ease: 'power3.out' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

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
    $$('.stat b').forEach((b) => (b.textContent = b.dataset.count + (b.dataset.suffix || '')));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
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
  $$('.stat b').forEach((b) => {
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
    $$('.tilt').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(el, { rotateY: px * 10, rotateX: -py * 10, transformPerspective: 900, duration: .6, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1,.5)' }));
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
