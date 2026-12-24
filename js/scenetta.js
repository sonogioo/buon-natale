// La scenetta: i quattro amici fanno un pupazzo di neve, che prende vita… e poi finisce a palle di neve
import { THREE, Pezzi, PI, TAU, V, K, passo, lim, mix, liscio, finestra, oltre, seme, rumore, tubo, palla, scatola, contatto, verso0 } from './base.js';
import { creaPersona } from './persone.js';

const DURATA = 40, CROLLO = 33.55, R1 = .62, R2 = .46, R3 = .33, Y1 = .56, Y2 = 1.36, Y3 = 1.98;
const CHI = { A: 'riccio', B: 'occhiali', C: 'biondo', D: 'moro' };

/* ---------- Palle di neve che diventano il pupazzo ---------- */
const d1 = [.954, -.298], q1 = [.298, .954], d2 = [-.870, .494];
const r1 = t => K(t, [0, .05, .5, .15, 4.8, R1]), p1 = t => K(t, [.5, [-3.4, 1.06], 4.8, [0, 0]]);
const r2 = t => K(t, [.2, .04, .7, .11, 4.4, R2]), p2 = t => K(t, [.7, [3.5, -.5], 4.4, [1.65, .55], 6.2, [1.65, .55], 7.5, [0, 0]]), y2 = t => t < 5 ? r2(t) - .03 : K(t, [5.5, R2 - .03, 6.2, 1.02, 6.9, 1.76, 7.6, 1.76, 8.05, Y2]);
const spinta1 = k => t => { const u = t > 20 ? 0 : t, c = p1(u), R = r1(u) + .43; return [c[0] - d1[0] * (R - (k < 0 ? .10 : 0)) + q1[0] * k * .42, c[1] - d1[1] * (R - (k < 0 ? .10 : 0)) + q1[1] * k * .42]; };
const spinta2 = t => { const u = t > 20 ? 0 : t, c = p2(u), R = r2(u) + .44; return [c[0] - d2[0] * R, c[1] - d2[1] * R]; };
const porta = k => t => { const c = p2(Math.max(5, t)); return [c[0], c[1] + k * .84]; };
const giroSciarpa = t => { const a = 2.82 + TAU * liscio(13.6, 15.25, t); return [Math.cos(a) * 1.12, Math.sin(a) * 1.12]; };
const trenino = i => t => { const a = .17 - (t - 22.4) * TAU / 5.2 + i * .42; return [Math.cos(a) * 1.58, Math.sin(a) * 1.58]; };

