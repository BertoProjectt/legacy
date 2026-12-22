"use strict";
require("./cc-node-shim.js");
const electron = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { app } = electron;
// Intel Iris + 10.15: el canvas 2D acelerado a veces se compone en negro aunque su contenido esté bien
// (la "foto" del navegador bajo menús, vistas previas, etc.). Por software se pinta siempre.
app.commandLine.appendSwitch("disable-accelerated-2d-canvas");
if (!app.configureWebAuthn) app.configureWebAuthn = () => {};
if (!app.isActive) app.isActive = () => !!electron.BrowserWindow.getFocusedWindow();
app.on("web-contents-created", (_e, wc) => {
  try {
    const P = Object.getPrototypeOf(wc.mainFrame);
    if (P && !P.isDestroyed) P.isDestroyed = function () { try { if ("detached" in this) return !!this.detached; void this.url; return false; } catch (e) { return true; } };
  } catch (e) {}
});
try {
  const au = electron.autoUpdater;
  for (const k of ["setFeedURL", "checkForUpdates", "quitAndInstall"]) au[k] = () => {};
  au.getFeedURL = () => "";
} catch {}
const wrapDir = path.join(os.tmpdir(), "claude-cc-preloads");
function makeWrapper(file, matches) {
  const src = fs.readFileSync(file, "utf8");
  const hash = crypto.createHash("sha1").update(file + JSON.stringify(matches) + src.length).digest("hex").slice(0, 12);
  const out = path.join(wrapDir, path.basename(file, ".js") + "-" + hash + ".js");
  if (!fs.existsSync(out)) {
    fs.mkdirSync(wrapDir, { recursive: true });
    const guard = "var __m=" + JSON.stringify(matches.map((p) => "^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$")) + ".some(function(r){return new RegExp(r).test(location.href)});";
    fs.writeFileSync(out, guard + "\nif(__m)(function(){" + src + "\n}).call(this);\n");
  }
  return out;
}
const regs = new WeakMap();
function patchSession(s) {
  const P = s && Object.getPrototypeOf(s);
  if (!P || P.__ccPatched) return;
  P.__ccPatched = true;
  if (P.registerPreloadScript) return;
  const list = (x) => { let l = regs.get(x); if (!l) { l = []; regs.set(x, l); } return l; };
  P.registerPreloadScript = function (o) {
    const l = list(this);
    const id = o.id || "cc-" + crypto.randomUUID();
    if (l.some((e) => e.id === id)) throw new Error('Preload script with id "' + id + '" is already registered');
    const entry = { type: o.type, id, filePath: o.filePath };
    if (o.type === "frame") {
      entry._file = o.matches && o.matches.length ? makeWrapper(o.filePath, o.matches) : o.filePath;
      this.setPreloads([...this.getPreloads(), entry._file]);
    }
    l.push(entry);
    return id;
  };
  P.unregisterPreloadScript = function (id) {
    const l = list(this);
    const i = l.findIndex((e) => e.id === id);
    if (i < 0) return;
    const [e] = l.splice(i, 1);
    if (e._file) this.setPreloads(this.getPreloads().filter((f) => f !== e._file));
  };
  P.getPreloadScripts = function () { return list(this).map(({ _file, ...e }) => e); };
}
(() => {
  const { clipboard, nativeImage } = electron;
  if (!electron.ClipboardItem) {
    class ClipboardItem { constructor(items) { this._items = items; this.types = Object.keys(items); } async getType(t) { return await this._items[t]; } }
    try { Object.defineProperty(electron, "ClipboardItem", { value: ClipboardItem, configurable: true }); } catch (e) {}
  }
  const CI = electron.ClipboardItem, oRead = clipboard.read.bind(clipboard), oWrite = clipboard.write.bind(clipboard);
  clipboard.read = function (f, ...r) {
    if (f !== undefined) return oRead(f, ...r);
    const fm = clipboard.availableFormats(), m = {};
    const txt = clipboard.readText(); if (txt || fm.includes("text/plain")) m["text/plain"] = new Blob([txt], { type: "text/plain" });
    if (fm.includes("text/html")) m["text/html"] = new Blob([clipboard.readHTML()], { type: "text/html" });
    if (fm.includes("text/rtf")) m["text/rtf"] = new Blob([clipboard.readRTF()], { type: "text/rtf" });
    const img = clipboard.readImage(); if (!img.isEmpty()) m["image/png"] = new Blob([img.toPNG()], { type: "image/png" });
    return Promise.resolve(Object.keys(m).length ? [new CI(m)] : []);
  };
  clipboard.write = function (d, ...r) {
    if (!Array.isArray(d)) return oWrite(d, ...r);
    return (async () => {
      const o = {};
      for (const it of d) for (const t of it.types) {
        const b = await it.getType(t), str = async () => typeof b === "string" ? b : await b.text();
        if (t === "text/plain") o.text = await str(); else if (t === "text/html") o.html = await str(); else if (t === "text/rtf") o.rtf = await str();
        else if (t.startsWith("image/")) o.image = nativeImage.createFromBuffer(Buffer.from(await b.arrayBuffer()));
      }
      oWrite(o);
    })();
  };
  for (const C of [electron.View, electron.WebContentsView]) if (C && !C.prototype.setBorderRadius) C.prototype.setBorderRadius = function () {};
})();
for (const k of ["on", "setImage", "setToolTip"]) { const T = electron.Tray.prototype, o = T[k]; T[k] = function (...a) { globalThis.__ccTray = this; return o.apply(this, a); }; }
// Electron 32 no enseña la cabecera Cookie en webRequest.onBeforeSendHeaders (la añade después la red).
// La app ata sus peticiones con sesión (/v1/oauth/.../authorize, /api/account) a una cookie sessionKey con la
// cabecera x-desktop-session-pin y, si en ese hook no ve esa cookie, cancela (net::ERR_BLOCKED_BY_CLIENT):
// "Approve Claude on this computer" vuelve a salir en bucle. Se rellena Cookie con el bote de la sesión antes.
const pinPatched = new WeakSet();
function patchWebRequest(s) {
  try {
    const wr = s && s.webRequest;
    if (!wr || pinPatched.has(wr) || typeof wr.onBeforeSendHeaders !== "function") return;
    // Para no aplicarlo en un Mac concreto: crear ~/Library/Application Support/Claude/cc-port-no-pin-fix
    if (fs.existsSync(path.join(app.getPath("userData"), "cc-port-no-pin-fix"))) return;
    pinPatched.add(wr);
    const o = wr.onBeforeSendHeaders.bind(wr);
    wr.onBeforeSendHeaders = function (...a) {
      const i = a.length - 1, fn = a[i];
      if (typeof fn === "function") a[i] = (d, cb) => {
        const h = d && d.requestHeaders, ks = h ? Object.keys(h).map((k) => k.toLowerCase()) : [];
        if (d.webContentsId !== undefined || !ks.includes("x-desktop-session-pin") || ks.includes("cookie")) return fn(d, cb);
        s.cookies.get({ url: d.url }).then((cs) => {
          const line = cs.map((c) => c.name + "=" + c.value).join("; ");
          if (line) d.requestHeaders = { ...h, Cookie: line };
        }).catch(() => {}).then(() => fn(d, cb));
      };
      return o(...a);
    };
  } catch (e) { console.error("[cc-port] webRequest pin", e); }
}
app.on("session-created", (s) => { patchSession(s); patchWebRequest(s); });
app.whenReady().then(() => { patchSession(electron.session.defaultSession); patchWebRequest(electron.session.defaultSession); });
if (process.platform === "darwin") app.whenReady().then(() => setTimeout(() => {
  try { if (electron.systemPreferences.getMediaAccessStatus("screen") !== "granted") electron.desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 16, height: 16 } }).catch(() => {}); } catch (e) {}
}, 4000));
// En 10.15 las vistas web a veces se quedan sin fotogramas estando visibles (requestAnimationFrame parado,
// capturePage vacío): la vista principal se queda en el esqueleto y los paneles/menús que se abren salen en negro.
// Vigilante para cualquier vista o ventana en primer plano: si está en pantalla y no pinta, se escala
// alternar visibilidad (u ocultar/mostrar la ventana si se cree tapada) → volver a colgar la vista → reiniciar su renderer.
(() => {
  const { BrowserWindow, View } = electron;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const T = (p, ms, d) => Promise.race([Promise.resolve(p), wait(ms).then(() => d)]).catch(() => "busy");
  const inIso = (wc, code, ms, d) => T(wc.executeJavaScriptInIsolatedWorld(999, [{ code }]), ms, d);
  const state = new WeakMap(), shown = new WeakMap(), startup = new WeakSet();
  const isVis = v => { try { return typeof v.isVisible === "function" ? v.isVisible() : shown.get(v) !== false; } catch (e) { return true; } };
  // 19.x: View.getVisible() no existe en Electron 32.
  if (!View.prototype.getVisible) View.prototype.getVisible = function () { return shown.get(this) !== false; };
  const S = wc => { let s = state.get(wc); if (!s) state.set(wc, s = { stage: 0, strikes: 0, busy: false, last: 0 }); return s; };
  const frontish = w => {
    if (!w || w.isDestroyed() || !w.isVisible() || w.isMinimized()) return false;
    const f = BrowserWindow.getFocusedWindow();
    return w.isFocused() || (!!f && (w.isAlwaysOnTop() || (w.getParentWindow && w.getParentWindow() === f)));
  };
  const targets = w => {
    const out = [], cb = w.getContentBounds();
    if (w.webContents && !w.webContents.isDestroyed()) out.push({ w, wc: w.webContents });
    const walk = (v, ox, oy, parent) => {
      if (!isVis(v)) return;
      const b = v.getBounds(), x = ox + b.x, y = oy + b.y;
      if (v.webContents && b.width >= 8 && b.height >= 8 && x < cb.width && y < cb.height && x + b.width > 0 && y + b.height > 0) out.push({ w, wc: v.webContents, v, parent });
      for (const c of v.children || []) walk(c, x, y, v);
    };
    if (w.contentView) for (const c of w.contentView.children || []) walk(c, 0, 0, w.contentView);
    return out;
  };
  const remedy = async ({ w, wc, v, parent }, s, hidden) => {
    const url = String(wc.getURL()).slice(0, 80);
    if (s.stage === 0) {
      s.stage = 1;
      if (hidden) { console.warn("[cc-port] ventana marcada como tapada estando delante; ocultar/mostrar", url); const fo = w.isFocused(); w.hide(); await wait(80); fo ? w.show() : w.showInactive(); }
      else if (v) { console.warn("[cc-port] vista sin pintar; alternando visibilidad", url); v.setVisible(false); await wait(30); v.setVisible(true); }
      else wc.invalidate();
      return;
    }
    if (s.stage === 1 && v && parent) {
      s.stage = 2;
      const i = parent.children.indexOf(v);
      if (i >= 0) { console.warn("[cc-port] vista sin pintar; volviendo a colgarla", url); parent.removeChildView(v); parent.addChildView(v, i); return; }
    }
    s.stage = 3;
    console.warn("[cc-port] vista sin pintar; reiniciando su renderer", url);
    wc.forcefullyCrashRenderer();
    await wait(2500);
    if (!wc.isDestroyed() && wc.isCrashed()) wc.reload();
  };
  const check = async t => {
    const { w, wc } = t, s = S(wc);
    if (startup.has(wc) || s.busy || wc.isDestroyed() || wc.isCrashed() || wc.isLoading() || (s.stage >= 3 && Date.now() - s.last < 120000)) return;
    s.busy = true;
    try {
      const vis = await inIso(wc, "document.visibilityState", 1500, "busy");
      if (vis !== "visible" && vis !== "hidden") return;
      const r = await inIso(wc, "new Promise(r => requestAnimationFrame(() => r('ok')))", 2500, "stuck");
      if (r === "ok") { s.strikes = 0; if (s.stage && Date.now() - s.last > 30000) s.stage = 0; return; }
      if (r !== "stuck" || !frontish(w) || ++s.strikes < 2) return;
      s.strikes = 0; s.last = Date.now();
      await remedy(t, s, vis === "hidden");
    } finally { s.busy = false; }
  };
  const sweep = w => { try { if (frontish(w)) for (const t of targets(w)) check(t).catch(() => {}); } catch (e) {} };
  const soon = new Set();
  const schedule = (w, ms = 1500) => { if (!w || soon.has(w)) return; soon.add(w); setTimeout(() => { soon.delete(w); if (!w.isDestroyed()) sweep(w); }, ms); };
  const has = (x, v) => x === v || (x.children || []).some(c => has(c, v));
  const ownerOf = v => BrowserWindow.getAllWindows().find(w => w.contentView && has(w.contentView, v));
  for (const k of ["setVisible", "addChildView"]) {
    const o = View.prototype[k];
    View.prototype[k] = function (...a) { const r = o.apply(this, a); if (k === "setVisible") shown.set(this, !!a[0]); if (k === "addChildView" || a[0]) setTimeout(() => schedule(ownerOf(this)), 0); return r; };
  }
  // Arranque de claude.ai: vigilante probado (rAF en el mundo principal; alternar visibilidad → reiniciar renderer).
  app.on("web-contents-created", (_e, wc) => {
    let stage = 0;
    const ownerWin = () => BrowserWindow.getAllWindows().find(w => w.contentView && w.contentView.children.some(v => v.webContents === wc));
    const probe = () => Promise.race([
      wc.executeJavaScript("new Promise(r => { requestAnimationFrame(() => r('ok')); setTimeout(() => r('stuck'), 3000); })"),
      new Promise(r => setTimeout(() => r("busy"), 8000)),
    ]).catch(() => "busy");
    const toggle = w => { const v = w.contentView.children.find(c => c.webContents === wc); if (v) { v.setVisible(false); v.setVisible(true); } };
    wc.on("did-finish-load", () => {
      if (!/^https:\/\/claude\.ai\//.test(wc.getURL()) || stage >= 3) return;
      startup.add(wc);
      let n = 0, oks = 0;
      const done = () => startup.delete(wc);
      const tick = async () => {
        try {
          if (wc.isDestroyed()) return;
          if (++n > 40) return done();
          const w = ownerWin();
          if (!w || !w.isVisible() || w.isMinimized() || !w.isFocused()) return setTimeout(tick, 2000);
          const r = await probe();
          if (r === "ok") { if (++oks < 3) setTimeout(tick, 3000); else done(); return; }
          oks = 0;
          if (r === "busy") return setTimeout(tick, 2000);
          if (stage >= 3) return done();
          if (stage === 1) { stage = 2; console.warn("[cc-port] vista de claude.ai sin pintar; reiniciando su renderer"); return wc.forcefullyCrashRenderer(); }
          stage++; console.warn("[cc-port] vista de claude.ai sin pintar; alternando visibilidad"); toggle(w); setTimeout(tick, 1500);
        } catch (e) { done(); }
      };
      setTimeout(tick, stage === 2 ? 1000 : 2000);
    });
  });
  app.on("browser-window-focus", (_e, w) => schedule(w, 1200));
  app.whenReady().then(() => setInterval(() => { for (const w of BrowserWindow.getAllWindows()) sweep(w); }, 4000));
})();
// Intel Iris + 10.15: los elementos con mask-image en degradado (difuminados de scroll en modales, menús, listas)
// se componen en negro. Se quitan esas máscaras de las hojas de estilo; las de iconos (url()) se respetan.
const MASK_FIX = "(()=>{if(window.__ccMaskFix)return \"ya\";window.__ccMaskFix=1;const RE=/(gradient\\(|var\\(--(tw-mask|fade|_fade|copy-mask))/;const done=new WeakSet();let n=0;\nconst fixRules=rs=>{for(const r of rs){if(r.cssRules)fixRules(r.cssRules);const st=r.style;if(!st)continue;for(const p of[\"mask-image\",\"-webkit-mask-image\",\"mask\",\"-webkit-mask\"]){const v=st.getPropertyValue(p);if(v&&RE.test(v)){st.setProperty(p,\"none\",st.getPropertyPriority(p));n++}}}};\nconst scan=()=>{for(const s of document.styleSheets){if(done.has(s))continue;try{fixRules(s.cssRules);done.add(s)}catch(e){}}};\nscan();new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});return \"fixed \"+n})()";
app.on("web-contents-created", (_e, wc) => {
  wc.on("dom-ready", () => { try { wc.executeJavaScriptInIsolatedWorld(998, [{ code: MASK_FIX }]).catch(() => {}); } catch (e) {} });
});
// Electron 32 no tiene net.WebSocket (Remote Control, conectar con tu ordenador, dictado): equivalente WHATWG sobre ws,
// con las cookies de la sesión si se piden.
if (!electron.net.WebSocket) (() => {
  const WS = require("ws");
  const mk = (type, props) => Object.assign(new Event(type), props);
  class NetWebSocket extends EventTarget {
    constructor(url, opts = {}) {
      super();
      this.url = String(url); this.readyState = 0; this.protocol = ""; this.extensions = ""; this._bt = "blob"; this._s = null; this._early = null;
      for (const k of ["onopen", "onmessage", "onerror", "onclose"]) this[k] = null;
      this._start(opts).catch(e => { console.warn("[cc-port] net.WebSocket:", String(e && e.message || e)); this._fail(1006, String(e && e.message || e)); });
    }
    async _start(o) {
      const headers = { ...(o.headers || {}) };
      if (o.useSessionCookies && o.session) {
        const cs = await o.session.cookies.get({ url: this.url.replace(/^ws/, "http") }).catch(() => []);
        if (cs.length) headers.Cookie = cs.map(c => c.name + "=" + c.value).join("; ");
      }
      if (this._early) return this._fail(this._early[0], this._early[1]);
      const opt = { headers, perMessageDeflate: true };
      if (o.origin) opt.origin = o.origin;
      const s = this._s = new WS(this.url, o.protocols, opt);
      s.binaryType = this._bt === "blob" ? "nodebuffer" : this._bt;
      s.on("open", () => { this.readyState = 1; this.protocol = s.protocol || ""; this.extensions = s.extensions || ""; this._fire(mk("open")); });
      s.on("message", (d, bin) => {
        let data = bin ? d : d.toString("utf8");
        if (bin && this._bt === "blob") data = new Blob([d]);
        this._fire(mk("message", { data }));
      });
      s.on("error", e => { this._err = String(e && e.message || e); this._fire(mk("error", { message: this._err })); });
      s.on("close", (code, reason) => { this.readyState = 3; const r = reason && reason.length ? reason.toString() : (this._err ? "net::ERR_CONNECTION_FAILED " + this._err : ""); this._fire(mk("close", { code: code || 1006, reason: r, wasClean: code === 1000 })); });
      s.on("unexpected-response", (_q, res) => { this._err = "Unexpected server response: " + res.statusCode; try { s.terminate(); } catch (e) {} });
    }
    _fail(code, reason) { if (this.readyState === 3) return; this.readyState = 3; this._fire(mk("error", { message: reason })); this._fire(mk("close", { code, reason, wasClean: false })); }
    _fire(ev) { this.dispatchEvent(ev); const h = this["on" + ev.type]; if (typeof h === "function") try { h.call(this, ev); } catch (e) { console.error(e); } }
    get binaryType() { return this._bt; }
    set binaryType(v) { this._bt = v; if (this._s) this._s.binaryType = v === "blob" ? "nodebuffer" : v; }
    get bufferedAmount() { return this._s ? this._s.bufferedAmount : 0; }
    send(d) { if (this.readyState !== 1) throw new Error("InvalidStateError: WebSocket is not open"); this._s.send(d); }
    close(code, reason) {
      if (this.readyState >= 2) return;
      if (!this._s) { this._early = [code || 1005, reason || ""]; this.readyState = 2; return; }
      this.readyState = 2;
      try { this._s.readyState === 1 ? this._s.close(code, reason) : this._s.terminate(); } catch (e) { this._s.terminate(); }
    }
  }
  Object.assign(NetWebSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
  try { electron.net.WebSocket = NetWebSocket; } catch (e) { Object.defineProperty(electron.net, "WebSocket", { value: NetWebSocket, configurable: true }); }
})();
// Registro del dispositivo (navegador de hilos, Remote Control): claude-native guarda la clave en el llavero con un
// grupo de acceso que exige el entitlement de Anthropic (OSStatus -34018 con nuestra firma local) y este Mac no tiene
// Secure Enclave. Respaldo: clave P-256 software por etiqueta, en un fichero 0600 dentro de los datos de Claude.
(() => {
  let nat;
  try { nat = require("@ant/claude-native"); } catch (e) { return; }
  const id = require.resolve("@ant/claude-native"), out = {};
  for (const k of Object.getOwnPropertyNames(nat)) out[k] = nat[k];
  const dir = () => path.join(app.getPath("userData"), "cc-port-device-keys");
  const file = tag => path.join(dir(), crypto.createHash("sha256").update(String(tag)).digest("hex").slice(0, 32) + ".pem");
  const load = tag => { try { return crypto.createPrivateKey(fs.readFileSync(file(tag), "utf8")); } catch (e) { return null; } };
  const soft = tag => {
    let k = load(tag);
    if (!k) {
      k = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" }).privateKey;
      fs.mkdirSync(dir(), { recursive: true, mode: 0o700 });
      fs.writeFileSync(file(tag), k.export({ type: "pkcs8", format: "pem" }), { mode: 0o600 });
    }
    return { publicKeySpki: crypto.createPublicKey(k).export({ type: "spki", format: "der" }), isHardwareBacked: false };
  };
  if (typeof nat.hardwareKeyGetOrCreate === "function") out.hardwareKeyGetOrCreate = async tag => {
    if (load(tag)) return soft(tag);
    try { return await nat.hardwareKeyGetOrCreate(tag); }
    catch (e) { console.warn("[cc-port] clave de hardware no disponible; usando clave software:", String(e && e.message || e)); return soft(tag); }
  };
  if (typeof nat.hardwareKeySign === "function") out.hardwareKeySign = async (tag, data) => {
    const k = load(tag);
    return k ? crypto.sign("sha256", data, k) : nat.hardwareKeySign(tag, data);
  };
  require.cache[id].exports = out;
})();
try { const f = path.join(os.homedir(), ".claude-port-debug.js"); if (fs.existsSync(f)) require(f); } catch (e) { console.error("[cc-port] debug hook", e); }
require("./launcher.js");
