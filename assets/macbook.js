// Floating 3D MacBook Pro in the hero. Drag to spin it on its own axis; it keeps turning slowly when left alone.
// Model: mac-draco.glb from the "floating-laptop" example in github.com/pmndrs/examples (MIT © Poimandres).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const mount = document.getElementById('macbook');
const params = new URLSearchParams(location.search);
const fixedRy = params.has('ry') ? parseFloat(params.get('ry')) : null; // for screenshots
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || fixedRy !== null;

const OPEN = -0.44;      // lid angle
const LID_THICK = 2.3;   // lid thickness multiplier
const ELEV = 0.46;       // camera looks down at the laptop (rad): the same front view as before, without tilting the model
const SHRINK = 1.14;     // >1 = smaller laptop in its box
const SWAP_MS = 500;     // screen logo change

// Apps from the guides, shown on the screen in their own colour over a dark brand-tinted background
const SCREENS = [
  ['claude', '#2a1d18', '#141010'],
  ['vscode', '#0d2a44', '#0a1420'],
  ['spotify', '#1c2a20', '#0f0f10'],
  ['ffmpeg', '#16301b', '#0c140e'],
  ['python', '#1c2a3d', '#0e1520'],
  ['alexa', '#0b2c38', '#081419'],
  ['graphify', '#1d2433', '#0e121a']
];
const AUTO_SPEED = 0.35; // rad/s when idle