/* ---------- Copione ---------- */
// via: dove vanno · verso: cosa guardano col corpo (minuscolo = di tre quarti) · mani: gesto · viso: espressione · salti: [istante, altezza, durata]
const BALLO = [17.3, 'onda', 18.9, 'pugni', 20.0, 'mulinello', 20.6, 'su'], FESTA = [[10.8, .22, .5], [11.3, .16, .45], [16.35, .24, .5], [16.85, .14, .4], [20.62, .26, .5], [21.1, .22, .45]];
const COPIONE = {
  A: {
    via: [0, spinta1(1), 4.8, spinta1(1), 5.5, [-1.5, .95], 6.1, [-1.5, .95], 7.2, [-2.35, -.75], 11, [-2.35, -.75], 11.8, [-1.08, .36], 13.2, [-1.08, .36], 13.65, giroSciarpa, 15.2, giroSciarpa, 15.8, [-1.75, .8], 16.9, [-1.75, .8], 17.4, [-2.4, .4], 21.2, [-2.4, .4], 22.4, trenino(3), 27.6, trenino(3), 28.6, [-2.8, .45], 38.3, [-2.8, .45], 39.7, spinta1(1), 40, spinta1(1)],
    verso: [0, '1', 4.9, 'B', 6.1, 's', 11.1, 'S', 13.4, 'via', 15.4, 's', 17.2, 'cam', 21.2, 'via', 27.7, 'c', 31.2, 'b', 33, 's', 35.1, 'b', 38.4, 'via', 39.6, '1'],
    mani: [0, 'spingi1', 4.95, 'giu', 5.5, 'cinque', 6.1, 'giu', 6.6, 'fianchi', 8.05, 'batti', 9.1, 'giu', 10, 'tifo', 10.75, 'su', 11.4, 'ramo', 12.6, 'giu', 13.4, 'sciarpa', 15.2, 'giu', 16.2, 'su', 16.75, 'testa', ...BALLO, 21.3, 'spalle', 27.6, 'giu', 29.7, 'pancia', 31.0, 'viso', 31.4, 'giu', 32.1, 'su', 33.6, 'testa', 35.2, 'pancia', 37.6, 'batti', 38.3, 'giu', 39.6, 'spingi1'],
    occhi: [0, '1', 4.9, 'B', 6.2, 'cam', 6.9, '2', 8.3, 'cam', 9.2, '3', 10.9, 'S', 12.3, 'cam', 13, 'S', 13.5, 'cam', 15.3, 'cam', 15.7, 'H', 16.4, 'S', 17.3, 'cam', 27.6, 'C', 29.6, 'C', 31.2, 'B', 33, 'S', 34.6, 'B', 36.6, 'cam', 37.4, 'B', 38.4, '1'],
    viso: [0, 'base', 5.5, 'risata', 6.4, 'base', 10.75, 'risata', 11.5, 'base', 16.2, 'risata', 16.7, 'stupore', 17.3, 'risata', 28, 'base', 29.7, 'risata', 31, 'stupore', 31.6, 'base', 32.1, 'risata', 33.6, 'stupore', 35.1, 'risata', 38.4, 'base'], salti: [...FESTA, [5.62, .18, .4]]
  },
  B: {
    via: [0, spinta1(-1), 4.8, spinta1(-1), 5.5, [-2.28, .52], 8.9, [-2.28, .52], 9.7, [-1.38, .5], 11, [-1.38, .5], 11.8, [-2.4, .85], 16.9, [-2.4, .85], 17.4, [-1.25, 1.1], 21.2, [-1.25, 1.1], 22.4, trenino(2), 27.6, trenino(2), 28.6, [-1.6, 1.25], 32.2, [-1.6, 1.25], 32.95, [-1.1, -.18], 34.9, [-1.1, -.18], 35.6, [-1.2, .8], 38.2, [-1.2, .8], 39.7, spinta1(-1), 40, spinta1(-1)],
    verso: [0, '1', 4.9, 'A', 6.1, '3', 8.9, 'S', 11, 's', 17.2, 'cam', 21.2, 'via', 27.7, 'C', 32.15, 'via', 32.8, 'D', 34.8, 'cam', 38.3, 'via', 39.6, '1'],
    mani: [0, 'spingi1', 4.95, 'giu', 5.5, 'cinque', 6.2, 'impasta3', 8.8, 'reggi3', 10.2, 'su', 11.2, 'fianchi', 14.2, 'giu', 14.7, 'cilindro', 15.75, 'su', 16.75, 'testa', ...BALLO, 21.3, 'spalle', 27.6, 'giu', 29.7, 'su', 30.35, 'riparo', 31.15, 'pancia', 32.05, 'riparo', 34.7, 'giu', 35, 'boh', 36.7, 'inchino', 38.1, 'giu', 39.6, 'spingi1'],
    occhi: [0, '1', 4.9, 'A', 6.2, '3', 9.6, 'S', 11.2, 'cam', 12.4, 'S', 14.4, 'cam', 15.6, 'H', 16.5, 'S', 17.3, 'cam', 27.6, 'C', 31.1, 'A', 32.2, 'S', 32.9, 'D', 34.5, 'S', 35.1, 'cam', 38.4, '1'],
    viso: [0, 'base', 10.75, 'risata', 11.5, 'base', 16.2, 'risata', 16.7, 'stupore', 17.3, 'risata', 21.2, 'base', 23, 'risata', 28, 'base', 29.6, 'risata', 30.4, 'stupore', 31.1, 'risata', 32, 'stupore', 34.9, 'base', 36.7, 'risata', 38.4, 'base'], salti: [...FESTA, [5.62, .18, .4], [10.02, .26, .45], [15.6, .1, .3]], chino: [30.35, .9, 31.1, 0, 32.95, .85, 34.6, 0], piega: [36.7, .75, 37.7, 0]
  },
  C: {
    via: [0, [2.5, 1.4], 4.4, [2.2, 1.5], 5.2, porta(1), 8.1, porta(1), 9, [1.7, 1.15], 12.4, [1.7, 1.15], 13, [.46, 1.08], 13.7, [.46, 1.08], 14.4, [1.7, 1.15], 16.9, [1.7, 1.15], 17.4, [1.25, 1.1], 21.2, [1.25, 1.1], 22.4, trenino(1), 27.6, trenino(1), 28.6, [1.7, 1.25], 38.3, [1.7, 1.25], 39.6, [2.5, 1.4], 40, [2.5, 1.4]],
    verso: [0, '2', 8.3, 's', 12.4, 'S', 14.2, 's', 17.2, 'cam', 21.2, 'via', 27.7, 'B', 31, 'b', 33, 's', 35.1, 'b', 38.4, 'via', 39.5, '2'],
    mani: [0, 'vieni', 4.6, 'reggi2', 8.1, 'su', 8.9, 'giu', 10, 'tifo', 10.75, 'su', 11.5, 'fianchi', 12.9, 'carota', 13.8, 'batti', 14.8, 'giu', 16.2, 'su', 16.75, 'testa', ...BALLO, 21.3, 'spalle', 27.6, 'giu', 29.6, 'viso', 30.05, 'giu', 31.2, 'pancia', 33.6, 'testa', 35.2, 'pancia', 37.6, 'batti', 38.3, 'giu', 39.5, 'vieni'],
    occhi: [0, 'D', 1.5, '2', 3, 'cam', 4.4, '2', 8.4, 'cam', 9.2, '3', 10.9, 'S', 11.8, 'cam', 12.8, 'S', 14, 'cam', 15.7, 'H', 16.4, 'S', 17.3, 'cam', 27.6, 'B', 31.2, 'A', 32.6, 'D', 33.3, 'S', 34.6, 'B', 37, 'cam', 38.4, '2'],
    viso: [0, 'base', 2.8, 'risata', 4, 'base', 8.2, 'risata', 9, 'base', 10.75, 'risata', 11.5, 'base', 13.9, 'risata', 14.8, 'base', 16.2, 'risata', 16.7, 'stupore', 17.3, 'risata', 28, 'base', 29.6, 'stupore', 30.1, 'base', 31.1, 'risata', 33.6, 'stupore', 35.1, 'risata', 38.4, 'base'], salti: [...FESTA, [8.25, .2, .45], [2.9, .12, .35], [3.3, .12, .35]]
  },
  D: {
    via: [0, spinta2, 4.4, spinta2, 5.2, porta(-1), 8.1, porta(-1), 9, [2.55, .05], 11, [2.55, .05], 11.8, [1.12, .10], 12.9, [1.12, .10], 13.7, [2.55, .05], 16.9, [2.55, .05], 17.4, [2.4, .4], 21.2, [2.4, .4], 22.4, trenino(0), 27.6, trenino(0), 28.6, [2.8, .2], 38.3, [2.8, .2], 39.7, spinta2, 40, spinta2],
    verso: [0, '2', 8.3, 's', 11, 'S', 13.4, 's', 17.2, 'cam', 21.2, 'via', 27.7, 'b', 31.8, 'B', 33.7, 's', 35.1, 'b', 38.4, 'via', 39.6, '2'],
    mani: [0, 'spingi2', 4.6, 'reggi2', 8.1, 'su', 8.9, 'giu', 10, 'tifo', 10.75, 'su', 11.4, 'ramo', 12.6, 'giu', 13.6, 'fianchi', 15, 'giu', 16.2, 'su', 16.75, 'testa', ...BALLO, 21.3, 'guida', 27.6, 'giu', 29.7, 'pancia', 31.3, 'raccogli', 32.0, 'gigante', 33.12, 'lancio2', 33.6, 'testa', 35.2, 'pancia', 37.6, 'batti', 38.3, 'giu', 39.6, 'spingi2'],
    occhi: [0, '2', 8.4, 'cam', 9.2, '3', 10.9, 'S', 12.4, 'cam', 13, 'S', 14, 'cam', 15.7, 'H', 16.4, 'S', 17.3, 'cam', 27.6, 'B', 29.6, 'C', 30.6, 'A', 31.8, 'B', 33.3, 'S', 34.6, 'B', 37, 'cam', 38.4, '2'],
    viso: [0, 'base', 8.2, 'risata', 9, 'base', 10.75, 'risata', 11.5, 'base', 16.2, 'risata', 16.7, 'stupore', 17.3, 'risata', 28, 'base', 29.6, 'risata', 31.4, 'base', 32, 'risata', 33.6, 'stupore', 35.1, 'risata', 38.4, 'base'], salti: [...FESTA, [8.25, .2, .45], [33.08, .16, .35]]
  }
};
// Chi tira a chi: t = lancio, h = arrivo
const LANCI = [{ da: 'B', t: 29.1, a: 'C', h: 29.6 }, { da: 'C', t: 30.55, a: 'A', h: 31.05 }, { da: 'A', t: 31.7, a: 'B', h: 32.08 }];

