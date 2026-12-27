// «Qué funciona en tu Mac»: convierte la lista de sistemas de mac-antiguo/que-funciona/ en un selector.
// Sin JavaScript se ven todas las tablas (así las leen Google y las IA); con él, solo la del macOS elegido.
(function () {
  var nav = document.querySelector('nav.finder');
  if (!nav) return;
  var es = (document.documentElement.lang || '').indexOf('es') === 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cada enlace del menú apunta al título de su sistema: agrupa título + tabla + nota en una sección.
  var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
  var systems = [];
  links.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var h = document.getElementById(id);
    if (!h) return;
    var sec = document.createElement('section');
    sec.className = 'finder__sys';
    sec.setAttribute('aria-labelledby', id);
    h.parentNode.insertBefore(sec, h);
    var el = h;
    while (el && !(el !== h && /^H[12]$/.test(el.tagName))) {
      var next = el.nextElementSibling;
      sec.appendChild(el);
      el = next;
    }
    var label = a.textContent.trim();
    systems.push({ id: id, label: label, sec: sec, ver: label.split(' ')[0] });
  });
  if (!systems.length) return;

  // Estado de cada fila: color de la etiqueta y recuento para el resumen.
  systems.forEach(function (s) {
    var n = { ok: 0, doc: 0, maybe: 0, no: 0, none: 0 };
    s.sec.querySelectorAll('tbody tr').forEach(function (tr) {
      var td = tr.lastElementChild;
      // el icono de estado: «e e--ok» (los pone _layouts/guide.html)
      var icono = td.querySelector('.e');
      var k = icono ? icono.className.replace('e e--', '') : 'none';
      n[k]++;
      tr.className = 'is-' + k;
      td.innerHTML = '<span class="pill pill--' + k + '">' + td.innerHTML + '</span>';
    });
    // Las apps sin datos, al final
    var cuerpo = s.sec.querySelector('tbody');
    [].slice.call(cuerpo.querySelectorAll('.is-none')).forEach(function (tr) { cuerpo.appendChild(tr); });
    var works = n.ok + n.doc;
    var p = document.createElement('p');
    p.className = 'finder__sum';
    p.innerHTML = es
      ? '<strong>' + works + ' de ' + (works + n.maybe + n.no + n.none) + '</strong> apps tienen una versión que funciona' + (n.ok ? ' (' + n.ok + ' probadas en un Mac real)' : '') + (n.maybe ? ' · ' + n.maybe + ' sin probar' : '') + (n.no ? ' · ' + n.no + ' no funcionan' : '') + '.'
      : '<strong>' + works + ' of ' + (works + n.maybe + n.no + n.none) + '</strong> apps have a version that runs' + (n.ok ? ' (' + n.ok + ' tested on a real Mac)' : '') + (n.maybe ? ' · ' + n.maybe + ' untested' : '') + (n.no ? ' · ' + n.no + " don't work" : '') + '.';
    var h = s.sec.firstElementChild;
    h.parentNode.insertBefore(p, h.nextSibling);
  });

  // El selector: un botón por sistema y «Todos».
  var bar = document.createElement('div');
  bar.className = 'finder__bar';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', es ? 'Elige tu macOS' : 'Pick your macOS');
  var btns = [];
  function addBtn(id, ver, name) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'finder__btn';
    b.dataset.id = id;
    b.innerHTML = '<span class="finder__ver">' + ver + '</span><span class="finder__name">' + name + '</span>';
    b.addEventListener('click', function () { pick(id, true); });
    bar.appendChild(b);
    btns.push(b);
  }
  systems.forEach(function (s) { addBtn(s.id, s.ver, s.label.slice(s.ver.length + 1)); });
  addBtn('todos', es ? 'Todos' : 'All', es ? 'los sistemas' : 'systems');

  var hint = document.createElement('p');
  hint.className = 'finder__hint';
  hint.setAttribute('aria-live', 'polite');

  // Filtro por nombre: esconde las filas que no coinciden en todas las tablas
  function plano(s) { s = s.toLowerCase(); return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; }
  var campo = document.createElement('input');
  campo.type = 'search';
  campo.className = 'finder__campo';
  campo.placeholder = es ? 'Escribe el nombre de una app' : 'Type the name of an app';
  campo.setAttribute('aria-label', campo.placeholder);
  campo.setAttribute('autocomplete', 'off');
  campo.setAttribute('spellcheck', 'false');
  var nada = document.createElement('p');
  nada.className = 'finder__nada';
  nada.setAttribute('role', 'status');
  campo.addEventListener('input', function () {
    var q = plano(campo.value.trim()), hay = 0;
    systems.forEach(function (s) {
      s.sec.querySelectorAll('tbody tr').forEach(function (tr) {
        tr.hidden = !!q && plano(tr.firstElementChild.textContent).indexOf(q) < 0;
        if (!tr.hidden) hay++;
      });
      s.sec.classList.toggle('is-filtrada', !!q);
    });
    nada.textContent = hay ? '' : (es ? 'No tenemos ninguna app con ese nombre.' : "We don't have an app with that name.");
  });

  nav.innerHTML = '';
  nav.appendChild(bar);
  nav.appendChild(hint);
  nav.classList.add('is-on');

  function pick(id, user) {
    var all = id === 'todos';
    systems.forEach(function (s) {
      var show = all || s.id === id;
      s.sec.hidden = !show;
      if (show && !all && !reduce) {
        s.sec.classList.remove('is-in');
        void s.sec.offsetWidth;
        s.sec.classList.add('is-in');
      }
    });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
    if (user) {
      hint.textContent = '';
      if (history.replaceState) history.replaceState(null, '', all ? location.pathname : '#' + id);
    }
  }

  // Sistema inicial: el del enlace (#macos-1014-mojave) o el que dice el navegador.
  var start = location.hash.slice(1);
  var found = systems.some(function (s) { return s.id === start; });
  if (!found) {
    start = null;
    var m = navigator.userAgent.match(/Mac OS X (\d+)[._](\d+)/);
    if (m && m[1] === '10') {
      var minor = +m[2];
      var guess = { 11: 0, 12: 1, 13: 2, 14: 3, 15: 4 }[minor];
      if (guess !== undefined) {
        start = systems[guess].id;
        // Safari, Chrome y Firefox dicen «10.15» también en macOS 11 o posterior: avisarlo.
        hint.textContent = minor === 15
          ? (es ? 'Tu navegador dice macOS 10.15 (o posterior). Si tu Mac tiene Big Sur, Monterey o Ventura, elígelo arriba.' : 'Your browser reports macOS 10.15 (or later). If your Mac runs Big Sur, Monterey or Ventura, pick it above.')
          : (es ? 'Hemos elegido tu sistema según tu navegador: ' + systems[guess].label + '.' : 'We picked your system from your browser: ' + systems[guess].label + '.');
      }
    }
  }
  if (!start) {
    // sin pistas (un móvil, un PC): Catalina, la que está probada
    start = systems[4].id;
    hint.textContent = es ? 'Te enseñamos Catalina. Si tienes otro, elígelo arriba.' : 'Showing Catalina. If you have another one, pick it above.';
  }
  systems[0].sec.parentNode.insertBefore(campo, systems[0].sec);
  systems[0].sec.parentNode.insertBefore(nada, systems[0].sec);
  pick(start, false);
  if (found) {
    var top = nav.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo(0, Math.max(0, top));
  }
})();
