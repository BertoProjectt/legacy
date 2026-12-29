// Dos ayudas que salen de las estadísticas del 28-12-2026.
// 1) En el teléfono solo hace algo 1 de cada 5 personas: el botón de _includes/movil.html envía la guía al ordenador.
// 2) Tres de cada cuatro personas que descargan no hacen nada más: al pulsar una descarga sale abajo una tarjeta con lo que
//    toca hacer con el archivo y las demás apps de su macOS (el de la fila pulsada) o de su Windows. Una vez por página; se cierra con × o Esc.
(function () {
  var es = (document.documentElement.lang || '').slice(0, 2) === 'es';
  var movil = document.getElementById('movil');
  if (movil) {
    var b = movil.querySelector('button'), txt = b.textContent;
    b.addEventListener('click', function () {
      var url = location.origin + location.pathname + '?ref=desde-movil';
      if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(url).then(function () {
        b.textContent = b.dataset.ok;
        setTimeout(function () { b.textContent = txt; }, 2500);
      }, function () {});
    });
  }
  var win = location.pathname.indexOf('/windows-antiguo/') === 0;
  if ((location.pathname.indexOf('/mac-antiguo/') !== 0 && !win) || /iPhone|iPod|Android/.test(navigator.userAgent)) return;

  var fin = es ? '' : 'README.en.html';
  // El orden importa: «High Sierra» antes que «Sierra»
  var macs = [['High Sierra', 'mac-antiguo/high-sierra'], ['Sierra', 'mac-antiguo/sierra'], ['Mojave', 'mac-antiguo/mojave'],
    ['Catalina', 'macos-catalina'], ['Big Sur', 'mac-antiguo/big-sur'], ['Monterey', 'mac-antiguo/monterey'], ['Ventura', 'mac-antiguo/ventura']];
  // Página con las apps del macOS de esa fila; si la fila habla de varios, el buscador
  function destino(a) {
    if (win) {
      return /^\/windows-antiguo\/(README\.en\.html)?$/.test(location.pathname)
        ? ['/windows-antiguo/navegadores/' + fin, es ? 'Navegador con parches' : 'Browser with patches']
        : ['/windows-antiguo/' + fin, es ? 'Más apps para tu Windows' : 'More apps for your Windows'];
    }
    var tr = a.closest('tr'), t = tr && tr.cells[0] ? tr.cells[0].textContent : '', si = [];
    macs.forEach(function (m) {
      if (t.indexOf(m[0]) === -1) return;
      t = t.split(m[0]).join('');
      si.push(m);
    });
    if (si.length === 1 && location.pathname.indexOf('/' + si[0][1] + '/') !== 0) {
      return ['/' + si[0][1] + '/' + fin, (es ? 'Más apps para ' : 'More apps for ') + si[0][0]];
    }
    return ['/mac-antiguo/que-funciona/' + fin, es ? 'Más apps para tu Mac' : 'More apps for your Mac'];
  }
  function pasos(tipo) {
    if (tipo === 'exe' || tipo === 'msi') return es ? 'Cuando termine, abre el archivo y sigue el instalador.' : 'When it finishes, open the file and follow the installer.';
    if (tipo === 'pkg') return es ? 'Cuando termine, abre el archivo y sigue el instalador.' : 'When it finishes, open the file and follow the installer.';
    if (tipo === 'tbz') return es ? 'Este archivo no se abre con doble clic: sigue los pasos de esta guía.' : "This file doesn't open with a double click: follow the steps in this guide.";
    if (tipo === 'zip') return es ? 'Cuando termine, ábrelo y arrastra la app a Aplicaciones.' : 'When it finishes, open it and drag the app to Applications.';
    return es ? 'Cuando termine, abre el .dmg y arrastra la app a Aplicaciones.' : 'When it finishes, open the .dmg and drag the app to Applications.';
  }
  var hecha = false, caja = null;
  function cerrar() { if (caja) { caja.remove(); caja = null; } }
  function enlace(clase, cta, href, texto) {
    var a = document.createElement('a');
    a.className = clase; a.href = href; a.textContent = texto;
    a.setAttribute('data-cta', cta);
    return a;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.doc a[href]');
    if (!a || a.host === location.host || hecha) return;
    var m = /\.(dmg|pkg|zip|tbz|exe|msi)$/i.exec(a.pathname);
    if (!m) return;
    hecha = true;
    var tipo = m[1].toLowerCase(), d = destino(a);
    caja = document.createElement('div');
    caja.className = 'tras';
    caja.setAttribute('role', 'status');
    var p = document.createElement('p'), s = document.createElement('strong'), go = document.createElement('div'), x = document.createElement('button');
    s.textContent = es ? 'Descargando' : 'Downloading';
    p.appendChild(s);
    p.appendChild(document.createTextNode(pasos(tipo)));
    // Spotify: el .tbz se instala a mano y el .dmg necesita bloquear las actualizaciones
    var ancla = document.getElementById(tipo === 'tbz' ? (es ? 'instalarla-a-mano' : 'install-it-by-hand')
      : (es ? 'con-el-dmg-original-de-el-capitan-a-catalina' : 'with-the-original-dmg-el-capitan-to-catalina'));
    if (ancla && (tipo === 'tbz' || tipo === 'dmg')) {
      p.appendChild(document.createTextNode(' '));
      p.appendChild(enlace('', 'tras-pasos', '#' + ancla.id, tipo === 'tbz' ? (es ? 'Ver los pasos' : 'See the steps') : (es ? 'Luego, bloquea las actualizaciones' : 'Then block updates')));
    }
    go.className = 'tras__go';
    // Donar va primero y en azul: es la acción principal; abre la ventana de Ko-fi sin salir de la guía (donar.js)
    var don = enlace('btn btn--donar', 'cafe-tras', 'https://ko-fi.com/bertoproject', es ? 'Donar' : 'Donate');
    don.setAttribute('data-donar', '');
    don.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3l-1.2-1.1C6.4 15.2 3.5 12.6 3.5 9.4 3.5 6.8 5.5 4.8 8.1 4.8c1.5 0 2.9.7 3.9 1.8 1-1.1 2.4-1.8 3.9-1.8 2.6 0 4.6 2 4.6 4.6 0 3.2-2.9 5.8-7.3 9.8z"/></svg>');
    go.appendChild(don);
    go.appendChild(enlace('btn btn--ghost', 'tras-apps', d[0], d[1]));
    x.type = 'button'; x.className = 'tras__x'; x.textContent = '×';
    x.setAttribute('aria-label', es ? 'Cerrar' : 'Close');
    x.addEventListener('click', cerrar);
    caja.appendChild(p); caja.appendChild(go); caja.appendChild(x);
    document.body.appendChild(caja);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.querySelector('.kofi')) cerrar(); });
})();
