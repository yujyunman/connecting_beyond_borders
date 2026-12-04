// 360° view of the curation island: the same hex map, built in 3D with three.js.
// Loaded on demand from the main page; reads its globals (CELLS, FC, pins, OS, TPE, TOPS, hash, ...).
import * as THREE from "./vendor/three.module.min.js";
import { OrbitControls } from "./vendor/OrbitControls.js";

let $, esc, hash, CELLS, FC, pins, OS, TPE, TOPS, CR, SQ, K, openSchool, flyAbroad, pickFlight;
const VS = 1.6;                       // vertical exaggeration of terrain
const elev = (e) => (3 + e * 3.4) * VS;
const SEA_Y = -3, FOOT = -8;
let placed = false, ui, renderer, scene, camera, controls, labels = [], raf = 0, built = false, home = null, tween = null;
let hemi, sun, seaMesh, clouds = [];

function cellsAll() {
  const out = [];
  for (const k of CELLS.keys()) {
    const [q, r] = k.split(",").map(Number), e = Math.round((CELLS.get(k) - 3) / 3.4);
    out.push({ x: CR * SQ * (q + r / 2), z: CR * 1.5 * r, e: Math.max(0, Math.min(6, e)), seed: q + "," + r, f: null });
  }
  for (const f of FC) for (const c of f.cells) out.push({ x: c.x, z: c.y / K, e: c.e, seed: f.key + c.q + "," + c.r, f, src: c });
  return out;
}
const near = (all, x, z) => { let b = all[0], d = 1e18; for (const c of all) { const dd = (c.x - x) ** 2 + (c.z - z) ** 2; if (dd < d) { d = dd; b = c; } } return b; };

