// Entrance of the lists and the before/after terminal, copy buttons and smooth scroll. No libraries except Lenis,
// which loads after the page. Everything collapses to the final state with reduced motion or in an old browser.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Copy buttons on command blocks
  var es = (document.documentElement.lang || '').indexOf('es') === 0;
  Array.prototype.forEach.call(document.querySelectorAll('pre.cmd'), function (pre) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = es ? 'Copiar' : 'Copy';
    b.addEventListener('click', function () {
      var t = pre.querySelector('code').textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () {
        b.textContent = es ? 'Copiado' : 'Copied';
        setTimeout(function () { b.textContent = es ? 'Copiar' : 'Copy'; }, 1600);
      }, function () {});
    });
    pre.appendChild(b);
    pre.classList.add('cmd--copy');
  });

  var shell = document.querySelector('.shell');
  var strike = shell && shell.querySelector('.strike'), before = shell && shell.querySelector('.err-block');
  function struck() { if (strike) strike.style.backgroundSize = '100% 1.5px'; }
  if (reduce || !('IntersectionObserver' in window) || !document.body.animate) { struck(); return; }

  var OUT = 'cubic-bezier(0.165, 0.84, 0.44, 1)', INOUT = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  function rise(el, y, ms, wait) {
    el.animate([{ opacity: 0, transform: 'translateY(' + y + 'px)' }, { opacity: 1, transform: 'none' }], { duration: ms, delay: wait, easing: OUT, fill: 'backwards' });
  }
  // Calls show(els) once, when they come up past that line of the screen (or are already above it). What is on screen
  // when the page opens stays as it is; the rest waits hidden (.wait in site.css).
  function arrive(els, bottom, show) {
    var seen = [];
    var io = new IntersectionObserver(function (entries) {
      var now = [];
      entries.forEach(function (e) {
        var first = seen.indexOf(e.target) < 0;
        if (first) seen.push(e.target);
        if (!e.isIntersecting) { if (first) e.target.classList.add('wait'); return; }
        io.unobserve(e.target);
        e.target.classList.remove('wait');
        now.push(e.target);
      });
      if (now.length) show(now);
    }, { rootMargin: '100000px 0px -' + bottom + '% 0px' });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  var opened = false;
  setTimeout(function () { opened = true; }, 600);
  arrive(document.querySelectorAll('.wrap .group, .steps li, .start li'), 10, function (els) {
    if (opened) els.forEach(function (el, i) { rise(el, 12, 500, Math.min(i, 7) * 40); });
  });

  // Before/after terminal: plays when it scrolls into view
  if (shell) arrive([shell], 20, function () {
    rise(shell, 30, 800, 0);
    struck();
    if (strike) strike.animate([{ backgroundSize: '0% 1.5px' }, { backgroundSize: '100% 1.5px' }], { duration: 700, delay: 1100, easing: INOUT, fill: 'backwards' });
    if (before) before.style.opacity = 0.55;
    if (before) before.animate([{ opacity: 1 }, { opacity: 0.55 }], { duration: 400, delay: 1300, easing: OUT, fill: 'backwards' });
    var fix = shell.querySelector('.fix');
    if (fix) Array.prototype.forEach.call(fix.children, function (el, i) { rise(el, 8, 450, 1900 + i * 180); });
  });

  // Smooth scroll with Lenis, once everything else has loaded. It only uses frames while the page is moving.
  addEventListener('load', function () {
    var s = document.createElement('script');
    s.src = '/assets/lenis.js';
    s.onload = function () {
      if (typeof window.Lenis === 'undefined') return;
      var lenis = new window.Lenis({ lerp: 0.12 }), frame = 0, last = 0, fresh = false;
      function tick(t) {
        if (fresh) { lenis.time = t - 16; fresh = false; }
        lenis.raf(t);
        frame = lenis.isScrolling || performance.now() - last < 300 ? requestAnimationFrame(tick) : 0;
      }
      function wake() {
        last = performance.now();
        if (!frame) { fresh = true; frame = requestAnimationFrame(tick); }
      }
      addEventListener('wheel', wake, { passive: true });
      addEventListener('touchmove', wake, { passive: true });
      // Links to a section of this page. Not Lenis's own `anchors`: from the middle of the page it landed 400 px too low.
      // With the keyboard (detail 0) the browser jumps by itself, so the focus moves to the section too.
      addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href^="#"]');
        if (!a || !e.detail || e.button || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var to = document.getElementById(a.getAttribute('href').slice(1));
        if (!to) return;
        e.preventDefault();
        history.pushState(null, '', a.getAttribute('href'));
        lenis.reset();
        wake();
        lenis.scrollTo(Math.round(to.getBoundingClientRect().top + window.scrollY));
      });
    };
    document.head.appendChild(s);
  });
})();
