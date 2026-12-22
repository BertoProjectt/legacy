// Piezas visuales: comparativas, gráficos y objetos mini 3D. Cada una se monta en <div data-visual="nombre">.
// Datos: assets/visual-datos.js (sale de _data/apps.yml y _data/visual.yml). Estilos: assets/visual.css.
// Todo es HTML, CSS y SVG, sin librerías, para que vaya en los navegadores de los Mac de estas guías
// (Firefox 78, Chrome 103, Safari 13): por eso no hay ?., ??, inset, aspect-ratio ni color-mix().
(function () {
  const D = window.LEGACY_VISUAL;
  if (!D) return;
  const ES = (document.documentElement.lang || 'es').indexOf('es') === 0;
  const t = (es, en) => (ES ? es : en);
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BASE = document.currentScript && document.currentScript.hasAttribute('data-base') ? document.currentScript.getAttribute('data-base') : '/';
  const SYS = D.systems.map((s) => ({ id: s.id, short: s.short, name: (ES ? s.es : s.en).replace(/^(OS X|macOS) [\d.]+ /, '') }));
  const CAT = SYS.findIndex((s) => s.id === 'catalina');
  // Estado de cada celda: marca (no solo color) y texto
  const ST = {
    ok: ['✓', t('Probada en un Mac real', 'Tested on a real Mac')],
    doc: ['●', t('Según el fabricante', 'According to the vendor')],
    maybe: ['?', t('Sin probar', 'Untested')],
    no: ['×', t('No funciona', "Doesn't work")],
    none: ['–', t('Sin datos', 'No data')]
  };
  const LOGOS = { 'claude-desktop': 'claude', 'chatgpt-gemini': 'chatgpt' };
  const SIN_LOGO = { displaylink: 1, handbrake: 1 };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const logo = (id, cls) => {
    const f = LOGOS[id] || id;
    return !f || SIN_LOGO[f] ? '<span class="v-logo v-logo--txt ' + (cls || '') + '" aria-hidden="true">' + (f ? f.charAt(0).toUpperCase() : 'W') + '</span>'
      : '<span class="v-logo ' + (cls || '') + '" aria-hidden="true"><img src="' + BASE + 'assets/models/logos/' + f + '.svg" alt="" width="20" height="20" loading="lazy"></span>';
  };
  const ver = (c) => c.t || (ES ? c.es : c.en) || ST.none[1];
  const appName = (a) => (ES ? a.es : a.en);
  const guide = (g) => '/macos-catalina/' + g + '/' + (ES ? '' : 'README.en.html');
  const works = (i) => D.apps.filter((a) => /^(ok|doc)$/.test(a.v[SYS[i].id].s)).length;
  const head = (h, p) => '<h3 class="v-h">' + h + '</h3><p class="v-p">' + p + '</p>';
  const each = (root, sel, fn) => Array.prototype.forEach.call(root.querySelectorAll(sel), fn);
  const seg = (name, items, on) => '<div class="v-seg" role="group" aria-label="' + esc(name) + '">' +
    items.map((x, i) => '<button type="button" data-i="' + i + '" aria-pressed="' + (i === on) + '">' + x + '</button>').join('') + '</div>';
  const press = (box, i) => each(box, 'button', (b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const onSeg = (box, fn) => box.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) { press(box, +b.dataset.i); fn(+b.dataset.i); }
  });

  // Girar un objeto con el dedo, el ratón o las flechas. Los ángulos van en --rx y --ry; en vertical se sigue pudiendo desplazar la página.
  function spin(el, rx, ry, maxY, minX, maxX) {
    let x = rx, y = ry, from = null;
    const put = () => { el.style.setProperty('--rx', x + 'deg'); el.style.setProperty('--ry', y + 'deg'); };
    const lim = (v, a, b) => Math.min(b, Math.max(a, v));
    el.classList.add('v-spin');
    el.tabIndex = 0;
    put();
    el.addEventListener('pointerdown', (e) => {
      from = [e.clientX, e.clientY, x, y];
      el.classList.add('is-drag');
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!from) return;
      y = lim(from[3] + (e.clientX - from[0]) * 0.45, ry - maxY, ry + maxY);
      if (e.pointerType === 'mouse') x = lim(from[2] - (e.clientY - from[1]) * 0.3, minX, maxX);
      put();
    });
    const end = () => { from = null; el.classList.remove('is-drag'); };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: [0, -8], ArrowRight: [0, 8], ArrowUp: [-5, 0], ArrowDown: [5, 0] }[e.key];
      if (!k || e.target !== el) return;
      e.preventDefault();
      x = lim(x + k[0], minX, maxX); y = lim(y + k[1], ry - maxY, ry + maxY); put();
    });
  }
  const box3 = (cls, inner) => '<div class="v-box ' + cls + '">' + ['f', 'k', 'l', 'r', 't', 'b'].map((s) => '<i class="v-' + s + '">' + ((inner && inner[s]) || '') + '</i>').join('') + '</div>';

  // Etiqueta flotante común a los gráficos
  let tip;
  function tips(root) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'v-tip'; tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip); }
    const show = (e) => {
      const m = e.target.closest && e.target.closest('[data-tip]');
      if (!m) { tip.classList.remove('is-on'); return; }
      tip.textContent = m.getAttribute('data-tip');
      const r = m.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
      tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px';
      tip.classList.add('is-on');
    };
    root.addEventListener('pointerover', show);
    root.addEventListener('click', show);
    root.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
    addEventListener('scroll', () => tip.classList.remove('is-on'), { passive: true });
  }

  const V = {};

  /* ---------- Mini 3D ---------- */

  // El Mac pequeño: eliges macOS y se encienden los logos de las apps que tienen versión
  V.mac = (el) => {
    const apps = D.apps.filter((a) => !SIN_LOGO[a.id]);
    el.innerHTML = head(t('Elige tu macOS y mira qué se enciende', 'Pick your macOS and see what lights up'),
      t('Cada logo encendido es una app que tiene versión para ese sistema. Gira el Mac con el dedo.', 'Every lit logo is an app with a version for that system. Drag to turn the Mac.')) +
      '<div class="v-mac"><div class="v-mac__stage"><div class="v-mac__in">' +
      box3('v-mac__base', { t: '<b class="v-mac__keys"></b><b class="v-mac__pad"></b>' }) +
      '<div class="v-mac__lid"><div class="v-mac__back"></div><div class="v-mac__scr"><div class="v-mac__bar"><b></b><span></span></div><div class="v-mac__grid">' +
      apps.map((a) => logo(a.id)).join('') + '</div></div></div><div class="v-shadow"></div></div></div>' +
      '<div class="v-mac__side"><p class="v-big"><b></b><span></span></p><p class="v-mac__txt"></p>' +
      seg(t('Tu macOS', 'Your macOS'), SYS.map((s) => '<small>' + s.short + '</small>' + s.name), CAT) +
      '<a class="v-link" href="/mac-antiguo/que-funciona/' + (ES ? '' : 'README.en.html') + '">' + t('Ver las versiones una a una', 'See every version') + '</a></div></div>';
    const q = (s) => el.querySelector(s), icons = el.querySelectorAll('.v-mac__grid .v-logo');
    const go = (i) => {
      const id = SYS[i].id, n = { ok: 0, doc: 0, maybe: 0, no: 0, none: 0 };
      D.apps.forEach((a) => { n[a.v[id].s]++; });
      apps.forEach((a, k) => icons[k].classList.toggle('is-on', /^(ok|doc)$/.test(a.v[id].s)));
      q('.v-mac__bar b').textContent = SYS[i].name;
      q('.v-mac__bar span').textContent = SYS[i].short;
      q('.v-big b').textContent = n.ok + n.doc;
      q('.v-big span').textContent = t('de ' + D.apps.length + ' apps tienen versión para ', 'of ' + D.apps.length + ' apps have a version for ') + SYS[i].name;
      q('.v-mac__txt').textContent = [n.ok && n.ok + t(' probadas en un Mac real', ' tested on a real Mac'), n.maybe && n.maybe + t(' sin probar', ' untested'),
        n.no && n.no + t(' no funcionan', " don't work"), n.none && n.none + t(' sin datos', ' with no data')].filter(Boolean).join(' · ');
    };
    onSeg(q('.v-seg'), go);
    spin(q('.v-mac__stage'), -14, -24, 60, -40, 0);
    q('.v-mac__stage').setAttribute('aria-label', t('Mac en 3D: gíralo con las flechas', '3D Mac: turn it with the arrow keys'));
    go(CAT);
  };

  // Las tres capas: la app, el puente y tu sistema
  V.capas = (el) => {
    el.innerHTML = head(t('Una pieza en medio, y la app abre', 'One piece in between, and the app opens'),
      t('La app busca funciones que tu macOS no tiene. El puente se las da sin tocar el sistema.', "The app looks for functions your macOS doesn't have. The bridge provides them without touching the system.")) +
      '<div class="v-cap"><div class="v-cap__stage"><div class="v-cap__in">' +
      box3('v-cap__a', { t: logo('chrome'), f: 'Chrome 159' }) +
      '<div class="v-cap__m">' + ['uti', 'sys', 'icu', 'cxx'].map((n) => box3('v-cap__p', { t: n })).join('') + '</div>' +
      box3('v-cap__s', { f: 'macOS 10.15', t: '' }) + '<div class="v-shadow"></div></div></div>' +
      '<div class="v-cap__side">' + seg(t('Puente', 'Bridge'), [t('Sin puente', 'No bridge'), t('Con puente', 'With bridge')], 1) +
      '<p class="v-cap__msg" aria-live="polite"></p><ol class="v-cap__list"><li><b>' + t('La app actual', 'The current app') + '</b>' + t('Pide macOS 13.', 'Needs macOS 13.') +
      '</li><li><b>' + t('Dylibs puente', 'Bridge dylibs') + '</b>' + t('Librerías pequeñas que se compilan en tu Mac.', 'Small libraries compiled on your Mac.') +
      '</li><li><b>' + t('Tu macOS', 'Your macOS') + '</b>' + t('Se queda como está.', 'Stays as it is.') + '</li></ol></div></div>';
    const cap = el.querySelector('.v-cap'), msg = el.querySelector('.v-cap__msg');
    const go = (i) => {
      cap.classList.toggle('is-off', i === 0);
      msg.innerHTML = i ? '<span class="v-okt">✓ ' + t('Abre', 'It opens') + '</span>' : '<code>dyld: Symbol not found</code>';
    };
    onSeg(el.querySelector('.v-seg'), go);
    spin(el.querySelector('.v-cap__stage'), -24, -34, 50, -60, -8);
    el.querySelector('.v-cap__stage').setAttribute('aria-label', t('Capas en 3D: gíralas con las flechas', '3D layers: turn them with the arrow keys'));
    go(1);
  };

  // Los cinco pasos con objetos 3D (assets/iconos3d, hechos con _tools/iconos3d/iconos.py)
  V.pasos = (el) => {
    const P = [
      ['mirar', t('Mira qué pide', 'Checks what it needs'), t('Lee la versión mínima de macOS de la app.', "Reads the app's minimum macOS version.")],
      ['buscar', t('Busca la última versión', 'Finds the last version'), t('En la web del fabricante, GitHub o el archivo.', "On the vendor's site, GitHub or the archive.")],
      ['firma', t('Verifica la firma', 'Verifies the signature'), t('Comprueba quién hizo la app antes de abrirla.', 'Checks who made the app before opening it.')],
      ['bloquear', t('Bloquea las actualizaciones', 'Blocks updates'), t('Así no salta a una versión que no abre.', "So it doesn't jump to one that won't open.")],
      ['puente', t('Puentea o reconstruye', 'Bridges or rebuilds'), t('Añade solo lo que le falta a tu sistema.', 'Adds only what your system is missing.')]
    ];
    const N = 17, REST = 5;
    el.innerHTML = head(t('Lo que hace Claude Code por ti', 'What Claude Code does for you'), t('Toca o arrastra cada objeto para girarlo.', 'Tap or drag each object to turn it.')) +
      '<ol class="v-pas">' + P.map((p) => '<li><div class="v-pas__o" data-o="' + p[0] + '" style="background-image:url(' + BASE + 'assets/iconos3d/' + p[0] + '.jpg)"></div><h4>' + p[1] + '</h4><p>' + p[2] + '</p></li>').join('') + '</ol>';
    each(el, '.v-pas__o', (o) => {
      let f = REST, ready = 0, raf = 0, from = null;
      const url = BASE + 'assets/iconos3d/' + o.dataset.o + '-giro.jpg';
      const put = () => { o.style.backgroundPosition = (Math.round(f) / (N - 1) * 100) + '% 0'; };
      const load = (cb) => {               // el giro solo se descarga cuando alguien lo toca
        if (ready === 2) return cb && cb();
        if (ready) return;
        ready = 1;
        const im = new Image();
        im.onload = () => { ready = 2; o.style.backgroundImage = 'url(' + url + ')'; o.style.backgroundSize = N * 100 + '% 100%'; put(); if (cb) cb(); };
        im.src = url;
      };
      const play = () => load(() => {
        if (raf || from || reduce) return;
        const t0 = performance.now(), a = Math.asin((REST - 8) / 8);
        const step = (n) => {
          const k = Math.min(1, (n - t0) / 2200);
          f = 8 + 8 * Math.sin(a + k * 2 * Math.PI); put();
          raf = k < 1 && !from ? requestAnimationFrame(step) : 0;
        };
        raf = requestAnimationFrame(step);
      });
      o.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') play(); });
      o.addEventListener('click', play);
      o.addEventListener('pointerdown', (e) => { load(); from = null; o._x = [e.clientX, f]; });
      o.addEventListener('pointermove', (e) => {
        if (!o._x || Math.abs(e.clientX - o._x[0]) < 6 && !from) return;
        from = o._x; f = Math.max(0, Math.min(N - 1, from[1] + (e.clientX - from[0]) / 9));
        if (ready === 2) put();
      });
      const end = () => { o._x = null; setTimeout(() => { from = null; }, 0); };
      o.addEventListener('pointerup', end); o.addEventListener('pointercancel', end); o.addEventListener('pointerleave', end);
    });
  };

  // Cubos: una cara enseña el logo; la otra, la versión
  V.cubos = (el) => {
    el.innerHTML = head(t('La versión actual, adaptada a Catalina', 'The current version, adapted to Catalina'),
      t('Pasa por encima o toca un cubo: detrás está la versión. El nombre lleva a la guía.', 'Hover or tap a cube to see the version. The name opens the guide.')) +
      '<ul class="v-cub">' + D.visual.actuales.map((a) => '<li><button type="button" class="v-cub__b" aria-label="' + esc(a.n + ' ' + a.v) + '"><span class="v-cub__c">' +
        box3('', { f: logo(a.logo), r: '<em>' + a.v + '</em>', t: '' }) + '</span><span class="v-shadow"></span></button><a href="' + guide(a.guia) + '">' + a.n + '</a><small>' +
        t('Pide macOS ', 'Needs macOS ') + a.pide + '</small></li>').join('') + '</ul>';
    el.querySelector('.v-cub').addEventListener('click', (e) => { const b = e.target.closest('.v-cub__b'); if (b) b.classList.toggle('is-on'); });
  };

  // Torres: apps con versión en cada macOS. Vista isométrica (sin perspectiva, para que las alturas se puedan comparar) o plana.
  V.torres = (el) => {
    const max = D.apps.length, n = SYS.map((s, i) => works(i));
    const keys = ['ok', 'doc', 'maybe', 'no', 'none'];
    el.innerHTML = head(t('Catalina es el macOS antiguo con más apps', 'Catalina is the old macOS with the most apps'),
      t('Apps con versión para cada macOS, de las ' + max + ' que seguimos. Casi todas nuestras pruebas son en Catalina.', 'Apps with a version for each macOS, out of the ' + max + ' we track. Nearly all our testing is on Catalina.')) +
      seg(t('Vista', 'View'), ['3D', t('Con detalle', 'Detailed')], 0) +
      '<div class="v-tor"><div class="v-tor__stage"><div class="v-tor__in">' + SYS.map((s, i) => '<div class="v-tor__t' + (i === CAT ? ' is-cat' : '') + '" style="--x:' + (i - 3) + ';--h:' + n[i] * 6 + 'px;--i:' + i + '">' +
        box3('') + '<b class="v-tor__n">' + n[i] + '</b><span class="v-tor__s">' + s.short + '</span></div>').join('') + '<div class="v-tor__floor"></div></div></div></div>' +
      '<div class="v-apil" hidden><div class="v-ley">' + keys.map((k) => '<span><i class="v-c-' + k + '"></i>' + ST[k][1] + '</span>').join('') + '</div>' +
      SYS.map((s) => '<div class="v-apil__r"><span>' + s.name + '</span><div>' + keys.map((k) => {
        const c = D.apps.filter((a) => a.v[s.id].s === k).length;
        return c ? '<i class="v-c-' + k + '" style="flex-grow:' + c + '" data-tip="' + ST[k][1] + ': ' + c + '">' + (c > 3 ? c : '') + '</i>' : '';
      }).join('') + '</div></div>').join('') + '</div>';
    const a = el.querySelector('.v-tor'), b = el.querySelector('.v-apil');
    onSeg(el.querySelector('.v-seg'), (i) => { a.hidden = i === 1; b.hidden = i === 0; });
    spin(el.querySelector('.v-tor__stage'), -24, -28, 40, -60, -6);
    el.querySelector('.v-tor__stage').setAttribute('aria-label', SYS.map((s, i) => s.name + ': ' + n[i]).join(', '));
    tips(b);
  };

  // Tarjetas: el error delante, el arreglo detrás
  V.errores = (el) => {
    el.innerHTML = head(t('Dale la vuelta a tu error', 'Flip your error'), t('Mensajes reales que nos salieron en Catalina. Toca uno y verás la causa y el arreglo.', 'Real messages we got on Catalina. Tap one to see the cause and the fix.')) +
      '<ul class="v-err">' + D.visual.errores.map((e) => {
        const n = ES ? e.n : e.n_en || e.n;
        return '<li><div class="v-err__c"><button type="button" class="v-err__f" aria-expanded="false"><span>' + esc(n) + '</span><code>' + esc(ES ? e.e : e.e_en || e.e) + '</code><small>' + t('Ver el arreglo', 'See the fix') + '</small></button>' +
          '<div class="v-err__k" aria-hidden="true"><p>' + esc(ES ? e.es : e.en) + '</p><b>' + esc(ES ? e.es_a : e.en_a) + '</b><a tabindex="-1" href="' + guide(e.guia) + '">' + t('Abrir la guía', 'Open the guide') + '</a><button type="button" tabindex="-1">' + t('Volver', 'Back') + '</button></div></div></li>';
      }).join('') + '</ul>';
    el.querySelector('.v-err').addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      const c = b.closest('.v-err__c'), on = c.classList.toggle('is-on');
      const f = c.querySelector('.v-err__f'), k = c.querySelector('.v-err__k');
      f.setAttribute('aria-expanded', String(on)); f.tabIndex = on ? -1 : 0;
      k.setAttribute('aria-hidden', String(!on));
      each(k, 'a,button', (x) => { x.tabIndex = on ? 0 : -1; });
      (on ? k.querySelector('a') : f).focus({ preventScroll: true });
    });
  };

  /* ---------- Gráficos ---------- */

  // Mapa: todas las apps por todos los macOS
  V.mapa = (el) => {
    const N0 = 14;
    el.innerHTML = head(t('Todas las apps, de un vistazo', 'Every app at a glance'), t('Toca una casilla para ver la versión exacta.', 'Tap a square to see the exact version.')) +
      '<div class="v-ley">' + Object.keys(ST).map((k) => '<span><i class="v-c-' + k + '">' + ST[k][0] + '</i>' + ST[k][1] + '</span>').join('') + '</div>' +
      '<div class="v-map is-short"><table><thead><tr><th scope="col">App</th>' + SYS.map((s) => '<th scope="col" title="' + s.name + '">' + s.short + '</th>').join('') + '</tr></thead><tbody>' +
      D.apps.map((a, r) => '<tr' + (r >= N0 ? ' class="v-more"' : '') + '><th scope="row">' + logo(a.id) + '<span>' + esc(appName(a).replace(/ \(.*\)$/, '').replace(/ (y|and) Command Line Tools/, '')) + '</span></th>' +
        SYS.map((s) => { const c = a.v[s.id]; return '<td><i class="v-c-' + c.s + '" data-tip="' + esc(appName(a) + ' · ' + s.name + ': ' + ver(c)) + '"><span aria-hidden="true">' + ST[c.s][0] + '</span><span class="v-sr">' + esc(ver(c)) + '</span></i></td>'; }).join('') + '</tr>').join('') +
      '</tbody></table></div><button type="button" class="v-btn">' + t('Ver las ' + D.apps.length + ' apps', 'Show all ' + D.apps.length + ' apps') + '</button>';
    const btn = el.querySelector('.v-btn'), map = el.querySelector('.v-map');
    btn.addEventListener('click', () => {
      const s = map.classList.toggle('is-short');
      btn.textContent = s ? t('Ver las ' + D.apps.length + ' apps', 'Show all ' + D.apps.length + ' apps') : t('Ver menos', 'Show fewer');
    });
    tips(map);
  };

  // Escalera: hasta qué versión llega cada macOS
  V.escalera = (el) => {
    const L = D.visual.escalera;
    let cur = 0;
    el.innerHTML = head(t('Hasta dónde llega cada macOS', 'How far each macOS goes'), t('La última versión que abre en cada sistema.', 'The last version that opens on each system.')) +
      seg('App', L.map((x) => x.n), 0) + '<div class="v-svg"><svg role="img"></svg></div><p class="v-note"></p>';
    const svg = el.querySelector('svg'), note = el.querySelector('.v-note');
    const draw = () => {
      const x = L[cur], W = Math.max(280, svg.parentNode.clientWidth), H = 300, w = W / 7, top = Math.max.apply(null, x.v.concat(x.puente || 0)), low = Math.min.apply(null, x.v);
      const Y = (v) => 236 - (v - low) / (top - low) * 184, X = (i) => i * w;
      const line = x.v.map((v, i) => (i ? 'V' : 'M0 ') + Y(v) + 'H' + X(i + 1)).join('');
      let s = '<path class="v-esc__a" d="' + line + 'V262H0Z"/><path class="v-esc__l" d="' + line + '"/>';
      if (x.puente) {
        const cx = X(CAT) + w / 2;
        s += '<path class="v-esc__p" d="M' + cx + ' ' + (Y(x.v[CAT]) - 8) + 'V' + (Y(x.puente) + 9) + '"/><circle class="v-esc__o" cx="' + cx + '" cy="' + Y(x.puente) + '" r="7"/>' +
          '<text class="is-b" x="' + (cx - 13) + '" y="' + (Y(x.puente) + 5) + '" text-anchor="end">' + x.pre + x.puente + t(' adaptada', ' adapted') + '</text>';
      }
      SYS.forEach((m, i) => {
        s += '<text x="' + (X(i) + w / 2) + '" y="' + (i === CAT && x.puente ? Y(x.v[i]) + 20 : Y(x.v[i]) - 9) + '" text-anchor="middle" class="is-b">' + x.pre + x.v[i] + '</text>' +
          '<text x="' + (X(i) + w / 2) + '" y="284" text-anchor="middle" class="v-esc__x' + (i === CAT ? ' is-b' : '') + '">' + m.short + '</text>';
      });
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('height', H);
      svg.setAttribute('aria-label', x.n + ': ' + SYS.map((m, i) => m.name + ' ' + x.pre + x.v[i]).join(', '));
      svg.innerHTML = s;
      note.textContent = x.puente ? t('El punto es la versión actual, adaptada a Catalina con nuestra guía.', 'The dot is the current version, adapted to Catalina with our guide.')
        : t('El eje empieza en la versión más baja, no en cero.', 'The axis starts at the lowest version, not at zero.');
    };
    onSeg(el.querySelector('.v-seg'), (i) => { cur = i; draw(); });
    draw();
    let last = 0;
    addEventListener('resize', () => { if (svg.parentNode.clientWidth !== last) { last = svg.parentNode.clientWidth; draw(); } });
  };

  // Tiempo: minutos que tarda en montarse cada app
  V.tiempo = (el) => {
    const L = D.visual.actuales.slice().sort((a, b) => a.min - b.min), m = L[L.length - 1].min;
    el.innerHTML = head(t('Entre ' + L[0].min + ' y ' + m + ' minutos por app', L[0].min + ' to ' + m + ' minutes per app'),
      t('Lo que tarda el script en montarla en un MacBook Pro de 2013, sin contar la descarga de las herramientas de Apple. Minutos aproximados.', "How long the script takes on a 2013 MacBook Pro, not counting Apple's tools download. Approximate minutes.")) +
      '<ul class="v-bar">' + L.map((a) => '<li data-tip="' + esc(a.n + ': ' + a.min + ' min · ' + a.gb + t(' GB libres', ' GB free')) + '">' + logo(a.logo) + '<span>' + a.n + '</span><div><i style="width:' + a.min / m * 100 + '%"></i><b>' + a.min + '</b></div></li>').join('') + '</ul>';
    tips(el);
  };

  // Fechas: cuándo deja cada app un sistema
  V.fechas = (el) => {
    const F = D.visual.fechas, now = new Date(), key = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    const M = t('ene feb mar abr may jun jul ago sep oct nov dic', 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ');
    const next = F.findIndex((f) => f.f >= key);
    const item = (f, i) => '<li class="' + (f.f < key ? 'is-past' : 'is-next') + '">' + logo(f.logo) + '<time datetime="' + f.f + '">' + M[+f.f.slice(5) - 1] + ' ' + f.f.slice(0, 4) + '</time><b>' + (ES ? f.es : f.en) + '</b><small>' + (ES ? f.es_s : f.en_s) + '</small></li>';
    el.innerHTML = head(t('Lo que ya se fue y lo que viene', "What's gone and what's next"), t('Cuándo deja cada app un sistema antiguo. Desliza para ver más.', 'When each app drops an old system. Swipe to see more.')) +
      '<ol class="v-fec" tabindex="0">' + F.map((f, i) => (i === next ? '<li class="is-now"><span>' + t('Hoy', 'Today') + '</span></li>' : '') + item(f, i)).join('') + '</ol>';
    const ol = el.querySelector('ol'), hoy = el.querySelector('.is-now');
    if (hoy) ol.scrollLeft = hoy.offsetLeft - ol.offsetLeft - ol.clientWidth / 2;
  };

  /* ---------- Comparativas ---------- */

  // Lo que pide la app oficial y dónde funciona con la guía
  V.requisitos = (el) => {
    const L = D.visual.actuales.slice().sort((a, b) => b.pide - a.pide), X = { 11: 1, 12: 2, 13: 3 };
    el.innerHTML = head(t('Piden macOS 12 o 13. Aquí van en Catalina.', 'They need macOS 12 or 13. Here they run on Catalina.'),
      t('A la derecha, lo que exige la app oficial. A la izquierda, dónde la hemos probado.', 'On the right, what the official app requires. On the left, where we tested it.')) +
      '<div class="v-req"><div class="v-req__x"><span></span><div>' + ['10.15', '11', '12', '13'].map((s, i) => '<b style="left:' + i / 3 * 100 + '%">' + s + '</b>').join('') + '</div></div>' +
      L.map((a) => '<div class="v-req__r" data-tip="' + esc(a.n + ' ' + a.v + t(': pide macOS ', ': needs macOS ') + a.pide + t(', probada en 10.15', ', tested on 10.15')) + '"><span>' + logo(a.logo) + a.n + '</span><div><i style="width:' + X[a.pide] / 3 * 100 + '%"></i><em class="is-us"></em><em style="left:' + X[a.pide] / 3 * 100 + '%"></em></div></div>').join('') +
      '</div><div class="v-ley"><span><i class="v-dot v-dot--us"></i>' + t('Probada con nuestra guía', 'Tested with our guide') + '</span><span><i class="v-dot"></i>' + t('Lo que pide la oficial', 'What the official app needs') + '</span></div>';
    tips(el);
  };

  // Dos sistemas, cara a cara
  V.duelo = (el) => {
    const opt = (k) => SYS.map((s, i) => '<option value="' + i + '"' + (i === k ? ' selected' : '') + '>' + s.name + ' ' + s.short + '</option>').join('');
    const TOP = ['chrome', 'firefox', 'spotify', 'vscode', 'claude-code', 'claude-desktop', 'office', 'discord', 'github', 'zoom'];
    el.innerHTML = head(t('Dos macOS, cara a cara', 'Two macOS versions, side by side'), t('Qué versión de cada app tiene uno y otro.', 'Which version of each app one and the other get.')) +
      '<div class="v-due"><div class="v-due__h"><label><span class="v-sr">' + t('Primer macOS', 'First macOS') + '</span><select>' + opt(3) + '</select></label><span aria-hidden="true">vs</span><label><span class="v-sr">' + t('Segundo macOS', 'Second macOS') + '</span><select>' + opt(CAT) + '</select></label></div><div class="v-due__b"></div></div>';
    const S = el.querySelectorAll('select'), b = el.querySelector('.v-due__b');
    const go = () => {
      const p = [+S[0].value, +S[1].value], w = p.map(works), W = Math.max(w[0], w[1]);
      b.innerHTML = '<div class="v-due__t"><b>' + w[0] + '</b><span>' + t('apps con versión', 'apps with a version') + '</span><b>' + w[1] + '</b><i><u style="width:' + w[0] / W * 100 + '%"></u></i><i><u style="width:' + w[1] / W * 100 + '%"></u></i></div>' +
        TOP.map((id) => {
          const a = D.apps.filter((x) => x.id === id)[0], c = p.map((i) => a.v[SYS[i].id]);
          const cell = (k) => '<span class="v-due__c"><i class="v-c-' + c[k].s + '">' + ST[c[k].s][0] + '</i><span class="v-sr">' + ST[c[k].s][1] + ': </span>' + esc(ver(c[k])) + '</span>';
          return '<div class="v-due__r">' + cell(0) + '<strong>' + logo(id) + esc(appName(a).replace(/ \(.*\)$/, '')) + '</strong>' + cell(1) + '</div>';
        }).join('');
    };
    each(el, 'select', (s) => s.addEventListener('change', go));
    go();
  };

  // Antes y después: la misma orden, sin y con el puente
  V.cortina = (el) => {
    const win = (cls, title, body) => '<div class="v-cor__w ' + cls + '"><div class="v-cor__h"><span>MacBook Pro 2013 · macOS 10.15.7</span><b>' + title + '</b></div>' + body + '</div>';
    el.innerHTML = head(t('La misma orden, antes y después', 'The same command, before and after'), t('Mueve la barra. Es la salida real de la Terminal en Catalina.', 'Drag the handle. This is real Terminal output on Catalina.')) +
      '<div class="v-cor">' +
      win('is-after', t('Después', 'After'), '<p class="c">claude --version</p><p class="g">2.1.355 (Claude Code)</p><p class="d">' + t('# el mismo programa, con tres dylibs puente', '# the same program, with three bridge dylibs') + '</p>') +
      win('is-before', t('Antes', 'Before'), '<p class="c">claude --version</p><p class="r">dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…</p><p class="d">Referenced from: …/claude (which was built for Mac OS X 13.0)</p><p class="d">Expected in: /usr/lib/libc++.1.dylib</p>') +
      '<span class="v-cor__k" aria-hidden="true"></span><input type="range" min="0" max="100" value="55" aria-label="' + t('Antes y después', 'Before and after') + '"></div>';
    const c = el.querySelector('.v-cor'), r = el.querySelector('input');
    const go = () => c.style.setProperty('--c', r.value + '%');
    r.addEventListener('input', go); go();
  };

  // Cada pieza se construye al acercarse a la pantalla
  const build = (el) => { if (V[el.dataset.visual] && !el.dataset.on) { el.dataset.on = '1'; el.classList.add('v'); V[el.dataset.visual](el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in'))); } };
  const all = [].slice.call(document.querySelectorAll('[data-visual]'));
  if (!('IntersectionObserver' in window)) { all.forEach(build); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); build(e.target); } }), { rootMargin: '250px' });
  all.forEach((el) => io.observe(el));
})();
