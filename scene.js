// 3D tawaf guide. Built from simple shapes, no model files.
// Layout: +z is the door wall, so the Black Stone corner is front-left (-x,+z),
// Hijr Ismail is on +x, the Yemeni corner is back-left (-x,-z). Tawaf runs counter-clockwise from above.
import * as THREE from "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.module.min.js";

const W = 11.7, D = 10.4, H = 13.1;
const GOLD = 0xD9A62A;

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d", { willReadFrequently: true }), w, h);   // CPU canvas: some GPUs upload accelerated ones as black
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Cloth wall: black weave with an abstract gold band (ornament only, no imitation of the Quranic text).
function clothTex(door) {
  return canvasTex(1024, 1146, (g, w, h) => {
    g.fillStyle = "#121216"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(255,255,255,.035)"; g.lineWidth = 2;
    for (let y = 0; y < h; y += 26) { g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + (x / 32 % 2 ? 13 : 0)); g.stroke(); }
    const by = h * .235, bh = h * .075, grd = g.createLinearGradient(0, by, 0, by + bh);
    grd.addColorStop(0, "#F0C860"); grd.addColorStop(.5, "#C8921C"); grd.addColorStop(1, "#E7B94A");
    g.fillStyle = grd; g.fillRect(0, by, w, bh);
    g.fillStyle = "#17150f"; g.fillRect(0, by + 9, w, bh - 18);
    g.strokeStyle = "#E3B347"; g.lineWidth = 5;
    for (let x = 14; x < w; x += 44) {
      const m = by + bh / 2;
      g.beginPath(); g.moveTo(x, m + 22); g.quadraticCurveTo(x + 11, m - 34, x + 22, m); g.quadraticCurveTo(x + 33, m + 30, x + 44, m - 20); g.stroke();
      g.beginPath(); g.arc(x + 22, m - 21, 3.5, 0, 7); g.stroke();
    }
    g.fillStyle = "#C8921C";
    for (const x of door ? [.1, .72, .9] : [.14, .38, .62, .86]) { g.fillRect(w * x - 52, h * .345, 104, 40); g.fillStyle = "#17150f"; g.fillRect(w * x - 45, h * .345 + 7, 90, 26); g.fillStyle = "#C8921C"; }
    if (door) {
      const dx = w * .335, dw = w * .21;           // door sits near the Black Stone corner (left)
      g.fillStyle = "#C8921C"; g.fillRect(dx - dw / 2, h * .33, dw, h * .5);
      g.fillStyle = "#15130e"; g.fillRect(dx - dw / 2 + 10, h * .33 + 10, dw - 20, h * .5 - 20);
      g.fillStyle = "#B8841A"; g.fillRect(dx - dw / 2 + 34, h * .47, dw - 68, h * .335);
      g.strokeStyle = "#7A5510"; g.lineWidth = 4; g.beginPath(); g.moveTo(dx, h * .47); g.lineTo(dx, h * .805); g.stroke();
      for (let y = 0; y < 4; y++) for (const s of [-1, 1]) g.strokeRect(dx + (s < 0 ? -dw / 2 + 44 : 10), h * .485 + y * 92, dw / 2 - 54, 78);
      g.strokeStyle = "#C8921C"; g.lineWidth = 3;
      for (let y = 0; y < 4; y++) g.strokeRect(dx - dw / 2 + 24, h * .345 + y * 34, dw - 48, 24);
    }
  });
}

