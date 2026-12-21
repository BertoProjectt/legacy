// 3D MacBook Pro in the hero. Drag to spin it on its own axis; it keeps turning slowly when left alone.
// Model: the 13" Retina MacBook Pro (late 2013) these guides are tested on, built and lit in Blender by
// _tools/mac3d/modelo.py. Shadows are baked; reflections come live from the photo studio built below.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const mount = document.getElementById('macbook');
const params = new URLSearchParams(location.search);
const fixedRy = params.has('ry') ? parseFloat(params.get('ry')) : null; // for screenshots
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || fixedRy !== null;

const ELEV = 0.42;       // camera looks down at the laptop (rad)
const SHRINK = 1.07;     // >1 = smaller laptop in its box
const SWAP_MS = 500;     // screen logo change

// Apps from the guides, shown on the screen in their own colour over a dark brand-tinted background
// (last colour: the light the screen throws on the keyboard)
const SCREENS = [
  ['claude', '#2a1d18', '#141010', '#d97757'],
  ['vscode', '#0d2a44', '#0a1420', '#2f8fdc'],
  ['spotify', '#1c2a20', '#0f0f10', '#1ed760'],
  ['ffmpeg', '#16301b', '#0c140e', '#3f9c46'],
  ['python', '#1c2a3d', '#0e1520', '#5a8fc0'],
  ['alexa', '#0b2c38', '#081419', '#22b8e0'],
  ['graphify', '#1d2433', '#0e121a', '#8a9cc8']
];
const AUTO_SPEED = 0.35; // rad/s when idle

function hasWebGL() {
  const c = document.createElement('canvas');
  return !!(c.getContext('webgl2') || c.getContext('webgl'));
}

// A white product-photo studio: big softboxes give the metal its long soft highlights, black flags its dark edges.
function studio() {
  const room = new THREE.Scene();
  const panel = (w, h, x, y, z, v) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float h; void main() { gl_FragColor = vec4(vec3(h < 0.0 ? mix(0.5, 0.85, smoothstep(0.0, -0.35, h)) : mix(0.36, 0.8, smoothstep(0.0, 1.0, h))), 1.0); }'
  }));
  room.add(dome);
  panel(16, 9, -3, 15, 3, 3.4);      // overhead softbox
  panel(5, 16, -17, 6, 5, 4.2);      // tall strip, left
  panel(3, 14, 17, 7, -1, 3.2);      // tall strip, right
  panel(18, 3.5, 2, 6, -18, 2.6);    // rim light behind
  panel(12, 7, 11, 3, 16, 0.06);     // black flags
  panel(9, 6, -12, 1, 15, 0.1);
  return room;
}

