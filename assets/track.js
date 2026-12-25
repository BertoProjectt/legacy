// Contador de visitas propio de /legacy_: sin cookies y sin guardar la IP.
// Apunta la página vista, el idioma y de dónde llega la visita (?ref=, utm_source o la web anterior),
// los clics a enlaces que salen de la web (GitHub, redes) y, desde el 21-12-2026, los clics dentro de la web
// (enlaces internos, botones, preguntas frecuentes) para ver qué se usa. Las visitas del dueño del panel no cuentan.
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
  // Zona de la página donde está el botón o enlace (más fina que place() para los clics internos).
  function zone(el) {
    if (el.dataset && el.dataset.cta) return place(el);
    var z = [['.idioma-aviso', 'aviso-idioma'], ['#aviso', 'aviso'], ['.more', 'mas-guias'], ['.finder', 'buscador'], ['.faq', 'faq'], ['.lang', 'idioma'],
             ['pre, .copywrap', 'copiar'], ['.kofi', 'donar-ventana'], ['header, .bar, nav', 'menu'], ['.hero', 'portada'],
             ['footer', 'pie'], ['table', 'tabla'], ['.doc, main', 'guia']];
    for (var i = 0; i < z.length; i++) if (el.closest(z[i][0])) return z[i][1];
    return 'otro';
  }
  function label(el) { return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60); }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var a = e.target.closest('a[href]');
    if (a && a.hostname && a.hostname !== location.hostname) {
      send({ k: 'out', t: (a.hostname.replace(/^www\./, '') + a.pathname).slice(0, 200), w: place(a) });
      return;
    }
    // Clics dentro de la web: enlaces internos, botones y preguntas frecuentes (solo al abrirlas).
    var t = '';
    var el = a;
    if (a) {
      t = (a.pathname === location.pathname && a.hash) ? a.hash : a.pathname + (a.hash || '');
    } else {
      el = e.target.closest('button, summary, [role="button"]');
      if (!el) return;
      if (el.tagName === 'SUMMARY') {
        var d = el.parentNode;
        if (d && d.open) return;
        t = (el.closest('.faq') ? 'faq: ' : 'btn: ') + label(el);
      } else {
        t = 'btn: ' + label(el);
      }
    }
    send({ k: 'click', t: t.slice(0, 200), w: zone(el) });
  }, true);
})();