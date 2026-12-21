// Botón «Copiar» en cada bloque de comandos de las guías (las portadas ya lo tienen en site.js).
// Se mide en track.js como clic en la zona "copiar".
(function () {
  var es = (document.documentElement.lang || '').indexOf('es') === 0;
  var txt = es ? 'Copiar' : 'Copy', done = es ? 'Copiado' : 'Copied';
  Array.prototype.forEach.call(document.querySelectorAll('.doc pre'), function (pre) {
    var code = pre.querySelector('code') || pre;
    if (!code.textContent.trim()) return;
    var wrap = document.createElement('div');
    wrap.className = 'copywrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = txt;
    b.addEventListener('click', function () {
      var t = code.textContent.replace(/\n$/, '');
      var ok = function () { b.textContent = done; setTimeout(function () { b.textContent = txt; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {});
      else {
        var r = document.createRange(); r.selectNodeContents(code);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
        try { document.execCommand('copy'); ok(); } catch (e) {}
        s.removeAllRanges();
      }
    });
    wrap.appendChild(b);
  });
})();
