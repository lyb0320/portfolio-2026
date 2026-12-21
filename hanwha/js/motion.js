/* =========================================================
   motion.js : 스크롤 등장 · ESG 캐러셀
   ========================================================= */
(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. 스크롤 등장 ----------
       같은 줄(형제)에 있는 요소끼리는 왼쪽부터 0.12초 간격으로 올라옴 */
    var targets = [
        '.main_img_text_wrap > *',
        '.contents_title_wrap',
        '.contents_top > .btn',
        '.business_contents > div',
        '.esg_track', '.esg_box2_article',
        '.global_map',
        '.chemical .contents_left', '.chemical .contents_right',
        '.qcells .contents_btm > div',
        '.insight .contents_btm > div',
        '.qenergy .contents_btm > div',
        '.news_list',
        /* 회사소개 */
        '.sub_main_box', '.vision_row', '.vision_biz > .biz_box', '.ci_logo', '.ci_box_wrap > .ci_box', '.data_box_wrap > .data_box'
    ];
    var els = [];
    targets.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
            if (els.indexOf(el) === -1) els.push(el);
        });
    });
    els.forEach(function (el) {
        var sibs = Array.prototype.filter.call(el.parentNode.children, function (s) { return els.indexOf(s) !== -1; });
        el.style.setProperty('--d', (sibs.indexOf(el) * 0.12) + 's');
        el.classList.add('reveal');
    });
    if (reduce || !('IntersectionObserver' in window)) {
        els.forEach(function (el) { el.classList.add('is-in'); });
    } else {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.15 });
        els.forEach(function (el) { io.observe(el); });
    }

    /* ---------- 헤더 : 스크롤하면 흰색 블러 배경 + 글씨/아이콘 검정 ---------- */
    var header = document.querySelector('.site_header');
    if (header) {
        var logo = header.querySelector('[data-scrolled-src]');
        var logoTop = logo && logo.getAttribute('src');
        var logoScrolled = logo && logo.getAttribute('data-scrolled-src');
        if (logoScrolled) { var pre = new Image(); pre.src = logoScrolled; }
        var scrolled = null;
        var onScroll = function () {
            var s = window.scrollY > 10;
            if (s === scrolled) return;
            scrolled = s;
            header.classList.toggle('is-scrolled', s);
            if (logo && logoScrolled) logo.setAttribute('src', s ? logoScrolled : logoTop);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- 2. ESG 캐러셀 ----------
       가운데 원은 크게, 양옆 원은 작고 흐리게. 화살표 / 옆 원 클릭으로 이동, 5초마다 자동 이동 */
    var circles = Array.prototype.slice.call(document.querySelectorAll('.esg_circle'));
    if (circles.length < 3) return;
    var n = circles.length, center = 1, busy = false;
    var esg = document.querySelector('.esg');
    var article = document.querySelector('.esg_box2_article');

    function slotOf(i) {
        var d = (i - center + n) % n;
        return d === 0 ? 'is-center' : d === 1 ? 'is-right' : 'is-left';
    }
    function paint() {
        circles.forEach(function (c, i) {
            c.classList.remove('is-center', 'is-left', 'is-right');
            c.classList.add(slotOf(i));
            c.setAttribute('aria-hidden', slotOf(i) === 'is-center' ? 'false' : 'true');
        });
    }
    function go(dir) {
        if (busy) return;
        busy = true;
        // 반대편으로 넘어가는 원은 잠깐 사라졌다가 자리를 옮겨서 나타남
        var wrapIdx = dir > 0 ? (center - 1 + n) % n : (center + 1) % n;
        var w = circles[wrapIdx];
        if (article) article.classList.add('is-fade');
        w.classList.add('is-wrap');
        center = (center + dir + n) % n;
        circles.forEach(function (c, i) { if (i !== wrapIdx) { c.classList.remove('is-center', 'is-left', 'is-right'); c.classList.add(slotOf(i)); } });
        setTimeout(function () {
            w.classList.add('no-anim');
            w.classList.remove('is-center', 'is-left', 'is-right');
            w.classList.add(slotOf(wrapIdx));
            void w.offsetWidth;
            w.classList.remove('no-anim', 'is-wrap');
            paint();
            if (article) article.classList.remove('is-fade');
        }, reduce ? 0 : 320);
        setTimeout(function () { busy = false; }, reduce ? 0 : 800);
    }

    paint();
    var left = document.querySelector('.esg_icon_arrow_left');
    var right = document.querySelector('.esg_icon_arrow_right');
    if (left) left.addEventListener('click', function () { go(-1); restart(); });
    if (right) right.addEventListener('click', function () { go(1); restart(); });
    circles.forEach(function (c, i) {
        c.addEventListener('click', function () {
            var s = slotOf(i);
            if (s === 'is-left') { go(-1); restart(); }
            if (s === 'is-right') { go(1); restart(); }
        });
        c.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') c.click();
        });
    });

    // 자동 이동 (마우스를 올리면 멈춤)
    var timer = null;
    function start() { if (!reduce) timer = setInterval(function () { go(1); }, 5000); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }
    if (esg) { esg.addEventListener('mouseenter', stop); esg.addEventListener('mouseleave', start); }
    start();
})();
