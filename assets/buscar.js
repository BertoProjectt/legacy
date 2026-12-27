// Buscador de apps de la barra: la lupa (o la tecla «/») abre una lista que se filtra al escribir.
// La lista (assets/buscar-es.json o -en.json) se pide al acercarse a la lupa. Sin JavaScript, la lupa lleva a «Qué funciona en tu Mac».
(function () {
  var es = (document.documentElement.lang || '').slice(0, 2) === 'es';
  var T = es
    ? { ph: 'Busca una app o tu macOS', label: 'Buscar una app', top: 'Las más buscadas', cat: 'En Catalina: ', none: 'No tenemos ninguna guía con ese nombre.', ask: 'Pídela en GitHub', x: 'Cerrar', n: ' resultado', err: 'No se ha podido cargar la lista.', all: 'Ver todas las apps' }
    : { ph: 'Search for an app or your macOS', label: 'Search for an app', top: 'Most searched', cat: 'On Catalina: ', none: "We don't have a guide with that name.", ask: 'Ask for it on GitHub', x: 'Close', n: ' result', err: "The list couldn't be loaded.", all: 'See every app' };
  var TOP = ['Spotify', 'Google Chrome', 'Claude Desktop (app)', 'Claude Code'];
  var TODAS = es ? '/mac-antiguo/que-funciona/' : '/mac-antiguo/que-funciona/README.en.html';
  var list = null, asked = null, box = null, last = null, sel = -1, input, out, live;

  function plain(s) { s = s.toLowerCase(); return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; }
  function load() {
    if (!asked) asked = new Promise(function (ok, no) {
      var x = new XMLHttpRequest();
      x.open('GET', es ? '/assets/buscar-es.json' : '/assets/buscar-en.json');
      x.onload = function () { try { list = JSON.parse(x.responseText); list.forEach(function (a) { a.p = plain(a.n); a.q = a.p + ' ' + plain(a.k || ''); }); ok(); } catch (e) { no(e); } };
      x.onerror = no;
      x.send();
    });
    return asked;
  }
  // Letras de diferencia entre dos palabras, para encontrar «crome» o «fotoshop»
  function dist(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)) : j; }
    return d[a.length][b.length];
  }
  function near(q) {
    var k = plain(q).replace(/\s+/g, ''), max = k.length > 6 ? 2 : 1;
    if (k.length < 4) return [];
    return list.filter(function (a) { return a.q.split(' ').some(function (w) { return w.length > 3 && dist(k, w) <= max; }); }).slice(0, 4);
  }
  // Primero lo que empieza igual, luego lo que empieza en otra palabra y al final lo que solo lo contiene
  function find(q) {
    var w = plain(q).split(/\s+/).filter(Boolean);
    return list.map(function (a, i) {
      var pts = 0;
      for (var j = 0; j < w.length; j++) {
        var k = w[j], s = a.p.indexOf(k) === 0 ? 4 : (' ' + a.p).indexOf(' ' + k) >= 0 ? 3 : (' ' + a.q).indexOf(' ' + k) >= 0 ? 2 : a.p.replace(/[ .]/g, '').indexOf(k) >= 0 ? 1 : 0;
        if (!s) return null;
        pts += s;
      }
      // casi todos buscan para Mac
      if (a.u.indexOf('/windows') === 0 && w.indexOf('windows') < 0) pts -= 3;
      return { a: a, s: pts, i: i };
    }).filter(Boolean).sort(function (x, y) { return y.s - x.s || x.i - y.i; }).slice(0, 7).map(function (r) { return r.a; });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function row(a, i) {
    var r = el('a', 'busca__fila'), ico, t = el('span', 'busca__txt');
    r.href = a.g || a.u; r.id = 'busca-' + i; r.dataset.cta = 'buscar';
    r.setAttribute('role', 'option');
    r.setAttribute('aria-selected', 'false');
    r.tabIndex = -1;
    if (a.i) { ico = el('img'); ico.src = '/assets/models/logos/' + a.i + '.svg'; ico.alt = ''; ico.width = ico.height = 26; }
    else ico = el('span', 'busca__letra', a.n.replace(/^(macOS|OS X) /, '').charAt(0));
    ico.setAttribute('aria-hidden', 'true');
    t.appendChild(el('strong', '', a.n));
    if (a.v) t.appendChild(el('small', '', T.cat + a.v));
    r.appendChild(ico); r.appendChild(t);
    r.addEventListener('mousemove', function () { pick(i); });
    return r;
  }
  function pick(i) {
    var rows = out.querySelectorAll('.busca__fila');
    if (sel === i && rows[i] && rows[i].getAttribute('aria-selected') === 'true') return;
    sel = i;
    [].forEach.call(rows, function (r, j) { r.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
    if (rows[i]) input.setAttribute('aria-activedescendant', rows[i].id); else input.removeAttribute('aria-activedescendant');
  }
  function draw() {
    if (!box || !list) return;
    var q = input.value.trim(), res = q ? find(q) : TOP.map(function (n) { return list.filter(function (a) { return a.n === n; })[0]; }).filter(Boolean);
    if (q && !res.length) res = near(q);
    out.textContent = '';
    if (!q) out.appendChild(el('p', 'busca__tit', T.top));
    res.forEach(function (a, i) { out.appendChild(row(a, i)); });
    if (q && !res.length) {
      var p = el('p', 'busca__nada', T.none + ' '), a = el('a', '', T.ask);
      a.href = 'https://github.com/BertoProjectt/legacy/issues/new?template=pregunta.yml'; a.target = '_blank'; a.rel = 'noopener'; a.dataset.cta = 'pregunta';
      p.appendChild(a); out.appendChild(p);
    }
    live.textContent = q ? (res.length ? res.length + (res.length > 1 ? T.n + 's' : T.n) : T.none) : '';
    sel = -1; pick(q && res.length ? 0 : -1);
  }
  function close(focus) {
    if (!box) return;
    box.remove(); box = null;
    document.documentElement.style.overflow = '';
    if (last && focus !== false) last.focus();
  }
  function open(from) {
    if (box) return;
    last = from || document.activeElement;
    box = el('div', 'busca');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T.label);
    var c = el('div', 'busca__caja'), top = el('div', 'busca__top');
    input = el('input', 'busca__campo');
    input.type = 'text'; input.placeholder = T.ph;
    [['aria-label', T.label], ['role', 'combobox'], ['aria-expanded', 'true'], ['aria-autocomplete', 'list'], ['aria-controls', 'busca-lista'], ['autocomplete', 'off'], ['autocapitalize', 'off'], ['autocorrect', 'off'], ['spellcheck', 'false'], ['enterkeyhint', 'go']].forEach(function (p) { input.setAttribute(p[0], p[1]); });
    var x = el('button', 'busca__x', T.x); x.type = 'button'; x.addEventListener('click', function () { close(); });
    out = el('div', 'busca__lista'); out.id = 'busca-lista'; out.setAttribute('role', 'listbox'); out.setAttribute('aria-label', T.label);
    live = el('p', 'busca__voz'); live.setAttribute('aria-live', 'polite');
    var pie = el('a', 'busca__pie', T.all); pie.href = TODAS; pie.dataset.cta = 'buscador';
    top.appendChild(input); top.appendChild(x);
    c.appendChild(top); c.appendChild(out); c.appendChild(pie); c.appendChild(live); box.appendChild(c);
    box.addEventListener('mousedown', function (e) { if (e.target === box) { e.preventDefault(); close(); } });
    input.addEventListener('input', draw);
    box.addEventListener('keydown', function (e) {
      var rows = out.querySelectorAll('.busca__fila'), n = rows.length;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) { e.preventDefault(); pick(e.key === 'ArrowDown' ? (sel + 1) % n : (sel + n * 2 - (sel < 0 ? 0 : 1)) % n); }
      else if (e.key === 'Enter' && e.target === input) { e.preventDefault(); if (rows[sel]) rows[sel].click(); }
      // el foco no sale de la ventana
      else if (e.key === 'Tab') {
        var f = [input, x, pie], k = f.indexOf(document.activeElement);
        e.preventDefault(); f[(k + (e.shiftKey ? 2 : 1)) % 3].focus();
      }
    });
    // Un enlace a un apartado de la misma página no recarga: hay que cerrar la ventana
    box.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a') && !e.metaKey && !e.ctrlKey) setTimeout(function () { close(false); }, 0); });
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    input.focus();
    if (list) draw(); else load().then(draw, function () { if (box) { out.textContent = ''; out.appendChild(el('p', 'busca__nada', T.err)); } });
  }
  [].forEach.call(document.querySelectorAll('[data-buscar]'), function (a) {
    a.addEventListener('pointerenter', load);
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); open(a);
    });
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || box || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
    e.preventDefault(); open();
  });
})();
