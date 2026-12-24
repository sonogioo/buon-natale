// Strumenti comuni: numeri, curve, geometrie colorate
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE, RoundedBoxGeometry };

export const PI = Math.PI, TAU = PI * 2, G = PI / 180;
export const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, u) => a + (b - a) * u;
export const liscio = (a, b, x) => { const u = lim((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const finestra = (x, a, b, s = .3) => liscio(a, a + s, x) * (1 - liscio(b - s, b, x));
export const elastico = u => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -9 * u) * Math.sin((u * 9 - .75) * TAU / 3.4) + 1;
export const oltre = u => { u = lim(u); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
export const verso0 = (a, b, vel, dt) => mix(a, b, 1 - Math.exp(-vel * dt));

// Numeri casuali ripetibili
export const seme = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Rumore morbido 2D
const H = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const rumore = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(H(i, j), H(i + 1, j), a), mix(H(i, j + 1), H(i + 1, j + 1), a), b);
};

// Valore a tappe: k = [t0, v0, t1, v1, …]; v può essere numero, vettore o funzione di t
export const K = (t, k) => {
  const val = v => typeof v === 'function' ? v(t) : v, n = k.length;
  if (t <= k[0]) return val(k[1]);
  for (let i = 2; i < n; i += 2) if (t <= k[i]) {
    const u = liscio(k[i - 2], k[i], t), a = val(k[i - 1]), b = val(k[i + 1]);
    return Array.isArray(a) ? a.map((v, j) => mix(v, b[j], u)) : mix(a, b, u);
  }
  return val(k[n - 1]);
};
// Valore a gradini: l'ultimo iniziato
export const passo = (t, k) => { let v = k[1]; for (let i = 0; i < k.length && k[i] <= t; i += 2) v = k[i + 1]; return v; };

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const col = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = V(), S = V();

// Raccoglie forme colorate e le unisce in un'unica mesh (poche chiamate alla scheda video)
export class Pezzi {
  constructor() { this.l = []; }
  // tinta: '#rrggbb' oppure funzione (x, y, z) => '#rrggbb' | THREE.Color, valutata prima di spostare il pezzo
  add(g, tinta, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    const o = new THREE.BufferGeometry(), a = g.attributes.position, n = a.count, c = new Float32Array(n * 3);
    o.setAttribute('position', a.clone()); o.setAttribute('normal', g.attributes.normal.clone());
    o.setIndex(g.index ? g.index.clone() : [...Array(n).keys()]);
    if (typeof tinta === 'function') for (let i = 0; i < n; i++) col.set(tinta(a.getX(i), a.getY(i), a.getZ(i))).toArray(c, i * 3);
    else { col.set(tinta); for (let i = 0; i < n; i++) col.toArray(c, i * 3); }
    o.setAttribute('color', new THREE.BufferAttribute(c, 3));
    o.applyMatrix4(M.compose(P.set(...p), Q.setFromEuler(E.set(...r)), Array.isArray(s) ? S.set(...s) : S.setScalar(s)));
    this.l.push(o); return this;
  }
  unisci(altri, p = [0, 0, 0], r = [0, 0, 0], s = 1) { M.compose(P.set(...p), Q.setFromEuler(E.set(...r)), Array.isArray(s) ? S.set(...s) : S.setScalar(s)); const m = M.clone(); for (const g of altri.l) this.l.push(g.clone().applyMatrix4(m)); return this; }
  geo() { return mergeGeometries(this.l); }
  mesh(mat, ombra = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = ombra; m.receiveShadow = ombra; return m; }
}

// Tubo lungo una curva, con raggio variabile (ciocche, collo, corna, rami, fiocchi…)
export function tubo(pts, r, { anelli = 16, lati = 8, piatto = 1, giri = 0 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => Array.isArray(p) ? V(...p) : p)), f = c.computeFrenetFrames(anelli, false);
  const pos = [], nor = [], uv = [], idx = [], R = typeof r === 'function' ? r : () => r;
  for (let i = 0; i <= anelli; i++) {
    const u = i / anelli, p = c.getPointAt(u), rr = Math.max(R(u), 1e-4), N = f.normals[i], B = f.binormals[i];
    for (let j = 0; j <= lati; j++) {
      const a = j / lati * TAU + giri * u * TAU, x = Math.cos(a), y = Math.sin(a);
      const nx = N.x * x + B.x * y * piatto, ny = N.y * x + B.y * y * piatto, nz = N.z * x + B.z * y * piatto;
      pos.push(p.x + nx * rr, p.y + ny * rr, p.z + nz * rr);
      const mx = N.x * x * piatto + B.x * y, my = N.y * x * piatto + B.y * y, mz = N.z * x * piatto + B.z * y, l = Math.hypot(mx, my, mz) || 1;
      nor.push(mx / l, my / l, mz / l); uv.push(j / lati, u);
    }
  }
  const w = lati + 1;
  for (let i = 0; i < anelli; i++) for (let j = 0; j < lati; j++) { const a = i * w + j, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  for (const [i, s] of [[0, 1], [anelli, -1]]) if (R(i / anelli) > .004) { // tappi
    const p = c.getPointAt(i / anelli), t = f.tangents[i], k = pos.length / 3; pos.push(p.x, p.y, p.z); nor.push(-t.x * s, -t.y * s, -t.z * s); uv.push(.5, i / anelli);
    for (let j = 0; j < lati; j++) s > 0 ? idx.push(k, i * w + j + 1, i * w + j) : idx.push(k, i * w + j, i * w + j + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}

// Solido per sezioni orizzontali: anelli = [y, raggioX, raggioZ, centroZ, squadratura]
export function sezioni(anelli, lati = 28, onda = null) {
  const pos = [], idx = [], uv = [], n = anelli.length, w = lati + 1;
  anelli.forEach(([y, rx, rz, cz = 0, q = 2.3], i) => {
    for (let j = 0; j <= lati; j++) {
      const a = j / lati * TAU, s = Math.sin(a), c = Math.cos(a), k = Math.pow(Math.pow(Math.abs(s), q) + Math.pow(Math.abs(c), q), -1 / q), d = onda ? onda(a, y) : 0;
      pos.push(s * k * (rx + d), y, c * k * (rz + d) + cz); uv.push(j / lati, i / (n - 1));
    }
  });
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < lati; j++) { const a = i * w + j, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  for (const i of [0, n - 1]) { const k = pos.length / 3, [y, , , cz = 0] = anelli[i]; pos.push(0, y, cz); uv.push(.5, i ? 1 : 0); for (let j = 0; j < lati; j++) i ? idx.push(k, i * w + j, i * w + j + 1) : idx.push(k, j + 1, j); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // cucitura morbida
  const N = g.attributes.normal; for (let i = 0; i < n; i++) { const a = i * w, b = a + lati, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
  return g;
}

export const palla = (r = 1, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
export const scatola = (x, y, z, r = .04, s = 2) => new RoundedBoxGeometry(x, y, z, s, Math.min(r, x / 2, y / 2, z / 2));

// Tela disegnata -> texture
export function tela(w, h, disegna, { srgb = true, ripeti = false } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; disegna(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (ripeti) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
export const alone = tela(128, 128, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(.45, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
export const luceAlone = (colore, scala, forza = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: alone, color: colore, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: forza, fog: false, toneMapped: false })); s.scale.setScalar(scala); return s; };

// Ombra morbida di contatto sotto gli oggetti
const macchia = new THREE.MeshBasicMaterial({ map: alone, color: '#3b1b4a', transparent: true, opacity: .55, depthWrite: false, toneMapped: false });
const quadro = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2);
export const contatto = (x, z, f = 1) => { const m = new THREE.Mesh(quadro, f === 1 ? macchia : Object.assign(macchia.clone(), { opacity: .55 * f })); m.scale.set(x, 1, z); m.position.y = .015; m.renderOrder = 1; return m; };

// Orienta un pezzo (che cresce lungo +Y) da A verso B
const Y = V(0, 1, 0), D = V();
export const osso = (m, A, B) => { m.position.copy(A); D.subVectors(B, A).normalize(); m.quaternion.setFromUnitVectors(Y, D); };
// Braccia e gambe a due segmenti
const d = V(), n = V();
export function snodo(A, T, a, b, polo, medio, fine) {
  d.subVectors(T, A); const L = Math.min(Math.max(d.length(), Math.abs(a - b) + .02), (a + b) * .9995); d.normalize();
  const c = lim((a * a + L * L - b * b) / (2 * a * L), -1, 1), h = Math.sqrt(1 - c * c) * a;
  n.copy(polo).addScaledVector(d, -polo.dot(d)); if (n.lengthSq() < 1e-6) n.set(0, 0, 1); n.normalize();
  medio.copy(A).addScaledVector(d, a * c).addScaledVector(n, h); fine.copy(A).addScaledVector(d, L);
}
