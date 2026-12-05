(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- header, menu, progress ---------- */
  const header = $('.site-header'), bar = $('.progress'), menu = $('#menuToggle'), links = $('#navLinks');
  let tick = false;
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 12);
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.width = Math.min(100, scrollY / max * 100) + '%';
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
  $('#year').textContent = new Date().getFullYear();

  /* ---------- service filter + prefill ---------- */
  const filters = $$('.filter'), rows = $$('.tile');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
    rows.forEach(r => r.classList.toggle('dim', btn.dataset.filter !== 'ALL' && r.dataset.cat !== btn.dataset.filter));
  }));
  $$('[data-service]').forEach(a => a.addEventListener('click', () => { $('#service').value = a.dataset.service; }));

  /* ---------- FAQ accordion ---------- */
  $$('.qa').forEach(item => {
    const q = $('.qa-q', item);
    q.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      $$('.qa.open').forEach(o => { o.classList.remove('open'); $('.qa-q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });
  const firstQa = $('.qa'); if (firstQa) { firstQa.classList.add('open'); $('.qa-q', firstQa).setAttribute('aria-expanded', 'true'); }

  /* ---------- reviews (rendered from config.js) ---------- */
  const reviews = (window.NEXORA_REVIEWS || []).filter(r => r && r.text && r.name);
  const star = (on) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); if (!on) s.setAttribute('class', 'off'); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z'); s.appendChild(p); return s; };
  const stars = (n) => { const w = document.createElement('span'); w.className = 'stars'; w.setAttribute('aria-label', n + ' out of 5 stars'); for (let i = 1; i <= 5; i++) w.appendChild(star(i <= Math.round(n))); return w; };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  if (reviews.length) {
    const avg = reviews.reduce((a, r) => a + (+r.rating || 5), 0) / reviews.length;
    const box = $('#rating');
    const num = el('div', 'rating-num', avg.toFixed(1)); num.appendChild(el('small', '', '/ 5'));
    box.append(num, stars(avg), el('p', 'rating-meta', 'Based on ' + reviews.length + (reviews.length === 1 ? ' review' : ' reviews')));
    const dist = el('div', 'dist');
    for (let s = 5; s >= 1; s--) {
      const c = reviews.filter(r => Math.round(+r.rating || 5) === s).length;
      const row = el('div', 'dist-row'), b = el('div', 'dist-bar'), i = document.createElement('i');
      i.dataset.w = (c / reviews.length * 100) + '%'; b.appendChild(i);
      row.append(el('span', '', s + '★'), b, el('span', '', String(c))); dist.appendChild(row);
    }
    box.appendChild(dist);
    const cta = el('a', 'btn btn-ghost', 'Share your experience');
    cta.href = 'https://wa.me/923075761910?text=' + encodeURIComponent('Hi Nexora Digital, I\'d like to share feedback about working with you.');
    cta.target = '_blank'; cta.rel = 'noopener noreferrer'; box.appendChild(cta);
    if (reviews.some(r => r.sample)) box.appendChild(el('span', 'sample-tag', 'Sample reviews'));

    const cols = $('#revCols');
    reviews.forEach((r, idx) => {
      const card = el('figure', 'rev' + (idx === 0 ? ' feat' : ''));
      const q = document.createElementNS(NS, 'svg'); q.setAttribute('viewBox', '0 0 24 24'); q.setAttribute('class', 'rev-q'); q.setAttribute('aria-hidden', 'true');
      const qp = document.createElementNS(NS, 'path'); qp.setAttribute('d', 'M4 17v-5.5C4 8 6 5.8 9 5v2.2C7.5 7.8 6.8 9 6.8 10.5H9V17H4zm11 0v-5.5C15 8 17 5.8 20 5v2.2c-1.5.6-2.2 1.8-2.2 3.3H20V17h-5z');
      q.appendChild(qp);
      const bq = el('blockquote', '', r.text);
      const by = el('figcaption', 'rev-by'), av = el('span', 'av', r.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
      const who = document.createElement('span'); who.append(el('strong', '', r.name), el('small', '', r.role || ''));
      by.append(av, who); if (r.sample) by.appendChild(el('span', 'tag', 'Sample'));
      card.append(q, stars(+r.rating || 5), bq, by); cols.appendChild(card);
    });
  }

  /* ---------- motion graph ---------- */
  const series = [
    { cls: 'l1', name: 'Web & design', color: '#b992ff', d: [18, 26, 24, 38, 46, 52, 63, 78] },
    { cls: 'l2', name: 'AI & automation', color: '#f2a6cf', d: [8, 12, 20, 19, 34, 47, 55, 70] },
    { cls: 'l3', name: 'Data & strategy', color: '#8fa8ff', d: [12, 16, 15, 25, 30, 41, 44, 58] }
  ];
  const W = 560, H = 330, L = 14, R = 14, T = 20, B = 36, pw = W - L - R, ph = H - T - B, n = 8;
  const X = i => L + pw * i / (n - 1), Y = v => T + ph * (1 - v / 100);
  const smooth = pts => { let d = 'M' + pts[0][0] + ' ' + pts[0][1]; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, t = .18; d += ` C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0]} ${p2[1]}`; } return d; };
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  const chart = $('#chart'), tip = $('#tip'), viz = $('#viz');
  const svg = mk('svg', { viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
  chart.insertBefore(svg, tip);
  const defs = mk('defs', {}, svg);
  const g = mk('linearGradient', { id: 'areaG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#b992ff', 'stop-opacity': '.38' }, g); mk('stop', { offset: '1', 'stop-color': '#b992ff', 'stop-opacity': '0' }, g);
  for (let k = 0; k <= 4; k++) mk('line', { class: 'grid-l', x1: L, x2: W - R, y1: T + ph * k / 4, y2: T + ph * k / 4 }, svg);
  for (let i = 0; i < n; i++) { const t = mk('text', { class: 'axis-t', x: X(i), y: H - 8, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle' }, svg); t.textContent = 'Q' + (i + 1); }
  const paths = series.map((s, si) => {
    const pts = s.d.map((v, i) => [X(i), Y(v)]), dd = smooth(pts);
    if (si === 0) mk('path', { class: 'area', d: dd + ` L${X(n - 1)} ${T + ph} L${X(0)} ${T + ph} Z`, fill: 'url(#areaG)' }, svg);
    return mk('path', { class: 'ln ' + s.cls, d: dd, pathLength: 1 }, svg);
  });
  const scan = mk('g', { class: 'scan' }, svg), sline = mk('line', { class: 'scan-line', y1: T, y2: T + ph, x1: 0, x2: 0 }, scan);
  const dots = series.map(s => { const c = mk('circle', { r: 6, fill: '#0e0a18', stroke: s.color, 'stroke-width': 3 }, scan); return c; });

  // sample each curve so the dots sit exactly on the line
  const samples = paths.map(p => { const len = p.getTotalLength(), a = []; for (let k = 0; k <= 240; k++) { const pt = p.getPointAtLength(len * k / 240); a.push([pt.x, pt.y]); } return a; });
  const yAt = (si, x) => { const a = samples[si]; let lo = 0, hi = a.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; a[m][0] < x ? lo = m : hi = m; } const t = (x - a[lo][0]) / ((a[hi][0] - a[lo][0]) || 1); return a[lo][1] + (a[hi][1] - a[lo][1]) * t; };
  const place = t => {
    const x = L + pw * t, q = Math.round(t * (n - 1)) + 1;
    sline.setAttribute('x1', x); sline.setAttribute('x2', x);
    let html = '<strong>Quarter ' + q + '</strong>';
    series.forEach((s, i) => { const y = yAt(i, x); dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y); const v = Math.round((1 - (y - T) / ph) * 100); html += `<div><span><i style="background:${s.color}"></i>${s.name}</span><b>${v}</b></div>`; });
    tip.innerHTML = html;
    tip.style.left = Math.min(Math.max(x / W * 100, 22), 78) + '%';
  };
  place(.72);

  /* ---------- in-view triggers ---------- */
  let raf = 0, started = 0, visible = false;
  const loop = ts => {
    if (!visible) return;
    if (!started) started = ts;
    const e = (ts - started) / 1000 - 2.8;           // wait for lines to draw
    if (e > 0) { const p = (e % 11) / 11, t = p < .5 ? p * 2 : 2 - p * 2; place(.04 + .92 * (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)); }
    raf = requestAnimationFrame(loop);
  };
  const countUp = el => { const to = +el.dataset.count; if (reduce) { el.textContent = to; return; } const t0 = performance.now(); (function f(now) { const p = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); };
  const io = new IntersectionObserver(es => es.forEach(en => {
    const t = en.target;
    if (t === viz) { visible = en.isIntersecting; if (visible) { if (!viz.classList.contains('in')) { viz.classList.add('in'); $$('[data-count]', viz).forEach(countUp); } if (!reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } } return; }
    if (!en.isIntersecting) return;
    if (t.id === 'steps') t.classList.add('in');
    if (t.id === 'rating') $$('.dist-bar i', t).forEach(i => i.style.width = i.dataset.w);
    io.unobserve(t);
  }), { threshold: .3 });
  [viz, $('#steps'), $('#rating')].forEach(e => e && io.observe(e));

  /* ---------- contact form (EmailJS + mailto fallback) ---------- */
  const form = $('#contactForm'), status = $('#status'), btn = $('#sendBtn');
  const say = (msg, cls) => { status.className = 'status ' + cls; status.textContent = msg; };
  const cfg = window.NEXORA_EMAILJS || {};
  const ready = ['publicKey', 'serviceId', 'templateId'].every(k => typeof cfg[k] === 'string' && cfg[k].trim() && !cfg[k].startsWith('YOUR_'));
  let last = 0;
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (form.elements.website.value) return;                       // honeypot: bots only
    if (!form.reportValidity()) return;
    if (Date.now() - last < 15000) { say('Please wait a few seconds before sending again.', 'info'); return; }
    const f = form.elements, data = { from_name: f.from_name.value.trim(), reply_to: f.reply_to.value.trim(), service: f.service.value, message: f.message.value.trim(), to_email: cfg.toEmail || 'desighub1@gmail.com', sent_at: new Date().toLocaleString() };
    if (!ready || !window.emailjs) {
      const body = `Name: ${data.from_name}\nEmail: ${data.reply_to}\nService: ${data.service}\n\n${data.message}`;
      say('Opening your email app. Press send there to finish.', 'info');
      location.href = 'mailto:' + data.to_email + '?subject=' + encodeURIComponent('Project inquiry: ' + data.service) + '&body=' + encodeURIComponent(body);
      return;
    }
    btn.disabled = true; btn.textContent = 'Sending…'; say('', 'info');
    try {
      await window.emailjs.send(cfg.serviceId, cfg.templateId, data, { publicKey: cfg.publicKey });
      last = Date.now(); form.reset(); say('Thank you! Your message is on its way. We will reply soon.', 'ok');
    } catch (err) {
      console.error('EmailJS error:', err);
      say('That did not go through. Please email ' + data.to_email + ' or message us on WhatsApp.', 'err');
    } finally { btn.disabled = false; btn.textContent = 'Send message'; }
  });
})();

/* ===== entrance, scroll pop-ins, network, spotlight ===== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* intro curtain, then hero sequence */
  const intro = $('#intro');
  const go = () => root.classList.add('ready');
  if (reduce || !intro) { go(); intro && intro.remove(); }
  else {
    document.body.style.overflow = 'hidden';
    setTimeout(() => { intro.classList.add('out'); go(); document.body.style.overflow = ''; setTimeout(() => intro.remove(), 1100); }, 1900);
  }

  /* scroll pop-ins */
  const groups = [
    ['.section-head h2', 0], ['.section-head p', .12], ['.filters', .2], ['.tile', 0, 3], ['.step', 0, 3],
    ['.viz', 0], ['.about-copy h2', 0], ['.about-copy>p', .12], ['.values li', .1, 2],
    ['.rating', 0], ['.rev', .1, 2], ['.faq-side h2', 0], ['.faq-side>p', .1], ['.faq-help', .2], ['.qa', .08, 1],
    ['.contact-info h2', 0], ['.contact-info>p', .1], ['.way', .15, 1], ['.form', .1],
    ['.foot-grid>div', .08, 1], ['.wordmark', 0]
  ];
  const items = [];
  groups.forEach(([sel, base, mod]) => $$(sel).forEach((el, i) => { el.setAttribute('data-pop', ''); el.style.setProperty('--d', (base + (mod === undefined ? 0 : mod === 1 ? i * .08 : (i % mod) * .11)).toFixed(2) + 's'); items.push(el); }));
  const pop = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; pop.unobserve(el); el.classList.add('pop');
    setTimeout(() => { el.removeAttribute('data-pop'); el.style.removeProperty('--d'); el.classList.remove('pop'); }, 1700);
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => pop.observe(el));

  /* tile spotlight */
  $$('.tile').forEach(t => t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

  /* hero particle network */
  const cv = $('#net'); if (!cv) return;
  const ctx = cv.getContext('2d'); let w, h, dpr, pts = [], mx = -999, my = -999, vis = true, raf;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, w * h / 16000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.2 + Math.random() * 1.8, c: ['#b992ff', '#f2a6cf', '#8fa8ff'][Math.floor(Math.random() * 3)] })); };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 140) { p.x += dx / d * .9; p.y += dy / d * .9; } }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { ctx.strokeStyle = 'rgba(185,146,255,' + (1 - d / 130) * .28 + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
      ctx.fillStyle = a.c; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (!reduce && vis) raf = requestAnimationFrame(draw);
  };
  size(); draw();
  addEventListener('resize', () => { size(); if (reduce) draw(); });
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mx = my = -999; });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }).observe(cv);
})();
