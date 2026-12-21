// Aviso de idioma: muchas visitas llegan desde ChatGPT a la versión española de una guía sin hablar español
// (y al revés). Si el idioma del navegador no coincide con el de la página, ofrece la otra versión arriba.
// Se cierra con × y no vuelve a salir en esa visita. Los clics se miden en track.js (zona "aviso-idioma").
(function () {
  var page = (document.documentElement.lang || 'en').slice(0, 2);
  var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])
    .map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
  var want = langs.indexOf('es') === 0 ? 'es' : (langs.indexOf('es') === -1 ? 'en' : '');
  if (!want || want === page) return;
  try { if (sessionStorage.getItem('lg-idioma-no')) return; } catch (e) {}
  var alt = document.querySelector('link[rel="alternate"][hreflang="' + want + '"]');
  var main = document.getElementById('main');
  if (!alt || !main) return;
  var box = document.createElement('div');
  box.className = 'idioma-aviso';
  box.lang = want;
  box.innerHTML = (want === 'en'
    ? '<span>This page is also in English.</span><a class="idioma-aviso__go" hreflang="en" href="' + alt.href + '">Read it in English</a><button type="button" class="idioma-aviso__x" aria-label="Close">×</button>'
    : '<span>Esta página también está en español.</span><a class="idioma-aviso__go" hreflang="es" href="' + alt.href + '">Leer en español</a><button type="button" class="idioma-aviso__x" aria-label="Cerrar">×</button>');
  box.querySelector('.idioma-aviso__x').addEventListener('click', function () {
    box.remove();
    try { sessionStorage.setItem('lg-idioma-no', '1'); } catch (e) {}
  });
  main.insertBefore(box, main.firstChild);
})();
