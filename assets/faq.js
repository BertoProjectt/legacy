// Preguntas frecuentes plegables.
// En las guías, la sección "Preguntas frecuentes" / "FAQ" del Markdown son párrafos "**Pregunta**\nRespuesta":
// aquí se convierten en <details> con animación. Sin JavaScript se ven como texto normal.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function build(h) {
    var faq = document.createElement('div');
    faq.className = 'faq';
    var el = h.nextElementSibling, item = null;
    while (el && !/^H[12]$/.test(el.tagName) && !el.classList.contains('star')) {
      var next = el.nextElementSibling;
      var first = el.tagName === 'P' && el.firstChild;
      if (first && first.nodeType === 3 && !first.textContent.trim()) first = first.nextSibling;
      if (first && first.nodeName === 'STRONG') {
        item = document.createElement('details');
        item.className = 'faq__item';
        var s = document.createElement('summary');
        s.innerHTML = first.innerHTML;
        el.removeChild(first);
        var br = el.firstChild;
        while (br && ((br.nodeType === 3 && !br.textContent.trim()) || br.nodeName === 'BR')) { var n = br.nextSibling; el.removeChild(br); br = n; }
        if (el.firstChild && el.firstChild.nodeType === 3) el.firstChild.textContent = el.firstChild.textContent.replace(/^\s+/, '');
        var a = document.createElement('div');
        a.className = 'faq__a';
        item.appendChild(s); item.appendChild(a);
        faq.appendChild(item);
        if (el.childNodes.length) a.appendChild(el); else el.remove();
      } else {
        break;
      }
      el = next;
    }
    if (faq.children.length) h.after(faq);
  }
  document.querySelectorAll('.doc h2').forEach(function (h) {
    if (/^(preguntas frecuentes|faq)$/i.test(h.textContent.trim())) build(h);
  });

  // Apertura y cierre con la altura animada
  document.querySelectorAll('.faq__item').forEach(function (d) {
    var s = d.querySelector('summary'), a = d.querySelector('.faq__a');
    if (!s || !a || reduce || !a.animate) return;
    var anim = null;
    s.addEventListener('click', function (e) {
      e.preventDefault();
      if (anim) anim.cancel();
      var opening = !d.open;
      var start = d.open ? a.offsetHeight : 0;
      if (opening) d.open = true;
      var end = opening ? a.scrollHeight : 0;
      a.classList.toggle('is-anim', opening);
      anim = a.animate({ height: [start + 'px', end + 'px'] }, { duration: opening ? 420 : 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      anim.onfinish = function () { anim = null; if (!opening) d.open = false; a.classList.remove('is-anim'); };
    });
  });

  // La caja de donar se resalta una vez al entrar en pantalla (.star--armed en site.css)
  var star = document.querySelector('.star');
  if (star && !reduce && 'IntersectionObserver' in window) {
    // El propio observador dice si empieza por debajo de la pantalla: medirla aquí obligaba a recolocar toda la página
    var visto = false;
    var io = new IntersectionObserver(function (es) {
      var e = es[es.length - 1];
      if (!visto) {
        visto = true;
        if (e.isIntersecting || e.boundingClientRect.top <= innerHeight) { io.disconnect(); return; }
        star.classList.add('star--armed');
      } else if (e.isIntersecting && e.intersectionRatio >= 0.6) { star.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(star);
  }
})();
