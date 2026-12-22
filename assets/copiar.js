// Botón «Copiar» en cada bloque de comandos de las guías (las portadas ya lo tienen en site.js).
// Se mide en track.js como clic en la zona "copiar".
// Enlaces a scripts .sh: el navegador los descargaba sin decir qué hacer después (en las estadísticas
// había gente que los pulsaba varias veces). Ahora, al pulsarlos, aparece debajo cómo ejecutarlos en Terminal.
(function () {
  var es = (document.documentElement.lang || '').indexOf('es') === 0;
  var txt = es ? 'Copiar' : 'Copy', done = es ? 'Copiado' : 'Copied';

  function addCopy(pre) {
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
  }

  Array.prototype.forEach.call(document.querySelectorAll('.doc pre'), addCopy);

  // Scripts que funcionan solos (sin el resto del repositorio): basta con descargarlos y ejecutarlos.
  // Los demás leen archivos de su carpeta, así que hay que clonar el repositorio.
  var solos = {
    'mac-antiguo/spotify/instalar-spotify.sh': 1,
    'macos-catalina/codex/instalar-codex-catalina.sh': 1,
    'macos-catalina/control-desde-movil/claude-despierto.sh': 1,
    'macos-catalina/github/icono-github-desktop.sh': 1,
    'macos-catalina/spotify/instalar-spotify-catalina.sh': 1,
    'macos-catalina/spotify/quitar-aviso-sistema-spotify.sh': 1,
    'macos-catalina/tapa-cerrada/claude-tapa.sh': 1,
    'macos-catalina/uv-python-graphify/auto.sh': 1
  };
  var repo = 'BertoProjectt/legacy';

  Array.prototype.forEach.call(document.querySelectorAll('.doc a[href$=".sh"]'), function (a) {
    if (a.host !== location.host) return;
    a.addEventListener('click', function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      var block = a.closest('p, li, td, blockquote') || a.parentNode;
      var next = block.nextElementSibling, inside = block.querySelector('.script-ayuda');
      if (inside) { inside.remove(); return; }
      if (next && next.classList.contains('script-ayuda')) { next.remove(); return; }
      var path = a.pathname.replace(/^\//, '');
      var name = path.split('/').pop();
      var cmd = solos[path]
        ? 'curl -fLO https://raw.githubusercontent.com/' + repo + '/main/' + path + '\nbash ' + name
        : 'git clone https://github.com/' + repo + '.git\nbash legacy/' + path;
      var box = document.createElement('div');
      box.className = 'script-ayuda';
      var p = document.createElement('p');
      p.innerHTML = es
        ? '<strong>Para usar <code>' + name + '</code></strong>: abre <strong>Terminal</strong> (Aplicaciones › Utilidades) y pega esto.' +
          (solos[path] ? '' : ' Si ya tienes la carpeta <code>legacy</code>, actualízala antes con <code>git -C legacy pull</code>.')
        : '<strong>To use <code>' + name + '</code></strong>: open <strong>Terminal</strong> (Applications › Utilities) and paste this.' +
          (solos[path] ? '' : ' If you already have the <code>legacy</code> folder, update it first with <code>git -C legacy pull</code>.');
      var pre = document.createElement('pre');
      var code = document.createElement('code');
      code.textContent = cmd;
      pre.appendChild(code);
      var see = document.createElement('p');
      see.className = 'script-ayuda__ver';
      see.innerHTML = '<a href="https://github.com/' + repo + '/blob/main/' + path + '">' +
        (es ? 'Ver el script antes de ejecutarlo' : 'Read the script before running it') + '</a>';
      box.appendChild(p); box.appendChild(pre); box.appendChild(see);
      if (block.tagName === 'TD' || block.tagName === 'LI') block.appendChild(box);
      else block.parentNode.insertBefore(box, block.nextSibling);
      addCopy(pre);
    });
  });
})();
