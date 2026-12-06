// 심만기 화백 포트폴리오 — 화면 구성 및 인터랙션
// 작품·도서·연보는 data/*.json (Pages CMS 연동)에서 읽어 옵니다.

(async function () {
  const cleanPath = (p) => String(p ?? '').replace(/^\/+/, '');

  async function loadSiteData() {
    const [paintingsData, booksData, heroData, siteData] = await Promise.all([
      fetch('data/paintings.json').then((r) => r.json()),
      fetch('data/books.json').then((r) => r.json()),
      fetch('data/hero.json').then((r) => r.json()),
      fetch('data/site.json').then((r) => r.json())
    ]);
    return {
      ...siteData,
      categories: paintingsData.categories || [],
      paintings: paintingsData.paintings || [],
      books: booksData.books || [],
      themes: heroData.themes || []
    };
  }

  let D;
  try {
    D = await loadSiteData();
  } catch (err) {
    console.error('포트폴리오 데이터를 불러오지 못했습니다:', err);
    return;
  }

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  const catLabel = (id) => (D.categories.find((c) => c.id === id) || {}).label || '';

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function withViewTransition(fn) {
    if (!document.startViewTransition || reducedMotion()) {
      fn();
      return;
    }
    document.startViewTransition(fn);
  }

  /* ---------- 1. 첫 화면: 대표작 전환 (레이스 컨디션 방지) ---------- */
  const hero = $('#hero');
  const heroImg = $('#hero-img');
  const heroCap = $('#hero-cap');
  const heroMeta = $('#hero-meta');
  const heroSub = $('#hero-sub');
  const themesBox = $('#themes');
  let activeThemeId = null;
  let themeTimer = null;
  let themeToken = 0;

  function applyTheme(t) {
    heroImg.src = cleanPath(t.image);
    heroImg.alt = t.alt || t.label;
    heroCap.textContent = t.label;
    heroMeta.textContent = t.meta || '';
    heroSub.textContent = t.line || '';
    themesBox.querySelectorAll('.theme-chip').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.id === t.id))
    );
    activeThemeId = t.id;
  }

  function setTheme(id, animate) {
    const t = D.themes.find((x) => x.id === id);
    if (!t || t.id === activeThemeId) return;

    clearTimeout(themeTimer);
    const token = ++themeToken;

    if (!animate) {
      hero.classList.remove('fading');
      applyTheme(t);
      return;
    }

    if (document.startViewTransition && !reducedMotion()) {
      const pre = new Image();
      pre.src = cleanPath(t.image);
      const done = () => {
        if (token !== themeToken) return;
        withViewTransition(() => applyTheme(t));
      };
      if (pre.complete) done();
      else { pre.onload = done; pre.onerror = done; }
      return;
    }

    hero.classList.add('fading');
    const pre = new Image();
    pre.src = cleanPath(t.image);
    themeTimer = setTimeout(() => {
      if (token !== themeToken) return;
      applyTheme(t);
      hero.classList.remove('fading');
    }, 220);
  }

  themesBox.innerHTML = D.themes.map((t) =>
    `<button class="theme-chip" type="button" data-id="${esc(t.id)}" aria-pressed="false">${esc(t.label)}</button>`
  ).join('');

  themesBox.addEventListener('click', (e) => {
    const b = e.target.closest('.theme-chip');
    if (b) setTheme(b.dataset.id, true);
  });
  applyTheme(D.themes[0]);

  /* ---------- 통합 작품 목록 (회화 + 대표 출판 도서) ---------- */
  const paintingItems = D.paintings.map((p) => {
    const mainImg = cleanPath(p.image);
    const details = (p.detailImages && p.detailImages.length ? p.detailImages : [mainImg]).map(cleanPath);
    return {
      id: p.id,
      kind: 'painting',
      category: p.category,
      featured: Boolean(p.featured),
      title: p.title,
      en: p.titleEn || '',
      year: p.year || '',
      size: p.size || '',
      image: mainImg,
      dim: Array.isArray(p.dim) && p.dim.length === 2 ? p.dim : null,
      desc: p.desc || '',
      note: p.note || '',
      tags: p.features || [],
      meta: [
        ['제작연도', p.year ? p.year + '년' : ''],
        ['크기', p.size || ''],
        ['재료', p.material || ''],
        ['소장 안내', p.history || 'artlife.kr 정식 소장 문의 가능']
      ],
      sub: details.length > 1 ? '작품 원본 및 액자·세부 컷' : '',
      images: details,
      cta: true
    };
  });

  const featuredBookItems = D.books.filter((b) => b.cover).map((b) => {
    const coverImg = cleanPath(b.cover);
    const samples = (b.samples || []).map(cleanPath);
    return {
      id: b.id || b.title,
      kind: 'book',
      category: 'books',
      featured: false,
      title: b.title,
      en: b.role || '',
      year: b.year || '',
      size: b.publisher || '',
      image: coverImg,
      dim: [480, 640],
      desc: b.desc || '',
      note: b.note || '',
      tags: ['출판 삽화', b.publisher].filter(Boolean),
      meta: [
        ['역할', b.role || ''],
        ['출판사', b.publisher || ''],
        ['출간', b.year ? b.year + '년' : '']
      ],
      sub: '표지 및 책 속 삽화 페이지',
      images: [coverImg].concat(samples),
      cta: false
    };
  });

  const allWorks = paintingItems.concat(featuredBookItems);

  // 첫 화면 대표작 클릭 시 상세 펼침면 열기
  $('#hero-plate').addEventListener('click', () => {
    const idx = allWorks.findIndex((w) => w.id === activeThemeId);
    openViewer(allWorks, idx >= 0 ? idx : 0);
  });

  /* ---------- 2. 작품 서재 (펼침면 + 비대칭 그리드) ---------- */
  const gallery = $('#gallery');
  const filtersBox = $('#filters');
  let activeCat = 'all';
  let shownWorks = allWorks;

  filtersBox.innerHTML = D.categories.map((c) =>
    `<button class="filter" type="button" data-cat="${esc(c.id)}" aria-pressed="${c.id === 'all'}">${esc(c.label)}</button>`
  ).join('');

  function renderGallery() {
    shownWorks = activeCat === 'all' ? allWorks : allWorks.filter((w) => w.category === activeCat);
    let pairCount = 0;

    gallery.innerHTML = shownWorks.map((w, i) => {
      const isSpread = (activeCat === 'all' && w.featured) || (activeCat !== 'all' && i === 0);
      const seriesText = catLabel(w.category);
      const metaText = w.kind === 'book'
        ? `${w.size}${w.year ? ' · ' + w.year + '년' : ''}`
        : `${w.year}년 · ${w.size}`;

      const dimAttr = w.dim ? ` width="${w.dim[0]}" height="${w.dim[1]}"` : '';
      if (isSpread) {
        pairCount = 0;
        return `
          <button class="work-spread" type="button" data-i="${i}" aria-label="${esc(w.title)} 펼침면 상세 보기">
            <span class="work-frame">
              <img src="${w.image}" alt="${esc(w.title)}"${dimAttr} loading="lazy" decoding="async">
            </span>
            <span class="work-copy">
              <span class="work-series">${esc(seriesText)}</span>
              <span class="work-title">${esc(w.title)}</span>
              <span class="work-excerpt">${esc(w.desc)}</span>
              <span class="work-meta">${esc(metaText)}</span>
              <span class="work-open-hint">펼쳐서 자세히 보기</span>
            </span>
          </button>`;
      }

      const mod = pairCount % 4;
      const spanClass = mod === 0 ? 'wide' : mod === 1 ? 'narrow' : mod === 2 ? 'narrow' : 'wide';
      pairCount += 1;

      return `
        <button class="work-item ${spanClass}" type="button" data-i="${i}" aria-label="${esc(w.title)} 상세 보기">
          <span class="work-frame">
            <img src="${w.image}" alt="${esc(w.title)}"${dimAttr} loading="lazy" decoding="async">
          </span>
          <span class="work-series">${esc(seriesText)}</span>
          <span class="work-title">${esc(w.title)}</span>
          <span class="work-meta">${esc(metaText)}</span>
        </button>`;
    }).join('');
  }

  filtersBox.addEventListener('click', (e) => {
    const b = e.target.closest('.filter');
    if (!b || b.dataset.cat === activeCat) return;
    activeCat = b.dataset.cat;
    filtersBox.querySelectorAll('.filter').forEach((x) =>
      x.setAttribute('aria-pressed', String(x === b))
    );
    withViewTransition(renderGallery);
  });

  gallery.addEventListener('click', (e) => {
    const card = e.target.closest('[data-i]');
    if (card) openViewer(shownWorks, +card.dataset.i);
  });

  renderGallery();

  /* ---------- 3. 작가 소개 & 작업실 ---------- */
  $('#poem').textContent = D.artistNote.poem;
  $('#note-body').innerHTML =
    D.artistNote.body.slice(0, 1).map((p) => `<p>${esc(p)}</p>`).join('') +
    `<blockquote>${esc(D.artistNote.quote)}</blockquote>` +
    D.artistNote.body.slice(1).map((p) => `<p>${esc(p)}</p>`).join('') +
    `<p class="note-sign">— 심만기 화백 작가 노트에서</p>`;

  $('#traits').innerHTML = D.processNotes.map((x) =>
    `<div><dt>${esc(x.title)}</dt><dd>${esc(x.desc)}</dd></div>`
  ).join('');

  /* ---------- 4. 출판 목록 & 연보 ---------- */
  $('#series').innerHTML = D.books.map((b) => `
    <li>
      <div>
        <h4>${esc(b.title)}</h4>
        ${b.volumes ? `<span class="series-vol">${esc(b.volumes)}</span>` : ''}
      </div>
      <p class="series-pub">${esc(b.publisher)}<br>${esc(b.role)}</p>
      <p class="series-desc">${esc(b.desc)}</p>
    </li>`).join('');

  $('#profile').innerHTML =
    `<div><h4>학력</h4><ul>${D.profile.education.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` +
    `<div><h4>주요 이력</h4><ul>${D.profile.roles.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

  $('#timeline').innerHTML = D.timeline.map((t) => `
    <li>
      <span class="t-year">${esc(t.year)}</span>
      <div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div>
    </li>`).join('');

  /* ---------- 5. 출간·강연·소장 문의 + 이메일 복사 ---------- */
  const C = D.contact;
  $('#contact-list').innerHTML =
    `<div><dt>이메일</dt><dd><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></dd></div>` +
    `<div><dt>상설 전시장</dt><dd>${esc(C.address)}</dd></div>` +
    `<div><dt>대표전화</dt><dd><a href="tel:${esc(C.tel)}">${esc(C.tel)}</a></dd></div>` +
    `<div><dt>직통 연락처</dt><dd><a href="tel:${esc(C.hotline)}">${esc(C.hotline)}</a></dd></div>`;
  $('#contact-btn').href = C.site;

  const copyBtn = $('#copy-email-btn');
  const copyStatus = $('#copy-status');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(C.email);
      copyStatus.textContent = `이메일 주소(${C.email})가 클립보드에 복사되었습니다.`;
    } catch {
      copyStatus.textContent = `이메일 주소: ${C.email}`;
    }
  });

  /* ---------- 작품 펼침면 상세 보기 (Modern Web Guidance 준수) ---------- */
  const viewer = $('#viewer');
  const vImg = $('#v-img');
  let items = [], idx = 0, imgIdx = 0, zoomed = false;

  // Discrete display transition probe (Modern Web Guidance top-layer exit fallback)
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }
  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }
  async function closeViewer() {
    if (!viewer.open) return;
    if (!supportsTopLayerExit()) {
      viewer.setAttribute('data-closing', '');
      const anims = viewer.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!viewer.hasAttribute('data-closing')) return;
      viewer.removeAttribute('data-closing');
    }
    viewer.close();
  }

  function showItem() {
    const it = items[idx];
    $('#v-counter').textContent = `${idx + 1} / ${items.length}`;
    $('#v-cat').textContent = catLabel(it.category);
    $('#v-title').textContent = it.title;
    $('#v-en').textContent = it.en || '';
    $('#v-en').hidden = !it.en;
    $('#v-desc').textContent = it.desc;
    $('#v-note').textContent = it.note || '';
    $('#v-note-wrap').hidden = !it.note && !(it.tags && it.tags.length);
    $('#v-tags').innerHTML = (it.tags || []).map((t) => `<li>${esc(t)}</li>`).join('');
    $('#v-meta').innerHTML = it.meta
      .filter((m) => m[1])
      .map((m) => `<div><dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd></div>`)
      .join('');
    viewer.classList.toggle('nocta', !it.cta);
    viewer.classList.toggle('single', items.length < 2);
    showImage(Math.min(imgIdx, it.images.length - 1));
  }

  function showImage(k) {
    const it = items[idx];
    imgIdx = k;
    setZoom(false);
    vImg.src = it.images[k];
    vImg.alt = it.title;
    const cutsWrap = $('#v-cuts');
    const hasMulti = it.images.length > 1;
    cutsWrap.hidden = !hasMulti;
    $('#v-sub').textContent = it.sub || '';
    $('#v-thumbs').innerHTML = hasMulti
      ? it.images.map((s, n) =>
          `<button class="v-thumb" type="button" data-n="${n}" aria-current="${n === k}" aria-label="${n + 1}번째 컷 보기"><img src="${s}" alt=""></button>`
        ).join('')
      : '';
  }

  function setZoom(on) {
    zoomed = on;
    vImg.classList.toggle('zoomed', on);
    if (!on) vImg.style.transformOrigin = '';
  }

  function openViewer(list, i, img = 0) {
    items = list;
    idx = i;
    imgIdx = img;
    viewer.removeAttribute('data-closing');
    showItem();
    if (!viewer.open) viewer.showModal();
    $('#v-title').focus({ preventScroll: true });
  }

  function step(d) {
    if (items.length < 2) return;
    idx = (idx + d + items.length) % items.length;
    imgIdx = 0;
    showItem();
  }

  $('#v-prev').addEventListener('click', () => step(-1));
  $('#v-next').addEventListener('click', () => step(1));
  $('#v-close').addEventListener('click', () => closeViewer());
  viewer.addEventListener('close', () => setZoom(false));
  viewer.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeViewer();
  });

  // Safari fallback for closedby="any" light-dismiss
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    viewer.addEventListener('click', (event) => {
      if (event.target !== viewer) return;
      const rect = viewer.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) closeViewer();
    });
  }

  $('#v-thumbs').addEventListener('click', (e) => {
    const b = e.target.closest('.v-thumb');
    if (b) showImage(+b.dataset.n);
  });

  vImg.addEventListener('click', () => setZoom(!zoomed));
  vImg.addEventListener('pointermove', (e) => {
    if (!zoomed) return;
    const r = vImg.getBoundingClientRect();
    vImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });

  document.addEventListener('keydown', (e) => {
    if (!viewer.open) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  let sx = null;
  $('#v-stage').addEventListener('pointerdown', (e) => {
    sx = e.pointerType === 'touch' ? e.clientX : null;
  });
  $('#v-stage').addEventListener('pointerup', (e) => {
    if (sx === null || zoomed) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ---------- 모바일 메뉴 ---------- */
  const bar = $('#bar');
  const menuBtn = $('#menu-btn');
  menuBtn.addEventListener('click', () => {
    const open = bar.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $('#nav').addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      bar.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 하단 은은한 읽기 진행선 ---------- */
  const readingBar = $('#reading-bar');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      readingBar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
