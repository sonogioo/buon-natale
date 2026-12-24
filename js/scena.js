// Regia 3D: monta il mondo, muove la telecamera, risponde ai tocchi
import { THREE, Pezzi, PI, V, lim, mix, liscio, verso0, luceAlone } from './base.js';
import { materiali, riflessi, accendi } from './luci.js';
import { creaMondo, creaAlbero, creaTreno, pacco, ORIZZONTE } from './mondo.js';
import { Scenetta } from './scenetta.js';
import { Regalo } from './regalo.js';
import { Effetti } from './effetti.js';

// Inquadrature: o = schermo largo, v = telefono. sx/sy spostano la scena (frazione di schermo) per lasciare posto alla lettera
const INQ = {
  o: { chiuso: { pos: [.55, 4.5, 21.2], mira: [.55, 3.35, 0], fov: 30, sx: 0, sy: 0 }, amici: { pos: [3.1, 2.25, 12.6], mira: [3.55, 1.45, 4.6], fov: 32, sx: 0, sy: 0 }, dono: { pos: [-1.1, 3.3, 12.6], mira: [-1.75, 3.05, 2.4], fov: 34, sx: 0, sy: 0 }, lettera: { pos: [1.55, 4.2, 20.6], mira: [1.55, 3.25, 0], fov: 30, sx: .155, sy: 0 } },
  v: { chiuso: { pos: [0, 7.2, 23.4], mira: [0, 3.25, 0], fov: 40, sx: 0, sy: 0 }, amici: { pos: [.3, 3.0, 19.4], mira: [.5, 1.7, 7.2], fov: 38, sx: 0, sy: 0 }, dono: { pos: [-.2, 4.4, 16.5], mira: [-.2, 3.1, 2.2], fov: 40, sx: 0, sy: 0 }, lettera: { pos: [0, 6.6, 23.0], mira: [0, 3.2, 0], fov: 40, sx: 0, sy: .078 } }
};
const POSTI = { o: { albero: [-2.75, -2.4], dono: [-2.0, 2.5], amici: [3.55, 4.6], largo: 1, luna: [.285, .182] }, v: { albero: [0, -2.4], dono: [-.80, 2.3], amici: [.58, 7.1], largo: .88, luna: [.135, .070] } };

