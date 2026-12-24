// Materiali, luci e riflessi condivisi
import { THREE, V } from './base.js';
export function materiali() {
  const M = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  return {
    matto: M({ roughness: .86 }), capelli: M({ roughness: .66, side: THREE.DoubleSide }), pelle: M({ roughness: .62 }), vetro: M({ roughness: .10, metalness: .25, envMapIntensity: 1.8 }), lucido: M({ roughness: .34, metalness: .12 }), scarpe: M({ roughness: .55 }),
    pino: M({ roughness: .9, side: THREE.DoubleSide }), neve: new THREE.MeshStandardMaterial({ color: '#fff3f8', roughness: .92 }), palline: M({ roughness: .16, metalness: .38, envMapIntensity: 1.5 }), luce: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
  };
}
// Stanza finta per i riflessi: cielo prugna, luci calde e fredde
export function riflessi(renderer) {
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(20, 24, 16), c = [], a = g.attributes.position, k = new THREE.Color(), su = new THREE.Color('#4a2a6a'), me = new THREE.Color('#e08aa0'), gi = new THREE.Color('#c9b0dc');
  for (let i = 0; i < a.count; i++) { const y = a.getY(i) / 20; k.copy(y > 0 ? me : gi).lerp(y > 0 ? su : gi, Math.min(1, Math.abs(y) * 1.8)); c.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const l = (col, f, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(f), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  l('#fff0dc', 9, 7, 7, [-8, 9, 10]); l('#ffb070', 6, 5, 3, [10, 2, 8]); l('#9fc8ff', 6, 4, 9, [12, 6, -8]); l('#ff8fb0', 5, 9, 3, [-10, 3, -10]);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .035).texture; p.dispose(); return t;
}
export function accendi(scena, piccolo) {
  const cielo = new THREE.HemisphereLight('#b9a2ea', '#7f5f98', .66), luna = new THREE.DirectionalLight('#ffe9d8', 1.38), contro = new THREE.DirectionalLight('#ff8fb8', 1.25), albero = new THREE.PointLight('#ffab5e', 34, 14, 1.6), dono = new THREE.PointLight('#ffc978', 0, 12, 1.6);
  luna.castShadow = true; luna.shadow.mapSize.setScalar(piccolo ? 1024 : 2048); luna.shadow.bias = -.0005; luna.shadow.normalBias = .022; luna.shadow.radius = 3; contro.position.set(9, 9, -14);
  scena.add(cielo, luna, luna.target, contro, albero, dono); return { cielo, luna, contro, albero, dono };
}
