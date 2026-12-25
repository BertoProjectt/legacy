// «?» junto a una palabra técnica: al pulsarlo (o pasar el ratón) sale una tarjeta con lo que significa.
// Las palabras están en _data/glosario.yml; _layouts/guide.html manda solo las que salen en esa página.
(function () {
  var datos = document.getElementById('glosario'), doc = document.querySelector('.doc');
  if (!datos || !doc || !document.createTreeWalker) return;
  var es = (document.documentElement.lang || '').slice(0, 2) === 'es';
  var terms = JSON.parse(datos.textContent), card = null, now = null, timer = 0;

  function button(t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'duda';
    b.setAttribute('aria-label', (es ? 'Qué es ' : 'What is ') + t.t);
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function (e) { e.preventDefault(); if (now === b && card.fijo) hide(); else show(b, t, true); });
    b.addEventListener('mouseenter', function () { clearTimeout(timer); if (now !== b) timer = setTimeout(function () { show(b, t, false); }, 120); });
    b.addEventListener('mouseleave', function () { clearTimeout(timer); if (card && !card.fijo) timer = setTimeout(hide, 200); });
    return b;
  }
  function hide() {
    clearTimeout(timer);
    if (!card) return;
    card.remove(); card = null;
    now.setAttribute('aria-expanded', 'false');
    now.removeAttribute('aria-describedby');
    now = null;
  }
  function show(b, t, fijo) {
    hide();
    card = document.createElement('div');
    card.className = 'duda__card';
    card.id = 'duda-card';
    card.setAttribute('role', 'tooltip');
    card.fijo = fijo;
    var s = document.createElement('strong'), p = document.createElement('p');
    s.textContent = t.t; p.textContent = t.d;
    card.appendChild(s); card.appendChild(p);
    card.addEventListener('mouseenter', function () { clearTimeout(timer); });
    card.addEventListener('mouseleave', function () { if (card && !card.fijo) timer = setTimeout(hide, 200); });
    document.body.appendChild(card);
    now = b;
    b.setAttribute('aria-expanded', 'true');
    b.setAttribute('aria-describedby', 'duda-card');
    // Debajo del «?», o encima si no cabe; nunca se sale por los lados
    var r = b.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, ancho = document.documentElement.clientWidth;
    var x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, ancho - w - 12));
    var arriba = r.bottom + h + 20 > window.innerHeight && r.top > h + 80;
    card.style.left = x + 'px';
    card.style.top = (arriba ? r.top - h - 8 : r.bottom + 8) + window.pageYOffset + 'px';
    card.style.transformOrigin = (r.left + r.width / 2 - x) + 'px ' + (arriba ? '100%' : '0');
    card.classList.add('is-on');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  document.addEventListener('click', function (e) {
    if (card && !card.contains(e.target) && !(e.target.closest && e.target.closest('.duda'))) hide();
  });

  // Dónde va cada «?»: en la primera vez que sale la palabra y, si fue en un título, también en la primera tabla.
  function place(t) {
    var walk = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT, null), n, sitio = [], titulo = false;
    while ((n = walk.nextNode())) {
      var i = n.nodeValue.indexOf(t.b);
      if (i < 0) continue;
      var p = n.parentElement;
      if (p.closest('a, td, code, pre, summary, button, script, nav, aside, details:not(.faq__item), .fin, .more, h1')) continue;
      if (/\w/.test(n.nodeValue.charAt(i + t.b.length)) || (i && /[\w-]/.test(n.nodeValue.charAt(i - 1)))) continue;
      var h = p.closest('h2, h3, h4');
      if (titulo && !p.closest('th')) continue;
      sitio.push([n, i + t.b.length]);
      if (!h) break;
      titulo = true;
    }
    sitio.slice(0, 2).forEach(function (s) {
      var node = s[0], fin = s[1];
      // «OpenCore Legacy Patcher» entero, y el «?» detrás de la interrogación del título
      var resto = node.nodeValue.slice(fin).match(/^( Legacy Patcher)?\??/);
      node.splitText(fin + (resto ? resto[0].length : 0));
      node.parentNode.insertBefore(button(t), node.nextSibling);
    });
  }
  terms.forEach(place);
})();
