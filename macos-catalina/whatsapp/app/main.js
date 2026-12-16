// WhatsApp para macOS Catalina: WhatsApp Web (el oficial, web.whatsapp.com) en una
// ventana propia con Electron 32, el último Electron que arranca en 10.15.
// Sin código de terceros: solo este archivo y Electron oficial.
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const fs = require('fs');
const path = require('path');

const WA = 'https://web.whatsapp.com/';
const TEST = process.env.WA_TEST === '1';
// WhatsApp Web pide un navegador reciente. Electron 32 es Chromium 128, así que
// nos presentamos como el Chrome actual (Chrome siempre dice "10_15_7" en Mac).
const CHROME = process.env.WA_CHROME || '150.0.0.0';
const UA = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROME} Safari/537.36`;
const MAJOR = CHROME.split('.')[0];

app.setName('WhatsApp');
app.userAgentFallback = UA;
if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
let quitting = false;

function openExternal(url) {
  if (/^https?:|^mailto:|^tel:/.test(url)) shell.openExternal(url);
}

function createWindow() {
  const ses = session.fromPartition('persist:whatsapp');
  ses.setUserAgent(UA);
  // Las "client hints" delatarían Chromium 128: las igualamos al user agent.
  ses.webRequest.onBeforeSendHeaders((d, cb) => {
    const h = d.requestHeaders;
    for (const k of Object.keys(h)) {
      const l = k.toLowerCase();
      if (l === 'sec-ch-ua') h[k] = `"Chromium";v="${MAJOR}", "Google Chrome";v="${MAJOR}", "Not.A/Brand";v="99"`;
      if (l === 'sec-ch-ua-full-version-list') delete h[k];
    }
    cb({ requestHeaders: h });
  });
  const allowed = new Set(['notifications', 'media', 'clipboard-read', 'clipboard-sanitized-write', 'fullscreen']);
  ses.setPermissionRequestHandler((wc, perm, cb) => cb(allowed.has(perm)));
  ses.setPermissionCheckHandler((wc, perm) => allowed.has(perm));

  win = new BrowserWindow({
    width: 1100, height: 760, minWidth: 640, minHeight: 480,
    title: 'WhatsApp', show: !TEST, backgroundColor: '#ffffff',
    webPreferences: { partition: 'persist:whatsapp', contextIsolation: true, sandbox: true, spellcheck: true },
  });

  win.webContents.setWindowOpenHandler(({ url }) => { openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(WA)) { e.preventDefault(); openExternal(url); }
  });
  // Número de mensajes sin leer en el Dock: WhatsApp lo pone en el título, "(3) WhatsApp".
  win.on('page-title-updated', (e, title) => {
    e.preventDefault();
    const m = title.match(/^\((\d+)\)/);
    app.dock.setBadge(m ? m[1] : '');
  });
  // Cerrar la ventana la esconde, como las apps de Mac; Cmd+Q sale de verdad.
  win.on('close', (e) => { if (!quitting && !TEST) { e.preventDefault(); win.hide(); } });

  win.loadURL(WA);
  if (TEST) runTest();
}

// Modo prueba (WA_TEST=1): espera a que cargue, guarda una captura de la ventana y
// lo que muestra la página en $WA_TEST_DIR (por defecto /tmp/wa-test), y sale.
function runTest() {
  const dir = process.env.WA_TEST_DIR || '/tmp/wa-test';
  fs.mkdirSync(dir, { recursive: true });
  setTimeout(async () => {
    try {
      const info = await win.webContents.executeJavaScript(`({
        title: document.title,
        url: location.href,
        qr: !!document.querySelector('canvas[aria-label], div[data-ref] canvas, canvas'),
        text: (document.body && document.body.innerText || '').slice(0, 600)
      })`);
      info.userAgent = win.webContents.getUserAgent();
      info.electron = process.versions.electron;
      info.chrome = process.versions.chrome;
      fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info, null, 2));
      const img = await win.webContents.capturePage();
      fs.writeFileSync(path.join(dir, 'ventana.png'), img.toPNG());
    } catch (err) {
      fs.writeFileSync(path.join(dir, 'error.txt'), String(err && err.stack || err));
    }
    quitting = true; app.quit();
  }, Number(process.env.WA_TEST_WAIT || 25000));
}

function buildMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: 'appMenu' },
    { role: 'editMenu' },
    { label: 'Ver', submenu: [
      { role: 'reload' }, { role: 'forceReload' }, { type: 'separator' },
      { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' },
      { role: 'togglefullscreen' },
    ] },
    { role: 'windowMenu' },
  ]));
}

app.on('second-instance', () => { if (win) { win.show(); win.focus(); } });
app.on('activate', () => { if (win) win.show(); });
app.on('before-quit', () => { quitting = true; });
app.whenReady().then(() => { buildMenu(); createWindow(); });
app.on('window-all-closed', () => { if (TEST) app.quit(); });
