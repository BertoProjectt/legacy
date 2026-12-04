// 3D laptop that rotates while its screen cycles through the apps from the guides.
// Three.js loaded through the import map in the page. Falls back to a still icon without WebGL.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const mount = document.getElementById('macbook');
const params = new URLSearchParams(location.search);
const fixedRy = params.has('ry') ? parseFloat(params.get('ry')) : null;
const fixedApp = params.has('app') ? parseInt(params.get('app'), 10) : null;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || fixedRy !== null;

const APPS = [
  { name: 'Claude Desktop', img: '/assets/apps/claude.png' },
  { name: 'Claude Code', svg: '/assets/apps/claude.svg', color: '#d97757', tile: '#2a1d18' },
  { name: 'VS Code', img: '/assets/apps/visual-studio-code.png' },
  { name: 'Spotify', img: '/assets/apps/spotify.png' },
  { name: 'ffmpeg', svg: '/assets/apps/ffmpeg.svg', color: '#5cb85c', tile: '#14261a' },
  { name: 'Python 3.12', svg: '/assets/apps/python.svg', color: '#ffd43b', tile: '#1c2a3d' },
  { name: 'graphify', graph: true }
];

function load(src) {
  return new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
}

function tint(img, color, size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, size, size);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, size, size);
  return c;
}

function roundRect(x, X, Y, W, H, R) {
  x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R);
  x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath();
}