function build() {
  const box = $("#panoGL");
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  box.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 1, 1, 20000);

  const all = cellsAll(), tw = all.filter((c) => !c.f);
  // prisms (peach sides) + slightly smaller top caps in the elevation colours, like the flat map
  const prismG = new THREE.CylinderGeometry(CR, CR, 1, 6); prismG.translate(0, .5, 0);
  const capG = new THREE.CylinderGeometry(CR * .92, CR * .92, .6, 6);
  const prisms = new THREE.InstancedMesh(prismG, new THREE.MeshLambertMaterial({ color: "#f7b9a0" }), all.length);
  const caps = new THREE.InstancedMesh(capG, new THREE.MeshLambertMaterial({ color: "#ffffff" }), all.length);
  prisms.castShadow = prisms.receiveShadow = caps.receiveShadow = true;
  const m = new THREE.Matrix4(), col = new THREE.Color();
  const trees = [], houses = [];
  all.forEach((c, i) => {
    const h = elev(c.e); c.h = h;
    m.makeScale(1, h - FOOT, 1); m.setPosition(c.x, FOOT, c.z); prisms.setMatrixAt(i, m);
    m.makeTranslation(c.x, h + .05, c.z); caps.setMatrixAt(i, m); caps.setColorAt(i, col.set(TOPS[c.e]));
    const hs = hash(c.seed);
    if (c.f) {
      if (Math.hypot(c.x - c.f.x, c.z - c.f.gy / K) < CR * 2.2 || OS.some((o) => o.cell === c.src)) return;
      if (c.e <= 1 && hs % 7 < 2) houses.push([c, 7 + hs % 9]);
      else if ((hs >>> 4) % 3 < (c.e >= 2 ? 2 : 1)) trees.push([c, (hs >>> 9) % 7, 4]);
    } else if (c.e <= 2 && hs % 9 < 2) houses.push([c, 7 + hs % 10]);
    else if (c.e >= 1 && (hs >>> 4) % 3 < (c.e >= 3 ? 2 : 1)) trees.push([c, (hs >>> 9) % 7, 3]);
  });
  scene.add(prisms, caps);

  // trees: trunk + round crown, in the map's three greens/pinks
  const trunkG = new THREE.CylinderGeometry(.8, 1, 6, 6); trunkG.translate(0, 3, 0);
  const crownG = new THREE.IcosahedronGeometry(4.6, 1);
  const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ color: "#c49a83" }), trees.length);
  const crowns = new THREE.InstancedMesh(crownG, new THREE.MeshLambertMaterial({ color: "#ffffff", flatShading: true }), trees.length);
  trunks.castShadow = crowns.castShadow = true;
  trees.forEach(([c, v, lt], i) => {
    const hs = hash("t" + c.seed), dx = ((hs % 100) / 100 - .5) * 6, dz = (((hs >>> 8) % 100) / 100 - .5) * 6;
    m.makeTranslation(c.x + dx, c.h, c.z + dz); trunks.setMatrixAt(i, m);
    m.makeTranslation(c.x + dx, c.h + 9, c.z + dz); crowns.setMatrixAt(i, m);
    crowns.setColorAt(i, col.set(v === 0 ? "#ffc4d8" : v < lt ? "#b5e6a8" : "#8fd6a8"));
  });
  scene.add(trunks, crowns);

  // little houses: cream walls, pink roofs
  const wallG = new THREE.BoxGeometry(1, 1, 1); wallG.translate(0, .5, 0);
  const roofG = new THREE.ConeGeometry(.78, .55, 4); roofG.rotateY(Math.PI / 4); roofG.translate(0, .275, 0);
  const walls = new THREE.InstancedMesh(wallG, new THREE.MeshLambertMaterial({ color: "#fffaf3" }), houses.length);
  const roofs = new THREE.InstancedMesh(roofG, new THREE.MeshLambertMaterial({ color: "#ffb3c7", flatShading: true }), houses.length);
  walls.castShadow = roofs.castShadow = true;
  houses.forEach(([c, ht], i) => {
    m.makeScale(8, ht, 8); m.setPosition(c.x, c.h, c.z); walls.setMatrixAt(i, m);
    m.makeScale(11, 10, 11); m.setPosition(c.x, c.h + ht, c.z); roofs.setMatrixAt(i, m);
  });
  scene.add(walls, roofs);

  // sea, sky, light
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const c of all) { x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); z0 = Math.min(z0, c.z); z1 = Math.max(z1, c.z); }
  const R = Math.hypot(x1 - x0, z1 - z0) / 2, mid = new THREE.Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2);
  seaMesh = new THREE.Mesh(new THREE.CircleGeometry(R * 6, 64), new THREE.MeshLambertMaterial({ color: "#bfe8f7" }));
  seaMesh.rotation.x = -Math.PI / 2; seaMesh.position.set(mid.x, SEA_Y, mid.z); seaMesh.receiveShadow = true;
  scene.add(seaMesh);
  hemi = new THREE.HemisphereLight("#ffffff", "#ffd9e6", 1.6); scene.add(hemi);
  sun = new THREE.DirectionalLight("#fff4e0", 1.5);
  sun.position.set(mid.x - R * .6, R * 1.2, mid.z - R * .3); sun.target.position.copy(mid);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 4 });
  sun.shadow.bias = -.0008;
  scene.add(sun, sun.target);

  // soft clouds drifting above the sea
  const cm = new THREE.MeshLambertMaterial({ color: "#ffffff", transparent: true, opacity: .92 });
  for (let k = 0; k < 10; k++) {
    const g = new THREE.Group(), hs = hash("cl" + k);
    [[0, 0, 0, 14], [-12, -2, 3, 10], [12, -3, -2, 11], [4, 5, 2, 9]].forEach(([dx, dy, dz, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), cm); s.position.set(dx, dy, dz); s.scale.y = .7; g.add(s); });
    g.position.set(mid.x + ((hs % 1000) / 500 - 1) * R * 1.1, 110 + (hs >>> 10) % 60, mid.z + (((hs >>> 20) % 1000) / 500 - 1) * R * .9);
    g.userData.v = .04 + (hs % 7) / 60; clouds.push(g); scene.add(g);
  }

  // markers: schools, partner universities, airports
  const pinG = new THREE.CylinderGeometry(.9, .9, 22, 8); pinG.translate(0, 11, 0);
  const headG = new THREE.SphereGeometry(4.2, 20, 14);
  const mark = (i, x, z, color, text, kind, act) => {
    const c = near(all, x, z), y = c.h;
    if (kind !== "air") {
      const mat = new THREE.MeshLambertMaterial({ color });
      const stick = new THREE.Mesh(pinG, new THREE.MeshLambertMaterial({ color: "#ffffff" })); stick.position.set(x, y, z);
      const head = new THREE.Mesh(headG, mat); head.position.set(x, y + 24, z);
      stick.castShadow = head.castShadow = true; scene.add(stick, head);
    }
    const b = document.createElement("button");
    b.className = "plb" + (kind === "air" ? " air" : "");
    b.innerHTML = (kind === "air" ? "✈︎ " : `<i style="background:${color}"></i>`) + esc(text);
    b.onclick = act; $("#panoLb").appendChild(b);
    labels.push({ el: b, p: new THREE.Vector3(x, y + (kind === "air" ? 14 : 31), z) });
  };
  pins.forEach((p) => mark(p.i, p.x, p.gy / K, p.color, p.short, "school", () => leave(() => openSchool(p.i))));
  OS.forEach((o) => mark(o.i, o.x, o.gy / K, o.color, o.short, "school", () => leave(() => openSchool(o.i))));
  FC.forEach((f) => mark(f.i, f.x, f.gy / K, f.color, f.short + "機場", "air", () => leave(() => flyAbroad(f.i))));
  if (TPE) mark(-1, TPE.x, TPE.gy / K, "#f2b705", "桃園機場", "air", () => leave(() => pickFlight()));

  // camera: start on Taiwan, looking north, tilted
  const tx0 = Math.min(...tw.map((c) => c.x)), tx1 = Math.max(...tw.map((c) => c.x)), tz0 = Math.min(...tw.map((c) => c.z)), tz1 = Math.max(...tw.map((c) => c.z));
  const tc = new THREE.Vector3((tx0 + tx1) / 2, 10, (tz0 + tz1) / 2);
  home = { target: tc, w: tx1 - tx0, d: tz1 - tz0, get dist() { const t = Math.tan(camera.fov * Math.PI / 360); return Math.max(this.d * 1.05 / (2 * t), this.w * 1.25 / (2 * t * camera.aspect)); } };
  controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: true, dampingFactor: .08, minDistance: 60, maxDistance: R * 3, maxPolarAngle: 1.38, autoRotateSpeed: .7, screenSpacePanning: false });
  controls.addEventListener("start", () => { tween = null; setAuto(false); });
  scene.fog = new THREE.Fog("#bfe8f7", R * 2.2, R * 5.5);
  built = true;
}