export function avvia({ canvas, eventi, piccolo, calmo, prova }) {
  // senza accelerazione grafica (per esempio se è spenta nel browser) si disegna più leggero
  const povero = (() => { try { const c = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }), d = c?.getExtension('WEBGL_debug_renderer_info'), lento = !c || /swiftshader|llvmpipe|softpipe|basic render/i.test(c.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : c.RENDERER)); c?.getExtension('WEBGL_lose_context')?.loseContext(); return lento; } catch { return false; } })();
  const r = new THREE.WebGLRenderer({ canvas, antialias: !povero, powerPreference: 'high-performance', preserveDrawingBuffer: !!prova }); r.shadowMap.enabled = true; r.shadowMap.autoUpdate = !piccolo && !povero; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.06;
  const scena = new THREE.Scene(); scena.fog = new THREE.Fog(ORIZZONTE, 24, 165); const mat = materiali(); scena.environment = riflessi(r); scena.environmentIntensity = .33;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 700), luci = accendi(scena, piccolo), eff = new Effetti(scena, piccolo), mondo = creaMondo(scena, mat, piccolo), albero = creaAlbero(mat, piccolo), treno = creaTreno(mat), regalo = new Regalo(mat), sc = new Scenetta(scena, mat, eff, !piccolo);
  const doni = new Pezzi(); [[-1.55, 1.55, .62, .5, .62, .3, '#2f7f6b', '#ffd98a', '#3f9a82'], [1.45, 1.5, .7, .42, .6, -.4, '#d8213c', '#fff1e2'], [-.75, 2.08, .5, .62, .5, .1, '#fff1e2', '#d8213c', '#ffc9bd'], [.65, 2.12, .46, .36, .5, .7, '#8e3bb0', '#ffd98a'], [2.15, .35, .5, .74, .5, .2, '#e0a43a', '#c21f36'], [-2.15, .3, .6, .4, .5, 1.2, '#3b6fb0', '#fff1e2', '#6f9bd0'], [1.52, 1.45, .36, .30, .36, .5, '#fff1e2', '#2f7f6b']].forEach(([x, z, w, h, d, a, c1, c2, c3], i) => pacco(doni, [x, i === 6 ? .43 : 0, z], [w, h, d], a, c1, c2, c3)); albero.add(doni.mesh(mat.matto)); const ta = new THREE.Group(); ta.add(albero, treno); scena.add(ta, regalo.g);
  const st = { modo: 'v', nome: 'chiuso', W: 1, H: 1, dpr: 1, t: 0, giro: 0, giroV: 0, alza: 0, punta: { x: 0, y: 0 }, intro: calmo || prova ? 1 : 0, tempi: [], lampo: 0, amb: luci.cielo.intensity, festa: 0, prossimoVolo: 9, quadro: 0 };
  const c = { pos: V(), mira: V(), fov: 30, sx: 0, sy: 0 }, dopo = [], m3 = V();

  function misura() {
    const W = st.W = canvas.clientWidth || innerWidth, H = st.H = canvas.clientHeight || innerHeight, m = st.modo = W / H > 1.12 ? 'o' : 'v'; r.setPixelRatio(st.dpr); r.setSize(W, H, false); cam.aspect = W / H;
    const p = POSTI[m]; ta.position.set(p.albero[0], 0, p.albero[1]); regalo.g.position.set(p.dono[0], 0, p.dono[1]); sc.g.position.set(p.amici[0], 0, p.amici[1]); sc.g.scale.set(p.largo, 1, 1); sc.g.scale.setScalar(p.largo); mondo.orienta(...p.luna);
    luci.albero.position.set(p.albero[0] + .4, 2.7, p.albero[1] + 3.0); luci.dono.position.set(p.dono[0] + .5, 3.0, p.dono[1] + 2.9); const cx = (p.dono[0] + p.amici[0]) / 2, cz = (p.albero[1] + p.amici[1]) / 2; luci.luna.position.set(cx - 7.5, 13.5, cz + 11); luci.luna.target.position.set(cx, 0, cz); Object.assign(luci.luna.shadow.camera, m === 'o' ? { left: -9.5, right: 9.5, top: 9, bottom: -8 } : { left: -7, right: 7, top: 10, bottom: -8 }, { near: 1, far: 42 }); luci.luna.shadow.camera.updateProjectionMatrix();
    mondo.misura(st.dpr, H); eff.misura(st.dpr, H); albero.userData.luci.dpr.value = st.dpr; albero.userData.luci.alt.value = H; if (st.intro >= 1) taglia(); return m;
  }
  // schermi strettissimi: la telecamera indietreggia per far stare tutto
  const lontano = () => st.modo === 'v' ? Math.max(1, .50 / (st.W / st.H)) : Math.max(1, 1.52 / (st.W / st.H));
  const prova1 = new THREE.PerspectiveCamera();
  const meta = () => {
    const q = INQ[st.modo][st.nome], R = st.lettera; let l = lontano(), { sx, sy } = q, mx = q.mira[0];
    if (st.nome === 'lettera' && R) { // la scena si sposta nello spazio lasciato libero dalla lettera
      if (st.modo === 'o') { const libero = Math.max(180, st.W - R.right - 24); l = lim(9.7 * st.H / (.536 * libero) / 17, 1, 1.9); sx = R.right / (2 * st.W); mx = 1.65; }
      else { const c = prova1; c.fov = q.fov; c.aspect = st.W / st.H; c.position.set(q.pos[0], mix(q.mira[1], q.pos[1], l), mix(q.mira[2], q.pos[2], l)); c.lookAt(...q.mira); c.updateProjectionMatrix(); c.updateMatrixWorld(); m3.set(POSTI.v.dono[0], 5.05, POSTI.v.dono[1]).project(c); sy = lim(R.bottom / st.H + .012 - (-m3.y * .5 + .5), .02, .24); }
    }
    return { ...q, sx, sy, mira: [mx, q.mira[1], q.mira[2]], pos: [mix(mx, q.pos[0] + mx - q.mira[0], l), mix(q.mira[1], q.pos[1], l), mix(q.mira[2], q.pos[2], l)] };
  };
  function taglia() { const q = meta(); c.pos.set(...q.pos); c.mira.set(...q.mira); c.fov = q.fov; c.sx = q.sx; c.sy = q.sy; }
  const pr = V(), px = (v, out = {}) => { pr.copy(v).project(cam); out.x = (pr.x * .5 + .5) * st.W; out.y = (-pr.y * .5 + .5) * st.H; out.z = pr.z; return out; }, raggio = (v, q) => { pr.copy(v).applyMatrix4(cam.matrixWorldInverse); return q * st.H * .5 * cam.projectionMatrix.elements[5] / -pr.z; };
  const m0 = V(), m1 = V(), m2 = V(), dono = V(), camL = V(), asse = V(0, 1, 0);

  function fotogramma(dt, disegna = true) {
    const fermo = calmo, vivo = fermo ? 0 : dt; st.t += dt; const t = fermo ? 6.3 : st.t;
    // telecamera
    if (st.intro < 1) { st.intro = Math.min(1, st.intro + dt / 5.4); const a = INQ[st.modo].amici, b = meta(), u = liscio(.24, 1, st.intro), k = Math.sin(u * PI); c.pos.set(...a.pos).lerp(m0.set(...b.pos), u); c.pos.y += k * 1.6; c.pos.x += k * (st.modo === 'o' ? 1.2 : .5) + (1 - u) * (st.intro * 2.2 - .5); c.mira.set(...a.mira).lerp(m0.set(...b.mira), u); c.fov = mix(a.fov, b.fov, u); c.sx = c.sy = 0; if (!st.detto && st.intro > .40) { st.detto = 1; eventi('titolo'); } if (st.intro >= 1) eventi('pronto'); }
    else { const q = meta(), v = st.nome === 'dono' ? 2.6 : 2.1; for (const [a, b] of [[c.pos, q.pos], [c.mira, q.mira]]) { a.x = verso0(a.x, b[0], v, dt); a.y = verso0(a.y, b[1], v, dt); a.z = verso0(a.z, b[2], v, dt); } c.fov = verso0(c.fov, q.fov, v, dt); c.sx = verso0(c.sx, q.sx, v, dt); c.sy = verso0(c.sy, q.sy, v, dt); }
    if (!st.preso) { st.giro += st.giroV * dt; st.giroV *= Math.exp(-3.2 * dt); if (Math.abs(st.giro) > .52) st.giro = verso0(st.giro, Math.sign(st.giro) * .52, 6, dt); }
    const g = st.giro + (fermo ? 0 : Math.sin(t * .13) * .018 + st.punta.x * -.020); m0.subVectors(c.pos, c.mira).applyAxisAngle(asse, g); cam.position.copy(c.mira).add(m0); cam.position.y += (fermo ? 0 : st.punta.y * .32 + Math.sin(t * .17) * .08) + st.alza; if (st.scuoti > 0) { st.scuoti -= dt; cam.position.x += (Math.random() - .5) * .06 * st.scuoti; cam.position.y += (Math.random() - .5) * .06 * st.scuoti; }
    cam.fov = c.fov; cam.lookAt(c.mira); cam.setViewOffset(st.W, st.H, -c.sx * st.W, -c.sy * st.H, st.W, st.H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    // mondo
    mondo.aggiorna(t, (...a) => eff.scia(...a)); if (!fermo && t > st.prossimoVolo) { mondo.vola(t); st.prossimoVolo = t + 38; }
    const A = albero.userData; A.luci.t.value = t; A.stella.rotation.y = Math.sin(t * .6) * .35; A.raggi.material.rotation = 0; A.raggi.rotation.z = t * .12; A.sm.emissiveIntensity = .7 + .15 * Math.sin(t * 2.1); if (st.onda !== undefined) { st.onda += dt * .9; A.luci.onda.value = st.onda; if (st.onda > 1.3) { st.onda = undefined; A.luci.onda.value = -1; } }
    treno.userData.muovi(t); if (!fermo && Math.random() < dt * 5) { const l = treno.userData.vag[0]; l.localToWorld(m0.set(0, .68, .24)); eff.fumo(m0); }
    // regalo e amici
    regalo.g.getWorldPosition(dono); dono.y = regalo.aperto ? 3.6 : 1.4; sc.g.worldToLocal(camL.copy(cam.position)); const dl = sc.g.worldToLocal(m2.copy(dono)); regalo.invito = st.intro >= 1 && st.nome === 'chiuso'; regalo.aggiorna(t, dt, st.punta, eff, n => { if (n === 'scoppio') { st.scuoti = .5; sc.esulta = 5.2; } eventi(n); }, fermo); sc.aggiorna(vivo || (fermo ? 0 : dt), camL, dl);
    luci.dono.intensity = verso0(luci.dono.intensity, regalo.aperto ? 24 + Math.sin(t * 7) * 2 : 5 + Math.sin(t * 2.4) * 2.5, 5, dt); luci.albero.intensity = 32 + Math.sin(t * 1.9) * 2.5;
    if (st.festa > 0) { st.festa -= dt; if (Math.random() < dt * 1.7) spara(Math.random() < .28); } eff.aggiorna(t, dt); luci.cielo.intensity = st.amb + eff.lampo * .55;
    for (let i = dopo.length; i--;) if ((dopo[i].t -= dt) <= 0) dopo.splice(i, 1)[0].f();
    if (disegna) { if ((piccolo || povero) && (prova || ++st.quadro % 2)) r.shadowMap.needsUpdate = true; r.render(scena, cam); } // sui telefoni le ombre si aggiornano a fotogrammi alterni
    // pulsante vero sopra il regalo (tastiera, dito, lettori di schermo)
    m0.copy(regalo.g.position); m0.y = regalo.aperto ? 2.6 : .95; const q = px(m0), R = raggio(m0, regalo.aperto ? 2.4 : 1.35); eventi('dono', q.x, q.y, R * 2, R * (regalo.aperto ? 2.2 : 2.1));
  }
  const spara = cuore => { const o = st.modo === 'o', f = st.nome === 'lettera' && o ? mix(-4, 17, Math.random()) : mix(-1, 1, Math.random()) * (o ? 15 : 6.5); eff.fuoco(f, (o ? 12.5 : 13.5) + Math.random() * 4.5, -20 - Math.random() * 8, cuore); };
  /* tocchi */
  function trova(x, y) {
    const vic = (v, q, n) => { const a = px(v), R = raggio(v, q); return a.z < 1 && Math.hypot(a.x - x, a.y - y) < Math.max(R, 16) ? n : null; };
    for (const k in sc.p) { const p = sc.p[k]; p.radice.getWorldPosition(m0); m0.y += 1.05 * sc.g.scale.y; const a = px(m0), R = raggio(m0, 1); if (Math.abs(a.x - x) < R * .42 && Math.abs(a.y - y) < R * 1.1) return ['amico', k]; }
    sc.s.m[0].getWorldPosition(m0); m0.y = 1.3; let n = sc.t > 8 && sc.t < 37 && vic(m0, 1.0, 'pupazzo'); if (n) return [n]; if (regalo.aperto) { regalo.testa.getWorldPosition(m0); if (vic(m0, 1.0, 'g')) return ['giraffa']; }
    treno.userData.vag[0].getWorldPosition(m0); if (vic(m0, .8, 't')) return ['treno']; for (const [o, h, q, nome] of [[mondo.renna, 1.4, 1.1, 'renna'], [mondo.pinguini[0], .5, .7, 'pinguino'], [mondo.pinguini[1], .5, .7, 'pinguino']]) { o.getWorldPosition(m0); m0.y += h; if (vic(m0, q, nome)) return [nome, o]; }
    ta.getWorldPosition(m0); for (const [h, q] of [[1.6, 1.9], [3.2, 1.3], [4.8, .8], [6.5, .7]]) { m1.copy(m0); m1.y = h; if (vic(m1, q, 'a')) return ['albero']; } if (vic(mondo.luna.position, 9, 'l')) return ['luna']; return null;
  }
  function tocco(x, y) {
    const o = trova(x, y); if (!o) { pr.set(x / st.W * 2 - 1, 1 - y / st.H * 2, .5).unproject(cam).sub(cam.position).normalize(); if (pr.y < -.02) { const k = -cam.position.y / pr.y; m0.copy(cam.position).addScaledVector(pr, k); if (m0.length() < 24) { eff.sbuffo(m0, 14, .12, 1.9); } } else { spara2(x, y); } return; }
    const [n, k] = o; if (n === 'amico') { sc.tocca(k); sc.p[k].radice.getWorldPosition(m0); m0.y += 2; eff.stelline(m0, 14, 1.3); } else if (n === 'pupazzo') { sc.s.m[2].getWorldPosition(m0); eff.sbuffo(m0, 20, .12, 1.8); eff.stelline(m0, 8, 1); } else if (n === 'giraffa') { regalo.tocca(); regalo.testa.getWorldPosition(m0); eff.stelline(m0, 18, 1.8); eventi('giraffa'); } else if (n === 'treno') { k; treno.userData.vag[0].localToWorld(m0.set(0, .7, .24)); for (let i = 0; i < 9; i++) eff.fumo(m0); } else if (n === 'albero') { st.onda = -.2; for (let i = 0; i < 5; i++) { ta.getWorldPosition(m0); m0.x += (Math.random() - .5) * 2.4; m0.y = 1 + Math.random() * 5; m0.z += 1.6; eff.stelline(m0, 8, 1.1); } eventi('albero'); } else if (n === 'luna') { mondo.vola(st.t); st.prossimoVolo = st.t + 40; } else { k.getWorldPosition(m0); m0.y += 1.3; eff.stelline(m0, 14, 1.2, ['#ff8fa3', '#fff1e2', '#ffd166']); }
  }
  const spara2 = (x, y) => { pr.set(x / st.W * 2 - 1, 1 - y / st.H * 2, .5).unproject(cam).sub(cam.position).normalize(); const k = (-22 - cam.position.z) / pr.z; m0.copy(cam.position).addScaledVector(pr, k); eff.fuoco(m0.x, m0.y, -22, Math.random() < .3); };
  let giu = null; canvas.addEventListener('pointerdown', e => { giu = { x: e.clientX, y: e.clientY, g: st.giro, t: e.timeStamp, m: 0 }; st.preso = true; st.giroV = 0; canvas.setPointerCapture?.(e.pointerId); });
  addEventListener('pointermove', e => { st.punta.x = e.clientX / st.W * 2 - 1; st.punta.y = 1 - e.clientY / st.H * 2; if (giu) { const d = e.clientX - giu.x; giu.m = Math.max(giu.m, Math.hypot(d, e.clientY - giu.y)); if (giu.m > 6) { const n = lim(giu.g - d / st.W * 1.3, -.6, .6); st.giroV = (n - st.giro) / Math.max(.008, (e.timeStamp - (giu.u || giu.t)) / 1000); giu.u = e.timeStamp; st.giro = n; } } else if (e.target === canvas && e.pointerType === 'mouse') { canvas.style.cursor = trova(e.clientX, e.clientY) ? 'pointer' : 'grab'; if (!calmo && st.intro >= 1 && Math.hypot(e.movementX, e.movementY) > 5) { pr.set(st.punta.x, st.punta.y, .5).unproject(cam).sub(cam.position).normalize(); m0.copy(cam.position).addScaledVector(pr, 9); eff.scia(m0.x, m0.y, m0.z, (Math.random() - .5) * .3, -.35, 0, .8, .10 + Math.random() * .08, Math.random() < .5 ? '#ffd98a' : '#ffd0e0'); } } });
  const su = e => { if (!giu) return; st.preso = false; st.giroV = lim(st.giroV, -1.6, 1.6); if (giu.m <= 6 && e.type === 'pointerup' && st.intro >= .4) tocco(e.clientX, e.clientY); giu = null; }; canvas.addEventListener('pointerup', su); canvas.addEventListener('pointercancel', su);

  /* via */
  st.dpr = povero ? .7 : Math.min(devicePixelRatio || 1, piccolo ? 1.6 : 2); misura(); addEventListener('resize', misura); taglia(); mondo.aggiorna(0);
  sc.t = 15.9; { const q = V(0, 3, 16); for (let i = 0; i < 40; i++) sc.aggiorna(1 / 30, q, q, true); }
  // se il dispositivo fatica si abbassa la risoluzione; se non cambia niente (30 fotogrammi fissi col risparmio energetico) si rimette com'era
  let tempi = [], somma = 0, giri = 0, prima = null, basta = false;
  const ritmo = vero => {
    if (basta || document.hidden || vero > 3000) return; tempi.push(vero); somma += vero; if (tempi.length < 50 && (somma < 3000 || tempi.length < 6)) return;
    const media = tempi.sort((a, b) => a - b)[tempi.length >> 1], minimo = media > 100 ? .5 : povero ? .7 : .8; tempi = []; somma = 0; if (++giri < 2) return;
    if (prima && media < 36 && media > prima.media * .93) { st.dpr = prima.dpr; basta = true; return misura(); }
    if (media < 18 && st.dpr < .7) { st.dpr = .8; prima = null; return misura(); }
    if (media < 23 || st.dpr <= minimo) { prima = null; return; }
    prima = { media, dpr: st.dpr }; st.dpr = Math.max(minimo, st.dpr * (media > 34 ? .7 : .84)); misura();
    const o = luci.luna.shadow; if (st.dpr < 1.05 && media > 34 && o.mapSize.x > 1024) { o.mapSize.setScalar(1024); o.map?.dispose(); o.map = null; }
  };
  let prec = 0, scorso = 16; const ciclo = ms => {
    requestAnimationFrame(ciclo); const vero = prec ? ms - prec : 16; prec = ms;
    // sui dispositivi lenti la scena tiene comunque il tempo vero: i passi in più si calcolano senza disegnarli. Un singolo intoppo invece non fa saltare niente
    let resto = Math.min(vero, 3000, Math.max(50, scorso)) / 1000; scorso = vero; while (resto > .05) { fotogramma(.05, false); resto -= .05; } fotogramma(Math.max(.001, resto)); ritmo(vero);
  };
  fotogramma(.016); if (!prova) requestAnimationFrame(ciclo);
  return {
    apri() { if (regalo.aperto) return; st.intro = 1; st.nome = 'dono'; st.giroV = 0; st.giro *= .3; regalo.apri(); if (calmo) { for (let i = 0; i < 140; i++) regalo.aggiorna(6.3, 1 / 30, st.punta, eff, k => k === 'lettera' && setTimeout(() => eventi('lettera'), 0), true); st.nome = 'lettera'; taglia(); } },
    mostra(nome, rett) { st.nome = nome; if (rett) st.lettera = { right: rett.right, bottom: rett.bottom }; if (calmo) taglia(); }, scuoti() { regalo.scossa = 1; }, tocca: () => regalo.tocca(),
    festa() { st.festa = calmo ? 0 : 13; sc.esulta = 7; regalo.gioia = 5; if (!calmo) { eff.coriandoli(regalo.g.localToWorld(V(0, 4.6, 0)), .8); spara(true); dopo.push({ t: .5, f: () => spara(false) }, { t: .9, f: () => spara(false) }, { t: 1.5, f: () => spara(true) }); st.onda = -.2; mondo.vola(st.t + 2); st.prossimoVolo = st.t + 45; } },
    busta() { regalo.testa.localToWorld(m0.set(.02, -.37, .62)); return px(m0); }, prova: { st, sc, regalo, eff, mondo, r, cam, fotogramma, misura, taglia, luci, scena, INQ, passi(k, dt = 1 / 30) { const q = r.render; r.render = () => {}; for (let i = 0; i < k - 1; i++) fotogramma(dt); r.render = q; fotogramma(dt); return r.info.render.triangles + ' / ' + r.info.render.calls; } }
  };
}
