// Botones «Donar» (data-donar): abren el panel de Ko-fi en una ventana encima de la página,
// para donar sin salir de la guía. Ko-fi solo se carga al pulsar (nada de scripts de terceros al abrir la web).
// Si el JS falla, el enlace lleva a ko-fi.com como siempre. track.js mide el clic antes (escucha en captura).
// El iframe mide 598 px: el «Powered by» de Ko-fi queda justo por debajo (empieza en ~600 px) y no se ve.
(function () {
  var URL_KOFI = 'https://ko-fi.com/bertoproject';
  var es = (document.documentElement.lang || '').slice(0, 2) === 'es';
  var ICO_OPEN = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  var ICO_X = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>';
  var box = null, last = null;
  function close() {
    if (!box) return;
    box.remove(); box = null;
    document.documentElement.style.overflow = '';
    if (last) last.focus();
  }
  function open(a) {
    last = a;
    box = document.createElement('div');
    box.className = 'kofi';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', es ? 'Donar' : 'Donate');
    box.innerHTML = '<div class="kofi__box"><div class="kofi__bar"><strong>' + (es ? 'Apoya /legacy_' : 'Support /legacy_') + '</strong><span class="kofi__tools">' +
      '<a class="kofi__ico" data-cta="cafe-ventana" href="' + URL_KOFI + '" target="_blank" rel="noopener" title="' + (es ? 'Abrir en otra pestaña' : 'Open in a new tab') + '" aria-label="' + (es ? 'Abrir en otra pestaña' : 'Open in a new tab') + '">' + ICO_OPEN + '</a>' +
      '<button class="kofi__ico kofi__x" type="button" title="' + (es ? 'Cerrar' : 'Close') + '" aria-label="' + (es ? 'Cerrar' : 'Close') + '">' + ICO_X + '</button></span></div>' +
      '<iframe title="Ko-fi" src="' + URL_KOFI + '/?hidefeed=true&widget=true&embed=true"></iframe></div>';
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    box.querySelector('.kofi__x').addEventListener('click', close);
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    box.querySelector('.kofi__x').focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-donar]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    open(a);
  });
})();

// Barra de la meta (_includes/donar-meta.html): al entrar en pantalla se llena desde cero y cuenta los euros;
// luego enseña una vez, en rayas, lo que llenarían 5 €. Lo mismo al pasar el ratón o el foco por «Donar» de su caja.
(function () {
  var metas = document.querySelectorAll('.meta-donar');
  if (!metas.length) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function preview(m, on) { m.classList.toggle('is-preview', on); }
  function contar(m) {
    var b = m.querySelector('.meta-donar__num b'), fin = +m.dataset.ok || 0, obj = +m.dataset.obj || 1;
    var ticks = m.querySelectorAll('.meta-donar__tick'), t0 = null, dur = 1400;
    ticks.forEach(function (t) { t.classList.remove('is-on'); });
    function paso(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4), v = Math.round(fin * e);
      if (b) b.textContent = v;
      ticks.forEach(function (tk, i) {
        if (!tk.classList.contains('is-on') && v * 100 / obj >= (i + 1) * 25) { tk.classList.add('is-on', 'is-pop'); }
      });
      if (k < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }
  metas.forEach(function (m) {
    var caja = m.closest('.star, .donar-paso') || m.parentNode;
    caja.querySelectorAll('a[data-donar]').forEach(function (a) {
      a.addEventListener('mouseenter', function () { preview(m, true); });
      a.addEventListener('mouseleave', function () { preview(m, false); });
      a.addEventListener('focus', function () { preview(m, true); });
      a.addEventListener('blur', function () { preview(m, false); });
    });
    if (quieto || !('IntersectionObserver' in window)) { m.classList.add('is-in'); return; }
    // El primer aviso llega con la página ya colocada: dice si la barra se ve de entrada, sin tener que medirla
    var primera = true;
    var io = new IntersectionObserver(function (en) {
      if (primera) {
        primera = false;
        var r = en[0].boundingClientRect;
        if (r.top < innerHeight && r.bottom > 0) { io.disconnect(); m.classList.add('is-in'); return; }
        m.classList.add('is-armed');
        return;
      }
      if (!en[0].isIntersecting) return;
      io.disconnect();
      m.getBoundingClientRect();
      requestAnimationFrame(function () {
        m.classList.remove('is-armed'); m.classList.add('is-in'); contar(m);
        setTimeout(function () { if (!m.matches(':hover')) { preview(m, true); setTimeout(function () { preview(m, false); }, 1800); } }, 1500);
      });
    }, { threshold: 0.6 });
    io.observe(m);
  });
})();