/* ---------- Il pupazzo ---------- */
function creaPupazzo(mat) {
  const g = new THREE.Group(), rug = s => { const q = new THREE.SphereGeometry(1, 36, 26), P = q.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + (rumore(x * 3.1 + s, y * 3.1 + z * 2.3) - .5) * .075 + (rumore(x * 8 + s, z * 8 + y * 5) - .5) * .028; P.setXYZ(i, x * k, y * k, z * k); } q.computeVertexNormals(); return q; };
  const m = [1, 5, 9].map(s => { const o = new THREE.Mesh(rug(s), mat.neve); o.castShadow = o.receiveShadow = true; g.add(o); return o; });
  // viso: occhi di carbone, carota, bocca
  const viso = new THREE.Group(), c = '#1d1822', F = new Pezzi(); const occhi = new THREE.Group(), O = new Pezzi(); for (const k of [-1, 1]) { O.add(palla(1, 12, 10), c, [k * .115, 0, 0], [0, 0, 0], [.040, .050, .030]); O.add(palla(.010, 6, 5), '#ffffff', [k * .115 - .010, .018, .027]); } occhi.add(O.mesh(mat.lucido, false)); occhi.position.set(0, .075, .305); viso.add(occhi);
  F.add(tubo([[0, .0, .29], [.01, .0, .42], [.035, -.012, .60]], u => mix(.046, .006, u), { anelli: 9, lati: 9 }), (x, y, z) => Math.sin(z * 90) > .55 ? '#e2701f' : '#ff8f3a'); for (const k of [-1, 1]) F.add(palla(1, 10, 8), '#ff9fae', [k * .185, -.045, .262], [0, k * .6, 0], [.045, .032, .012]);
  viso.add(F.mesh(mat.lucido)); const sorriso = new Pezzi(); for (let i = 0; i < 7; i++) { const a = (i - 3) * .23; sorriso.add(palla(.0165, 8, 6), c, [Math.sin(a) * .165, -.095 - (Math.cos(a) - .75) * .16, .315 - Math.abs(i - 3) * .012]); } const boccaS = sorriso.mesh(mat.lucido, false), boccaO = new THREE.Mesh(palla(1, 14, 10), new THREE.MeshStandardMaterial({ color: '#3a1420', roughness: .6 })); boccaO.scale.set(.05, .065, .03); boccaO.position.set(0, -.13, .30); viso.add(boccaS, boccaO); g.add(viso);
  const bott = new Pezzi(); for (const y of [.18, .02, -.14]) bott.add(palla(1, 10, 8), c, [0, y, Math.sqrt(Math.max(0, .2116 - y * y)) - .005], [0, 0, 0], [.036, .036, .022]); const bottoni = bott.mesh(mat.lucido, false); g.add(bottoni);
  // rami con guantini rossi
  const rami = {}; for (const k of [-1, 1]) { const R = new Pezzi(), l = '#6b4030'; R.add(tubo([[0, 0, 0], [k * .26, .06, 0], [k * .52, .02, .02], [k * .66, .10, .02]], u => mix(.030, .017, u), { anelli: 12, lati: 7 }), l); R.add(tubo([[k * .42, .04, .01], [k * .50, .16, .05]], .012, { anelli: 4, lati: 5 }), l); R.add(palla(1, 14, 10), '#d8213c', [k * .70, .15, .02], [0, 0, -k * .5], [.075, .105, .06]); R.add(palla(1, 10, 8), '#d8213c', [k * .63, .17, .05], [0, 0, k * .6], [.032, .06, .032]); R.add(new THREE.TorusGeometry(.05, .02, 6, 14), '#fff4ee', [k * .655, .075, .02], [PI / 2 - .3, 0, 0]); const q = new THREE.Group(); q.add(R.mesh(mat.matto)); g.add(q); rami[k] = q; }
  // sciarpa a righe, che si avvolge mentre l'amico gira attorno
  const giro = [], n = 60; for (let i = 0; i <= n; i++) { const a = 2.82 + i / n * TAU * 1.06; giro.push(V(Math.cos(a) * .285, Math.sin(i / n * PI * 3) * .012 + i / n * .02, Math.sin(a) * .285)); } const sg = tubo(giro, .072, { anelli: 90, lati: 9, piatto: .8 }), col = [], uv = sg.attributes.uv, a1 = new THREE.Color('#d8213c'), a2 = new THREE.Color('#fff1e2'); for (let i = 0; i < uv.count; i++) (Math.floor(uv.getY(i) * 26) % 4 === 0 ? a2 : a1).toArray(col, i * 3); sg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const sciarpa = new THREE.Mesh(sg, mat.matto); sciarpa.castShadow = true;
  const cd = new Pezzi(); cd.add(tubo([[0, 0, 0], [.03, -.16, .08], [.01, -.36, .12], [.03, -.52, .11]], u => mix(.070, .085, u), { anelli: 14, lati: 8, piatto: .3 }), (x, y) => Math.floor(-y * 14) % 3 === 0 ? '#fff1e2' : '#d8213c'); const coda = cd.mesh(mat.matto); coda.position.set(.15, -.01, .26); const collo = new THREE.Group(); collo.add(sciarpa, coda); g.add(collo);
  // cilindro
  const H = new Pezzi(), nero = '#241c30'; H.add(new THREE.CylinderGeometry(.215, .195, .34, 24), nero, [0, .19, 0]); H.add(new THREE.CylinderGeometry(.335, .335, .028, 28), nero, [0, .014, 0]); H.add(new THREE.TorusGeometry(.330, .016, 6, 28).rotateX(PI / 2), nero, [0, .018, 0]); H.add(new THREE.CylinderGeometry(.206, .201, .075, 24), '#d8213c', [0, .075, 0]); H.add(palla(1, 8, 6), '#2f7a5a', [.10, .09, .19], [0, .4, .6], [.06, .028, .016]); H.add(palla(1, 8, 6), '#2f7a5a', [.18, .10, .13], [0, .9, -.6], [.06, .028, .016]); H.add(palla(.020, 8, 6), '#ff5b6b', [.142, .085, .175]); H.add(palla(1, 14, 8), '#fdf3f6', [0, .365, 0], [0, 0, 0], [.19, .045, .19]); const cappello = H.mesh(mat.lucido); g.add(cappello);
  const om = contatto(1.5, 1.4), om2 = contatto(1, 1); g.add(om, om2);
  return { g, m, viso, occhi, boccaS, boccaO, bottoni, rami, collo, sciarpa, giriTot: sg.index.count, coda, cappello, om, om2 };
}

