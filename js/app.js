/* =====================================================================
   Portfolio · 임예원 — app.js (vanilla, no deps)
   - Splash dot field (scroll to scatter → enter)
   - Hash router  (#home #intro #projects #career #project/<id>)
   - Sidebar expand ↔ collapse (anticipation + follow-through, CSS 주도)
   - Theme mini toggle (+ 프로젝트 상세 진입 시 라이트 모드로 부드럽게 강제)
   - Deck viewer (프로젝트 상세 / 경력기술서 PPT 공용) + Slideshow + PDF stub
   ===================================================================== */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const html = document.documentElement;
  const app = $('#app');
  const params = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     DATA  (실제 콘텐츠로 교체)
     --------------------------------------------------------------- */
  const SLIDE_TITLES = ['개요', '시장 분석', '타겟 설정 & 벤치마킹', '서비스 목표 / 기능', '기획 및 개선안'];
  const PH_DESC = '이 슬라이드에 대한 설명을 입력하세요.\n배경 · 의사결정 근거 · 결과를 2~4문장으로 정리하면 읽기 좋습니다.';

  const makeSlides = (overrides = {}) =>
    SLIDE_TITLES.map((title, i) => ({
      title,
      side: overrides[i]?.side || ['슬라이드 요약 텍스트'],
      desc: overrides[i]?.desc || PH_DESC,
      meta: overrides[i]?.meta || [],
    }));

  // featured : 대표(실서비스) 프로젝트 / past : 부트캠프 콘셉트 작업
  // link : 상세 화면 대신 바로 열리는 사이트 (새 탭)
  // strip : 슬라이드 대신 세로로 이어지는 이미지 (js/strips.js). proto : Figma 프로토타입 링크
  const STRIPS = window.PROJECT_STRIPS || {};
  const PROJECTS = [
    {
      id: 'togather', art: 'linear-gradient(150deg,#6F86F2 0%,#A99CF7 45%,#E9DDFF 100%)', files: [{ img: '', color: '#8EA2FF' }, { img: '', color: '#B3A3FF' }, { img: '', color: '#D6DEFF' }], name: 'ToGather', featured: true,
      meta: 'Responsive Web', tag: 'Live Service',
      thumb: 'linear-gradient(135deg,#DDE6FF,#F3E9FF)',
      link: 'togather/',
      slides: makeSlides({ 0: { side: ['Live Service · Responsive Web<br>2026.12 출시 예정'], meta: ['Live Service', 'Responsive Web', '2026.12 출시 예정'] } }),
    },
    { id: 'whipped', art: 'linear-gradient(150deg,#F29A86 0%,#F7C3A6 50%,#FFEBDD 100%)', files: [{ img: '', color: '#FF9F87' }, { img: '', color: '#FFC39C' }, { img: '', color: '#FFE1CF' }], name: 'Whipped', meta: 'Adaptive Web Design', thumb: 'linear-gradient(135deg,#FFF1DA,#FFE2E6)',
      strip: STRIPS.whipped, proto: 'https://www.figma.com/proto/WfSEyJReoxkMN7fYfJUlx5/%EC%A0%81%EC%9D%91%ED%98%95%EC%9B%B9_%EC%9E%84%EC%98%88%EB%B9%88?page-id=155%3A834&node-id=155-835&viewport=-454%2C351%2C0.23&t=7hfaFGKJDXkBJoTh-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=155%3A835&show-proto-sidebar=1',
      credit: ['ls.graphics', 'mockupworld.co'] },
    { id: 'hanwha', art: 'linear-gradient(150deg,#F08C3C 0%,#F6B67A 50%,#FFE7CF 100%)', files: [{ img: '', color: '#FFB066' }, { img: '', color: '#FFCB8F' }, { img: '', color: '#FFE5C4' }], name: 'Hanwha Solutions', meta: 'Responsive Web Design', thumb: 'linear-gradient(135deg,#FFE7D6,#FFF4E2)',
      link: 'hanwha/', slides: makeSlides() },
    { id: 'duok', art: 'linear-gradient(150deg,#58C46A 0%,#8ED7C4 50%,#DDF3FF 100%)', files: [{ img: '', color: '#86D98A' }, { img: '', color: '#8FD3F0' }, { img: '', color: '#C6EED8' }], name: 'Duo_K (Duolingo)', meta: 'App Design', thumb: 'linear-gradient(135deg,#E2F7DA,#DDF1FF)',
      strip: STRIPS.duok, proto: 'https://www.figma.com/proto/wjdI5ebTw0vnhsWcDEV9fX/%EB%93%80%EC%98%A4%EB%A7%81%EA%B3%A0--Duo-K?page-id=1015%3A9172&node-id=1015-13020&viewport=169%2C476%2C0.09&t=c4KCunkiNFVxtsDd-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1229%3A8793',
      credit: ['blog.duolingo.com'] },
    { id: 'moatori', art: 'linear-gradient(150deg,#8C7BF0 0%,#9FB7F7 50%,#E2EEFF 100%)', files: [{ img: '', color: '#A796FF' }, { img: '', color: '#9EBBFF' }, { img: '', color: '#D3DDFF' }], name: 'MoaTori', meta: 'App Design', thumb: 'linear-gradient(135deg,#EDE6FF,#E2F0FF)',
      strip: STRIPS.moatori, proto: 'https://www.figma.com/proto/iLlfGEo0zc5xotLjXH5fVk/-%EB%AA%A8%EC%95%84%ED%86%A0%EB%A6%AC--%EA%B0%80%EA%B3%84%EB%B6%80%EC%95%B1?page-id=1816%3A33766&node-id=1816-36124&viewport=1042%2C721%2C0.07&t=Kv2Bwsp5O9PkG4PR-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1816%3A36124',
      credit: ['ls.graphics'] },
    { id: 'peripera-ottogi', art: 'linear-gradient(150deg,#F27AA0 0%,#F8C27C 55%,#FFF2CF 100%)', files: [{ img: '', color: '#FF97B7' }, { img: '', color: '#FFD27A' }, { img: '', color: '#FFD3E0' }], name: 'Peripera × Ottogi', meta: 'Promotion Design', thumb: 'linear-gradient(135deg,#FFE3EC,#FFF6D6)',
      strip: STRIPS['peripera-ottogi'], credit: ['facebook.com/periperakr', 'insight.co.kr'] },
  ];

  // 경력기술서 PPT : Resume 덱을 이미지로 내보낸 슬라이드 (assets/resume/). 교체 시 파일만 바꾸면 됨
  // PROJECT PORTFOLIO : 포트폴리오 덱 28장 (assets/portfolio/slide-NN.jpg). 교체 시 이미지 파일만 바꾸면 됨
  const PORTFOLIO_TITLES = ["표지", "About Me", "Contents", "01 내서재NOW 메인 개편", "프로젝트 개요", "레퍼런스 분석 · 시안 3종", "AS-IS / TO-BE · 모바일", "PC 화면 · 내서랍 메뉴", "결과와 회고", "02 디자인 시스템 구축", "문제 정의", "6단계 구축 로드맵", "토큰 설계", "Before / After · 타이포그래피", "결과", "03 빛과 소금 · 신규 콘텐츠 페이지", "빛과 소금 · 모바일 화면", "단체구독 안내 · 문의 페이지", "04 콘텐츠 디자인", "이벤트 · 기획전", "이벤트 페이지", "메인 배너 리디자인 · PC", "메인 배너 · 모바일과 실제 적용", "중앙팝업", "SNS 콘텐츠", "단체구독 제안서", "Skills", "Thank you"];
  const CAREER_SLIDES = PORTFOLIO_TITLES.map((title, i) => ({
    title, img: `assets/portfolio/slide-${String(i + 1).padStart(2, '0')}.jpg`,
  }));

  /* ---------------------------------------------------------------
     UTIL
     --------------------------------------------------------------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* noop */ } },
  };

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 2200);
  }

  /* ---------------------------------------------------------------
     THEME
     --------------------------------------------------------------- */
  let userTheme = params.get('theme') || store.get('pf-theme') || 'light';
  let tfTimer;
  function applyTheme(theme, { dur = 600, persist = true } = {}) {
    if (persist) { userTheme = theme; store.set('pf-theme', theme); }
    if (html.dataset.theme === theme) return;
    html.style.setProperty('--tf-dur', `${dur}ms`);
    html.classList.add('tf');
    html.dataset.theme = theme;
    $('#themeToggle').setAttribute('aria-checked', String(theme === 'light'));
    clearTimeout(tfTimer);
    tfTimer = setTimeout(() => html.classList.remove('tf'), dur + 60);
  }

  const themeBtn = $('#themeToggle');
  themeBtn.addEventListener('click', () => {
    themeBtn.classList.remove('is-flipping');
    void themeBtn.offsetWidth;             // 애니메이션 재시작
    themeBtn.classList.add('is-flipping');
    setTimeout(() => themeBtn.classList.remove('is-flipping'), 700);
    applyTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  /* ---------------------------------------------------------------
     SIDEBAR
     --------------------------------------------------------------- */
  const sidebar = $('#sidebar');
  const sbBtn = $('#sidebarToggle');
  $$('.nav__item').forEach((a) => a.setAttribute('title', a.textContent.trim()));

  function setSidebar(collapsed, animate = true) {
    if (animate && !reduce) {
      sidebar.classList.remove('is-animating');
      void sidebar.offsetWidth;
      sidebar.classList.add('is-animating');
      setTimeout(() => sidebar.classList.remove('is-animating'), 1200);
    }
    app.classList.toggle('sb-collapsed', collapsed);
    sbBtn.setAttribute('aria-expanded', String(!collapsed));
    sbBtn.setAttribute('aria-label', collapsed ? '사이드바 펼치기' : '사이드바 접기');
    store.set('pf-sb', collapsed ? '1' : '0');
    // 세그먼트 thumb 위치는 레이아웃이 끝난 뒤 다시 계산
    setTimeout(() => $$('.seg').forEach(placeThumb), 800);
  }
  sbBtn.addEventListener('click', () => setSidebar(!app.classList.contains('sb-collapsed')));

  /* ---------------------------------------------------------------
     SEGMENTED CONTROL
     --------------------------------------------------------------- */
  function placeThumb(seg) {
    const active = $('.seg__btn.is-active', seg);
    if (!active || !seg.offsetParent) return;
    seg.style.setProperty('--tx', `${active.offsetLeft}px`);
    seg.style.setProperty('--tw', `${active.offsetWidth}px`);
  }
  function bindSeg(seg, onChange) {
    $$('.seg__btn', seg).forEach((btn) => btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;
      $$('.seg__btn', seg).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      seg.classList.remove('is-moving'); void seg.offsetWidth; seg.classList.add('is-moving');
      placeThumb(seg);
      onChange(btn);
    }));
  }
  addEventListener('resize', () => $$('.seg').forEach(placeThumb));

  /* ---------------------------------------------------------------
     PROJECT CARDS
     --------------------------------------------------------------- */
  const projHref = (p) => p.link ? `href="${p.link}" target="_blank" rel="noopener"` : `href="#project/${p.id}"`;
  const cardsEl = $('#projectCards');
  const pastEl = $('#pastCards');
  const cardHTML = (p, n) => `
      <a class="card${p.featured ? ' card--featured' : ''}" ${projHref(p)} style="--n:${n};--thumb:${p.thumb}">
        <div class="card__thumb"></div>
        <div class="card__body">
          <p class="card__name">${p.name}<span class="card__tag${p.tag ? ' card__tag--live' : ''}">${p.tag || 'Concept'}</span>${p.note ? `<span class="card__note">${p.note}</span>` : ''}</p>
          <p class="card__meta">${p.meta}</p>
        </div>
      </a>`;
  /* ---- Glass Folder (React 컴포넌트 glass-folder-cards 를 바닐라로 이식) ----
     폴더 단위 340 × 272 로 그리고, 실제 폭에 맞춰 --k 로 스케일.
     hover / focus : 유리 앞판이 앞으로 기울고 안의 카드가 빼꼼
     click        : 카드가 부채꼴로 펼쳐진 뒤 프로젝트 상세로 이동            */
  const GF_W = 340;
  const GF_BACK = 'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
  const GF_FRONT = 'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z';
  const hashStr = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; };
  const rand = (seed) => () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  const folderHTML = (p, n) => {
    const files = (p.files || []).slice(0, 4);
    const sheets = files.map((f, i) => {
      const r = rand(hashStr(p.id) + i);
      const slot = files.length <= 1 ? 0 : (i / (files.length - 1)) * 2 - 1;
      // 이미지 : files[].img 에 경로를 넣으면 사진, 비어 있으면 임시 색
      const art = f.img ? `<img src="${f.img}" alt="" draggable="false" />` : '';
      return `<span class="gf-sheet" style="--gf-slot:${slot};--gf-depth:${files.length - 1 - i};--gf-jx:${((r() - .5) * 10).toFixed(2)}px;--gf-jr:${((r() - .5) * 3.2).toFixed(2)}deg;z-index:${i + 1}">
          <span class="gf-sheet-art" style="background:${f.color}">${art}</span></span>`;
    }).join('');
    const tag = `<span class="gf-tag${p.tag ? ' gf-tag--live' : ''}">${p.tag || 'Concept'}</span>`;
    return `
      <a class="gf" ${projHref(p)} style="--n:${n}" aria-label="${p.name} ${p.link ? '사이트 새 탭으로 열기' : '프로젝트 열기'}">
        <span class="gf-stage">
          <span class="gf-tilt">
            <span class="gf-shadow"></span>
            <span class="gf-back" style="clip-path:path('${GF_BACK}')">
              <span class="gf-art" style="background:${p.art}"></span><span class="gf-back-sheen"></span>
            </span>
            <svg class="gf-rim gf-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d="${GF_BACK}"/></svg>
            <span class="gf-files">${sheets}</span>
            <span class="gf-front" style="clip-path:path('${GF_FRONT}')">
              <span class="gf-tint"></span><span class="gf-spec"></span>
              <svg class="gf-rim gf-front-rim" viewBox="0 0 340 198" aria-hidden="true">
                <defs><linearGradient id="gfr-${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs>
                <path d="${GF_FRONT}" stroke="url(#gfr-${p.id})"/>
              </svg>
              <span class="gf-label"><span class="gf-title">${p.name}</span><span class="gf-meta">${tag}${p.meta}</span></span>
            </span>
          </span>
        </span>
      </a>`;
  };

  // 폭에 맞춰 스케일 + 포인터 따라 빛/패럴랙스 + 등장 애니메이션
  const gfObserver = new ResizeObserver((entries) => entries.forEach((e) => {
    e.target.style.setProperty('--k', (e.contentRect.width / GF_W).toFixed(4));
  }));
  function wireFolders(root) {
    $$('.gf', root).forEach((el, i) => {
      gfObserver.observe(el);
      el.style.setProperty('--k', (el.clientWidth / GF_W).toFixed(4));
      let raf = 0, px = 0, py = 0;
      const write = () => { raf = 0; el.style.setProperty('--gf-px', px.toFixed(3)); el.style.setProperty('--gf-py', py.toFixed(3)); };
      el.addEventListener('pointermove', (ev) => {
        if (ev.pointerType === 'touch') return;
        const r = el.getBoundingClientRect();
        px = ((ev.clientX - r.left) / r.width) * 2 - 1; py = ((ev.clientY - r.top) / r.height) * 2 - 1;
        if (!raf) raf = requestAnimationFrame(write);
      });
      el.addEventListener('pointerleave', () => { px = 0; py = 0; if (!raf) raf = requestAnimationFrame(write); });
      el.addEventListener('click', (ev) => {
        if (el.target === '_blank') {
          // 바로 열리는 사이트 : 새 탭은 기본 동작으로 열고, 폴더는 잠깐 열렸다 닫힘
          el.dataset.open = '';
          setTimeout(() => { delete el.dataset.open; }, 1200);
          return;
        }
        ev.preventDefault();
        if (el.dataset.open !== undefined) return;
        el.dataset.open = '';
        setTimeout(() => { location.hash = el.getAttribute('href'); }, reduce ? 0 : 520);
      });
      setTimeout(() => { el.dataset.entered = ''; }, 120 + (+el.style.getPropertyValue('--n') || i) * 120);
    });
  }

  let layout = 'grid';
  function renderCards() {
    const make = layout === 'grid' ? folderHTML : cardHTML;
    cardsEl.innerHTML = PROJECTS.filter((p) => p.featured).map((p) => make(p, 0)).join('');
    pastEl.innerHTML = PROJECTS.filter((p) => !p.featured).map((p, n) => make(p, n + 1)).join('');
    if (layout === 'grid') { wireFolders(cardsEl); wireFolders(pastEl); }
  }
  bindSeg($('#layoutSeg'), (btn) => {
    const list = btn.dataset.layout === 'list';
    layout = list ? 'list' : 'grid';
    [cardsEl, pastEl].forEach((el) => { el.classList.toggle('cards--list', list); el.classList.toggle('cards--grid', !list); });
    renderCards();                          // stagger 재생
  });

  /* ---------------------------------------------------------------
     EXPERIENCE : 경과 기간 자동 계산 (YYYY-MM)
     --------------------------------------------------------------- */
  (function experience() {
    const now = new Date();
    const fmt = (y, m) => `${y}.${String(m).padStart(2, '0')}`;
    $$('.exp__item').forEach((li) => {
      const [sy, sm] = li.dataset.start.split('-').map(Number);
      const ongoing = !li.dataset.end;
      const [ey, em] = ongoing ? [now.getFullYear(), now.getMonth() + 1] : li.dataset.end.split('-').map(Number);
      const months = (ey - sy) * 12 + (em - sm);
      const y = Math.floor(months / 12), m = months % 12;
      const dur = months <= 0 ? '' : [y && `${y}년`, m && `${m}개월`].filter(Boolean).join(' ');
      const same = !ongoing && sy === ey && sm === em;
      // 기간 (개월) 을 같은 줄·같은 글자 속성으로. 재직 중은 같은 괄호 안에 구분선 + 파란색
      const range = ongoing ? `${fmt(sy, sm)} – 현재` : same ? fmt(sy, sm) : `${fmt(sy, sm)} – ${fmt(ey, em)}`;
      const paren = ongoing
        ? ` (${dur}<i class="exp__bar"></i><b class="exp__now">재직 중</b>)`
        : dur ? ` (${dur})` : '';
      $('.exp__range', li).innerHTML = range + paren;
    });
  })();

  /* ---------------------------------------------------------------
     DECK (rail + slide + 설명)
     --------------------------------------------------------------- */
  function slideHTML(s) {
    if (s.img) return `<img class="slide__full" src="${s.img}" alt="${s.title}" />`;
    return `
      <h3 class="slide__title">${s.title}</h3>
      <div class="slide__body">
        <div class="slide__img"><svg><use href="#i-image"/></svg><span>이미지 준비 중</span></div>
        <div class="slide__side">${s.side.map((t) => `<p>${t}</p>`).join('')}</div>
      </div>`;
  }

  function createDeck(root, slides, { onChange, desc = true } = {}) {
    root.innerHTML = `
      <nav class="deck__rail" aria-label="슬라이드 목록">
        ${slides.map((s, i) => `
          <button class="thumb" data-i="${i}" aria-label="${i + 1}. ${s.title}">
            <span class="thumb__n">${i + 1}</span><span class="thumb__card${s.img ? ' thumb__card--img' : ''}">${s.img ? `<img src="${s.img}" alt="" loading="lazy" />` : s.title}</span>
          </button>`).join('')}
      </nav>
      <div class="deck__stage">
        <div class="deck__inner">
          <div class="slide"></div>
          ${desc ? `<section class="desc">
            <p class="desc__label">설명</p>
            <p class="desc__text"></p>
            <ul class="desc__meta"></ul>
          </section>` : ''}
        </div>
      </div>`;
    const slideEl = $('.slide', root);
    const descEl = $('.desc', root);
    const thumbs = $$('.thumb', root);
    let index = -1;

    function go(i) {
      i = (i + slides.length) % slides.length;
      const dir = i >= index ? 1 : -1;
      index = i;
      const s = slides[i];
      slideEl.innerHTML = slideHTML(s);
      slideEl.classList.toggle('slide--img', !!s.img);
      slideEl.style.setProperty('--sdir', dir);
      slideEl.classList.remove('is-enter'); void slideEl.offsetWidth; slideEl.classList.add('is-enter');
      if (descEl) {
        $('.desc__text', root).textContent = s.desc;
        $('.desc__meta', root).innerHTML = s.meta.map((m) => `<li>${m}</li>`).join('');
        descEl.style.animation = 'none'; void descEl.offsetWidth; descEl.style.animation = '';
      }
      thumbs.forEach((t, n) => t.classList.toggle('is-active', n === i));
      thumbs[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      onChange && onChange(i, slides.length);
    }
    thumbs.forEach((t) => t.addEventListener('click', () => go(+t.dataset.i)));
    go(0);
    return { go, get index() { return index; }, slides };
  }

  /* ---------------------------------------------------------------
     STRIP VIEWER : 이미지를 세로로 이어 붙이고, 썸네일은 해당 구간으로 스크롤
     --------------------------------------------------------------- */
  function createStrip(root, p) {
    const st = p.strip, secs = st.sections;
    const rail = secs.length > 0;
    root.classList.toggle('deck--norail', !rail);
    root.innerHTML = `
      ${rail ? `<nav class="deck__rail" aria-label="섹션 목록">
        ${secs.map((s, i) => `
          <button class="thumb" data-i="${i}" aria-label="${i + 1}. ${s.title}" title="${s.title}">
            <span class="thumb__n">${i + 1}</span><span class="thumb__card thumb__card--img"><img src="${s.thumb}" alt="" loading="lazy" /></span>
          </button>`).join('')}
      </nav>` : ''}
      <div class="deck__stage">
        <div class="deck__inner">
          <div class="strip">
            ${st.parts.map(([src, h], i) => `<img class="strip__part" src="${src}" width="${st.w}" height="${h}" alt="${i === 0 ? p.name : ''}" ${i < 2 ? '' : 'loading="lazy"'} decoding="async" />`).join('')}
          </div>
          ${p.credit ? `<p class="strip__credit">이미지 출처 · ${p.credit.join(' · ')}</p>` : ''}
        </div>
      </div>`;
    const stage = $('.deck__stage', root);
    const strip = $('.strip', root);
    const thumbs = $$('.thumb', root);
    stage.scrollTop = 0;
    const topOf = (i) => strip.getBoundingClientRect().top - stage.getBoundingClientRect().top + stage.scrollTop + secs[i].y * strip.clientWidth;
    let active = -1, lockUntil = 0;
    function setActive(i) {
      if (i === active || !thumbs[i]) return;
      active = i;
      thumbs.forEach((t, n) => t.classList.toggle('is-active', n === i));
      thumbs[i].scrollIntoView({ block: 'nearest' });
    }
    function go(i) {
      i = clamp(i, 0, secs.length - 1);
      setActive(i);
      lockUntil = performance.now() + 900;
      stage.scrollTo({ top: Math.max(0, topOf(i) - 12), behavior: reduce ? 'auto' : 'smooth' });
    }
    let raf = 0;
    stage.addEventListener('scroll', () => {
      if (!rail || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (performance.now() < lockUntil) return;
        const line = stage.scrollTop + stage.clientHeight * 0.3;
        let i = 0;
        for (let n = 0; n < secs.length; n++) if (topOf(n) <= line) i = n;
        setActive(i);
      });
    }, { passive: true });
    thumbs.forEach((t) => t.addEventListener('click', () => go(+t.dataset.i)));
    if (rail) setActive(0);
    return { go, strip: true };
  }

  /* ---------------------------------------------------------------
     SLIDESHOW
     --------------------------------------------------------------- */
  const show = $('#show');
  let showDeck = null, showIndex = 0;
  function renderShow() {
    const s = showDeck.slides[showIndex];
    const el = $('#showSlide');
    el.className = `slide is-enter${s.img ? ' slide--img' : ''}`;
    el.innerHTML = slideHTML(s);
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    $('#showCount').textContent = `${showIndex + 1} / ${showDeck.slides.length}`;
    $('#showProgress').style.width = `${((showIndex + 1) / showDeck.slides.length) * 100}%`;
  }
  function openShow(deck) {
    showDeck = deck; showIndex = Math.max(0, deck.index);
    renderShow();
    show.classList.add('is-open');
    show.setAttribute('aria-hidden', 'false');
    try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* iframe 등에서 실패해도 오버레이로 동작 */ }
  }
  function closeShow() {
    show.classList.remove('is-open');
    show.setAttribute('aria-hidden', 'true');
    if (showDeck) showDeck.go(showIndex);    // 마지막으로 본 슬라이드 유지
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  }
  function stepShow(d) {
    const n = showDeck.slides.length;
    showIndex = clamp(showIndex + d, 0, n - 1);
    $('#showSlide').style.setProperty('--sdir', d);
    renderShow();
  }
  show.addEventListener('click', (e) => {
    const b = e.target.closest('[data-show]');
    if (!b) return;
    ({ prev: () => stepShow(-1), next: () => stepShow(1), close: closeShow })[b.dataset.show]();
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && show.classList.contains('is-open')) closeShow(); });
  addEventListener('keydown', (e) => {
    if (!show.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeShow();
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); stepShow(1); }
    if (e.key === 'ArrowLeft') stepShow(-1);
  });

  /* ---------------------------------------------------------------
     PROJECT DETAIL (light only)
     --------------------------------------------------------------- */
  let detailDeck = null;
  function openDetail(id) {
    const p = PROJECTS.find((x) => x.id === id) || PROJECTS[0];
    if (p.link) { location.replace(p.link); return; }
    $('#detailTitle').textContent = p.name;
    const root = $('#detailDeck');
    // strip 프로젝트 : 슬라이드쇼 / PDF 대신 Prototype 링크(있을 때만)
    $('#detail [data-action="slideshow"]').hidden = !!p.strip;
    $('#detail [data-action="export-pdf"]').hidden = !!p.strip;
    const proto = $('#detailProto');
    proto.hidden = !p.proto;
    proto.href = p.proto || '#';
    if (p.strip) {
      detailDeck = null;
      createStrip(root, p);
    } else {
      root.classList.remove('deck--norail');
      detailDeck = createDeck(root, p.slides, {
      });
    }
    app.classList.add('is-detail');
    // 다크에서 진입해도 라이트로 — instant 가 아니라 천천히 밝아지게
    if (html.dataset.theme === 'dark') applyTheme('light', { dur: 1200, persist: false });
  }
  function closeDetail() {
    if (!app.classList.contains('is-detail')) return;
    app.classList.remove('is-detail');
    if (userTheme === 'dark') applyTheme('dark', { dur: 700, persist: false });
  }
  $('#detail').addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const act = b.dataset.action;
    if (act === 'back') location.hash = '#projects';
    if (act === 'slideshow') openShow(detailDeck);
    if (act === 'export-pdf') {
      /* TODO(dev): PDF 파일 연결 시 data-pdf-src 에 경로를 넣으면 바로 다운로드됨 */
      const src = b.dataset.pdfSrc;
      if (!src) return toast('PDF 파일은 준비 중이에요');
      const a = Object.assign(document.createElement('a'), { href: src, download: '' });
      a.click();
    }
  });
  addEventListener('keydown', (e) => {
    if (!app.classList.contains('is-detail') || show.classList.contains('is-open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') detailDeck?.go(detailDeck.index + 1);
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') detailDeck?.go(detailDeck.index - 1);
  });

  /* ---------------------------------------------------------------
     CAREER (문서 / PPT)
     --------------------------------------------------------------- */
  let careerDeck = null;
  $$('.wp-tab').forEach((tab) => tab.addEventListener('click', () => {
    const mode = tab.dataset.mode;
    $$('.wp-tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    $$('.career-pane').forEach((p) => p.classList.toggle('is-active', p.dataset.pane === mode));
    if (mode === 'portfolio' && !careerDeck) careerDeck = createDeck($('#careerDeck'), CAREER_SLIDES, { desc: false });
  }));

  /* ---------------------------------------------------------------
     ROUTER
     --------------------------------------------------------------- */
  const VIEWS = ['home', 'intro', 'projects', 'career', 'noresult'];
  function showView(name) {
    app.dataset.view = name;
    $$('.view').forEach((v) => v.classList.remove('is-active'));
    const v = $(`.view[data-view="${name}"]`);
    void v.offsetWidth;                     // rise 애니메이션 재생
    v.classList.add('is-active');
    $$('.nav__item').forEach((a) => a.classList.toggle('is-active', a.dataset.go === name));
    if (name === 'projects') renderCards();
    scrollTo({ top: 0 });
    requestAnimationFrame(() => $$('.seg', v).forEach(placeThumb));
  }
  function route() {
    const h = location.hash.replace('#', '') || 'home';
    if (h.startsWith('project/')) { openDetail(h.split('/')[1]); return; }
    if (h.startsWith('noresult')) {
      closeDetail();
      $('#noresultQ').textContent = `‘${decodeURIComponent(h.split('/')[1] || '')}’`;
      showView('noresult'); return;
    }
    closeDetail();
    showView(VIEWS.includes(h) ? h : 'home');
  }
  addEventListener('hashchange', route);
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go]');
    if (!t || t.tagName === 'A') return;     // <a href> 는 기본 동작
    location.hash = `#${t.dataset.go}`;
  });


  /* ---------------------------------------------------------------
     SEARCH : 채팅바에 입력 → 엔터/검색 버튼 → 관련 페이지로 이동
     1) 키워드 사전에 걸리면 → 가장 많이 걸린 페이지 (ABOUT ME / PROJECTS / RESUME)
     2) 사전엔 없지만 사이트 어딘가에 나오는 말이면 → 기본값 ABOUT ME
     3) 사이트 어디에도 없는 말이면 → '검색 결과가 없습니다' 페이지
     키워드는 아래 SEARCH_KEYWORDS 에 자유롭게 추가 (띄어쓰기·대소문자 무시)
     --------------------------------------------------------------- */
  const SEARCH_KEYWORDS = {
    intro: ['자기소개', '소개', 'about', 'aboutme', '누구', '이름', 'name', '나이', '생년', '생일', 'birth', '연락', '연락처', '전화', '번호', 'tel', '메일', 'email', 'mail',
      '학력', '학교', '대학', '대학교', '고등학교', '고교', '외고', '대원', '시립대', '서울시립', '전공', '경영', '경영학', '학점', '졸업', '교환학생', '프랑스', '툴루즈', 'toulouse',
      '자격', '자격증', '토익', 'toeic', 'speaking', 'gtq', '컴활', '컴퓨터활용', '워드', '워드프로세서', '한국사', '어학', '영어',
      '툴', 'tool', 'tools', '스킬', 'skill', '능력', '활용', 'figma', '피그마', 'photoshop', '포토샵', 'illustrator', '일러', '일러스트', 'css', 'claude', '클로드', 'gpt', 'chatgpt', '챗gpt', '지피티', 'ai', '인공지능', 'workflow', '워크플로우',
      '성격', '장점', '강점', '단점', '취미', '가치관', '좌우명', '나에대해', '본인'],
    projects: ['프로젝트', 'project', 'projects', '작업', '작품', '포트폴리오', 'portfolio', '결과물',
      'togather', '투게더', 'whipped', '휘핑', '휘프드', '한화', 'hanwha', '솔루션', 'duolingo', '듀오링고', 'duok', 'duo_k', 'moatori', '모아토리', '페리페라', 'peripera', '오뚜기', 'ottogi',
      '앱디자인', '웹디자인', '반응형', 'responsive', 'adaptive', '어댑티브', '프로모션', 'promotion', '콘셉트', '컨셉', 'concept', '케이스', '사례', '라이브', 'live', '출시'],
    career: ['workportfolio', 'work portfolio', 'careersummary', 'career summary', '워크포트폴리오', '경력요약', 'resume', '레쥬메', '레주메', '이력', '이력서', '경력', '경력기술서', '커리어', 'career', '경험', 'experience', '회사', '직장', '재직', '근무', '현직', '이직',
      '두란노', 'duranno', '플랫폼사업부', '실무', '인턴', '코스알엑스', 'cosrx', '부트캠프', 'bootcamp', '봄아카데미', '튜터', 'db인재개발원', '체험스쿨', 'award', '수상', '대외활동',
      '두플러스', '내서재', '디자인시스템', 'designsystem', '토큰', 'token', '빛과소금', '단체구독', '성과', '기여도', '업무', '담당', 'qa', '협업', '배너', '팝업', '이벤트', 'sns', '굿즈', '캐릭터', 'pdf'],
  };
  const PAGE_NAME = { intro: 'ABOUT ME', projects: 'PROJECTS', career: 'WORK PORTFOLIO' };
  // 이력서 PDF 본문 (사이트 안에 있는 글로 취급해 검색 대상에 포함)
  const RESUME_TEXT = 'WORK PORTFOLIO YAEBIN LIM lyb0320@naver.com 디자인에 비즈니스적통찰과AI의가능성을더해새로운가능성을만듭니다. 디자인에비즈니스적통찰과AI의가능성을더해새로운가능성을만듭니다. CAREER 두란노서원 |UIUXDesigner 2025.11 – Present - 웹·앱 서비스 신규 페이지 제작 및 기존 UI/UX 개선·유지보수 - 사용자 경험을 고려한 화면 설계, 디자인 QA 및 앱 테스트 - 프로모션 배너·팝업·이벤트 페이지 및 SNS 콘텐츠 디자인 - 브랜드 굿즈·캐릭터디자인등브랜딩및마케팅디자인지원 PROJECT 1 두플러스 웹/앱UIUX내서재개편 2026.04 ­2026.05(2개월)|기여도100% Figma ·DesignSystem·Component·AutoLayout·Prototype ■ 주요 업무 - 내서재 NOW 프로필 영역 및 내서랍 개인화 메뉴 UI/UX 개선 - 웹·앱 메인 배너 UI 개편 및 재사용 가능한 템플릿 설계 - UI 시안(1~3차) 제작 및 UX 개선안 제안 - AS-IS / TO-BE 비교 자료 작성 및 화면 구조 개선안 제안 - 콘텐츠팀,퍼블리셔와협업하여디자인QA및화면검수진행 ■ 성과 - 개인화 영역의 정보 접근성과 사용성 개선 - AS-IS / TO-BE 분석을 통해 UI 개선 방향 구체화하고 서비스 화면 품질 향상 - 메인 배너 개편 및 템플릿화하여 콘텐츠 제작 및 운영 효율 향상 - 콘텐츠팀및퍼블리셔와의협업을통해디자인검토와수정사항신속반영 PROJECTS PROJECT 2 두플러스 디자인시스템구축및정비 2026.05 ­2026.06(2개월)|기여도80% Figma ·Variables·DesignTokens·Components ■ 주요 업무 - 디자인 시스템 필요성을 제안하고 구축 프로젝트 주도 - 컬러 및 타이포그래피 스타일 정비 - Spacing, Radius 등 디자인 토큰 설계 - 카드 및 공통 UI 요소 컴포넌트화 - 메인페이지에디자인시스템시범적용및정비 ■ 성과 - 디자인 시스템을 신규 구축하여 UI 일관성 및 유지보수 효율 향상 - 컬러, 타이포그래피, 디자인 토큰을 표준화해 재사용 가능한 디자인 환경 마련 - 메인페이지에디자인시스템을우선적용하여운영효율성검증 PROJECT 3 두플러스 웹/앱신규콘텐츠(빛과소금)페이지UI디자인 2026.06 ­2026.07(약1개월)|기여도100% Figma ·DesignSystem·Component·AutoLayout ■ 주요 업무 - 신규 콘텐츠  빛과 소금  페이지 UI/UX 디자인 담당 - 디자인 시안 기획 및 화면 구조 설계 주도 - 디자인 시안을 기반으로 기획 방향을 도출하는 프로세스로 프로젝트 진행 - UI디자인,컴포넌트적용및개발협업을위한디자인산출물제작 ■ 성과 - 신규 콘텐츠 서비스 화면 및 사용자 경험 설계 완료 - 디자인 시안을 기반으로 서비스 기획 방향 수립에 기여 - 디자인시스템을활용하여일관된UI구축 PROJECTS ·SKILLS·TOOLS PROJECT 4 두플러스 웹/앱단체구독안내및문의페이지제작 2026.08 ­2026.09(약1개월)|기여도100% Figma ·DesignSystem·Component·AutoLayout ■ 주요 업무 - 단체구독 서비스 안내 및 문의 페이지 UI/UX 디자인 담당 - 서비스 소개부터 이용 절차, 문의 입력, 동의 및 제출까지 전체 화면 구조 설계 - 히어로 영역, 서비스 소개, 이용 절차, 문의 폼 등 주요 UI 디자인 제작 - 입력폼,필수동의,제출상태등사용자인터랙션을고려한UI설계 ■ 성과 - 단체구독 서비스의 정보 탐색부터 문의 접수까지 이어지는 전체 사용자 흐름 을 하나의 페이지로 구조화 - 복잡한 정보를 단계적으로 구성하여 콘텐츠 이해도와 사용 편의성 향상 - 디자인시스템기반으로주요UI구성하여화면간일관성및제작효율성확보 SKILLS UI/UX Design - 웹·앱 UI 설계 및 화면 디자인 - 기존 서비스 UI 개선 및 유지보수 - 신규 서비스 및 콘텐츠 페이지 디자인 - 디자인시스템기반컴포넌트설계및관리 Content Design - 이벤트 페이지 및 프로모션 페이지 디자인 - 배너, 팝업, SNS 콘텐츠 제작 - 이미지 리사이징 및 운영 디자인 - 캐릭터활용콘텐츠및마케팅콘텐츠제작 Collaboration - 기획자, 퍼블리셔, 개발자와 협업 - 디자인 가이드 및 산출물 관리 - 화면정책및UI개선제안 CORE TOOLS Design Tools - Figma (Auto Layout, Component, Variant, Prototype, Variables) - Adobe Photoshop · Illustrator · Indesign - Claude·ChatGPT 표지 About Me Contents 01 내서재NOW 메인 개편 프로젝트 개요 레퍼런스 분석 영역 구분 시안 3종 AS-IS / TO-BE 모바일 PC 화면 내서랍 메뉴 결과와 회고 02 디자인 시스템 구축 문제 정의 Design Lint 796 6단계 구축 로드맵 토큰 설계 Primitive Semantic Before / After 타이포그래피 결과 03 그 밖의 UIUX 프로젝트 빛과 소금 신규 콘텐츠 페이지 모바일 화면 단체구독 안내 문의 페이지 04 콘텐츠 디자인 이벤트 기획전 감사제 작심90일 완독챌린지 이벤트 페이지 메인 배너 리디자인 PC 모바일 실제 적용 중앙팝업 SNS 콘텐츠 인스타그램 단체구독 제안서 Skills Tools Thank you';
  const STOPWORDS = ['알려줘', '알려주세요', '알려', '뭐야', '뭐예요', '뭔가요', '무엇', '뭐', '어디', '어디야', '어떤', '어떻게', '어때', '있어', '있나요', '있어요', '했어', '했나요', '해줘', '해주세요',
    '궁금', '궁금해', '궁금해요', '좀', '그리고', '대해', '대해서', '대한', '관련', '질문', '말해줘', '보여줘', '보여주세요', '정보', '예빈', '임예빈', '예빈님', '예빈씨', '님', '씨', '요', '은', '는', '이', '가'];
  const norm = (t) => t.toLowerCase().replace(/[\s·.,!?'"“”‘’()\[\]#/:~\-_]+/g, '');
  const PARTICLE = /(이에요|예요|입니다|인가요|나요|까요|에서|으로|이랑|하고|은|는|이|가|을|를|의|에|로|와|과|도|랑|요)$/;
  let corpus = '';
  function buildCorpus() {
    const parts = [$('#main').textContent, RESUME_TEXT];
    PROJECTS.forEach((p) => parts.push(p.name, p.meta, p.tag || '', ...(p.strip ? p.strip.sections : p.slides).map((s) => s.title)));
    CAREER_SLIDES.forEach((s) => parts.push(s.title));
    corpus = norm(parts.join(' '));
  }
  function classify(query) {
    const q = norm(query), spaced = ` ${query.toLowerCase()} `;
    const score = { intro: 0, projects: 0, career: 0 };
    Object.entries(SEARCH_KEYWORDS).forEach(([page, words]) => words.forEach((w) => {
      const k = norm(w);
      // 짧은 영문(ai, qa, css…)은 단어 단위로만 매칭해 오탐 방지
      const hit = /^[a-z0-9]{1,3}$/.test(k) ? new RegExp(`[^a-z0-9]${k}[^a-z0-9]`).test(spaced) : q.includes(k);
      if (hit) score[page] += k.length;          // 긴 키워드일수록 가중치
    }));
    const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
    if (best[1] > 0) return best[0];
    // 사전에 없는 말 : 사이트 어딘가에 나오면 ABOUT ME, 아무 데도 없으면 결과 없음
    if (!corpus) buildCorpus();
    const tokens = query.split(/\s+/).map((t) => norm(t).replace(PARTICLE, '')).filter((t) => t.length >= 2 && !STOPWORDS.includes(t));
    if (!tokens.length) return 'intro';
    return tokens.some((t) => corpus.includes(t)) ? 'intro' : 'noresult';
  }
  function runSearch(query) {
    query = query.trim();
    if (!query) return false;
    const page = classify(query);
    if (page === 'noresult') { location.hash = `#noresult/${encodeURIComponent(query)}`; return true; }
    location.hash = `#${page}`;
    toast(`‘${query}’ → ${PAGE_NAME[page]}`);
    return true;
  }
  // 폼 전송(submit)에 기대지 않고 엔터 키 / 검색 버튼 클릭을 직접 받음
  // (미리보기처럼 폼 전송이 막힌 환경에서도 동작). 한글 조합 중 엔터도 한 번에 처리.
  $$('.js-search').forEach((form) => {
    const input = $('.chatbar__input', form);
    const btn = $('.chatbar__send', form);
    btn.type = 'button';
    let composing = false, pendingEnter = false, lastRun = 0;
    const go = () => {
      if (Date.now() - lastRun < 300) return;          // 중복 실행 방지
      lastRun = Date.now();
      if (runSearch(input.value)) {
        input.value = ''; input.blur();
        input.closest('.chatbar__field')?.classList.remove('has-value');
      } else {
        form.classList.remove('is-shake'); void form.offsetWidth; form.classList.add('is-shake');   // 빈 입력
      }
    };
    input.addEventListener('compositionstart', () => { composing = true; });
    input.addEventListener('compositionend', () => {
      composing = false;
      if (pendingEnter) { pendingEnter = false; setTimeout(go, 0); }
    });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (composing || e.isComposing || e.keyCode === 229) { pendingEnter = true; return; }
      go();
    });
    btn.addEventListener('click', (e) => { e.preventDefault(); go(); });
    form.addEventListener('submit', (e) => { e.preventDefault(); go(); });
  });
  // 첫 화면 키워드 칩도 같은 검색으로 이동
  $$('.chip[data-q]').forEach((chip) => chip.addEventListener('click', () => runSearch(chip.dataset.q)));

  /* ---------------------------------------------------------------
     HERO TYPEWRITER : 좌→우 타이핑 → 잠시 멈춤 → 우→좌 지움 → 반복
     --------------------------------------------------------------- */
  (function typewriter() {
    const typed = $('.chatbar__typed');
    const input = $('#heroInput');
    if (!typed || !input) return;
    const text = typed.dataset.text;
    const field = input.closest('.chatbar__field');
    input.addEventListener('input', () => field.classList.toggle('has-value', !!input.value));
    if (reduce) { typed.textContent = text; return; }
    const SPEED = { type: 70, erase: 130, hold: 2400, gap: 500 };
    // 지울 때는 2단어씩 묶어서 단계적으로 (끝 → 앞)
    const words = text.split(' ');
    const erasePrefixes = [];
    for (let k = words.length - 2; k > 0; k -= 2) erasePrefixes.push(words.slice(0, k).join(' '));
    erasePrefixes.push('');
    let i = 0, phase = 'type', step = 0;
    const tick = () => {
      let wait = SPEED.type;
      if (phase === 'type') {
        i += 1;
        typed.textContent = text.slice(0, i);
        if (i >= text.length) { phase = 'erase'; step = 0; wait = SPEED.hold; }
      } else {
        typed.textContent = erasePrefixes[step++];
        wait = SPEED.erase;
        if (step >= erasePrefixes.length) { phase = 'type'; i = 0; wait = SPEED.gap; }
      }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 900);
  })();

  /* ---------------------------------------------------------------
     SPLASH — Dot Field
     점 격자가 날아와 제목(두 줄, 같은 폭)을 만들고, 커서는 점을 밀어내고,
     스크롤(휠·스와이프·키보드)하면 점이 격자로 흩어지며 첫 화면으로 진입.
     클릭/탭 또는 5초 대기도 같은 흩어짐으로 진입.
     --------------------------------------------------------------- */
  const splash = $('#splash');
  const DF = {
    // 제목 두 줄 : 위 = 굵은 고딕, 아래 = Damion 필기체(위 줄과 같은 폭으로 크기 맞춤, 살짝 겹침)
    lines: ['YAE-BIN LIM', 'PORTFOLIO'],
    script: '"Damion", cursive',
    overlap: 0.05,                            // 겹치는 정도 (위 줄 글자 크기 대비)
    grid: [20, 13],
    font: '"Pretendard Variable", Pretendard, ui-sans-serif, system-ui, sans-serif',
    weight: 800,
    repel: 120,
    accent: '#5B6CF0',
  };
  const FLOW = (x, y, t) => (Math.sin(x * 0.004 + t * 0.7) + Math.cos(y * 0.005 - t * 0.5) + Math.sin((x + y) * 0.002 + t * 0.3)) * Math.PI;
  const stage = $('#dfStage'), cv = $('#dfDots'), gl = $('#dfGlow'), spot = $('#dfSpot'), hint = $('#dfHint');
  const ctx = cv.getContext('2d'), gtx = gl.getContext('2d');
  const S = { W: 0, H: 0, N: 0, P: new Float32Array(0), t0: 0, prog: 0, target: 0, last: 0, kick: 0, mouse: { x: -9999, y: -9999, on: false } };
  let done = false, introDone = false, raf = 0, fg = '#1E1F24', frameNo = 0, autoTimer = 0, settleTimer = 0;

  /* 제목을 오프스크린 캔버스에 그리고 픽셀을 샘플링 → 점이 모일 자리 */
  function sample() {
    const { W, H } = S;
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
    c.width = W; c.height = H;
    const font = (px) => `${DF.weight} ${px}px ${DF.font}`;
    let size = Math.min(W * 0.13, H * 0.2, 176);
    for (;;) {                                   // 넓은 줄이 화면 88% 안에 들어올 때까지 줄임
      g.font = font(size);
      const widest = Math.max(...DF.lines.map((l) => g.measureText(l).width));
      if (widest <= W * 0.88 || size < 24) break;
      size *= 0.92;
    }
    // 위 줄 (고딕)
    g.font = font(size); g.textBaseline = 'alphabetic'; g.textAlign = 'center';
    const m1 = g.measureText(DF.lines[0]), w1 = m1.width;
    // 아래 줄 (필기체) : 위 줄과 폭이 같아지도록 크기 계산
    const sfont = (px) => `400 ${px}px ${DF.script}`;
    g.font = sfont(100);
    const size2 = 100 * (w1 / g.measureText(DF.lines[1]).width);
    g.font = sfont(size2);
    const m2 = g.measureText(DF.lines[1]);
    // 세로 배치 : 위 줄 아래끝과 아래 줄 위끝이 살짝 겹치게, 두 줄 묶음을 화면 44% 지점 중앙에
    const asc1 = m1.actualBoundingBoxAscent, desc1 = m1.actualBoundingBoxDescent;
    const asc2 = m2.actualBoundingBoxAscent, desc2 = m2.actualBoundingBoxDescent;
    const gap = -size * DF.overlap;
    const total = asc1 + desc1 + gap + asc2 + desc2;
    const base1 = H * 0.44 - total / 2 + asc1;
    const base2 = base1 + desc1 + gap + asc2;
    g.font = font(size); g.fillText(DF.lines[0], W / 2, base1);
    g.font = sfont(size2); g.fillText(DF.lines[1], W / 2, base2);
    S.textBottom = base2 + desc2;
    const d = g.getImageData(0, 0, W, H).data, pts = [], step = Math.max(3, Math.round(size / 44));   // 필기체 획이 읽히도록 조금 촘촘하게
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 128) pts.push(x, y);
    return pts;
  }

  /* 점 하나당 10칸 : x y vx vy homeX homeY textX textY delay isText */
  function build() {
    const r = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    S.W = Math.max(1, Math.round(r.width)); S.H = Math.max(1, Math.round(r.height));
    for (const c of [cv, gl]) { c.width = S.W * dpr; c.height = S.H * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); gtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [GX, GY] = DF.grid, tgt = sample();
    const cols = Math.ceil(S.W / GX) + 1, rows = Math.ceil(S.H / GY) + 1, cells = cols * rows, nText = tgt.length / 2;
    S.N = Math.max(cells, nText);
    const P = new Float32Array(S.N * 10);
    for (let i = 0; i < S.N; i++) {
      const cell = i < cells ? i : (Math.random() * cells) | 0;
      const hx = (cell % cols) * GX - 6, hy = Math.floor(cell / cols) * GY - 1, o = i * 10;
      P[o] = hx; P[o + 1] = hy; P[o + 4] = hx; P[o + 5] = hy;
    }
    const ids = Array.from({ length: S.N }, (_, i) => i);
    for (let i = ids.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [ids[i], ids[j]] = [ids[j], ids[i]]; }
    const diag = Math.hypot(S.W, S.H);
    for (let k = 0; k < nText; k++) {
      const o = ids[k] * 10, tx = tgt[k * 2], ty = tgt[k * 2 + 1];
      P[o + 6] = tx; P[o + 7] = ty; P[o + 9] = 1;
      P[o + 8] = 0.15 + Math.min(0.9, Math.hypot(tx - S.W / 2, ty - S.H * 0.44) / diag) * 1.1 + Math.random() * 0.25;
    }
    S.P = P;
    hint.style.setProperty('--hint-y', `${Math.round(Math.max(S.textBottom + 60, S.H - 96 - 48))}px`);   // 화면 하단 쪽 (바닥에서 96px 위), 제목과는 최소 60px 간격
  }

  function frame(now) {
    raf = 0;
    if (splash.classList.contains('is-gone')) return;
    const t = (now - S.t0) / 1000, { W, H, N, P } = S, R = DF.repel, R2 = R * R;
    if (++frameNo % 30 === 0) fg = getComputedStyle(stage).color || fg;
    S.prog += (S.target - S.prog) * 0.08;                 // 스크롤 목표값을 부드럽게 따라감
    const SC = S.prog;
    S.kick = S.kick * 0.93 + Math.abs(SC - S.last) * 6; S.last = SC;
    const q = Math.min(1, SC), sweep = ((t * 0.35) % 1.6) - 0.3, m = S.mouse;
    ctx.clearRect(0, 0, W, H); gtx.clearRect(0, 0, W, H);
    ctx.fillStyle = fg; gtx.fillStyle = DF.accent;
    for (let i = 0; i < N; i++) {
      const o = i * 10, isT = P[o + 9] === 1;
      let tx = P[o + 4], ty = P[o + 5], k = 0.06, fl = 0;
      const local = t - P[o + 8];
      if (isT) {
        if (local > 0) {
          const d = Math.min(1, SC * (0.8 + P[o + 8] * 0.6));
          tx = P[o + 6] + (P[o + 4] - P[o + 6]) * d; ty = P[o + 7] + (P[o + 5] - P[o + 7]) * d;
          k = Math.min(0.09, 0.02 + local * 0.08);
        }
        fl = local > -1 ? Math.max(0, 1 - Math.max(0, local) * 1.4) : 0;
      }
      if (S.kick > 0.01) fl = Math.max(fl, Math.min(1, S.kick) * 0.9);
      if (reduce) {
        const d = isT ? 1 - q : 0;
        P[o] = P[o + 4] + ((isT ? P[o + 6] : P[o + 4]) - P[o + 4]) * d;
        P[o + 1] = P[o + 5] + ((isT ? P[o + 7] : P[o + 5]) - P[o + 5]) * d;
      } else {
        let ax = (tx - P[o]) * k, ay = (ty - P[o + 1]) * k;
        if (fl > 0) { const a = FLOW(P[o], P[o + 1], t); ax += Math.cos(a) * 2.2 * fl; ay += Math.sin(a) * 2.2 * fl; }
        if (m.on && R > 0) {
          const dx = P[o] - m.x, dy = P[o + 1] - m.y, d2 = dx * dx + dy * dy;
          if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 6; ax += (dx / d) * f; ay += (dy / d) * f; }
        }
        P[o + 2] = (P[o + 2] + ax) * 0.82; P[o + 3] = (P[o + 3] + ay) * 0.82;
        P[o] += P[o + 2]; P[o + 1] += P[o + 3];
      }
      const x = P[o], y = P[o + 1], sp = Math.abs(P[o + 2]) + Math.abs(P[o + 3]);
      const gridA = Math.min(0.5, 0.12 + sp * 0.05);
      if (isT) {
        const settle = reduce ? 1 - q : Math.min(1, Math.max(0, local * 1.2)) * (1 - q);
        const a = (0.34 + settle * 0.6) * (1 - q) + gridA * q, r = 1 - q * 0.25;
        ctx.globalAlpha = a; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        if (q < 1 && !reduce) {
          const w = Math.max(0, 1 - Math.abs(x / W - sweep) * 7), ga = (w * 0.9 + (1 - settle) * 0.25) * (1 - q);
          if (ga > 0.02) { gtx.globalAlpha = ga; gtx.fillRect(x - 2, y - 2, 4, 4); }
        }
      } else {
        ctx.globalAlpha = gridA; ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
    }
    ctx.globalAlpha = 1; gtx.globalAlpha = 1;
    hint.style.opacity = introDone ? String(Math.max(0, 1 - S.prog * 5)) : '0';
    // 충분히 흩어지면 화면 전체가 걷히며 첫 화면 진입
    if (!done && S.prog > 0.82) finishSplash();
    raf = requestAnimationFrame(frame);
  }

  function finishSplash() {
    if (done) return; done = true;
    clearTimeout(autoTimer); clearTimeout(settleTimer);
    S.target = 1.15;
    splash.classList.add('is-leaving');
    app.classList.add('is-ready');
    route();                                  // 첫 화면 등장 애니메이션 재생
    setTimeout(() => { splash.classList.add('is-gone'); cancelAnimationFrame(raf); }, 1000);
  }

  // 스크롤 진행도 : 아래로 = 흩어짐(+), 위로 = 다시 모임(-). 멈추면 반쯤 넘긴 경우 끝까지 진행
  function push(delta) {
    if (done) return;
    clearTimeout(autoTimer);
    S.target = clamp(S.target + delta / (innerHeight * 0.7), 0, 1);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { S.target = S.target > 0.3 ? 1 : 0; }, 260);
  }
  function scatterAll() { if (!done) { clearTimeout(autoTimer); S.target = 1; } }

  addEventListener('wheel', (e) => { if (!done) push(e.deltaY); }, { passive: true });
  let touchY = null;
  splash.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  splash.addEventListener('touchmove', (e) => {
    if (touchY === null) return;
    const y = e.touches[0].clientY; push((touchY - y) * 1.6); touchY = y;
  }, { passive: true });
  splash.addEventListener('touchend', () => { touchY = null; });
  splash.addEventListener('click', scatterAll);
  addEventListener('keydown', (e) => {
    if (done) return;
    if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); scatterAll(); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) S.target = 0;
  });
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    S.mouse.x = e.clientX - r.left; S.mouse.y = e.clientY - r.top; S.mouse.on = e.pointerType !== 'touch';
    spot.style.setProperty('--x', `${S.mouse.x}px`); spot.style.setProperty('--y', `${S.mouse.y}px`);
  });
  stage.addEventListener('pointerleave', () => { S.mouse.on = false; });
  let rt = 0;
  new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (!done) { build(); S.t0 = performance.now() - 3000; } }, 150); }).observe(stage);

  function startSplash() {
    fg = getComputedStyle(stage).color || fg;
    build(); S.t0 = performance.now();
    setTimeout(() => { introDone = true; }, reduce ? 0 : 1700);
    raf = requestAnimationFrame(frame);
    autoTimer = setTimeout(scatterAll, 5000 + 1700);    // 제목이 완성된 뒤 5초 동안 아무것도 안 하면 자동 진입
  }

  /* ---------------------------------------------------------------
     INIT
     --------------------------------------------------------------- */
  html.dataset.theme = userTheme;
  themeBtn.setAttribute('aria-checked', String(userTheme === 'light'));
  const startCollapsed = params.get('collapsed') === '1' || store.get('pf-sb') === '1' || innerWidth < 900;
  setSidebar(startCollapsed, false);

  if (params.get('nosplash') === '1') {
    splash.classList.add('is-gone'); done = true;
    app.classList.add('is-ready');
    route();
  } else {
    route();
    const fontReady = document.fonts?.load
      ? Promise.all([document.fonts.load(`${DF.weight} 100px ${DF.font}`), document.fonts.load(`400 100px ${DF.script}`)]).catch(() => [])
      : Promise.resolve();
    fontReady.then(startSplash);
  }
})();