async function start() {
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) { mount.classList.add('nogl'); return; }

  const icons = await Promise.all(APPS.map(async (a) => {
    if (a.img) return await load(a.img);
    if (a.svg) { const i = await load(a.svg); return i ? tint(i, a.color, 256) : null; }
    return null;
  }));

  // Screen texture
  const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 640;
  const sx = sc.getContext('2d');
  const screenTex = new THREE.CanvasTexture(sc); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 4;

  function drawGraph(x, cx, cy) {
    const pts = [[0, -70], [70, -20], [45, 60], [-45, 60], [-70, -20], [0, 0]];
    x.strokeStyle = '#4d9bff'; x.lineWidth = 7; x.beginPath();
    pts.slice(0, 5).forEach((p) => { x.moveTo(cx, cy); x.lineTo(cx + p[0], cy + p[1]); });
    for (let i = 0; i < 5; i++) { const a = pts[i], b = pts[(i + 1) % 5]; x.moveTo(cx + a[0], cy + a[1]); x.lineTo(cx + b[0], cy + b[1]); }
    x.stroke();
    pts.forEach((p, i) => { x.fillStyle = i === 5 ? '#2ea36a' : '#f5f5f7'; x.beginPath(); x.arc(cx + p[0], cy + p[1], i === 5 ? 18 : 13, 0, 7); x.fill(); });
  }

  function paint(i, fade) {
    const a = APPS[i];
    const g = sx.createLinearGradient(0, 640, 0, 0);
    g.addColorStop(0, '#3a3a3c'); g.addColorStop(0.45, '#1d1d1f'); g.addColorStop(1, '#141416');
    sx.globalAlpha = 1; sx.fillStyle = g; sx.fillRect(0, 0, 1024, 640);
    sx.globalAlpha = fade;
    const s = 230, cx = 512, cy = 280;
    if (a.graph) {
      sx.fillStyle = '#1d2433'; roundRect(sx, cx - s / 2, cy - s / 2, s, s, 52); sx.fill(); drawGraph(sx, cx, cy);
    } else if (a.svg) {
      sx.fillStyle = a.tile; roundRect(sx, cx - s / 2, cy - s / 2, s, s, 52); sx.fill();
      if (icons[i]) sx.drawImage(icons[i], cx - 70, cy - 70, 140, 140);
    } else if (icons[i]) {
      sx.drawImage(icons[i], cx - 140, cy - 140, 280, 280);
    }
    sx.fillStyle = '#f5f5f7'; sx.font = '600 46px -apple-system, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
    sx.textAlign = 'center'; sx.fillText(a.name, cx, 500);
    sx.fillStyle = '#a1a1a6'; sx.font = '400 28px -apple-system, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';
    sx.fillText('legacy.bertoproject.com', cx, 548);
    sx.globalAlpha = 1;
    screenTex.needsUpdate = true;
  }

  // Lid logo texture: /_
  const lc = document.createElement('canvas'); lc.width = lc.height = 256;
  const lx = lc.getContext('2d');
  lx.fillStyle = '#e9e9ec'; lx.beginPath(); lx.moveTo(60, 180); lx.lineTo(87, 180); lx.lineTo(122, 70); lx.lineTo(95, 70); lx.closePath(); lx.fill();
  lx.fillStyle = '#2ea36a'; lx.fillRect(140, 158, 58, 22);
  const lidTex = new THREE.CanvasTexture(lc); lidTex.colorSpace = THREE.SRGBColorSpace;

  // Scene
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 2.5, 7.6);
  camera.lookAt(0, 0.5, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 4); scene.add(key);

  const alu = new THREE.MeshStandardMaterial({ color: 0xc9cace, metalness: 0.92, roughness: 0.32 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x111113, metalness: 0.2, roughness: 0.7 });
  const pad = new THREE.MeshStandardMaterial({ color: 0xb9babe, metalness: 0.85, roughness: 0.25 });

  const laptop = new THREE.Group(); scene.add(laptop);
  const W = 3.1, D = 2.15, T = 0.11;

  const base = new THREE.Mesh(new RoundedBoxGeometry(W, T, D, 4, 0.05), alu);
  base.position.y = T / 2; laptop.add(base);

  const kb = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.004, 1.02), dark);
  kb.position.set(0, T + 0.002, -0.33); laptop.add(kb);
  const keyGeo = new THREE.BoxGeometry(0.17, 0.012, 0.15);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.6 });
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, 13 * 5);
  const m = new THREE.Matrix4(); let n = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { m.makeTranslation(-1.2 + c * 0.2, T + 0.008, -0.73 + r * 0.19); keys.setMatrixAt(n++, m); }
  laptop.add(keys);

  const track = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.006, 0.72, 2, 0.04), pad);
  track.position.set(0, T + 0.002, 0.6); laptop.add(track);

  const hinge = new THREE.Group(); hinge.position.set(0, T, -D / 2 + 0.03); laptop.add(hinge);
  const LH = 2.05, LT = 0.06;
  const lid = new THREE.Mesh(new RoundedBoxGeometry(W, LH, LT, 4, 0.03), alu);
  lid.position.set(0, LH / 2, 0); hinge.add(lid);
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.03, LH - 0.03), new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.4 }));
  bezel.position.set(0, LH / 2, LT / 2 + 0.001); hinge.add(bezel);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.79), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.position.set(0, LH / 2 + 0.06, LT / 2 + 0.002); hinge.add(screen);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ map: lidTex, transparent: true, metalness: 0.6, roughness: 0.3 }));
  logo.position.set(0, LH / 2, -LT / 2 - 0.002); logo.rotation.y = Math.PI; hinge.add(logo);
  hinge.rotation.x = -0.26;

  // Soft contact shadow
  const shC = document.createElement('canvas'); shC.width = shC.height = 128;
  const shX = shC.getContext('2d'); const rg = shX.createRadialGradient(64, 64, 4, 64, 64, 64);
  rg.addColorStop(0, 'rgba(0,0,0,.38)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); shX.fillStyle = rg; shX.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 3.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shC), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.002; scene.add(shadow);

  laptop.position.y = 0;
  laptop.rotation.y = fixedRy !== null ? fixedRy : -0.55;

  function size() {
    const w = mount.clientWidth, h = mount.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size(); new ResizeObserver(size).observe(mount);

  let lastFade = 1, app = 0, shown = 0, t0 = performance.now(), visible = true, last = performance.now();
  paint(0, 1);
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(mount);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!reduce) { laptop.rotation.y += dt * 0.45; laptop.position.y = Math.sin(now / 1400) * 0.04; }
    const k = (now - t0) / 2200;
    const next = fixedApp !== null ? fixedApp : Math.floor(k) % APPS.length;
    const f = k - Math.floor(k);
    if (next !== app) { app = next; }
    const fade = fixedApp !== null ? 1 : (f < 0.15 ? f / 0.15 : 1);
    if (app !== shown || fade !== lastFade) { paint(app, fade); shown = app; lastFade = fade; }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  mount.classList.add('ready');
}

start();
