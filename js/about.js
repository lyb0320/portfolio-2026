/* =========================================================
   about.js : ABOUT ME
   1) 들어오면 질문 말풍선이 '전송'되고 → 입력 중(점 3개) → 답변 박스와 줄이 빠르게 주르륵
   2) 포커스 스크롤 : 읽는 위치의 박스만 선명하게
   3) 타임라인 : EDUCATION · EXPERIENCE 선이 스크롤에 맞춰 그려지고 점이 톡
   4) TOOLS : 막대가 채워지면서 숫자가 0부터 올라감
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
    root.classList.remove('is-focusing');
    root.querySelectorAll('.is-in, .is-focus, .is-hit').forEach(function (n) { n.classList.remove('is-in', 'is-focus', 'is-hit'); });
    root.querySelectorAll('.tool__val').forEach(function (el) { el.textContent = '0'; });
    root.querySelectorAll('.tl').forEach(function (tl) { tl.style.setProperty('--tl', 0); });
  }
  function play() {
    reset();
    if (reduce) {
      root.classList.remove('is-streaming');
      show([ask].concat(boxes, actions ? [actions] : []));
      groups.forEach(function (rows) { rows.forEach(show); });
      root.classList.add('is-focusing'); onScroll();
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
      root.classList.add('is-focusing');
      onScroll();
    }, t + 200);
  }

  /* 2) 포커스 + 3) 타임라인 */
  var tls = Array.prototype.slice.call(root.querySelectorAll('.tl'));
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (!view.classList.contains('is-active')) return;
      var vh = window.innerHeight, line = vh * 0.42;
      var best = null, bestD = Infinity;
      boxes.forEach(function (box) {
        var r = box.getBoundingClientRect();
        var d = (line >= r.top && line <= r.bottom) ? 0 : Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line));
        if (d < bestD) { bestD = d; best = box; }
      });
      // 맨 아래까지 스크롤했으면 마지막 박스
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) best = boxes[boxes.length - 1];
      boxes.forEach(function (box) { box.classList.toggle('is-focus', box === best); });

      var hitLine = vh * 0.78;
      tls.forEach(function (tl) {
        var r = tl.getBoundingClientRect();
        var p = (hitLine - r.top - 22) / Math.max(1, r.height - 40);
        tl.style.setProperty('--tl', Math.max(0, Math.min(1, p)).toFixed(3));
        Array.prototype.forEach.call(tl.children, function (item) {
          if (item.tagName === 'DD') return;
          var it = item.getBoundingClientRect();
          if (it.top < hitLine && item.classList.contains('is-in')) item.classList.add('is-hit');
        });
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