export function start(host, opts) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); }
  catch (e) { host.classList.add("no3d"); return null; }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x1B1951, 78, 128);
  const cam = new THREE.PerspectiveCamera(32, 1, 1, 300);
  scene.add(new THREE.HemisphereLight(0xdfe4ff, 0x8d8aa8, 1.5));
  const sun = new THREE.DirectionalLight(0xfff0cf, 2.6); sun.position.set(-26, 44, 30); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 5, far: 130 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
  scene.add(sun);
  const std = (color, rough = .7, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const marble = std(0xF1F1F4, .55), goldM = std(GOLD, .35, .55);

  // Marble floor with the start line at the Black Stone corner
  const floor = canvasTex(2048, 2048, (g, w) => {
    g.fillStyle = "#C6C8DC"; g.fillRect(0, 0, w, w); const c = w / 2;
    g.strokeStyle = "rgba(60,58,120,.22)"; g.lineWidth = 2;
    for (let r = 200; r < c; r += 34) { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); }
    for (let a = 0; a < 72; a++) { const t = a / 72 * Math.PI * 2; g.beginPath(); g.moveTo(c + 200 * Math.cos(t), c + 200 * Math.sin(t)); g.lineTo(c + c * Math.cos(t), c + c * Math.sin(t)); g.stroke(); }
  });
  const fl = add(new THREE.CircleGeometry(46, 96), new THREE.MeshStandardMaterial({ map: floor, roughness: .45 })); fl.rotation.x = -Math.PI / 2; fl.castShadow = false;

  // Kaaba
  const side = clothTex(false), front = clothTex(true), cloth = t => new THREE.MeshStandardMaterial({ map: t, roughness: .85 });
  add(new THREE.BoxGeometry(W, H, D), [cloth(side), cloth(side), std(0xCFCFD6, .8), std(0x222226), cloth(front), cloth(side)], 0, H / 2 + .35, 0);
  add(new THREE.BoxGeometry(W + .9, .7, D + .9), marble, 0, .35, 0);
  for (const [w, d, x, z] of [[W + .1, .5, 0, D / 2 - .2], [W + .1, .5, 0, -D / 2 + .2], [.5, D, W / 2 - .2, 0], [.5, D, -W / 2 + .2, 0]]) add(new THREE.BoxGeometry(w, .5, d), std(0x17171b, .9), x, H + .55, z);
  const stone = add(new THREE.TorusGeometry(.46, .17, 14, 32), std(0xDADCE4, .25, .8), -W / 2 - .06, 1.9, D / 2 + .06); stone.rotation.y = -Math.PI / 4;
  const inner = add(new THREE.SphereGeometry(.36, 20, 14), std(0x0d0a0a, .3), -W / 2, 1.9, D / 2); inner.scale.set(.8, 1, .8);

  // Hijr Ismail: low half-circle wall on the +x side
  const arc = new THREE.Shape(); arc.absarc(0, 0, 5.9, -Math.PI / 2, Math.PI / 2, false); arc.absarc(0, 0, 4.6, Math.PI / 2, -Math.PI / 2, true);
  const hijr = add(new THREE.ExtrudeGeometry(arc, { depth: 1.35, bevelEnabled: false, curveSegments: 40 }), marble, W / 2 + 2.1, 0, 0); hijr.rotation.x = -Math.PI / 2;

  // Maqam Ibrahim, in front of the door wall
  const mq = new THREE.Group(); mq.position.set(.6, 0, D / 2 + 9.2); scene.add(mq);
  add(new THREE.CylinderGeometry(1.15, 1.25, .7, 8), std(0x33312f), 0, .35, 0, mq);
  add(new THREE.CylinderGeometry(.95, .95, 2, 8), goldM, 0, 1.7, 0, mq);
  add(new THREE.SphereGeometry(.95, 20, 12, 0, 7, 0, Math.PI / 2), goldM, 0, 2.7, 0, mq);
  add(new THREE.CylinderGeometry(.05, .12, .8, 8), goldM, 0, 3.9, 0, mq);

  // Arcade around the mataf
  const N = 56, R = 41, dummy = new THREE.Object3D();
  const cols = new THREE.InstancedMesh(new THREE.CylinderGeometry(.42, .5, 5, 10), marble, N); cols.castShadow = true;
  const arches = new THREE.InstancedMesh(new THREE.TorusGeometry(2.05, .32, 8, 20, Math.PI), std(0xE9DFC9), N);
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + .5) / N * Math.PI * 2;
    dummy.rotation.set(0, 0, 0); dummy.position.set(R * Math.cos(a), 2.5, R * Math.sin(a)); dummy.updateMatrix(); cols.setMatrixAt(i, dummy.matrix);
    dummy.position.set(R * Math.cos(b), 5, R * Math.sin(b)); dummy.rotation.y = Math.PI / 2 - b; dummy.updateMatrix(); arches.setMatrixAt(i, dummy.matrix);
  }
  scene.add(cols, arches);
  const ring = (r0, r1, y, h, mat) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(hole); const m = add(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 90 }), mat, 0, y, 0); m.rotation.x = -Math.PI / 2; return m; };
  ring(R - .6, R + 5, 7.1, 1, marble);

  // People: rows of simple white figures. Each ring turns as one, inner rings faster.
  const body = new THREE.LatheGeometry([[.36, 0], [.34, .5], [.3, 1.05], [.27, 1.3], [.1, 1.42], [.17, 1.52], [.19, 1.66], [.12, 1.8], [0, 1.84]].map(p => new THREE.Vector2(...p)), 9);
  const white = std(0xFFFFFF, .9), tints = [0xffffff, 0xffffff, 0xfbf8f0, 0xffffff, 0xf3efe6, 0xffffff, 0xe9ecf6, 0xffffff, 0x6a6788];
  const rings = [], col = new THREE.Color(); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 18; k++) {
    const r = 18.4 + k * 1.18, n = Math.floor(r * (5.6 - k * .11)), m = new THREE.InstancedMesh(body, white, n);
    for (let i = 0; i < n; i++) {
      const a = (i + rnd() * .55) / n * Math.PI * 2, rr = r + (rnd() - .5) * .45;
      dummy.position.set(rr * Math.cos(a), 0, rr * Math.sin(a)); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(.85 + rnd() * .25);
      dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, col.setHex(tints[Math.floor(rnd() * tints.length)]));
    }
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); rings.push([m, .7 / r]);
  }
  dummy.scale.setScalar(1);

  // Stations: anchor point and camera angle (0 = looking at the door wall)
  const S = [
    { p: [-W / 2 - .3, 2.4, D / 2 + .3], a: -.72, e: .42, d: 58 },
    { p: [-W * .165, 5, D / 2 + .2], a: -.12, e: .36, d: 56 },
    { p: [.6, 4.4, D / 2 + 9.2], a: .3, e: .5, d: 58 },
    { p: [W / 2 + 7.3, 1.5, 0], a: 1.15, e: .56, d: 62 },
    { p: [-W / 2, 6, -D / 2], a: -2.05, e: .46, d: 60 }
  ].map(s => ({ ...s, v: new THREE.Vector3(...s.p) }));
  const pins = opts.pins;
  const now = { a: -.62, e: .52, d: 74 }, goal = { ...now };
  let w = 0, h = 0, visible = false, raf = 0, last = 0, drag = null, idle = true;

  function size() {
    w = host.clientWidth; h = host.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = w > 900 ? 31 : w / h < 1.25 ? 30 : 27;
    // on wide screens the list sits over one side, so shift the Kaaba to the other
    const rtl = document.documentElement.dir === "rtl", s = w > 900 ? w * .13 * (rtl ? 1 : -1) : 0;
    cam.setViewOffset(w, h, s, 0, w, h); draw();
  }
  const tmp = new THREE.Vector3();
  function draw() {
    const c = Math.cos(now.e) * now.d;
    cam.position.set(Math.sin(now.a) * c, Math.sin(now.e) * now.d, Math.cos(now.a) * c); cam.lookAt(0, 3.2, 0);
    renderer.render(scene, cam);
    S.forEach((s, i) => {
      tmp.copy(s.v).project(cam);
      pins[i].style.transform = `translate(${(tmp.x + 1) / 2 * w}px,${(1 - tmp.y) / 2 * h}px)`;
      // hide a pin when the Kaaba stands between it and the camera
      const f = Math.sin(now.a) * s.p[0] + Math.cos(now.a) * s.p[2];
      pins[i].classList.toggle("behind", f < -2.5);
    });
  }
  function tick(t) {
    raf = 0; if (!visible) return;
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    if (!still) for (const [m, sp] of rings) m.rotation.y += sp * dt * 2;   // +y turn = counter-clockwise from above
    if (idle && !still) goal.a += dt * .035;
    for (const k of ["a", "e", "d"]) now[k] += (goal[k] - now[k]) * (still ? 1 : Math.min(1, dt * 3.2));
    draw(); if (!still) raf = requestAnimationFrame(tick);   // reduced motion: draw only when something changes
  }
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) run(); }).observe(host);
  new ResizeObserver(size).observe(host);

  const el = renderer.domElement; el.style.touchAction = "pan-y"; el.style.cursor = "grab";
  el.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY, goal.a, goal.e]; idle = false; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; });
  el.addEventListener("pointermove", e => { if (!drag) return; goal.a = drag[2] - (e.clientX - drag[0]) * .007; goal.e = Math.max(.2, Math.min(1.25, drag[3] + (e.clientY - drag[1]) * .004)); run(); });
  const up = () => { drag = null; el.style.cursor = "grab"; }; el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  size();
  return { size, go(i) {
    idle = false; const s = S[i]; let da = (s.a - goal.a) % (Math.PI * 2); if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
    goal.a += da; goal.e = s.e; goal.d = s.d; run();
  } };
}
