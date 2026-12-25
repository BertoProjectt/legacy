// La línea de fechas (.linea) de «Mac antiguo» y «Windows antiguo». El HTML está en _includes/piezas/fechas.html y se lee sin JavaScript; aquí solo se mueve. Sin librerías ni sintaxis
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
