(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  $('#themeToggle').addEventListener('click', () => {
    const t = isDark() ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn'), links = $('#navLinks');
  const closeMenu = () => { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', String(links.classList.toggle('open'))));
  $$('a', links).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Experience ---------- */
  const isIntern = e => /intern/i.test(e.role);
  $('#jobs').innerHTML = S.experience.filter(e => !isIntern(e)).map(e => `
    <article class="job reveal${e.current ? ' current' : ''}">
      <div class="job-top"><span class="job-date">${esc(e.date)}</span>${e.current ? '<span class="tag-now">Current role</span>' : ''}</div>
      <h3>${esc(e.role)}</h3>
      <p class="org">${esc(e.company)} · ${esc(e.area)}</p>
      <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="tags">${e.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`).join('');
  $('#interns').innerHTML = S.experience.filter(isIntern).map(e => `
    <article class="intern reveal">
      <div class="intern-top"><b>${esc(e.company)}</b><span class="job-date">${esc(e.date)}</span></div>
      <small>${esc(e.area)}</small>
      <p>${esc(e.points[0])}</p>
    </article>`).join('');

  /* ---------- Projects ---------- */
  const catName = { ai: 'AI', security: 'Security', network: 'Network', web: 'Web' };
  const grid = $('#projGrid');
  grid.innerHTML = S.projects.map(p => `
    <article class="proj reveal">
      <div class="proj-top"><span class="proj-cat">${catName[p.cat]}</span>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}</div>
      <h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`).join('');
  if (S.projects.length > 6) {
    grid.insertAdjacentHTML('afterend', `<div class="more-wrap"><button class="btn btn-outline" id="moreProj">Show all ${S.projects.length} projects</button></div>`);
    $('#moreProj').addEventListener('click', e => { grid.classList.add('show-all'); e.currentTarget.parentElement.remove(); });
  }

  /* ---------- Certificates ---------- */
  const stLabel = { done: 'Completed', progress: 'In progress', soon: 'Coming soon' };
  const ICONS = {
    spark: '<path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
    flag: '<path d="M5 22V3M5 4h12l-2.5 4L17 12H5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.8L7 22l5-3 5 3-1.5-8.2"/>'
  };
  const certArt = c => {
    const a = c.art || { icon: 'award', short: c.title };
    if (a.slots) {
      return `<div class="cert-art dual" aria-hidden="true">${a.slots.map(t =>
        `<div class="slot"><span class="slot-tag mono">${esc(t)}</span><i></i><i></i><i class="short"></i><small class="mono">Coming soon</small></div>`).join('')}</div>`;
    }
    const ribbon = /self-study/i.test(c.issuer) ? 'Self-study' : '';
    return `<div class="cert-art" aria-hidden="true">
      ${ribbon ? `<span class="art-ribbon mono">${ribbon}</span>` : ''}
      <div class="art-medal"><svg class="ic" viewBox="0 0 24 24">${ICONS[a.icon] || ICONS.award}</svg></div>
      <div class="art-text"><b>${esc(a.short)}</b><span class="mono">${esc(c.issuer)}</span></div>
    </div>`;
  };
  const certGrid = $('#certGrid');
  certGrid.innerHTML = S.certificates.map((c, i) => `
    <button type="button" class="cert reveal ${c.status}" data-i="${i}" aria-label="${esc(c.title)}, ${stLabel[c.status]}">
      <div class="cert-thumb">${certArt(c)}</div>
      <div class="cert-body">
        <div class="cert-badges"><span class="cert-status st-${c.status}">${stLabel[c.status]}</span>${c.grade ? `<span class="cert-status st-grade">${esc(c.grade)}</span>` : ''}</div>
        <h3>${esc(c.title)}</h3><span class="issuer">${esc(c.issuer)}</span>
        <small>${esc(c.date)} · ${esc(c.detail)}</small>
      </div>
    </button>`).join('');
  // Show certificate pictures automatically when the files exist
  const loaded = S.certificates.map(() => []);
  S.certificates.forEach((c, i) => {
    [c.image, c.image2].filter(Boolean).forEach((src, k) => {
      const img = new Image();
      img.onload = () => {
        loaded[i][k] = src;
        const card = $(`.cert[data-i="${i}"]`, certGrid);
        if (card.hasAttribute('data-has-img')) return;
        card.dataset.hasImg = '';
        img.alt = '';
        const th = $('.cert-thumb', card);
        th.innerHTML = '';
        th.append(img);
        th.insertAdjacentHTML('beforeend', '<span class="cert-view">View</span>');
      };
      img.src = src;
    });
  });
  const lb = $('#lightbox'), lbImgs = $('#lbImgs');
  const closeLb = () => { lb.hidden = true; lbImgs.innerHTML = ''; };
  certGrid.addEventListener('click', ev => {
    const card = ev.target.closest('.cert');
    if (!card || !card.hasAttribute('data-has-img')) return;
    const i = +card.dataset.i;
    lbImgs.innerHTML = loaded[i].filter(Boolean).map(src => `<img src="${esc(src)}" alt="${esc(S.certificates[i].title)} certificate">`).join('');
    lb.hidden = false;
    $('#lbClose').focus();
  });
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- Nav state on scroll ---------- */
  const nav = $('.nav');
  const navA = $$('a:not(.btn)', links), secs = navA.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 10);
    let cur = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
    navA.forEach((a, i) => a.classList.toggle('active', i === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal + count-up ---------- */
  const countUp = el => {
    const target = +el.dataset.count, t0 = performance.now();
    const step = now => { const p = Math.min((now - t0) / 1100, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(countUp);
      io.unobserve(e.target);
    }), { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('in'));

  $('#year').textContent = new Date().getFullYear();
})();
