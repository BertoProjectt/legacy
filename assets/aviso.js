// Prueba A/B del aviso de guías: elige una variante al azar (la misma durante toda la visita)
// y apunta cuándo se ve y cuándo se pulsa (función promo de Supabase, tabla promo_events). Sin cookies ni IP.
(function () {
  var box = document.getElementById('aviso'), data = document.getElementById('aviso-data');
  if (!box || !data) return;
  var list;
  try { list = JSON.parse(data.textContent); } catch (e) { return; }
  if (!list.length) return;
  var mute = false;
  try { mute = !!(navigator.webdriver || localStorage.getItem('legacy-panel-key') || localStorage.getItem('legacy-no-contar')); } catch (e) {}
  // Misma variante en toda la visita (si existe en esta página); si no, una al azar.
  var pick = null, saved = '';
  try { saved = sessionStorage.getItem('lg-aviso') || ''; } catch (e) {}
  for (var i = 0; i < list.length; i++) if (list[i].id === saved) pick = list[i];
  if (!pick) {
    pick = list[Math.floor(Math.random() * list.length)];
    try { sessionStorage.setItem('lg-aviso', pick.id); } catch (e) {}
  }
  function esc(s) { return String(s).replace(/[&<>\x22]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  if (pick.id !== data.dataset.v) {
    box.innerHTML = '<p><strong>' + esc(pick.t) + '</strong> ' + esc(pick.p) + '</p><p class="tip__go"><a class="btn btn--primary" href="' + esc(pick.h) + '">' + esc(pick.b) + '</a>' +
      (pick.h2 ? ' <a class="btn btn--ghost" href="' + esc(pick.h2) + '">' + esc(pick.b2) + '</a>' : '') + '</p>';
  }
  var API = 'https://haddqshywgyoiluzymhz.supabase.co/functions/v1/promo';
  function send(e, t) {
    if (mute) return;
    var sid = '';
    try { sid = sessionStorage.getItem('lg-sid') || ''; } catch (e) {}
    var body = JSON.stringify({ e: e, v: pick.id, t: t || '', p: location.pathname, l: (document.documentElement.lang || 'en').slice(0, 2), i: sid });
    if (!(navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' })))) {
      fetch(API, { method: 'POST', body: body, keepalive: true, mode: 'cors' }).catch(function () {});
    }
  }
  var seen = false;
  function see() { if (!seen) { seen = true; send('see'); } }
  function mirar() {
    // En una página preparada de antemano, lo guardado mientras tanto se pierde al abrirla
    try { sessionStorage.setItem('lg-aviso', pick.id); } catch (e) {}
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { see(); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(box);
    } else see();
  }
  // Chrome puede preparar la página antes de abrirla: el aviso no se ha visto hasta entonces
  if (document.prerendering) document.addEventListener('prerenderingchange', mirar, { once: true });
  else mirar();
  box.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (a) { see(); send('click', a.getAttribute('href')); }
  });
})();
