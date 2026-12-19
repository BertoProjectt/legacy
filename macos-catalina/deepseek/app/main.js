// DeepSeek para macOS Catalina: el chat oficial (chat.deepseek.com) en una ventana propia
// con Electron 32, el último Electron que arranca en 10.15. DeepSeek no tiene app de Mac para
// chatear (solo web y móvil; su «Harness» de escritorio es solo para Apple Silicon).
// Sin código de terceros: solo este archivo y Electron oficial.
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const fs = require('fs');
const path = require('path');

const HOME = 'https://chat.deepseek.com/';
const TEST = process.env.DS_TEST === '1';
// Electron 32 es Chromium 128: nos presentamos como el Chrome actual para que la web no avise.
const CHROME = process.env.DS_CHROME || '150.0.0.0';
const UA = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROME} Safari/537.36`;
const MAJOR = CHROME.split('.')[0];
// Dentro de la ventana: DeepSeek y el inicio de sesión con Google o Apple. Lo demás, al navegador.
const INSIDE = /^https:\/\/([a-z0-9-]+\.)*(deepseek\.com|accounts\.google\.com|appleid\.apple\.com)(\/|$)/i;

app.setName('DeepSeek');
app.userAgentFallback = UA;
if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
let quitting = false;

function openExternal(url) {
  if (/^https?:|^mailto:/.test(url)) shell.openExternal(url);
}

function createWindow() {
  const ses = session.fromPartition('persist:deepseek');
  ses.setUserAgent(UA);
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
    title: 'DeepSeek', show: !TEST, backgroundColor: '#ffffff',
    webPreferences: { partition: 'persist:deepseek', contextIsolation: true, sandbox: true, spellcheck: true },
  });

  // Ventanas nuevas: las de inicio de sesión se quedan dentro; los enlaces normales, al navegador.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (INSIDE.test(url)) return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 680, webPreferences: { partition: 'persist:deepseek' } } };
    openExternal(url); return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!INSIDE.test(url)) { e.preventDefault(); openExternal(url); }
  });
  // Cerrar la ventana la esconde, como las apps de Mac; Cmd+Q sale de verdad.
  win.on('close', (e) => { if (!quitting && !TEST) { e.preventDefault(); win.hide(); } });

  win.loadURL(HOME);
  if (TEST) runTest();
}

// Modo prueba (DS_TEST=1): espera a que cargue, guarda una captura y el texto de la página
// en $DS_TEST_DIR (por defecto /tmp/ds-test), y sale.
function runTest() {
  const dir = process.env.DS_TEST_DIR || '/tmp/ds-test';
  fs.mkdirSync(dir, { recursive: true });
  setTimeout(async () => {
    try {
      const info = await win.webContents.executeJavaScript(`({
        title: document.title, url: location.href,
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
  }, Number(process.env.DS_TEST_WAIT || 20000));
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