/* ---------- Regia ---------- */
const w = V(), v0 = V(), v1 = V();
export class Scenetta {
  constructor(scena, mat, eff, alta) {
    this.g = new THREE.Group(); scena.add(this.g); this.eff = eff; this.t = 0; this.prima = -1; this.esulta = 0; this.p = {}; this.orologio = 0; this.tocchi = {};
    for (const k in CHI) { const p = this.p[k] = creaPersona(CHI[k], mat, alta); p.k = k; p.nuovo = true; this.g.add(p.radice, p.ombra); }
    this.s = creaPupazzo(mat); this.g.add(this.s.g); this.b = [V(), V(), V()]; this.hat = V();
    this.proiettili = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(palla(i === 3 ? .27 : .085, 14, 10), mat.neve); m.castShadow = true; m.visible = false; this.g.add(m); return m; });
    // orme e tracce lasciate nella neve
    const o = this.orme = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#b48fc4', transparent: true, opacity: .42, depthWrite: false }), 170); o.frustumCulled = false; o.count = 170; this.ormeDati = Array.from({ length: 170 }, () => ({ n: 0 })); this.ormaI = 0; const M = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < 170; i++) o.setMatrixAt(i, M); this.g.add(o);
    const tr = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2).translate(.5, 0, 0), new THREE.MeshBasicMaterial({ color: '#bf9dcd', transparent: true, opacity: .38, depthWrite: false })); m.position.y = .012; this.g.add(m); return m; }; this.tracce = [tr(), tr()];
  }
  bersaglio(n, cam) { // punto da guardare
    const N = n.toUpperCase(); if (this.p[N]) { const p = this.p[N]; return w.set(p.pos.x, p.p.anca + p.p.collo[2] * .95 + p.salto - p.chino * .4, p.pos.z); }
    return N === 'S' ? w.set(this.b[2].x, Math.max(.5, this.b[2].y), this.b[2].z) : N === '1' ? w.copy(this.b[0]) : N === '2' ? w.copy(this.b[1]) : N === '3' ? w.copy(this.b[2]) : N === 'H' ? w.copy(this.hat) : w.copy(cam);
  }
  locale(p, x, y, z, out) { const c = Math.cos(p.giro), s = Math.sin(p.giro), a = x - p.pos.x, b = z - p.pos.z; return out.set(a * c - b * s, y - p.salto, a * s + b * c); }
  suPalla(p, c, r, s, alto, out, largo = .19) { let nx = p.pos.x - c.x, nz = p.pos.z - c.z; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; return this.locale(p, c.x + nx * r * .86 - nz * s * largo, c.y + alto, c.z + nz * r * .86 + nx * s * largo, out); }
  // gesti: posizione della mano s (−1/+1) nello spazio della persona
  gesto(nome, p, s, t, out) {
    const q = p.p, sp = q.anca + q.spallaY - .09, X = q.spallaX, b = t * TAU, testa = q.anca + q.collo[2];
    switch (nome) {
      case 'spingi1': return this.suPalla(p, this.b[0], this.r[0], s, this.r[0] * .35, out);
      case 'spingi2': return this.suPalla(p, this.b[1], this.r[1], s, this.r[1] * .35, out);
      case 'reggi2': return this.suPalla(p, this.b[1], this.r[1], s, -.13, out, .26);
      case 'impasta3': return this.suPalla(p, this.b[2], this.r[2], s, .05 + Math.sin(t * 9 + s) * .05, out, .15 + Math.sin(t * 9 + s * 2) * .04);
      case 'reggi3': return this.suPalla(p, this.b[2], this.r[2], s, -.10, out, .22);
      case 'cinque': return s < 0 ? this.locale(p, -1.89, 1.52 + .1 * liscio(5.5, 5.7, t), .735, out) : out.set(X + .10, sp - .5, .1);
      case 'fianchi': return out.set(s * (X + .06), q.anca + .06, .06);
      case 'batti': return out.set(s * (.045 + .13 * Math.abs(Math.sin(t * 9.5))), sp - .06, .40);
      case 'tifo': return out.set(s * (X + .02), sp + .05 + .07 * Math.sin(t * 13 + s), .30);
      case 'su': return out.set(s * (X + .14 + .07 * Math.sin(t * 8 + s)), sp + .52, .08 + .05 * Math.sin(t * 9 + s * 2));
      case 'onda': return out.set(s * (X + .03) + .07 * Math.sin(b), sp + .52 + .03 * Math.cos(b * 2), .12);
      case 'pugni': { const u = .5 + .5 * Math.sin(b + s * PI / 2); return out.set(s * mix(.20, .10, u), mix(sp - .16, sp + .54, u), mix(.34, .10, u)); } // pugni in alto, uno alla volta, vicino alla testa
      case 'mulinello': { const a = t * 13 + (s > 0 ? 0 : PI); return out.set(s * .05 + .12 * Math.cos(a), sp - .10 + .13 * Math.sin(a), .36); }
      case 'guida': return out.set(s * (X + .04), sp + .28 + .24 * Math.sin(b + s * PI / 2), .30);
      case 'spalle': { const f = this.p[{ C: 'D', B: 'C', A: 'B' }[p.k]], c = Math.cos(f.giro), n = Math.sin(f.giro), lx = s * f.p.spallaX * .8, lz = -.10; return this.locale(p, f.pos.x + lx * c + lz * n, f.p.anca + f.p.spallaY + f.salto + .01, f.pos.z - lx * n + lz * c, out); }
      case 'testa': return out.set(s * .235, testa + .10 + .012 * Math.sin(t * 15 + s), .10);
      case 'viso': return out.set(s * .09, testa - .02, .27);
      case 'riparo': return out.set(s * .16, testa - .10, .16);
      case 'pancia': return s < 0 ? out.set(-.05, q.anca + .20 + .012 * Math.sin(t * 19), .27) : out.set(.12, sp - .22 + .03 * Math.sin(t * 9), .34);
      case 'boh': return out.set(s * (X + .30), sp - .10 + .03 * Math.sin(t * 5), .26);
      case 'inchino': return s < 0 ? out.set(.02, sp - .22, .30) : out.set(X + .38, sp - .05, -.10);
      case 'vieni': return s > 0 ? out.set(X + .06, sp - .02 + .10 * Math.sin(t * 9), .42 - .12 * Math.sin(t * 9)) : out.set(-X - .06, sp - .02 + .10 * Math.sin(t * 9 + .7), .42 - .12 * Math.sin(t * 9 + .7));
      case 'ramo': { const u = liscio(11.5, 12.2, t); return out.set(s * .06, sp - .02, mix(.22, .56, u)); }
      case 'sciarpa': return out.set(s * .14, sp + .06, .46);
      case 'carota': return s < 0 ? out.set(-.02, sp + .34, .50) : out.set(.13, sp + .20, .46);
      case 'cilindro': { const u = t - 15.05; return s > 0 ? out.set(X + .08, q.anca + .1, .08) : u < .35 ? out.set(-X - .12, sp + mix(-.1, .30, lim(u / .35)), mix(.3, -.25, lim(u / .35))) : out.set(mix(-X - .1, .1, lim((u - .35) / .2)), sp + .16, mix(-.2, .52, lim((u - .35) / .2))); }
      case 'raccogli': return out.set(s * .13, .24, .42);
      case 'gigante': return out.set(s * .22, sp + .50, .02);
      case 'lancio2': return out.set(s * .16, sp + mix(.45, -.15, liscio(33.12, 33.4, t)), .48);
      default: return out.set(s * (X + .085), q.anca - .02 + .01 * Math.sin(t * 2.1 + s), .07 - s * Math.sin(p.fase) * .22 * p.cammino);
    }
  }
  tocca(k) { this.tocchi[k] = 1.5; }
  aggiorna(dt, cam, dono, veloce = false) {
    const fermo = this.esulta > 0; if (fermo) this.esulta -= dt; else this.t = (this.t + dt) % DURATA; const t = this.t, prima = this.prima; this.prima = t; const e = x => !veloce && !fermo && prima < x && t >= x && t - x < .5, eff = this.eff, s = this.s, mond = (x, y, z) => this.g.localToWorld(v0.set(x, y, z));
    /* palle e pupazzo */
    const c = t - CROLLO, vivo = finestra(t, 16.5, CROLLO, .3), giu = liscio(37.3, 39.2, t), ball = liscio(17, 17.5, t) * (1 - liscio(33, 33.4, t)), b = this.b, r = this.r = [r1(t), r2(t), K(t, [6.2, 0, 6.6, .08, 8.8, R3])];
    const a = p1(t), a2 = p2(t), dond = Math.sin(t * TAU) * ball, molla = Math.abs(Math.sin(t * TAU)) * .05 * ball, brivido = t > 16.4 && t < 17 ? Math.sin(t * 70) * .012 : t > 33.1 && t < CROLLO ? Math.sin(t * 80) * .012 : 0, appoggio = t > 8 ? Math.exp(-(t - 8.05) * 7) * Math.sin((t - 8.05) * 26) * .06 : 0;
    b[0].set(a[0], t < 4.8 ? r[0] - .04 : Y1, a[1]); b[1].set(a2[0] + dond * .035 + brivido, y2(t) + molla * .8, a2[1]);
    if (t < 8.9) b[2].set(-1.80, Math.max(.02, r[2] - .03), .93); else { const pb = this.p.B, f = [-pb.pos.x, -pb.pos.z], l = Math.hypot(...f) || 1; v1.set(pb.pos.x + f[0] / l * .52, 1.08 + pb.salto * .9, pb.pos.z + f[1] / l * .52); const su = liscio(8.9, 9.4, t); if (t < 10.12) b[2].set(mix(-1.80, v1.x, su), mix(.30, v1.y, su), mix(.93, v1.z, su)); else { const u = lim((t - 10.12) / .66); if (e(10.12) || !this.lanciata) this.lanciata = b[2].clone(); b[2].lerpVectors(this.lanciata, v1.set(0, Y3, 0), u); b[2].y += Math.sin(u * PI) * .85; } } if (t < 8) this.lanciata = null;
    if (t > 10.78) b[2].set(dond * .085 + brivido, Y3 + molla * 1.7 - Math.exp(-(t - 10.78) * 8) * .05, 0);
    let sq = [1, 1, 1], opac = 1; const m = s.m;
    if (c > 0) { const y = Y3 + 1.9 * c - 4.6 * c * c, q = Math.min(c, .92); b[2].set(-.78 * Math.min(c, 1.25), y > R3 - .05 && c < .95 ? y : R3 - .05 + Math.abs(Math.sin(Math.min(c - .92, .6) * 7)) * .12 * Math.max(0, 1 - (c - .92) * 1.8), 1.25 * Math.min(c, 1.25)); b[1].set(.20 * liscio(.05, .55, c), mix(Y2, .60, Math.pow(lim((c - .05) / .42), 2)), -.10 * liscio(.05, .55, c)); const f = liscio(.15, .6, c); sq = [mix(1, .46, f), mix(1, .66, liscio(.36, .60, c)), 1]; b[0].y = mix(Y1, .20, f); }
    m.forEach((o, i) => { const k = 1 - giu; o.visible = r[i] > .03 && k > .02; o.position.copy(b[i]); o.position.y -= giu * .45; const g = r[i] * (c > 0 && i < 2 ? mix(1, i ? 1.06 : 1.34, liscio(.15, .6, c)) : 1) * mix(1, .75, giu); o.scale.set(g * (1 - appoggio * .3), g * sq[i] * (1 + (i === 0 ? appoggio * .5 : 0) + (i ? molla * .4 : -molla * .8)), g); });
    if (t < 4.85) { const u = Math.log(Math.max(1, r[0] / .15)) * (3.565 / .47); m[0].quaternion.setFromAxisAngle(v0.set(d1[1], 0, -d1[0]).normalize(), u); }
    if (t < 4.5) { const u = Math.log(Math.max(1, r[1] / .11)) * (2.127 / .35); m[1].quaternion.setFromAxisAngle(v0.set(d2[1], 0, -d2[0]).normalize(), u); }
    if (t < 6) m[2].rotation.set(0, 0, 0); if (c > 0) m[2].rotation.set(Math.min(c, 1.3) * 5.4, 0, Math.min(c, 1.3) * 2.2); else if (t > 10.1) m[2].rotation.set((1 - lim((t - 10.12) / .66)) * -6, 0, 0);
    s.om.position.set(b[0].x, .014, b[0].z); s.om.scale.set(r[0] * (c > .3 ? 3.5 : 2.7) * (1 - giu), 1, r[0] * (c > .3 ? 3.3 : 2.5) * (1 - giu)); s.om2.position.set(b[1].x, .013, b[1].z); s.om2.visible = t < 7; s.om2.scale.set(r[1] * 2.6, 1, r[1] * 2.4);
    // viso, bottoni, rami, sciarpa
    const fv = oltre(lim((t - 13.25) / .3)) * (t > 13.25 ? 1 : 0) * (1 - giu); s.viso.visible = fv > .01; s.viso.position.copy(m[2].position); s.viso.quaternion.copy(c > 0 ? m[2].quaternion : s.viso.quaternion.identity()); s.viso.scale.setScalar(Math.max(.01, fv));
    if (c <= 0) { const ruota = vivo * (t > 32.4 ? .55 * liscio(32.4, 32.8, t) : Math.sin(t * .9) * .3 * ball); s.viso.rotation.set(0, ruota, -dond * .06); }
    const batte = (t % 3.1) < .13 && vivo > .5 ? .12 : 1; s.occhi.scale.set(1, (t > 16.4 && t < 17.1 ? 1.45 : t > 32.6 && c < 0 ? 1.5 : 1) * batte, 1); const paura = t > 32.6 && c < .9; s.boccaO.visible = paura || (t > 16.45 && t < 17.05); s.boccaS.visible = !s.boccaO.visible;
    s.bottoni.visible = fv > .01; s.bottoni.position.copy(m[1].position); s.bottoni.scale.setScalar(Math.max(.01, fv)); s.bottoni.rotation.x = c > 0 ? .3 : 0;
    for (const k of [-1, 1]) { const q = s.rami[k], u = t > 12.15 ? oltre(lim((t - 12.15) / .3)) : 0; q.visible = u > .01 && giu < .9; q.scale.setScalar(Math.max(.01, u * (1 - giu))); q.position.copy(m[1].position).add(v0.set(k * R2 * .84, .12, .04)); q.rotation.set(0, 0, k * (c > 0 ? -1.0 * liscio(0, .4, c) : vivo * (.35 + .55 * Math.sin(t * TAU + (k > 0 ? 0 : PI)) * ball + (paura ? .9 : 0)))); }
    const sc = liscio(13.65, 15.25, t); s.collo.visible = sc > .01 && giu < .95; s.sciarpa.geometry.setDrawRange(0, Math.floor(s.giriTot * sc / 3 / 18) * 18 * 3); s.coda.visible = sc > .98; s.collo.position.copy(m[2].position); s.collo.position.y -= .285; if (c > 0) { s.collo.position.lerpVectors(v0.set(0, Y3 - .285, 0), v1.set(.20, .86 - giu * .7, -.06), liscio(0, .5, c)); } s.collo.scale.setScalar(1 - giu); s.coda.rotation.set(.1 * dond, 0, dond * .28);
    /* cappello: lanciato come un frisbee, poi vola in testa a chi si nascondeva */
    const H = s.cappello, pb = this.p.B; H.visible = t > 14.75 && t < 38.25; if (H.visible) { const u = lim((t - 15.5) / .72); if (t < 15.5) { this.locMano(pb, -1, v0); H.position.copy(v0); H.position.y += .02; H.rotation.set(.3, 0, .2); H.scale.setScalar(oltre(lim((t - 14.75) / .3))); this.hatDa = H.position.clone(); } else if (c <= 0) { const da = this.hatDa || v1.set(-2.2, 1.6, .9); if (u < 1) { H.position.lerpVectors(da, v0.set(b[2].x, Y3 + .235, 0), u); H.position.y += Math.sin(u * PI) * .75; H.rotation.set(Math.sin(u * PI) * .5, u * TAU * 2, -.12 * u); } else { H.position.set(b[2].x * 1.15, b[2].y + .245 - Math.exp(-(t - 16.22) * 9) * .06 * 1, .0); H.rotation.set(0, 0, -.12 - dond * .10); } H.scale.setScalar(1); } else { const q = lim(c / 1.05); this.suTesta(pb, v1); if (q < 1) { H.position.lerpVectors(v0.set(0, Y3 + .24, 0), v1, q); H.position.y += Math.sin(q * PI) * 1.25; H.rotation.set(q * TAU, q * 3, 0); } else { H.position.copy(v1); H.rotation.set(pb.radice.rotation.x + pb.corpo.rotation.x + pb.testa.rotation.x * .8, pb.giro, .14, 'YXZ'); } H.scale.setScalar(t > 38 ? Math.max(.01, 1 - (t - 38) / .25) : 1); } this.hat.copy(H.position); }
    // tracce delle palle rotolate
    [[p1, r1, 4.8, [-3.4, 1.06], d1], [p2, r2, 4.4, [3.5, -.5], d2]].forEach(([p, rr, fine, da, d], i) => { const o = this.tracce[i], q = p(Math.min(t, fine)), l = Math.hypot(q[0] - da[0], q[1] - da[1]); o.position.set(da[0], .011, da[1]); o.rotation.y = Math.atan2(-d[1], d[0]); o.scale.set(Math.max(.001, l), 1, rr(Math.min(t, fine)) * 1.15); o.material.opacity = .34 * (1 - liscio(9, 15, t)) * liscio(.5, 1.2, t); o.visible = o.material.opacity > .01; });

    /* persone */
    for (const k in this.p) {
      const p = this.p[k], C = COPIONE[k], q = K(t, C.via), x = q[0], z = q[1]; if (p.nuovo) { p.pos.set(x, 0, z); p.nuovo = false; } const id = 1 / Math.max(dt, .001); let vx = (x - p.pos.x) * id, vz = (z - p.pos.z) * id, vel = Math.hypot(vx, vz); if (vel > 9) { vx = vz = vel = 0; } p.pos.x = x; p.pos.z = z;
      const festa = fermo || this.tocchi[k] > 0; if (this.tocchi[k] > 0) this.tocchi[k] -= dt;
      // direzione
      const dove = passo(t, C.verso); let h; if (festa && fermo) h = Math.atan2(dono.x - x, dono.z - z) * .35 + Math.atan2(cam.x - x, cam.z - z) * .65; else if (festa || dove === 'cam') h = Math.atan2(cam.x - x, cam.z - z) * .9; else if (dove === 'via') h = vel > .25 ? Math.atan2(vx, vz) : p.giro; else { const o = this.bersaglio(dove, cam); h = Math.atan2(o.x - x, o.z - z); if (dove !== dove.toUpperCase()) { let dd = Math.atan2(cam.x - x, cam.z - z) - h; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); h += dd * .42; } }
      let dg = h - p.giro0; if (p.giro0 === undefined) { p.giro0 = h; dg = 0; } dg = Math.atan2(Math.sin(dg), Math.cos(dg)); p.giro0 += dg * (1 - Math.exp(-9 * dt)); p.giro = p.giro0 + TAU * liscio(19.95, 20.6, t) * (t < 21 ? 1 : 0);
      p.cammino = verso0(p.cammino, lim(vel / 1.25), 10, dt); p.fase += vel * dt * 7.6; if (vel > .15) { const co = Math.cos(p.giro), si = Math.sin(p.giro); p.dirPasso.set((vx * co - vz * si) / vel, 0, (vx * si + vz * co) / vel); }
      // salti
      let y = 0; for (const [a, al, du] of C.salti) if (t > a && t < a + du) y = Math.max(y, Math.sin((t - a) / du * PI) * al); if (festa) y = Math.max(y, Math.abs(Math.sin((t + this.orologio + k.charCodeAt() * .7) * 6.2)) * .20); if (t > 22.2 && t < 27.6 && !fermo) y = Math.max(y, Math.abs(Math.sin(t * TAU)) * .10); p.salto = y;
      // gesto
      let g = festa ? 'su' : passo(t, C.mani), pie = 0, chi = 0, tor = 0, rol = 0, viso = festa ? 'risata' : passo(t, C.viso);
      if (!festa) {
        if (g === 'spingi1') { chi = mix(.95, .10, lim((r[0] - .12) / .5)); pie = .34; } else if (g === 'spingi2') { chi = mix(.95, .22, lim((r[1] - .1) / .36)); pie = .34; } else if (g === 'reggi2') { chi = K(t, [4.6, .55, 5.5, .55, 6.2, .05]); pie = .12; } else if (g === 'impasta3') { chi = .80; pie = .36; } else if (g === 'reggi3') { chi = finestra(t, 8.8, 9.3, .2) * .5 + finestra(t, 9.75, 10.08, .15) * .55; } else if (g === 'pancia') { pie = .20 + .09 * Math.sin(t * 13); } else if (g === 'raccogli') { chi = .95; pie = .4; } else if (g === 'testa') pie = -.10; else if (g === 'gigante') pie = -.12; else if (g === 'lancio2') pie = .35; else if (g === 'carota' || g === 'ramo') pie = .10;
        if (C.chino) chi = Math.max(chi, passo(t, [0, 0, ...C.chino])); if (C.piega) pie += passo(t, [0, 0, ...C.piega]);
        if (t > 17.2 && t < 21.2) { rol = Math.sin(t * TAU) * .10; tor = Math.sin(t * TAU) * .16; chi = Math.max(chi, .10 + .09 * Math.cos(t * TAU * 2)); } if (t > 22.2 && t < 27.6) rol = Math.sin(t * TAU) * .11;
      }
      // tiri e colpi ricevuti
      let tiro = null; for (const L of LANCI) { if (L.da === k && t > L.t - .62 && t < L.t + .35 && !festa) tiro = L; if (L.a === k && t > L.h && t < L.h + .5) { const u = (t - L.h) / .5, f = Math.sin(u * PI); pie -= .34 * f; viso = 'stupore'; p.scossa = f; } }
      if (k === 'B' && p.occhiali) p.occhiali.rotation.z = t > 32.08 && t < 36.4 ? -.17 : 0;
      p.chino = verso0(p.chino, chi, 12, dt); p.piega = verso0(p.piega, pie, 12, dt); p.rollio = verso0(p.rollio, rol, 12, dt); p.torsione = verso0(p.torsione, tor + (tiro ? (t < tiro.t ? -.45 : .35) : 0), 14, dt); p.gomiti = g === 'fianchi' ? .9 : 0;
      for (const m of [-1, 1]) {
        this.gesto(g, p, m, t, v1); if (tiro) { const u = t - (tiro.t - .62), sp = p.p.anca + p.p.spallaY - .09, X = p.p.spallaX; if (m < 0) u < .14 ? v1.set(-.12, .5, .35) : u < .44 ? v1.set(-X - .16, sp + .30, -.26) : u < .66 ? v1.set(-X * .5, sp + .24, .50) : v1.set(.02, sp - .24, .44); else v1.set(X + .06, sp + (u < .5 ? .06 : -.28), u < .5 ? .46 : .05); }
        const rapido = tiro || /spingi|reggi|impasta|spalle|cinque|cilindro|batti|mulinello|lancio/.test(g) ? 26 : 13; p.mani[m].x = verso0(p.mani[m].x, v1.x, rapido, dt); p.mani[m].y = verso0(p.mani[m].y, v1.y, rapido, dt); p.mani[m].z = verso0(p.mani[m].z, v1.z, rapido, dt);
      }
      // testa e occhi
      const o = festa ? w.copy(fermo && Math.sin(this.orologio * 1.3 + k.charCodeAt()) > -.2 ? dono : cam) : this.bersaglio(passo(t, C.occhi), cam), hx = o.x - x, hz = o.z - z, hy = o.y - (p.p.anca + p.p.collo[2] + y - p.chino * .34); let ya = Math.atan2(hx, hz) - p.giro - p.torsione; ya = lim(Math.atan2(Math.sin(ya), Math.cos(ya)), -1.15, 1.15); const pi = lim(-Math.atan2(hy, Math.hypot(hx, hz)), -.5, .55) + (g === 'pancia' && !festa ? -.22 + .06 * Math.sin(t * 13) : 0);
      p.sguardo.x = verso0(p.sguardo.x, pi, 8, dt); p.sguardo.y = verso0(p.sguardo.y, ya, 8, dt); p.sguardo.z = verso0(p.sguardo.z, (k === 'C' ? .07 : 0) + (t > 17.2 && t < 21.2 ? Math.sin(t * TAU) * .13 : 0), 8, dt);
      p.batti -= dt; if (p.batti < 0) { p.occhiChiusi = .13; p.batti = 1.8 + Math.random() * 3.4; } if (p.occhiChiusi > 0) p.occhiChiusi -= dt; p.viso(viso);
      p.posa(dt, t);
      // orme
      if (!veloce && vel > .3 && y < .02) { p.strada = (p.strada || 0) + vel * dt; if (p.strada > .40) { p.strada = 0; p.lato = -(p.lato || 1); this.orma(x + Math.cos(p.giro) * .11 * p.lato, z - Math.sin(p.giro) * .11 * p.lato, p.giro); } }
    }
    this.orologio += dt;
    /* palle di neve in volo */
    LANCI.forEach((L, i) => { const m = this.proiettili[i], da = this.p[L.da], a = this.p[L.a]; if (t > L.t - .5 && t < L.t) { this.locMano(da, -1, v0); m.position.copy(v0); m.visible = true; this['da' + i] = m.position.clone(); } else if (t >= L.t && t < L.h) { const u = (t - L.t) / (L.h - L.t); v1.set(a.pos.x, a.p.anca + a.p.collo[2], a.pos.z); m.position.lerpVectors(this['da' + i] || v1, v1, u); m.position.y += Math.sin(u * PI) * .22; m.visible = true; } else m.visible = false; if (e(L.h)) { v1.set(a.pos.x, a.p.anca + a.p.collo[2], a.pos.z); const n = mond(v1.x, v1.y, v1.z + .2); eff.sbuffo(n, 26, .16, 2.3); eff.suona?.('neve'); } });
    { const m = this.proiettili[3], D = this.p.D; if (t > 31.6 && t < 33.12) { const u = liscio(31.6, 32.0, t), su = liscio(32.0, 32.4, t); this.locMano(D, -1, v0); this.locMano(D, 1, v1); v0.add(v1).multiplyScalar(.5); m.position.copy(v0); m.position.y += mix(-.02, .20, su); m.scale.setScalar(Math.max(.05, u)); m.visible = true; this.da3 = m.position.clone(); } else if (t >= 33.12 && t < CROLLO) { const u = (t - 33.12) / (CROLLO - 33.12); m.position.lerpVectors(this.da3 || D.pos, v1.set(.12, Y3 - .05, .05), u); m.position.y += Math.sin(u * PI) * .30; m.visible = true; m.scale.setScalar(1); } else m.visible = false; }
    // nuvolette di neve nei momenti giusti
    if (!veloce && !fermo) {
      if (t < 4.6 && Math.random() < dt * 14) { const n = mond(b[0].x, .08, b[0].z); eff.sbuffo(n, 1, .07 + r[0] * .10, .5); const n2 = mond(b[1].x, .08, b[1].z); eff.sbuffo(n2, 1, .06 + r[1] * .10, .5); }
      if (e(8.05)) eff.sbuffo(mond(0, .98, 0), 24, .13, 1.7); if (e(10.78)) { eff.sbuffo(mond(0, 1.72, 0), 20, .11, 1.6); eff.suona?.('neve'); } if (e(12.15)) for (const k of [-1, 1]) eff.sbuffo(mond(k * .5, 1.48, .05), 8, .07, 1); if (e(13.25)) eff.stelline(mond(0, 1.98, .4), 14, .9); if (e(16.25)) eff.sbuffo(mond(0, 2.25, 0), 10, .08, 1.1);
      if (t > 16.4 && t < 17.3 && Math.random() < dt * 60) { const an = t * 9, n = mond(Math.cos(an) * .8, .3 + (t - 16.4) * 2.4, Math.sin(an) * .8); eff.stelline(n, 1, .5); }
      if (e(CROLLO)) { eff.sbuffo(mond(0, 1.95, .1), 46, .20, 3.0); eff.suona?.('crollo'); } if (e(CROLLO + .42)) eff.sbuffo(mond(.2, .4, .2), 40, .24, 2.2); if (e(CROLLO + .92)) eff.sbuffo(mond(-.75, .2, 1.2), 14, .12, 1.4); if (e(38.05)) { this.suTesta(this.p.B, v1); eff.stelline(mond(v1.x, v1.y, v1.z), 16, .9); }
    }
    this.sfumaOrme(dt);
  }
  locMano(p, s, out) { const m = p.arti[s].avam; return out.set(0, p.p.avambraccio + .075, 0).applyQuaternion(m.quaternion).add(m.position).applyAxisAngle(v3.set(0, 1, 0), p.giro).add(p.radice.position); }
  suTesta(p, out) { p.radice.updateMatrixWorld(true); out.set(0, p.p.testa.b * .93, -.02); p.testa.localToWorld(out); return this.g.worldToLocal(out); }
  orma(x, z, a) { const d = this.ormeDati[this.ormaI]; d.x = x; d.z = z; d.a = a; d.n = 1; this.ormaI = (this.ormaI + 1) % 170; }
  sfumaOrme(dt) { this.ormeDati.forEach((d, i) => { if (d.n <= 0) return; d.n -= dt / 13; const k = lim(d.n * 3); om.compose(v2.set(d.x, .013, d.z), oq.setFromAxisAngle(v3.set(0, 1, 0), d.a), v0.set(.062 * k, 1, .125 * k)); this.orme.setMatrixAt(i, om); }); this.orme.instanceMatrix.needsUpdate = true; }
  salta(t) { this.t = 0; this.prima = -1; const cam = V(0, 4, 20); for (let i = 0, n = Math.round(t * 30); i < n; i++) this.aggiorna(1 / 30, cam, cam, true); } // per le prove
}
const v2 = V(), v3 = V(), om = new THREE.Matrix4(), oq = new THREE.Quaternion();
