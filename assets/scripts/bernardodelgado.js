
        (function () {
            var MAIL = "tomas@makyneta.dev";
            var $ = function (s) { return document.querySelector(s) }, hd = $('#hd'), pb = $('#pb'), m = $('#menu');
            var rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
            $('#yr').textContent = new Date().getFullYear();
            function sc() { var y = scrollY, h = document.documentElement.scrollHeight - innerHeight; $('#pg').style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')'; hd.classList.toggle('s', y > 40); if (!rm && y < innerHeight) pb.style.transform = 'translate3d(0,' + (y * .16) + 'px,0)' }
            addEventListener('scroll', function () { requestAnimationFrame(sc) }, { passive: true }); sc();
            function setMenu(o) { m.classList.toggle('o', o); $('#bg').classList.toggle('x', o); hd.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; $('#bg').setAttribute('aria-expanded', o) }
            $('#bg').onclick = function () { setMenu(!m.classList.contains('o')) };
            m.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false) });
            addEventListener('resize', function () { if (innerWidth > 900) setMenu(false) });
            var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
            document.querySelectorAll('.rv,.rev,h2').forEach(function (el) { if (el.classList.contains('rv')) { var s = [].filter.call(el.parentNode.children, function (c) { return c.classList.contains('rv') }); el.style.transitionDelay = Math.min(s.indexOf(el), 5) * 90 + 'ms' } io.observe(el) });
            var links = [].slice.call(m.querySelectorAll('a')), so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id) }) }) }, { rootMargin: '-45% 0px -50% 0px' });
            document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s) });
            document.querySelectorAll('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault() }) });
            document.querySelectorAll('img[data-from]').forEach(function (i) { i.src = document.getElementById(i.dataset.from).src });
            var lb = $('#lb'), li = lb.querySelector('img'), gi = [].slice.call(document.querySelectorAll('#gal .ph>img[src]')), ci = 0;
            function show(n) { ci = (n + gi.length) % gi.length; li.src = gi[ci].src; li.alt = gi[ci].alt; li.style.animation = 'none'; li.offsetWidth; li.style.animation = '' }
            function openLb(n) { show(n); lb.classList.add('o'); document.body.style.overflow = 'hidden' }
            function closeLb() { lb.classList.remove('o'); document.body.style.overflow = '' }
            $('#gal').addEventListener('click', function (e) { var p = e.target.closest('.ph'), i = p && p.querySelector('img[src]'); if (i) openLb(gi.indexOf(i)) });
            $('#lbx').onclick = closeLb; $('#lbp').onclick = function (e) { e.stopPropagation(); show(ci - 1) }; $('#lbn').onclick = function (e) { e.stopPropagation(); show(ci + 1) };
            lb.onclick = function (e) { if (e.target === lb) closeLb() };
            addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeLb(); setMenu(false) } if (lb.classList.contains('o')) { if (e.key === 'ArrowLeft') show(ci - 1); if (e.key === 'ArrowRight') show(ci + 1) } });
            $('#fm').addEventListener('submit', function (e) {
                e.preventDefault(); var n = $('#nm').value.trim(), em = $('#em').value.trim(), ms = $('#ms').value.trim(), st = $('#st');
                if (!n || !/^\S+@\S+\.\S+$/.test(em) || !ms) { st.style.color = 'var(--red)'; st.textContent = 'Preenche o nome, um email válido e a mensagem.'; return }
                st.style.color = 'var(--mute)'; st.textContent = 'A abrir a tua aplicação de email…';
                location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent($('#as').value + ' — ' + n) + '&body=' + encodeURIComponent(ms + '\n\n' + n + '\n' + em)
            });
        })();