// Las piezas visuales que se mueven: el esquema del puente (.esq), «Elige tu macOS» (.luz) y la línea de fechas (.linea). El HTML está en _includes/piezas y se lee sin JavaScript; aquí solo se mueve. Sin librerías ni sintaxis
// nueva (?. ??): también funciona en los navegadores de los macOS antiguos.
(function () {
  const ES = (document.documentElement.lang || '').indexOf('es') === 0, t = (es, en) => (ES ? es : en);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el) => Array.prototype.slice.call((el || document).querySelectorAll(s));
  const near = (el, margin, cb) => {
    if (!('IntersectionObserver' in window)) return cb();
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); cb(); } }, { rootMargin: margin });
    io.observe(el);
  };

  /* ---- El puente: al tocar una app, su logo recorre el esquema. La primera vez va solo, al llegar a la vista ---- */
  $('.esq').forEach((el) => {
    const botones = $('.esq__logos button', el), fotos = $('.esq__fle img, .esq__lap img', el), flechas = $('.esq__fle i', el), tareas = $('.esq__caja li', el);
    let relojes = [];
    const luego = (ms, cb) => relojes.push(setTimeout(cb, ms));
    const viaja = () => {
      relojes.forEach(clearTimeout); relojes = [];
      if (reduce) return;
      flechas.concat(tareas).forEach((n) => n.classList.remove('va', 'on'));
      el.classList.remove('abre'); el.classList.add('viaja');
      void el.offsetWidth;                       // reinicia la animación si se toca otra app a medio viaje
      flechas[0].classList.add('va');
      tareas.forEach((n, i) => luego(620 + i * 260, () => n.classList.add('on')));
      luego(1330, () => flechas[1].classList.add('va'));
      luego(1950, () => el.classList.add('abre'));
    };
    flechas.forEach((f) => f.addEventListener('animationend', () => f.classList.remove('va')));
    botones.forEach((b) => b.addEventListener('click', () => {
      botones.forEach((o) => o.setAttribute('aria-pressed', o === b));
      el.querySelector('.esq__app').textContent = b.getAttribute('aria-label');
      ['pide', 'abre', 'paso'].forEach((d) => { el.querySelector('.esq__' + d).textContent = b.getAttribute('data-' + d); });
      fotos.forEach((f) => { f.src = b.querySelector('img').src; });
      viaja();
    }));
    near(el.querySelector('.esq__cajas'), '-30% 0px', viaja);
  });

  /* ---- Elige tu macOS: el portátil es una foto quieta y su pantalla, un lienzo pintado encima ---- */
  const SIN_LOGO = { displaylink: 1, handbrake: 1 }, LOGO = { 'chatgpt-gemini': 'chatgpt', 'claude-desktop': 'claude' };
  // Esquinas de la pantalla en poster-liso.png (0..1)
  const ESQUINAS = [[.37596, .14921], [.81758, .19575], [.77873, .5352], [.34232, .46614]];

  // matriz que lleva un rectángulo w×h a cuatro puntos
  function perspectiva(w, h, p) {
    const dx1 = p[1][0] - p[2][0], dx2 = p[3][0] - p[2][0], dx3 = p[0][0] - p[1][0] + p[2][0] - p[3][0];
    const dy1 = p[1][1] - p[2][1], dy2 = p[3][1] - p[2][1], dy3 = p[0][1] - p[1][1] + p[2][1] - p[3][1];
    const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, k = (dx1 * dy3 - dx3 * dy1) / den;
    const m = [(p[1][0] - p[0][0] + g * p[1][0]) / w, (p[1][1] - p[0][1] + g * p[1][1]) / w, 0, g / w,
      (p[3][0] - p[0][0] + k * p[3][0]) / h, (p[3][1] - p[0][1] + k * p[3][1]) / h, 0, k / h, 0, 0, 1, 0, p[0][0], p[0][1], 0, 1];
    return 'matrix3d(' + m.map((x) => x.toFixed(8)).join() + ')';
  }

  $('.luz').forEach((el) => {
    const mac = el.querySelector('.luz__mac'), botones = $('.luz__ops button', el);
    const apps = mac.getAttribute('data-apps').split(';').map((s) => { const p = s.split(':'); return { id: p[0], v: p[1].split(',') }; });
    const vistas = apps.filter((a) => !SIN_LOGO[a.id]), imgs = [], on = vistas.map(() => 0);
    const c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = 1024; c.height = 640; c.className = 'luz__pant';
    let elegido = 4, nombre = 'catalina', raf = 0, desde = 0;
    const hay = (a) => a.v[elegido] === 'ok' || a.v[elegido] === 'do';

    // cada logo, una vez encendido y otra apagado
    // la cuadrícula se ajusta sola cuando se añade una app
    const COL = Math.ceil(Math.sqrt(vistas.length * 1.6)), FIL = Math.ceil(vistas.length / COL), DX = 944 / COL, DY = 495 / FIL;
    const S = Math.min(68, DX * .7, DY * .7), dibujo = (img, apagado) => {
      const k = document.createElement('canvas'), y = k.getContext('2d');
      k.width = k.height = S * 2; y.drawImage(img, 0, 0, S * 2, S * 2);
      if (apagado) { y.globalCompositeOperation = 'source-atop'; y.fillStyle = 'rgba(44,44,47,.9)'; y.fillRect(0, 0, S * 2, S * 2); }
      return k;
    };
    const pinta = () => {
      const g = x.createRadialGradient(512, 230, 40, 512, 320, 720);
      g.addColorStop(0, '#26262a'); g.addColorStop(1, '#101011');
      x.fillStyle = g; x.fillRect(0, 0, 1024, 640);
      // /catalina_ con las formas del logo
      x.fillStyle = '#f5f5f7';
      x.beginPath(); x.moveTo(52, 82); x.lineTo(61, 82); x.lineTo(73, 46); x.lineTo(64, 46); x.closePath(); x.fill();
      x.font = '700 46px -apple-system, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
      x.fillText(nombre, 74, 82);
      x.fillStyle = '#2ea36a'; x.fillRect(74 + x.measureText(nombre).width + 3, 75, 24, 7);
      const n = apps.filter(hay).length;
      x.fillStyle = '#a1a1a6'; x.font = '500 26px ui-monospace, "SF Mono", Menlo, Consolas, monospace'; x.textAlign = 'right';
      x.fillText(n + '/' + apps.length, 972, 80);
      vistas.forEach((a, i) => {
        if (!imgs[i]) return;
        const cx = 512 + (i % COL - (COL - 1) / 2) * DX, cy = 116 + (Math.floor(i / COL) + .5) * DY, k = on[i], s = S * (.9 + .1 * k);
        if (k < 1) { x.globalAlpha = 1 - k; x.drawImage(imgs[i][1], cx - s / 2, cy - s / 2, s, s); }
        if (k > 0) { x.globalAlpha = k; x.drawImage(imgs[i][0], cx - s / 2, cy - s / 2, s, s); }
        x.globalAlpha = 1;
      });
    };
    const paso = (ahora) => {
      raf = 0;
      let quedan = false, orden = 0;
      vistas.forEach((a, i) => {
        const meta = hay(a) ? 1 : 0;
        if (on[i] === meta) return;
        // se apagan todos a la vez y se encienden uno detrás de otro
        const espera = meta ? 120 + orden++ * 34 : 0;
        if (reduce) on[i] = meta;
        else if (ahora - desde > espera) on[i] = meta ? Math.min(1, on[i] + .14) : Math.max(0, on[i] - .14);
        if (on[i] !== meta) quedan = true;
      });
      pinta();
      if (quedan) raf = requestAnimationFrame(paso);
    };
    const elige = (i) => {
      elegido = i;
      const b = botones[i], n = { ok: 0, do: 0, ma: 0, no: 0 };
      botones.forEach((o, k) => o.setAttribute('aria-pressed', k === i));
      apps.forEach((a) => { n[a.v[i]]++; });                 // «none» se queda en «no»: sin versión
      const largo = b.textContent.replace(b.querySelector('small').textContent, '').trim();
      nombre = largo.toLowerCase();
      el.querySelector('.luz__sis span').textContent = nombre;
      el.querySelector('.luz__n strong').textContent = n.ok + n.do;
      el.querySelector('.luz__n span').textContent = t('de ' + apps.length + ' apps tienen versión para ', 'of ' + apps.length + ' apps have a version for ') + largo;
      el.querySelector('.luz__d').textContent = [n.ok && n.ok + t(' probadas en un Mac real', ' tested on a real Mac'),
        n.do && n.do + t(' según el fabricante', ' per the vendor'), n.ma && n.ma + t(' sin probar', ' untested')].filter(Boolean).join(' · ');
      desde = performance.now();
      if (!raf && imgs.length) raf = requestAnimationFrame(paso);
    };
    botones.forEach((b, i) => b.addEventListener('click', () => elige(i)));
    elige(elegido);

    const coloca = () => {
      const w = mac.clientWidth, h = mac.clientHeight;
      c.style.transform = perspectiva(1024, 640, ESQUINAS.map((p) => [p[0] * w, p[1] * h]));
    };
    near(mac, '500px', () => {
      mac.appendChild(c); coloca(); pinta();
      addEventListener('resize', coloca);
      let faltan = vistas.length;
      const lista = () => { if (--faltan === 0) near(mac, '-20% 0px', () => { desde = performance.now(); if (!raf) raf = requestAnimationFrame(paso); }); else if (!raf) raf = requestAnimationFrame(() => { raf = 0; pinta(); }); };
      vistas.forEach((a, i) => {
        const img = new Image();
        img.onload = () => { imgs[i] = [dibujo(img), dibujo(img, true)]; lista(); };
        img.onerror = lista;
        img.src = '/assets/models/logos/' + (LOGO[a.id] || a.id) + '.svg';
      });
    });
  });

  /* ---- Línea de fechas ---- */
  $('.linea').forEach((el) => {
    const ol = el.querySelector('ol'), filas = $('li', ol), hoy = new Date();
    const dos = (n) => ('0' + n).slice(-2), mes = hoy.getFullYear() + '-' + dos(hoy.getMonth() + 1), dia = mes + '-' + dos(hoy.getDate());
    const M = 86400000, cero = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const falta = (f) => {
      const p = f.split('-'), d = Math.round((new Date(+p[0], p[1] - 1, +p[2] || 1) - cero) / M);
      if (p.length === 2 && f === mes) return t('este mes', 'this month');
      if (d === 0) return t('hoy', 'today');
      if (d === 1) return t('mañana', 'tomorrow');
      if (d < 61) return t('en ' + d + ' días', 'in ' + d + ' days');
      const m = (p[0] - hoy.getFullYear()) * 12 + (p[1] - 1 - hoy.getMonth());
      return m < 24 ? t('en ' + m + ' meses', 'in ' + m + ' months') : t('en ' + Math.floor(m / 12) + ' años', 'in ' + Math.floor(m / 12) + ' years');
    };
    let ancla = null;
    filas.forEach((li) => {
      const f = li.getAttribute('data-f'), va = f.length === 7 ? f >= mes : f >= dia;
      li.className = va ? 'falta' : 'ya';
      if (va && !ancla) ancla = li;
      if (va) li.querySelector('.linea__q').textContent = falta(f);
    });
    const marca = document.createElement('li');
    marca.className = 'linea__hoy';
    marca.innerHTML = '<time datetime="' + dia + '">' + hoy.getDate() + ' ' + t('ene feb mar abr may jun jul ago sep oct nov dic', 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')[hoy.getMonth()] + '</time><div><strong>' + t('hoy', 'today') + '</strong><p></p></div>';
    ol.insertBefore(marca, ancla);
    const anyos = () => {                       // el año, solo en la primera tarjeta visible de cada uno
      let a = '';
      filas.forEach((li) => {
        const y = li.getAttribute('data-f').slice(0, 4);
        if (li.hidden || y === a) li.removeAttribute('data-a'); else { li.setAttribute('data-a', y); a = y; }
      });
      const n = filas.filter((li) => !li.hidden && li.className === 'falta').length;
      marca.querySelector('p').textContent = n ? t(n === 1 ? 'Queda 1 por venir' : 'Quedan ' + n + ' por venir', n + ' still to come') : t('Nada anunciado', 'Nothing announced');
    };
    const centra = (suave) => {
      const x = marca.offsetLeft - (ol.clientWidth < 600 ? 24 : ol.clientWidth * .42);
      if (suave && ol.scrollTo && !reduce && 'scrollBehavior' in ol.style) ol.scrollTo({ left: x, behavior: 'smooth' }); else ol.scrollLeft = x;
    };
    $('.linea__filtros button', el).forEach((b, i, todos) => b.addEventListener('click', () => {
      const s = b.getAttribute('data-s');
      todos.forEach((o) => o.setAttribute('aria-pressed', o === b));
      filas.forEach((li) => { li.hidden = !!s && (' ' + li.getAttribute('data-s') + ' ').indexOf(' ' + s + ' ') < 0; });
      anyos(); centra();
    }));
    $('.linea__nav button', el).forEach((b) => b.addEventListener('click', () => {
      const d = +b.getAttribute('data-ir');
      if (!d) return centra(true);
      const paso = d * Math.max(224, ol.clientWidth * .6);
      if (ol.scrollBy && 'scrollBehavior' in ol.style) ol.scrollBy({ left: paso, behavior: reduce ? 'auto' : 'smooth' }); else ol.scrollLeft += paso;
    }));
    // La tira ocupa la ventana entera. 100vw no sirve: cuenta también la barra de scroll.
    const ancho = () => el.style.setProperty('--ancho', document.documentElement.clientWidth + 'px');
    addEventListener('resize', ancho);
    // Con el trackpad, un gesto de lado siempre baja unos píxeles: se queda en la tira y la página no se mueve.
    // El eje solo cambia si el gesto va claramente hacia el otro lado, así que en vertical se sigue bajando con normalidad.
    let lado = false, ultimo = 0;
    ol.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;                    // zoom
      const dx = Math.abs(e.deltaX), dy = Math.abs(e.deltaY);
      if (e.timeStamp - ultimo > 180) lado = dx > dy;
      else if (lado ? dy > 2 * dx && dy > 3 : dx > 2 * dy && dx > 3) lado = !lado;
      ultimo = e.timeStamp;
      if (!lado) return;
      e.preventDefault(); e.stopPropagation();  // tampoco lo ve el scroll suave de la portada
      ol.scrollLeft += e.deltaX * (e.deltaMode === 1 ? 16 : 1);
    }, { passive: false });
    anyos();
    // Se mide al acercarse: hacerlo al abrir la página obligaba a colocarla entera antes de tiempo
    near(el, '1500px', () => { ancho(); centra(); if (document.readyState !== 'complete') addEventListener('load', () => { ancho(); centra(); }); });
  });
})();
