// Botones «Donar» (data-donar): abren el panel de Ko-fi en una ventana encima de la página,
// para donar sin salir de la guía. Ko-fi solo se carga al pulsar (nada de scripts de terceros al abrir la web).
// Si el JS falla, el enlace lleva a ko-fi.com como siempre. track.js mide el clic antes (escucha en captura).
(function () {
  var URL_KOFI = 'https://ko-fi.com/bertoproject';
  var es = (document.documentElement.lang || '').slice(0, 2) === 'es';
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
    box.setAttribute('aria-label', es ? 'Donar con Ko-fi' : 'Donate with Ko-fi');
    box.innerHTML = '<div class="kofi__box"><div class="kofi__bar"><a href="' + URL_KOFI + '" target="_blank" rel="noopener">' +
      (es ? '¿No carga? Abrir Ko-fi' : 'Not loading? Open Ko-fi') + '</a><button class="kofi__x" type="button" aria-label="' +
      (es ? 'Cerrar' : 'Close') + '">×</button></div><iframe title="Ko-fi" src="' + URL_KOFI +
      '/?hidefeed=true&widget=true&embed=true"></iframe></div>';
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
