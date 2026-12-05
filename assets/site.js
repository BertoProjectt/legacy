// One orchestrated moment (the error is struck through and the working version appears)
// plus a light reveal for the lists. Everything collapses to the final state with reduced motion.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero video: still frame with reduced motion; pause while off screen
  var vid = document.querySelector('.mac__v');
  if (vid) {
    if (reduce) { vid.removeAttribute('autoplay'); vid.pause(); }
    else if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else { vid.pause(); } }).observe(vid);
    }
  }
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
    .from('.mac', { y: 30, autoAlpha: 0, duration: 1.1 }, '-=0.6');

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
    gsap.set('.app, .errs li, .steps li', { autoAlpha: 0, y: 18 });
    ScrollTrigger.batch('.app, .errs li, .steps li', {
      start: 'top 90%',
      once: true,
      onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', overwrite: true }); }
    });
  }
})();
