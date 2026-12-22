// 3D MacBook Pro in the hero. Drag to spin it on its own axis; it keeps turning slowly when left alone.
// Model: the 13" Retina MacBook Pro (late 2013) these guides are tested on, built and lit in Blender by
// modelo.py. This is the source: `npm run build` here bundles it, with only the parts of three.js it uses, into
// /assets/macbook.js. Occlusion is baked; reflections (studio, and the lid on the metal) are computed live.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// The same file mounts the laptop of «Elige tu macOS» (_includes/piezas/mac.html): mac-liso.glb, the hero's laptop with
// plain sides and no name under the screen. assets/piezas.js draws its screen on a canvas and says how bright it is.
const hero = document.getElementById('macbook');
const picker = document.querySelector('.luz__mac');
const params = new URLSearchParams(location.search);
const fixedRy = params.has('ry') ? parseFloat(params.get('ry')) : null; // for screenshots
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || fixedRy !== null;

const ELEV = 0.46;       // camera looks down at the laptop (rad)
const SHRINK = 1.14;     // >1 = smaller laptop in its box
const SWAP_MS = 500;     // screen logo change
// Stage: floating laptop, camera and shadow. The new model is scaled to exactly this footprint.
const STAGE = { width: 8.812, deckY: -2.596, w: 8.811, h: 5.689, d: 8.836, R: 7.288 };
const LID = { tilt: 0.4398, hinge: [0, 0.86, -10.3], bottom: 0.42, w: 31.4, h: 21.3, sw: 28.65, sh: 17.9, sv: 11.45 }; // cm, as in modelo.py

// Every app with a guide, shown on the screen in its own colours (assets/models/logos/<name>.svg) over a dark background
// tinted with the brand colour, which is also the light the screen throws on the keyboard. The first one is on the poster.
const SCREENS = [
  ['claude', '#d97757'], ['chrome', '#4c8bf5'], ['vscode', '#2f8fdc'], ['spotify', '#1ed760'],
  ['chatgpt', '#d8d8dc'], ['discord', '#5865f2'], ['firefox', '#ff7139'], ['office', '#eb3c00'],
  ['whatsapp', '#25d366'], ['claude-code', '#d97757'], ['steam', '#9fb4c8'], ['blender', '#ea7600'],
  ['github', '#d8d8dc'], ['zoom', '#0b5cff'], ['gemini', '#4c8bf5'], ['python', '#5a8fc0'],
  ['vlc', '#ff8800'], ['telegram', '#2aabee'], ['slack', '#e01e5a'], ['obsidian', '#a78bfa'],
  ['ffmpeg', '#3f9c46'], ['notion', '#d8d8dc'], ['brave', '#fb542b'], ['google-drive', '#ffcf48'],
  ['codex', '#8f8cff'], ['dropbox', '#0061ff'], ['node', '#539e43'], ['signal', '#3a76f0'],
  ['obs', '#b8bcc8'], ['postman', '#ff6c37'], ['edge', '#1fb0c9'], ['homebrew', '#fbb040'],
  ['deepseek', '#4d6bfe'], ['libreoffice', '#18a303'], ['xcode', '#1c9cf0'], ['audacity', '#5b7cff'],
  ['electron', '#9feaf9'], ['git', '#de4c36'], ['opera', '#ff1b2d'], ['uv', '#de5fe9'],
  ['alexa', '#22b8e0'], ['graphify', '#8a9cc8'], ['photoshop', '#31a8ff'], ['teams', '#7b83eb'],
  ['minecraft', '#54a732'], ['docker', '#2396ed']
];
const AUTO_SPEED = 0.35; // rad/s when idle
const PIECE = { ry: -0.3, sway: 0.22, shrink: 0.95 }; // the picker's laptop faces the reader: it sways instead of spinning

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
  panel(7, 3, 6, -7, 15, 2.2);        // light bounced off the floor: soft gradient on the back of the lid
  panel(8, 6, -8, -9, 13, 0.25);
  return room;
}

