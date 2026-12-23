/* =========================================================
   cursor.js : 클릭 가능한 곳에 마우스를 올리면 아래에 큰 블러 원이 깔림
   (원은 마우스를 살짝 늦게 따라감 / 터치 기기에서는 동작 안 함)
   ========================================================= */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CLICKABLE = 'a[href], button:not(:disabled), [role="button"], [role="tab"], label[for], select, summary, [data-go]';

  var halo = document.createElement('div');
  halo.className = 'cursor-halo';
  halo.setAttribute('aria-hidden', 'true');
  document.body.appendChild(halo);

  var mx = -200, my = -200, x = mx, y = my, raf = 0;
  function tick() {
    var k = reduce ? 1 : 0.22;          // 따라가는 속도
    x += (mx - x) * k; y += (my - y) * k;
    halo.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    raf = (Math.abs(mx - x) > 0.3 || Math.abs(my - y) > 0.3) ? requestAnimationFrame(tick) : 0;
  }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (!halo.classList.contains('is-on')) { x = e.clientX; y = e.clientY; }   // 나타날 때는 바로 그 자리에서
    mx = e.clientX; my = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });

  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    halo.classList.toggle('is-on', !!(e.target.closest && e.target.closest(CLICKABLE)));
  });
  document.documentElement.addEventListener('mouseleave', function () { halo.classList.remove('is-on'); });
  window.addEventListener('blur', function () { halo.classList.remove('is-on'); });
})();