async function start() {
  if (!mount || !hasWebGL()) { mount && mount.classList.add('nogl'); return; }

  // Layout guard: the box keeps its own size even if an old cached stylesheet is in use,
  // so the canvas can never push its container taller (and loop).
  if (getComputedStyle(mount).position === 'static') mount.style.position = 'relative';
  mount.style.aspectRatio = '1 / 0.86';
  mount.style.overflow = 'hidden';


  let renderer;
  try {
    // Refuse software rendering (very slow on old Macs): show the still image instead.
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: !params.has('debug'), preserveDrawingBuffer: params.has('debug') });
  } catch (e) { mount.classList.add('nogl'); return; }
  let dpr = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);
  Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio(), 0.015).texture;
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 400);

  // Load model + screen texture
  const draco = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const loadTex = async (name, srgb) => {
    const t = new THREE.Texture(await loadImg('/assets/models/' + name));
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso; t.flipY = false; t.needsUpdate = true;
    return t;
  };
  const [gltf, ao, keys, glow, ground, logos] = await Promise.all([
    loader.loadAsync('/assets/models/mac.glb'),
    loadTex('deck.jpg'), loadTex('keys.jpg', true), loadTex('glow.jpg'), loadTex('shadow.jpg'),
    Promise.all(SCREENS.map(([n]) => loadImg('/assets/models/logos/' + n + '.svg')))
  ]);
  // One texture per screen: logo centred, all the same size, no text
  const screenTexs = SCREENS.map(([, c1, c2], i) => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 640;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(512, 230, 40, 512, 320, 720);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.fillRect(0, 0, 1024, 640);
    const S = 230;
    if (logos[i]) x.drawImage(logos[i], 512 - S / 2, 320 - S / 2, S, S);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = maxAniso;
    return t;
  });
  const glows = SCREENS.map((v) => new THREE.Color(v[3]));

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const decal = (w, h, draw, o) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = maxAniso;
    return std({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, ...o });
  };
  const lit = { aoMap: ao, emissiveMap: glow, emissive: glows[0].clone() }; // baked shadows + screen light
  const screenMat = std({ color: 0x000000, roughness: 0.05, emissive: 0xffffff, emissiveMap: screenTexs[0], envMap: scene.environment, envMapIntensity: 0.4, toneMapped: false });
  // Bead-blasted aluminium: a very fine grain that only shows up close
  const gc = document.createElement('canvas'); gc.width = gc.height = 256;
  const gx = gc.getContext('2d'), gd = gx.createImageData(256, 256);
  for (let i = 0; i < gd.data.length; i += 4) { gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = 205 + Math.random() * 50; gd.data[i + 3] = 255; }
  gx.putImageData(gd, 0, 0);
  const grainTex = new THREE.CanvasTexture(gc);
  grainTex.wrapS = grainTex.wrapT = THREE.RepeatWrapping; grainTex.repeat.set(14, 10); grainTex.anisotropy = maxAniso;
  const grain = { roughnessMap: grainTex };
  const mats = {
    aluminium: std({ color: 0xd6d6d9, metalness: 1, roughness: 0.31, ...grain, ...lit }),
    shell: std({ color: 0xd6d6d9, metalness: 1, roughness: 0.31, ...grain }),
    rubber: std({ color: 0x0c0c0d, roughness: 0.6 }),
    trackpad: std({ color: 0xcfd0d3, metalness: 0.92, roughness: 0.27, ...lit }),
    key: std({ map: keys, roughness: 0.5, ...lit }),
    black: std({ color: 0x0c0c0d, roughness: 0.55, aoMap: ao }),
    metal: std({ color: 0x3a3a40, metalness: 0.8, roughness: 0.25 }),
    glass: std({ color: 0x020203, roughness: 0.05, envMap: scene.environment, envMapIntensity: 0.4 }),
    display: screenMat,
    // the /_ mark on the back of the lid, polished black like the apple on a real Mac
    mark: decal(320, 320, (x) => {
      x.fillStyle = '#111113';
      x.beginPath(); x.moveTo(76, 224); x.lineTo(110, 224); x.lineTo(154, 84); x.lineTo(120, 84); x.closePath(); x.fill();
      x.beginPath(); x.roundRect(180, 196, 72, 28, 3); x.fill();
    }, { metalness: 0.3, roughness: 0.12 }),
    chin: decal(512, 112, (x) => {
      x.fillStyle = '#a9a9ad'; x.font = '500 62px -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('/legacy_', 256, 56);
    }, { roughness: 0.3 })
  };
  const model = gltf.scene;
  model.traverse((o) => {
    if (!o.isMesh) return;
    const m = mats[o.material.name];
    m.vertexColors = !!o.geometry.attributes.color && !m.transparent && m !== screenMat;
    o.material = m;
  });
  const litMats = [mats.aluminium, mats.trackpad, mats.key];
  const GLOW = [0.09, 0.09, 0.006];
  const showScreen = (i) => {
    screenMat.emissiveMap = screenTexs[i];
    litMats.forEach((m, k) => m.emissive.copy(glows[i]).multiplyScalar(GLOW[k]));
  };
  showScreen(0);

  // It stands on the page with its own baked shadow, and turns around the middle of its footprint.
  const box = new THREE.Box3().setFromObject(model);
  const cz = (box.min.z + box.max.z) / 2;
  const R = Math.hypot(box.max.x, box.max.z - cz);
  const size = box.getSize(new THREE.Vector3());
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(64, 64), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: ground, transparent: true, depthWrite: false, toneMapped: false }));
  shadow.geometry.attributes.uv.array.forEach((v, i, a) => { if (i % 2) a[i] = 1 - v; });
  shadow.rotation.x = -Math.PI / 2;
  const pivot = new THREE.Group();
  model.position.z = shadow.position.z = -cz;
  pivot.add(shadow, model);
  scene.add(pivot);

  let dist = 100;
  const target = new THREE.Vector3(0, size.y * 0.35, 0);
  function placeCamera(extra) {
    const e = ELEV + extra;
    camera.position.set(0, target.y + dist * Math.sin(e), dist * Math.cos(e));
    camera.lookAt(target);
  }

  function resize() {
    const w = mount.clientWidth, h = Math.min(mount.clientHeight, Math.round(w * 0.9));
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the camera so the laptop never gets clipped at any angle: the spinning footprint
    // (half-diagonal R) must fit the width, the laptop seen from above the height.
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const zW = R / (tanH * camera.aspect);
    const zH = (size.y * Math.cos(ELEV) + 2 * R * Math.sin(ELEV)) / 2 / tanH;
    dist = (Math.max(zW, zH) + R * 0.35) * SHRINK;
    placeCamera(0);
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(mount);

  // Drag to rotate (horizontal spins 360°, vertical tilts a little). Vertical page scroll still works on touch.
  let ry = fixedRy !== null ? fixedRy : -0.5, rx = 0, vy = 0, vx = 0, dragging = false, lastX = 0, lastY = 0, idleAt = performance.now();
  const t0 = performance.now(); // first frame = the poster: Claude on screen, spin eases in
  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; vy = vx = 0;
    el.setPointerCapture(e.pointerId); mount.classList.add('grabbing', 'touched');
  });
  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    vy = dx * 0.012; vx = dy * 0.006;
    ry += vy; rx = THREE.MathUtils.clamp(rx + vx, -0.3, 0.5);
  });
  const end = () => { dragging = false; idleAt = performance.now(); mount.classList.remove('grabbing'); };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);

  let visible = true;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(mount);

  // Adaptive quality: if frames are slow, drop the resolution; if still slow, only draw while dragging.
  let last = performance.now(), slow = 0, frames = 0, lite = false, forced = false;
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = now - last;
    const dt = Math.min(0.05, raw / 1000); last = now;
    if ((!visible || document.hidden) && !forced) return;
    if (lite && !dragging && Math.abs(vy) < 0.0005) return;
    if (++frames > 20 && frames < 400) {
      slow = raw > 40 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 25) {
        if (dpr > 1) { dpr = 1; renderer.setPixelRatio(1); resize(); }
        else lite = true;
        slow = 0;
      }
    }
    if (!dragging) {
      // inertia, then ease back into the slow auto spin
      vy *= 0.94; vx *= 0.9;
      ry += vy;
      rx += (0 - rx) * 0.04;
      if (!reduce && now - idleAt > 1200) ry += AUTO_SPEED * dt * Math.min(1, (now - idleAt - 1200) / 1500);
    }
    // screen logos: hard cut every SWAP_MS
    const si = reduce ? 0 : Math.floor(Math.max(0, now - t0) / SWAP_MS) % screenTexs.length;
    if (screenMat.emissiveMap !== screenTexs[si]) showScreen(si);
    pivot.rotation.y = ry;
    placeCamera(rx); // vertical drag moves the camera up/down instead of tilting the laptop
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  // The still poster (same first frame) shows while loading; once the live canvas has faded in, drop it
  setTimeout(() => mount.classList.add('live'), 900);
  if (params.has('debug')) { window.__macFrame = (t) => { last = t - 16; forced = true; frame(t); forced = false; }; window.__macSet = (v) => { ry = v; vy = 0; }; }
  mount.classList.add('ready');
}

start().catch(() => mount && mount.classList.add('nogl'));