// The metal mirrors the lid: the ray reflected off the deck is tested against the lid's rectangle, whose edges and colours
// blur with distance, so the aluminium darkens softly towards the screen and picks up its light, like the real one.
function mirrorLid(mat, U, spread, amount) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec3 lidC, lidU, lidV, lidN; uniform vec4 lidScreen; uniform sampler2D lidMap; uniform vec3 lidBack;
      vec4 lidRay(vec3 p, vec3 d) {
        float dn = dot(d, lidN), t = dot(lidC - p, lidN) / dn;
        if (t < 0.0) return vec4(0.0);
        vec3 q = p + d * t - lidC;
        vec2 uv = vec2(dot(q, lidU) / dot(lidU, lidU), dot(q, lidV) / dot(lidV, lidV)); // -1..1 inside the lid
        float r = ${spread.toFixed(3)} * (t + 0.25);
        vec2 b = vec2(r / length(lidU), r / length(lidV));
        vec2 e = smoothstep(1.0 + b, 1.0 - b, abs(uv));
        vec2 s = (uv - lidScreen.xy) / lidScreen.zw;
        vec2 inS = smoothstep(1.0 + b, 1.0 - b, abs(s));
        vec3 c = dn < 0.0 ? textureLod(lidMap, clamp(vec2(s.x, -s.y) * 0.5 + 0.5, 0.0, 1.0), clamp(log2(b.x * 1024.0), 3.0, 8.0)).rgb * inS.x * inS.y + 0.015 : lidBack;
        return vec4(c, e.x * e.y);
      }`).replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
      {
        vec4 lid = lidRay(-vViewPosition, reflect(-geometryViewDir, geometryNormal));
        radiance = mix(radiance, lid.rgb, lid.a * ${amount.toFixed(2)});
      }`);
  };
  return mat;
}

// Lets the browser answer taps and scrolls between the heavy steps
const breathe = () => new Promise((ok) => setTimeout(ok));

