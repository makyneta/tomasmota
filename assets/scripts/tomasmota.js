(function () {
    var $ = function (s) { return document.querySelector(s) }, hd = $('#hd'), pb = $('#pb'), m = $('#menu'), bg = $('#bg');
    var rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    var year = $('#yr');
    if (year) year.textContent = new Date().getFullYear();
    function sc() { var y = scrollY, h = document.documentElement.scrollHeight - innerHeight, pg = $('#pg'); if (pg) pg.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')'; if (hd) hd.classList.toggle('s', y > 40); if (!rm && y < innerHeight && pb) pb.style.transform = 'translate3d(0,' + (y * .16) + 'px,0)' }
    addEventListener('scroll', function () { requestAnimationFrame(sc) }, { passive: true }); sc();
    function setMenu(o) { if (m) m.classList.toggle('o', o); if (bg) bg.classList.toggle('x', o); if (hd) hd.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; if (bg) bg.setAttribute('aria-expanded', o) }
    if (bg) bg.onclick = function () { setMenu(!m || !m.classList.contains('o')) };
    if (m) m.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false) });
    addEventListener('resize', function () { if (innerWidth > 900) setMenu(false) });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.rv,.rev,h2').forEach(function (el) { if (el.classList.contains('rv')) { var s = [].filter.call(el.parentNode.children, function (c) { return c.classList.contains('rv') }); el.style.transitionDelay = Math.min(s.indexOf(el), 5) * 90 + 'ms' } io.observe(el) });
    if (m) {
        var links = [].slice.call(m.querySelectorAll('a')), so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id) }) }) }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s) });
    }
    document.querySelectorAll('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault() }) });
    document.querySelectorAll('img[data-from]').forEach(function (i) { i.src = document.getElementById(i.dataset.from).src });
    var lb = $('#lb'), li = $('#lb-image'), caption = $('#lb-caption'), count = $('#lb-count'),
        gi = [].slice.call(document.querySelectorAll('#gal .ph>img[src]')), ci = 0;
    function show(n) {
        ci = (n + gi.length) % gi.length;
        li.src = gi[ci].src;
        li.alt = gi[ci].alt;
        caption.textContent = gi[ci].alt || '';
        count.textContent = String(ci + 1).padStart(2, '0') + ' / ' + String(gi.length).padStart(2, '0');
        li.style.animation = 'none';
        li.offsetWidth;
        li.style.animation = '';
    }
    function openLb(n) {
        show(n);
        if (typeof lb.showModal === 'function') lb.showModal();
        else lb.setAttribute('open', '');
        document.body.style.overflow = 'hidden';
        $('#lbx').focus();
    }
    function closeLb() {
        if (typeof lb.close === 'function' && lb.open) lb.close();
        else lb.removeAttribute('open');
        document.body.style.overflow = '';
        gi[ci] && gi[ci].closest('.ph').focus();
    }
    $('#gal').addEventListener('click', function (e) { var p = e.target.closest('.ph'), i = p && p.querySelector('img[src]'); if (i) openLb(gi.indexOf(i)); });
    $('#lbx').onclick = closeLb;
    $('#lbp').onclick = function (e) { e.stopPropagation(); show(ci - 1); };
    $('#lbn').onclick = function (e) { e.stopPropagation(); show(ci + 1); };
    lb.onclick = function (e) { if (e.target === lb) closeLb(); };
    lb.addEventListener('close', function () { document.body.style.overflow = ''; gi[ci] && gi[ci].closest('.ph').focus(); });
    addEventListener('keydown', function (e) {
        if (!lb.open) return;
        if (e.key === 'Escape') { closeLb(); setMenu(false); }
        if (e.key === 'ArrowLeft') show(ci - 1);
        if (e.key === 'ArrowRight') show(ci + 1);
    });
})();