function hasWebGL() {
  const c = document.createElement('canvas');
  return !!(c.getContext('webgl2') || c.getContext('webgl'));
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
    renderer = new THREE.WebGLRenderer({ antialias: devicePixelRatio < 2, alpha: true, powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: !params.has('debug'), preserveDrawingBuffer: params.has('debug') });
  } catch (e) { mount.classList.add('nogl'); return; }
  let dpr = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(dpr);
  Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 1.15;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);
  camera.position.set(0, 4.2, 26);
  camera.lookAt(0, -1.1, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(6, 10, 8);
  scene.add(key);

  // Load model + screen texture
  const draco = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const [gltf, logos] = await Promise.all([
    loader.loadAsync('/assets/models/mac-draco.glb'),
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
    t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  });
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTexs[0], toneMapped: false });

  const model = gltf.scene;
  let screenMesh = null;
  model.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    if (o.material.name === 'screen.001') {
      o.material = screenMat;
      screenMesh = o;
    } else if (o.material.name === 'aluminium') {
      o.material.metalness = 0.95; o.material.roughness = 0.28; o.material.envMapIntensity = 1.6;
    }
  });
  const hinge = model.getObjectByName('screenflip');
  if (hinge) hinge.rotation.x = OPEN;
  // Thicker lid: scale the lid along its thinnest axis
  const lid = model.getObjectByName('screen');
  if (lid) {
    const lb = new THREE.Box3();
    lid.traverse((o) => { if (o.isMesh) { o.geometry.computeBoundingBox(); lb.union(o.geometry.boundingBox); } });
    const d = lb.getSize(new THREE.Vector3());
    const axis = d.x < d.y ? (d.x < d.z ? 'x' : 'z') : (d.y < d.z ? 'y' : 'z');
    lid.scale[axis] *= LID_THICK;
  }
  model.updateMatrixWorld(true);

  // /_ logo on the back of the lid (where the apple would be)
  if (hinge && screenMesh) {
    const geo = screenMesh.geometry; geo.computeBoundingBox();
    const centreW = screenMesh.localToWorld(geo.boundingBox.getCenter(new THREE.Vector3()));
    const sizeL = geo.boundingBox.getSize(new THREE.Vector3());
    const n = new THREE.Vector3().fromBufferAttribute(geo.attributes.normal, 0).transformDirection(screenMesh.matrixWorld);
    const ray = new THREE.Raycaster(centreW.clone().addScaledVector(n, -20), n.clone());
    const hit = ray.intersectObjects(model.children, true).find((h) => h.object !== screenMesh);
    if (hit) {
      // the /_ mark in black, no background (like the apple on a real Mac)
      const lc = document.createElement('canvas'); lc.width = lc.height = 320;
      const lx = lc.getContext('2d'), k = 2;
      lx.fillStyle = '#111113';
      lx.beginPath(); lx.moveTo(38 * k, 112 * k); lx.lineTo(55 * k, 112 * k); lx.lineTo(77 * k, 42 * k); lx.lineTo(60 * k, 42 * k); lx.closePath(); lx.fill();
      lx.beginPath(); lx.roundRect(90 * k, 98 * k, 36 * k, 14 * k, 3); lx.fill();
      const tex = new THREE.CanvasTexture(lc); tex.colorSpace = THREE.SRGBColorSpace;
      const s = Math.max(sizeL.x, sizeL.y, sizeL.z) * 0.22;
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshStandardMaterial({ map: tex, transparent: true, metalness: 0.3, roughness: 0.18, polygonOffset: true, polygonOffsetFactor: -2 }));
      decal.position.copy(hit.point).addScaledVector(n, -0.004);
      decal.lookAt(decal.position.clone().addScaledVector(n, -1));
      hinge.attach(decal);
    }
  }

  // Spin axis: a true vertical line through the centre of the base (not the bounding box,
  // which the open lid pushes backwards), so the laptop turns in place like on a turntable.
  const pivot = new THREE.Group();
  const box = new THREE.Box3().setFromObject(model);
  const baseBox = new THREE.Box3();
  ['base', 'keyboard'].forEach((nm) => { const o = model.getObjectByName(nm); if (o) baseBox.expandByObject(o); });
  const bc = (baseBox.isEmpty() ? box : baseBox).getCenter(new THREE.Vector3());
  const centre = new THREE.Vector3(bc.x, box.getCenter(new THREE.Vector3()).y, bc.z);
  model.position.sub(centre);
  // largest horizontal distance from the axis: what has to fit while spinning
  let R = 0;
  for (const x of [box.min.x, box.max.x]) for (const z of [box.min.z, box.max.z]) R = Math.max(R, Math.hypot(x - centre.x, z - centre.z));
  pivot.add(model);
  // the model already faces +z (towards the camera)
  const floater = new THREE.Group();
  floater.add(pivot);
  scene.add(floater);
  const size = box.getSize(new THREE.Vector3());
  const floorY = -size.y / 2 - 2.2;

  // Soft contact shadow that breathes with the float
  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const sx = sc.getContext('2d');
  const g = sx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(.55, 'rgba(0,0,0,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  sx.fillStyle = g; sx.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(size.x * 1.25, size.z * 1.05),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = floorY;
  scene.add(shadow);

  let dist = 26;
  const target = new THREE.Vector3(0, -0.5, 0);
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
    // keep the whole laptop in frame on narrow screens
    // Fit the camera so the laptop never gets clipped at any angle: the spinning footprint
    // (half-diagonal R) must fit the width, the laptop plus float the height.
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const zW = (R * 1.04) / (tanH * camera.aspect);
    const zH = (Math.max(size.y, size.z * 0.75) * 0.5 + 1.6) / tanH;
    dist = (Math.max(zW, zH) + R * 0.35) * SHRINK;
    placeCamera(0);
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(mount);

  // Drag to rotate (horizontal spins 360°, vertical tilts a little). Vertical page scroll still works on touch.
  let ry = fixedRy !== null ? fixedRy : -0.5, rx = 0, vy = 0, vx = 0, dragging = false, lastX = 0, lastY = 0, idleAt = performance.now();
  const t0 = performance.now(); // first frame = the poster: no float offset, Claude on screen, spin eases in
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
    ry += vy; rx = THREE.MathUtils.clamp(rx + vx, -0.35, 0.3);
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
    if (screenMat.map !== screenTexs[si]) screenMat.map = screenTexs[si];
    pivot.rotation.y = ry;
    placeCamera(rx); // vertical drag moves the camera up/down instead of tilting the laptop
    const bob = reduce ? 0 : Math.sin(Math.max(0, now - t0) / 1100) * 0.35;
    floater.position.y = bob;
    const s = 1 - bob * 0.12;
    shadow.scale.set(s, s, 1);
    shadow.material.opacity = 0.9 - bob * 0.5;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  // The still poster (same first frame) shows while loading; once the live canvas has faded in, drop it
  setTimeout(() => mount.classList.add('live'), 900);
  if (params.has('debug')) { window.__macFrame = (t) => { last = t - 16; forced = true; frame(t); forced = false; }; window.__macSet = (v) => { ry = v; vy = 0; }; }
  mount.classList.add('ready');
}

start().catch(() => mount && mount.classList.add('nogl'));
