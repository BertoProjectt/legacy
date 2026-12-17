// Contador de visitas propio de /legacy_: sin cookies y sin guardar la IP.
// Apunta la página vista, el idioma y de dónde llega la visita (?ref=, utm_source o la web anterior),
// y los clics a enlaces que salen de la web (GitHub, redes). Las visitas del dueño del panel no cuentan.
(function () {
  try {
    if (navigator.webdriver || localStorage.getItem('legacy-panel-key')) return;
  } catch (e) {}
  var API = 'https://haddqshywgyoiluzymhz.supabase.co/functions/v1/hit';
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var q = new URLSearchParams(location.search);
  var src = q.get('ref') || q.get('utm_source') || '';
  var ref = '';
  try {
    var r = document.referrer ? new URL(document.referrer).hostname : '';
    if (r && r !== location.hostname) ref = r.replace(/^www\./, '');
  } catch (e) {}
  var sid = '';
  try {
    sid = sessionStorage.getItem('lg-sid') || Math.random().toString(36).slice(2, 12);
    sessionStorage.setItem('lg-sid', sid);
  } catch (e) {}
  function send(o) {
    o.p = location.pathname; o.l = lang; o.i = sid;
    var body = JSON.stringify(o);
    if (!(navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' })))) {
      fetch(API, { method: 'POST', body: body, keepalive: true, mode: 'cors' }).catch(function () {});
    }
  }
  send({ k: 'view', s: src, r: ref });
  function place(a) {
    // Botones de estrella y seguir: "estrella-guia", "seguir-portada"...
    if (a.dataset && a.dataset.cta) return a.dataset.cta + '-' + (/^\/(es\/)?(index\.html)?$/.test(location.pathname) ? 'portada' : 'guia');
    if (a.closest('header, .bar, nav')) return 'menu';
    if (a.closest('.hero')) return 'portada';
    if (a.closest('footer')) return 'pie';
    if (a.closest('.doc, main')) return 'guia';
    return 'otro';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !a.hostname || a.hostname === location.hostname) return;
    send({ k: 'out', t: (a.hostname.replace(/^www\./, '') + a.pathname).slice(0, 200), w: place(a) });
  }, true);
})();
