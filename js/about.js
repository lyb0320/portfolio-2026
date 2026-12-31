/* =========================================================
   about.js : ABOUT ME
   1) 들어오면 질문 말풍선이 '전송'되고 → 입력 중(점 3개) → 답변 박스와 줄이 빠르게 주르륵
   2) 스크롤 모션 : 아래에서 들어오는 박스가 살짝 작게 떠 있다가 제자리로 올라옴
   3) TOOLS : 막대가 채워지면서 숫자가 0부터 올라감
   ========================================================= */
(function () {
  var view = document.querySelector('.view--intro');
  var root = view && view.querySelector('.about');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ask = root.querySelector('.ask');
  var typing = root.querySelector('.typing');
  var boxes = Array.prototype.slice.call(root.querySelectorAll('.box'));
  var actions = root.querySelector('.answer-actions');

  /* 박스마다 '한 줄' 단위 묶기 : 제목, dt+dd 한 쌍, 툴 한 줄, 경력 한 줄, 소제목 */
  var groups = boxes.map(function (box) {
    var rows = [];
    Array.prototype.forEach.call(box.children, function (el) {
      if (el.tagName === 'DL') {
        var kids = el.children;
        for (var i = 0; i < kids.length; i += 2) rows.push([kids[i], kids[i + 1]].filter(Boolean));
      } else if (el.tagName === 'UL') {
        Array.prototype.forEach.call(el.children, function (li) { rows.push([li]); });
      } else {
        rows.push([el]);
      }
    });
    rows.forEach(function (r) { r.forEach(function (n) { n.classList.add('row'); }); });
    return rows;
  });

  /* TOOLS 숫자 카운트 */
  function countUp(li) {
    var el = li.querySelector('.tool__val');
    if (!el) return;
    var to = parseInt(li.style.getPropertyValue('--v'), 10) || parseInt(el.textContent, 10) || 0;
    if (reduce) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 900;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function show(nodes) {
    nodes.forEach(function (n) {
      n.classList.add('is-in');
      if (n.classList.contains('tool')) countUp(n);
    });
  }

  /* 1) 스트리밍 */
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function reset() {
    timers.forEach(clearTimeout); timers = [];
    root.classList.remove('is-scrollfx');
    root.querySelectorAll('.is-in').forEach(function (n) { n.classList.remove('is-in'); });
    root.querySelectorAll('.tool__val').forEach(function (el) { el.textContent = '0'; });
    boxes.forEach(function (b) { b.style.removeProperty('--enter'); });
  }
  function play() {
    reset();
    if (reduce) {
      root.classList.remove('is-streaming');
      show([ask].concat(boxes, actions ? [actions] : []));
      groups.forEach(function (rows) { rows.forEach(show); });
      return;
    }
    root.classList.add('is-streaming');
    var t = 120;
    later(function () { show([ask]); }, t);
    t += 520;
    later(function () { typing.classList.add('is-in'); }, t);
    t += 650;
    later(function () { typing.classList.remove('is-in'); }, t);
    var ROW = 55, BOX_GAP = 90;            // 한 줄 55ms 간격 : 실제 AI 답변보다 조금 빠르게
    boxes.forEach(function (box, b) {
      later(function () { show([box]); onScroll(); }, t);
      t += 120;
      groups[b].forEach(function (row) {
        later(function () { show(row); onScroll(); }, t);
        t += ROW;
      });
      t += BOX_GAP;
    });
    if (actions) later(function () { show([actions]); }, t);
    later(function () {
      root.classList.remove('is-streaming');
      onScroll();
      root.classList.add('is-scrollfx');
    }, t + 200);
  }

  /* 2) 스크롤 모션 : 박스 윗변이 화면 아래 38% 구간에 있을 때 0→1 로 '들어오는 중' */
  var ticking = false;
  function onScroll() {
    if (ticking || reduce) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (!view.classList.contains('is-active')) return;
      var vh = window.innerHeight;
      boxes.forEach(function (box) {
        var top = box.getBoundingClientRect().top - (parseFloat(box.style.getPropertyValue('--enter')) || 0) * 46;
        var k = Math.max(0, Math.min(1, (top - vh * 0.62) / (vh * 0.34)));
        k = k * k * (3 - 2 * k);              // 부드럽게
        box.style.setProperty('--enter', k.toFixed(3));
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ABOUT ME 에 들어올 때마다 재생 */
  var wasActive = false;
  new MutationObserver(function () {
    var on = view.classList.contains('is-active');
    if (on && !wasActive) play();
    if (!on && wasActive) reset();
    wasActive = on;
  }).observe(view, { attributes: true, attributeFilter: ['class'] });
  if (view.classList.contains('is-active')) { wasActive = true; play(); }
})();