// piece: null for the hero; for the picker { canvas, light (0..1), dirty }, kept up to date by assets/piezas.js
async function start(mount, piece) {
  if (!mount || !hasWebGL()) { mount && mount.classList.add('nogl'); return; }

  // Layout guard: the box keeps its own size even if an old cached stylesheet is in use,
  // so the canvas can never push its container taller (and loop).
  if (getComputedStyle(mount).position === 'static') mount.style.position = 'relative';
  if (!piece) mount.style.aspectRatio = '1 / 0.86';
  mount.style.overflow = 'hidden';


  let renderer;
  try {
    // Refuse software rendering (very slow on old Macs): show the still image instead.
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: !params.has('debug'), preserveDrawingBuffer: params.has('debug') });
  } catch (e) { mount.classList.add('nogl'); return; }
  let dpr = Math.min(Math.max(devicePixelRatio, 2), 3); // at least 2: small key legends stay sharp on any screen
  renderer.setPixelRatio(dpr);
  Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio(), 0.015).texture;
  await breathe();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 100);

  // Load model + screen texture
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const loadTex = async (name, srgb) => {
    const t = new THREE.Texture(await loadImg('/assets/models/' + name));
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso; t.flipY = false; t.needsUpdate = true;
    return t;
  };
  // Logos load a few ahead of the screen that shows them and are rasterised once; one that fails is skipped
  const LOGO = 230, logos = [];
  const loadLogo = async (i) => {
    if (logos[i] !== undefined) return;
    logos[i] = false; // on its way
    const img = await loadImg('/assets/models/logos/' + SCREENS[i][0] + '.svg');
    if (!img) { logos[i] = null; return; }
    const c = document.createElement('canvas'); c.width = c.height = LOGO;
    c.getContext('2d').drawImage(img, 0, 0, LOGO, LOGO);
    logos[i] = c;
  };
  const [gltf, ao, glow] = await Promise.all([
    loader.loadAsync('/assets/models/' + (piece ? 'mac-liso.glb' : 'mac.glb')),
    loadTex('deck.jpg'), loadTex('glow.jpg'),
    piece ? null : loadLogo(0)
  ]);
  // One texture for the screen, redrawn on every change: logo centred, all the same size, no text
  const glows = SCREENS.map((v) => new THREE.Color(v[1]));
  const sctx = (piece ? piece.canvas : Object.assign(document.createElement('canvas'), { width: 1024, height: 640 })).getContext('2d');
  const screenTex = new THREE.CanvasTexture(sctx.canvas);
  screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.flipY = false; screenTex.anisotropy = maxAniso;
  const tint = (hex, k) => 'rgb(' + [1, 3, 5].map((p) => Math.round(parseInt(hex.slice(p, p + 2), 16) * k + 15 * (1 - k))).join() + ')';

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const decal = (w, h, draw, o) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = maxAniso;
    return std({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, ...o });
  };
  const lit = { aoMap: ao, emissiveMap: glow, emissive: glows[0].clone() }; // baked shadows + screen light
  const screenMat = std({ color: 0x000000, roughness: 0.05, emissive: 0xffffff, emissiveMap: screenTex, envMap: scene.environment, envMapIntensity: 0.16, toneMapped: false });
  // Bead-blasted aluminium: a very fine grain that only shows up close
  const gc = document.createElement('canvas'); gc.width = gc.height = 256;
  const gx = gc.getContext('2d'), gd = gx.createImageData(256, 256);
  for (let i = 0; i < gd.data.length; i += 4) { gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = 205 + Math.random() * 50; gd.data[i + 3] = 255; }
  gx.putImageData(gd, 0, 0);
  const grainTex = new THREE.CanvasTexture(gc);
  grainTex.wrapS = grainTex.wrapT = THREE.RepeatWrapping; grainTex.repeat.set(14, 10); grainTex.anisotropy = maxAniso;
  const grain = { roughnessMap: grainTex };
  const mats = {
    aluminium: std({ color: 0xe3e3e6, metalness: 1, roughness: 0.31, envMap: scene.environment, envMapIntensity: 1.22, ...grain, ...lit }),
    shell: std({ color: 0xe3e3e6, metalness: 1, roughness: 0.24, envMap: scene.environment, envMapIntensity: 1.15, ...grain }),
    rubber: std({ color: 0x0c0c0d, roughness: 0.6 }),
    trackpad: std({ color: 0xd9dadd, metalness: 0.95, roughness: 0.25, envMap: scene.environment, envMapIntensity: 1.18, ...lit }),
    key: std({ color: 0x141416, roughness: 0.44, ...lit }), // plain, no legends
    black: std({ color: 0x0c0c0d, roughness: 0.55, aoMap: ao }),
    metal: std({ color: 0x3a3a40, metalness: 0.8, roughness: 0.25 }),
    glass: std({ color: 0x020203, roughness: 0.05, envMap: scene.environment, envMapIntensity: 0.22 }),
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
  const v3 = () => ({ value: new THREE.Vector3() });
  const U = { lidC: v3(), lidU: v3(), lidV: v3(), lidN: v3(), lidMap: { value: screenTex }, lidBack: { value: new THREE.Color(0.42, 0.42, 0.43) },
    lidScreen: { value: new THREE.Vector4(0, (LID.sv - LID.bottom - LID.h / 2) / (LID.h / 2), LID.sw / LID.w, LID.sh / LID.h) } };
  mirrorLid(mats.aluminium, U, 0.42, 0.62); mirrorLid(mats.trackpad, U, 0.36, 0.6); mirrorLid(mats.key, U, 0.5, 0.8); mirrorLid(mats.black, U, 0.5, 0.8);
  const model = gltf.scene;
  model.traverse((o) => {
    if (!o.isMesh) return;
    const m = mats[o.material.name];
    m.vertexColors = !!o.geometry.attributes.color && !m.transparent && m !== screenMat;
    o.material = m;
  });
  const litMats = [mats.aluminium, mats.trackpad, mats.key];
  const GLOW = [0.09, 0.09, 0.006];
  let shownScreen = 0;
  const WHITE = new THREE.Color(0xe8f0ff);
  const showScreen = (i) => {
    if (piece) {
      piece.dirty = false; screenTex.needsUpdate = true;
      litMats.forEach((m, k) => m.emissive.copy(WHITE).multiplyScalar(GLOW[k] * piece.light));
      return;
    }
    shownScreen = i;
    const g = sctx.createRadialGradient(512, 230, 40, 512, 320, 720);
    g.addColorStop(0, tint(SCREENS[i][1], 0.14)); g.addColorStop(1, tint(SCREENS[i][1], 0.03));
    sctx.fillStyle = g; sctx.fillRect(0, 0, 1024, 640);
    if (logos[i]) sctx.drawImage(logos[i], 512 - LOGO / 2, 320 - LOGO / 2);
    screenTex.needsUpdate = true;
    litMats.forEach((m, k) => m.emissive.copy(glows[i]).multiplyScalar(GLOW[k]));
  };
  showScreen(0);

  // Same size, place and turning point as always: the deck's centre is the spin axis, so it turns in place.
  const scale = STAGE.width / LID.w;
  model.scale.setScalar(scale);
  model.position.y = STAGE.deckY - scale;             // the deck is 1 cm above the model's origin
  const pivot = new THREE.Group();
  pivot.add(model);
  const floater = new THREE.Group();
  floater.add(pivot);
  scene.add(floater);

  // Soft shadow on the floor, breathing with the float. Fine noise hides the banding of long gradients.
  const sc = document.createElement('canvas'); sc.width = sc.height = 512;
  const sx = sc.getContext('2d'), sd = sx.createImageData(512, 512);
  for (let i = 0; i < 512 * 512; i++) {
    const r = Math.max(0, (Math.hypot(i % 512 - 255.5, (i / 512 | 0) - 255.5) / 256 - 1 / 32) / (31 / 32));
    const a = r < 0.55 ? 0.42 - (0.42 - 0.16) * r / 0.55 : Math.max(0, 0.16 * (1 - r) / 0.45);
    sd.data[i * 4 + 3] = a > 0 ? a * 255 + Math.random() : 0;
  }
  sx.putImageData(sd, 0, 0);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(STAGE.w * 1.25, STAGE.d * 1.05),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -STAGE.h / 2 - 2.2;
  scene.add(shadow);

  let dist = 26;
  const target = new THREE.Vector3(0, -0.5, 0);
  // the lid's rectangle, in the model's own space
  const st = Math.sin(LID.tilt), ct = Math.cos(LID.tilt), mid = LID.bottom + LID.h / 2;
  const lidAt = [new THREE.Vector3(LID.hinge[0], LID.hinge[1] + ct * mid, LID.hinge[2] - st * mid), new THREE.Vector3(LID.w / 2, 0, 0),
    new THREE.Vector3(0, ct * LID.h / 2, -st * LID.h / 2), new THREE.Vector3(0, st, ct)];
  const toView = new THREE.Matrix4();
  function draw() {
    scene.updateMatrixWorld(); camera.updateMatrixWorld();
    toView.multiplyMatrices(camera.matrixWorldInverse, model.matrixWorld);
    U.lidC.value.copy(lidAt[0]).applyMatrix4(toView);
    U.lidU.value.copy(lidAt[1]).transformDirection(toView).multiplyScalar(LID.w / 2 * scale);
    U.lidV.value.copy(lidAt[2]).transformDirection(toView).multiplyScalar(LID.h / 2 * scale);
    U.lidN.value.copy(lidAt[3]).transformDirection(toView);
    renderer.render(scene, camera);
  }
  function placeCamera(extra) {
    const e = ELEV + extra;
    camera.position.set(0, target.y + dist * Math.sin(e), dist * Math.cos(e));
    camera.lookAt(target);
  }

  let shown = false;
  function resize() {
    const w = mount.clientWidth, h = Math.min(mount.clientHeight, Math.round(w * 0.9));
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the camera so the laptop never gets clipped at any angle: the spinning footprint
    // (half-diagonal R) must fit the width, the laptop seen from above the height.
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const zW = (STAGE.R * 1.04) / (tanH * camera.aspect);
    const zH = (Math.max(STAGE.h, STAGE.d * 0.75) * 0.5 + 1.6) / tanH;
    dist = (Math.max(zW, zH) + STAGE.R * 0.35) * (piece ? PIECE.shrink : SHRINK);
    placeCamera(0);
    camera.updateProjectionMatrix();
    if (shown) draw(); // resizing clears the canvas: repaint at once, no blank flash
  }

  // Drag to rotate (horizontal spins 360°, vertical tilts a little). Vertical page scroll still works on touch.
  let ry = fixedRy !== null ? fixedRy : piece ? PIECE.ry : -0.5, rx = 0, vy = 0, vx = 0, dragging = false, lastX = 0, lastY = 0, idleAt = performance.now();
  let swapAt = 0;
  const queueLogos = () => { for (let k = 1; k <= 6; k++) loadLogo((shownScreen + k) % SCREENS.length); };
  let t0 = 0; // set when the live canvas replaces the poster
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
    if (lite && !dragging && Math.abs(vy) < 0.0005 && !(piece && piece.dirty)) return;
    if (++frames > 20 && frames < 400) {
      slow = raw > 40 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 25) {
        if (dpr > 1) { dpr = dpr > 1.5 ? 1.5 : 1; renderer.setPixelRatio(dpr); resize(); }
        else lite = true;
        slow = 0;
      }
    }
    if (!dragging) {
      // inertia, then ease back into the slow auto spin
      vy *= 0.94; vx *= 0.9;
      ry += vy;
      rx += (0 - rx) * 0.04;
      if (piece) {
        // back to the front by the shortest way, then a slow sway that starts from the resting pose
        const turn = Math.round((ry - PIECE.ry) / (2 * Math.PI)) * 2 * Math.PI, rest = now - idleAt - 1200;
        if (!reduce && rest > 0) ry += (turn + PIECE.ry + PIECE.sway * Math.sin(rest / 2400) - ry) * Math.min(1, rest / 1500) * 0.06;
      } else if (!reduce && now - idleAt > 1200) ry += AUTO_SPEED * dt * Math.min(1, (now - idleAt - 1200) / 1500);
    }
    // screen logos: hard cut every SWAP_MS
    if (piece) { if (piece.dirty) showScreen(); }
    else if (!reduce && now >= swapAt) {
      let i = shownScreen;
      do i = (i + 1) % SCREENS.length; while (logos[i] === null);
      if (logos[i]) { showScreen(i); queueLogos(); swapAt = Math.max(swapAt + SWAP_MS, now); }
    }
    pivot.rotation.y = ry;
    placeCamera(rx); // vertical drag moves the camera up/down instead of tilting the laptop
    const bob = reduce ? 0 : Math.sin(Math.max(0, now - t0) / 1100) * 0.35;
    floater.position.y = bob;
    const s = 1 - bob * 0.12;
    shadow.scale.set(s, s, 1);
    shadow.material.opacity = 0.9 - bob * 0.5;
    draw();
  }
  // The poster is a capture of this exact first frame. Upload and compile everything behind it, draw that same frame,
  // and only then swap one for the other in a single step: nothing blank, no jump. The turn starts from there.
  shadow.material.opacity = 0.9;
  pivot.rotation.y = ry;
  resize();
  for (const t of [screenTex, ao, glow, grainTex]) { await breathe(); renderer.initTexture(t); }
  await renderer.compileAsync(scene, camera);
  shown = true;
  draw();
  const nextFrame = () => new Promise(requestAnimationFrame);
  await nextFrame(); draw(); await nextFrame();
  mount.classList.add('ready', 'live');
  new ResizeObserver(resize).observe(mount);
  t0 = last = idleAt = performance.now();
  swapAt = t0 + SWAP_MS;
  requestAnimationFrame(frame);
  if (!reduce && !piece) queueLogos(); // the other logos load once the laptop is on
  if (params.has('debug') && piece) {
    // Where the screen's corners fall (0..1 of the box): piezas.js lays the flat screen there while the 3D is off
    window.__luzCorners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([u, v]) => {
      const y = LID.sv - LID.bottom - LID.h / 2 + v * LID.sh / 2;
      const p = lidAt[0].clone().addScaledVector(lidAt[2], y / (LID.h / 2)).add(new THREE.Vector3(u * LID.sw / 2, 0, 0)).addScaledVector(lidAt[3], 0.02);
      p.applyMatrix4(model.matrixWorld).project(camera);
      return [(p.x + 1) / 2, (1 - p.y) / 2];
    });
  } else if (params.has('debug')) { window.__macFrame = (t) => { last = t - 16; forced = true; frame(t); forced = false; }; window.__macSet = (v) => { ry = v; vy = 0; }; }
}

start(hero, null).catch(() => hero && hero.classList.add('nogl'));
if (picker && picker.piece) {
  const go = () => start(picker, picker.piece).catch(() => {}); // its own still image stays
  if (!('IntersectionObserver' in window)) go();
  else {
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '400px' });
    io.observe(picker);
  }
}
