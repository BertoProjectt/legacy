// One orchestrated moment (the error is struck through and the working version appears)
// plus a light reveal for the lists. Everything collapses to the final state with reduced motion.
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

  var hasGsap = typeof window.gsap !== 'undefined';
  var fix = document.querySelector('.shell .fix');
  var strike = document.querySelector('.shell .strike');

  if (reduce || !hasGsap) {
    if (strike) strike.style.transform = 'scaleX(1)';
    return;
  }

  // Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync
  if (typeof window.Lenis !== 'undefined') {
    var lenis = new window.Lenis({ lerp: 0.12, anchors: true });
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  // Hero: headline in, then the error gets struck through and the fix types in
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero h1, .hero__sub, .hero__cta', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 })
    .from('.mac', { autoAlpha: 0, duration: 0.5 }, 0);
  // Safety net: if the page is busy (slow machine), never leave the headline hidden
  setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 2500);

  // Before/after terminal: plays when it scrolls into view
  if (document.querySelector('.shell') && window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    var st = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '.shell', start: 'top 80%', once: true } });
    st.from('.shell', { y: 30, autoAlpha: 0, duration: 0.8 })
      .to('.shell .strike', { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, '+=0.3')
      .to('.shell .err-block', { opacity: 0.45, duration: 0.4 }, '<0.2');
    if (fix) st.from(fix.children, { autoAlpha: 0, y: 8, duration: 0.45, stagger: 0.18 }, '+=0.1');
  }

  // Lists: reveal rows as they enter (one batch per screenful)
  if (window.ScrollTrigger) {
    gsap.set('.app, .errs li, .steps li, .start li', { autoAlpha: 0, y: 18 });
    // Safety net: if animation frames are not running (busy machine, background tab), show everything
    setTimeout(function () { if (gsap.ticker.frame < 10) gsap.set('.app, .errs li, .steps li, .start li', { autoAlpha: 1, y: 0 }); }, 3000);
    ScrollTrigger.batch('.app, .errs li, .steps li, .start li', {
      start: 'top 90%',
      once: true,
      onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', overwrite: true }); }
    });
  }
})();