function setView(polar, azim, dist, target, anim) {
  const to = { polar, azim, dist, target: target.clone() };
  if (!anim) { putCam(to); return; }
  const off = camera.position.clone().sub(controls.target), sph = new THREE.Spherical().setFromVector3(off);
  let da = azim - sph.theta; da = Math.atan2(Math.sin(da), Math.cos(da));
  tween = { t0: performance.now(), from: { polar: sph.phi, azim: sph.theta, dist: sph.radius, target: controls.target.clone() }, to: { ...to, azim: sph.theta + da } };
}
function putCam(v) {
  controls.target.copy(v.target);
  camera.position.copy(v.target).add(new THREE.Vector3().setFromSpherical(new THREE.Spherical(v.dist, Math.max(.001, v.polar), v.azim)));
  camera.lookAt(v.target); controls.update();
}

function theme() {
  const night = document.body.classList.contains("night"), dusk = document.body.classList.contains("dusk");
  const sea = getComputedStyle(document.documentElement).getPropertyValue("--sea").trim() || "#bfe8f7";
  const sky = night ? "#1d2547" : dusk ? "#ffd9c2" : "#cfeefa";
  scene.background = new THREE.Color(sky); scene.fog.color.set(sky);
  try { seaMesh.material.color.set(sea); } catch { seaMesh.material.color.set("#bfe8f7"); }
  hemi.intensity = night ? .55 : dusk ? 1.2 : 1.6; sun.intensity = night ? .35 : dusk ? 1.1 : 1.5;
  sun.color.set(night ? "#9fb4ff" : dusk ? "#ffc08a" : "#fff4e0");
}

function size() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
}
const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
function loop(now) {
  raf = requestAnimationFrame(loop);
  if (tween) {
    const t = Math.min(1, (now - tween.t0) / 900), k = ease(t), a = tween.from, b = tween.to;
    putCam({ polar: a.polar + (b.polar - a.polar) * k, azim: a.azim + (b.azim - a.azim) * k, dist: a.dist + (b.dist - a.dist) * k, target: a.target.clone().lerp(b.target, k) });
    if (t >= 1) tween = null;
  } else controls.update();
  for (const c of clouds) { c.position.x += c.userData.v; }
  renderer.render(scene, camera);
  const w = innerWidth, h = innerHeight, v = new THREE.Vector3();
  for (const l of labels) {
    v.copy(l.p).project(camera);
    const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
    l.el.style.display = vis ? "" : "none";
    if (vis) { l.el.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%)`; l.el.style.zIndex = String(Math.round((1 - v.z) * 1e6)); }
  }
}
function setAuto(on) { controls.autoRotate = on; $("#panoAuto").setAttribute("aria-pressed", on); }

function keys(e) { if (e.key === "Escape" && !document.querySelector("dialog[open]")) leave(); }
export function open(ctx) {
  ({ $, esc, hash, CELLS, FC, pins, OS, TPE, TOPS, CR, SQ, K, openSchool, flyAbroad, pickFlight } = ctx);
  ui = $("#pano");
  if (!built) {
    build();
    $("#panoX").onclick = () => leave();
    $("#panoAuto").onclick = () => setAuto(!controls.autoRotate);
    $("#panoTop").onclick = () => { setAuto(false); setView(0, 0, home.dist * 1.15, controls.target, true); };
    $("#panoTilt").onclick = () => { setAuto(false); setView(.95, 0, home.dist, home.target, true); };
    addEventListener("resize", () => { if (!ui.hidden) size(); });
  }
  ui.hidden = false; document.body.classList.add("pano-on");
  theme(); size(); if (!placed) { placed = true; setView(.95, 0, home.dist, home.target, false); }
  setAuto(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  addEventListener("keydown", keys);
  cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  $("#panoX").focus();
}
function leave(then) {
  cancelAnimationFrame(raf); raf = 0;
  ui.hidden = true; document.body.classList.remove("pano-on");
  removeEventListener("keydown", keys);
  $("#panoBtn")?.focus();
  if (then) then();
}
