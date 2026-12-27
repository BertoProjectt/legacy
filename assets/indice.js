// «En esta página»: marca en el índice de la derecha el apartado que se está leyendo.
(function () {
  var box = document.querySelector('.indice details');
  if (!box || !window.matchMedia) return;
  var wide = matchMedia('(min-width: 1180px)');
  function fit() { box.open = wide.matches; }
  if (wide.addEventListener) wide.addEventListener('change', fit); else if (wide.addListener) wide.addListener(fit);
  var links = [].slice.call(box.querySelectorAll('a'));
  links.forEach(function (a) { a.addEventListener('click', function () { if (!wide.matches) box.open = false; }); });
  if (!('IntersectionObserver' in window)) return;
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); });
  var wait = false;
  function mark() {
    wait = false;
    var cur = -1;
    heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < innerHeight * .35) cur = i; });
    links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', function () { if (!wait && wide.matches) { wait = true; requestAnimationFrame(mark); } }, { passive: true });
  if (wide.matches) { wait = true; requestAnimationFrame(mark); }
})();
