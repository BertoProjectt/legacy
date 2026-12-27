// Contador de visitas propio de /legacy_: sin cookies y sin guardar la IP.
// Apunta la página vista, el idioma y de dónde llega la visita (?ref=, utm_source o la web anterior),
// los clics a enlaces que salen de la web (GitHub, redes) y, desde el 21-12-2026, los clics dentro de la web
// (enlaces internos, botones, preguntas frecuentes) para ver qué se usa. Las visitas del dueño del panel no cuentan.
// Desde el 25-12-2026, también cómo se lee cada página: segundos con la página a la vista, hasta dónde se baja,
// apartados y en cuál se va; qué comando se copia; muchos clics seguidos en un sitio y páginas que no existen.
// Todo cabe en la medición de audiencia propia que no necesita aviso de cookies: explicado en /privacidad/.
// Chrome puede preparar una página antes de que se pulse su enlace (_includes/precarga.html): eso no es una visita,
// así que no se cuenta nada hasta que se abre de verdad.
// No añadir aquí nada que reconozca a alguien entre visitas, huellas del navegador ni lo que se escribe.
(function contar() {
  if (document.prerendering) { document.addEventListener('prerenderingchange', contar, { once: true }); return; }
  try {
    if (navigator.webdriver || localStorage.getItem('legacy-panel-key') || localStorage.getItem('legacy-no-contar')) return;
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
  if (document.body.hasAttribute('data-404')) send({ k: '404', t: location.pathname.slice(0, 200), r: ref });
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
  // Qué comando se copia: la primera línea del bloque (es texto de la guía, no de quien la lee).
  function comando(el) {
    var b = el.closest('.copywrap, pre'), c = b && (b.querySelector('code') || b.querySelector('pre') || b);
    if (!c) return '';
    var l = c.textContent.split('\n').filter(function (x) { return x.trim() && !/^\s*#/.test(x); })[0] || '';
    return 'copiar: ' + l.trim().slice(0, 80);
  }
  var copiado = 0;
  document.addEventListener('copy', function () {
    var n = getSelection && getSelection().anchorNode;
    if (n && n.nodeType === 3) n = n.parentNode;
    if (!n || !n.closest || !n.closest('pre') || Date.now() - copiado < 1000) return;
    copiado = Date.now();
    send({ k: 'click', t: comando(n), w: 'copiar-mano' });
  });
  // Cuatro clics en el mismo sitio en segundo y medio: algo no responde como se espera (tres seleccionan un párrafo).
  var golpes = [], enfado = 0;
  function rage(e) {
    var t = Date.now();
    golpes = golpes.filter(function (g) { return t - g[0] < 1500 && Math.abs(g[1] - e.clientX) < 30 && Math.abs(g[2] - e.clientY) < 30; });
    golpes.push([t, e.clientX, e.clientY]);
    if (golpes.length < 4 || enfado > 2) return;
    golpes = []; enfado++;
    var el = e.target.closest('a, button, summary, img, pre, td, h1, h2, h3, p, li') || e.target;
    send({ k: 'rage', t: (el.tagName.toLowerCase() + ': ' + label(el)).slice(0, 200), w: zone(el) });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.clientX || e.clientY) rage(e);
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
        if (el.classList.contains('copy')) { copiado = Date.now(); t = comando(el) || t; }
      }
    }
    send({ k: 'click', t: t.slice(0, 200), w: zone(el) });
  }, true);

  // Cómo se lee la página. Se mira una vez por segundo mientras está a la vista y se manda al ocultarla o al irse:
  // si se manda varias veces, el servidor se queda con la última (misma v).
  var main = document.getElementById('main') || document.querySelector('main');
  if (!main) return;
  var v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
  var secs = 0, depth = 0, last = Date.now(), cur = 0, max = 0, sent = '';
  var parts = [{ id: 'inicio', h: null, s: 0 }];
  [].forEach.call(main.querySelectorAll('h2'), function (h) {
    var box = h.closest('section[id]');
    var id = h.id || (box && box.id) || label(h).toLowerCase().replace(/ /g, '-');
    if (id && parts.length < 40) parts.push({ id: id.slice(0, 60), h: h, s: 0 });
  });
  ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach(function (n) {
    addEventListener(n, function () { last = Date.now(); }, { passive: true });
  });
  function look() {
    var m = main.getBoundingClientRect(), i;
    if (m.height > 0) depth = Math.max(depth, Math.min(100, Math.round((innerHeight - m.top) / m.height * 100)));
    cur = 0;
    for (i = 1; i < parts.length; i++) {
      var r = parts[i].h.getBoundingClientRect();
      // apartado oculto
      if (!r.width && !r.height) continue;
      if (r.top < innerHeight * 0.5) cur = i;
      if (r.top < innerHeight * 0.9) max = Math.max(max, i);
    }
  }
  setInterval(function () {
    // Un minuto sin mover nada: ya no se está leyendo
    if (document.hidden || Date.now() - last > 60000) return;
    look(); secs++; parts[cur].s++;
  }, 1000);
  function load() {
    var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    // Si la página ya estaba preparada, cuenta desde que se abre: lo que espera la persona
    return n && n.loadEventEnd > 0 ? Math.max(1, Math.round(n.loadEventEnd - (n.activationStart || 0))) : null;
  }
  var aparato = (function () {
    var u = navigator.userAgent;
    if (/iPhone|iPod|Android.*Mobile/.test(u)) return 'móvil';
    // El iPad se presenta como un Mac, pero ningún Mac tiene pantalla táctil
    return /iPad|Android/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'tableta' : 'ordenador';
  })();
  function leave() {
    look();
    var key = secs + '|' + depth + '|' + cur;
    if (key === sent) return;
    sent = key;
    send({ k: 'page', v: v, t: secs, y: Math.max(0, depth), c: load(), d: aparato, x: parts[cur].id,
      a: parts.slice(0, max + 1).filter(function (q) { return !q.h || q.h.offsetParent !== null; }).map(function (q) { return [q.id, q.s]; }) });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) leave(); else last = Date.now(); });
  // Safari antiguo no avisa con visibilitychange al cambiar de página
  addEventListener('pagehide', leave);
})();
