// I quattro amici, modellati guardando la foto: viso, capelli, corporatura e vestiti
import { THREE, Pezzi, PI, TAU, G, V, lim, mix, liscio, seme, rumore, tubo, sezioni, palla, scatola, tela, osso, snodo, contatto, verso0 } from './base.js';

/* ---------- Aspetto ---------- */
export const ASPETTO = {
  riccio: {
    pelle: '#e9bd98', scuro: '#c98f6c', guance: '#e58d74', testa: { a: .166, b: .250, c: .205, profilo: [1, .975, .880, .745, .565, .355, 0], mento: .017, naso: 1.14, largo: .97 },
    occhi: { col: '#4b2f1c', y: .034, x: .0675, w: .0378, h: .0172 }, ciglia: { col: '#33211a', sp: .0175, y: .078, inc: .10, arco: .009 }, bocca: 'denti',
    anca: .90, spallaY: .50, spallaX: .232, collo: [.066, .30, .845], ancaX: .098, coscia: .397, stinco: .375, braccio: .29, avambraccio: .265,
    busto: [[-.115, .222, .150], [-.05, .222, .152], [.08, .210, .143], [.20, .216, .147], [.32, .236, .153], [.42, .247, .149], [.475, .234, .131], [.515, .182, .106], [.55, .108, .086], [.565, .088, .079]],
    bacino: [[-.19, .08, .09], [-.13, .176, .125], [0, .196, .133], [.06, .194, .13]],
    gamba: [.106, .083, .080, .076], maniche: 'corte', manica: [.083, .086], pelleBraccio: [.050, .046, .034],
    maglia: '#262b4b', pantaloni: '#4d4c50', pantLuce: '#6d6c70', scarpe: 'nere', capelli: 'ricci'
  },
  occhiali: {
    pelle: '#efc6a8', scuro: '#cf9a7c', guance: '#e79a86', testa: { a: .181, b: .245, c: .212, profilo: [1, .995, .940, .825, .635, .405, 0], mento: .015, naso: .96, largo: 1.03 },
    occhi: { col: '#3a2a20', y: .034, x: .072, w: .032, h: .013 }, ciglia: { col: '#1d1719', sp: .0165, y: .076, inc: .04, arco: .004 }, bocca: 'serio', barba: .5,
    anca: .845, spallaY: .485, spallaX: .286, collo: [.093, .25, .785], ancaX: .125, coscia: .370, stinco: .347, braccio: .28, avambraccio: .255,
    busto: [[-.15, .300, .216], [-.07, .303, .222], [.07, .295, .222, .012], [.19, .290, .212, .012], [.31, .294, .2], [.41, .300, .184], [.468, .280, .158], [.505, .215, .127], [.535, .135, .106], [.55, .113, .098]],
    bacino: [[-.2, .1, .11], [-.13, .24, .17], [0, .272, .19], [.06, .27, .19]],
    gamba: [.142, .108, .102, .088], maniche: 'corte', manica: [.108, .112], pelleBraccio: [.070, .062, .045],
    maglia: '#23264a', pantaloni: '#17171b', pantLuce: '#26262c', scarpe: 'nere', capelli: 'corti'
  },
  biondo: {
    pelle: '#ecbd99', scuro: '#cb8f6c', guance: '#e48c76', testa: { a: .167, b: .246, c: .207, profilo: [1, .985, .915, .790, .610, .390, 0], mento: .021, naso: 1.04, largo: .99 },
    occhi: { col: '#54503a', y: .036, x: .0680, w: .0378, h: .0170 }, ciglia: { col: '#5b4029', sp: .0172, y: .076, inc: .00, arco: .007 }, bocca: 'sorriso',
    anca: .875, spallaY: .492, spallaX: .243, collo: [.074, .27, .803], ancaX: .092, coscia: .385, stinco: .362, braccio: .285, avambraccio: .26,
    busto: [[-.12, .212, .144], [-.05, .209, .142], [.08, .197, .133], [.20, .212, .141], [.32, .241, .150], [.415, .254, .147], [.47, .240, .130], [.508, .183, .104], [.54, .108, .087], [.555, .09, .08]],
    bacino: [[-.19, .08, .09], [-.13, .168, .12], [0, .186, .128], [.06, .186, .126]],
    gamba: [.098, .074, .070, .062], maniche: 'corte', manica: [.083, .086], pelleBraccio: [.054, .049, .036],
    maglia: '#f3f3f6', pantaloni: '#2f527c', pantLuce: '#6a90b8', scarpe: 'bianche', capelli: 'ciuffo'
  },
  moro: {
    pelle: '#d9a47c', scuro: '#b27a56', guance: '#d08266', testa: { a: .161, b: .247, c: .204, profilo: [1, .97, .855, .705, .525, .325, 0], mento: .018, naso: 1.10, largo: .97 },
    occhi: { col: '#2c1b12', y: .030, x: .0660, w: .0372, h: .0160 }, ciglia: { col: '#17120f', sp: .0180, y: .071, inc: -.02, arco: .006 }, bocca: 'chiuso',
    anca: .91, spallaY: .50, spallaX: .246, collo: [.068, .285, .840], ancaX: .102, coscia: .402, stinco: .380, braccio: .295, avambraccio: .27,
    busto: [[-.105, .222, .152], [-.075, .238, .172], [.04, .236, .169], [.2, .233, .164], [.32, .248, .162], [.42, .258, .154], [.475, .243, .137], [.515, .188, .11], [.55, .113, .092], [.565, .095, .084]],
    bacino: [[-.2, .09, .1], [-.13, .19, .135], [0, .205, .14], [.06, .203, .138]],
    gamba: [.120, .108, .110, .116], maniche: 'lunghe', manica: [.085, .077], pelleBraccio: [.052, .070, .054],
    maglia: '#17171c', pantaloni: '#6f93b4', pantLuce: '#a9c5dc', scarpe: 'bicolore', capelli: 'folti'
  }
};

/* ---------- Testa ---------- */
const PROFILO = [0, .25, .5, .7, .85, .95, 1];
const curva = (xs, ys, x) => { let i = 0; while (i < xs.length - 2 && xs[i + 1] < x) i++; const h = xs[i + 1] - xs[i], u = lim((x - xs[i]) / h), m = j => j <= 0 ? 0 : j >= xs.length - 1 ? (ys[j] - ys[j - 1]) / (xs[j] - xs[j - 1]) : ((ys[j + 1] - ys[j]) / (xs[j + 1] - xs[j]) + (ys[j] - ys[j - 1]) / (xs[j] - xs[j - 1])) / 2, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * ys[i] + (b - 2 * a + u) * h * m(i) + (3 * a - 2 * b) * ys[i + 1] + (b - a) * h * m(i + 1); };
const g2 = (x, y, x0, y0, sx, sy) => Math.exp(-(((x - x0) / sx) ** 2 + ((y - y0) / sy) ** 2));
// Punto sulla superficie della testa: f = giro (0 = davanti), e = altezza
function pelleTesta(h, f, e, rilievo = true) {
  const sy = Math.sin(e), cy = Math.cos(e), y = sy * h.b;
  // profilo: calotta sopra, mascella sotto
  const k = sy >= 0 ? Math.pow(1 - Math.pow(sy, 2.3), 1 / 2.15) : Math.max(0, curva(PROFILO, h.profilo, -sy)), kz = sy >= 0 ? k : Math.pow(Math.max(0, 1 - Math.pow(-sy, 2.6)), 1 / 2);
  const s = Math.sin(f), c = Math.cos(f), q = 2.25, m = Math.pow(Math.pow(Math.abs(s), q) + Math.pow(Math.abs(c), q), -1 / q);
  let x = s * m * k * h.a * h.largo, z = c * m * kz * h.c;
  if (sy < 0) { if (z < 0) z *= mix(1, .70, liscio(0, .7, -sy)); else z *= mix(1, .96, liscio(.2, 1, -sy)); }
  if (rilievo && c > 0) {
    const top = .05, punta = -.052, t = lim((top - y) / (top - punta));
    let naso = y > punta ? mix(.004, .050, Math.pow(t, 1.25)) * liscio(top + .03, top - .02, y) : .050 * (1 - liscio(punta, punta - .024, y));
    naso *= Math.exp(-Math.pow(Math.abs(x) / mix(.0165, .0285, t), 2.2));
    const ali = .020 * (g2(x, y, .025, punta - .003, .0125, .013) + g2(x, y, -.025, punta - .003, .0125, .013));
    const orbite = -.0135 * (g2(x, y, .068, .034, .036, .026) + g2(x, y, -.068, .034, .036, .026));
    const arcata = .0075 * g2(x, y, 0, .082, .13, .018), zigomi = .008 * (g2(x, y, .098, -.03, .042, .04) + g2(x, y, -.098, -.03, .042, .04));
    const labbra = .0095 * (g2(x, y, 0, -.107, .036, .010) + 1.1 * g2(x, y, 0, -.127, .032, .011)) - .006 * g2(x, y, 0, -.148, .035, .009), mento = h.mento * 1.2 * g2(x, y, 0, -.195, .045, .03), solco = -.004 * g2(x, y, 0, -.088, .007, .012);
    z += ((naso + ali) * h.naso + orbite + arcata + zigomi + labbra + mento + solco) * liscio(0, .35, c);
  }
  return [x, y, z];
}
function geoTesta(h, col, rig) {
  const pos = [], uv = [], idx = [], w = col + 1;
  for (let i = 0; i <= rig; i++) for (let j = 0; j <= col; j++) {
    const u = (j / col - .5) * TAU, f = u - .62 * Math.sin(u), e = (i / rig - .5) * PI * .998, [x, y, z] = pelleTesta(h, f, e);
    pos.push(x, y, z); uv.push(.5 + x / .54, .5 + y / .54);
  }
  for (let i = 0; i < rig; i++) for (let j = 0; j < col; j++) { const a = i * w + j, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ---------- Viso dipinto ---------- */
// espr: 'base' | 'risata' | 'stupore' | 'chiusi'
function dipingiViso(p, espr, L = 512) {
  return tela(L, L, c => {
    const s = L / .54, X = x => L / 2 + x * s, Y = y => L / 2 - y * s, r = seme(7);
    const sfuma = (x, y, rx, ry, colore, a) => { c.save(); c.translate(X(x), Y(y)); c.scale(rx * s, ry * s); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, colore); g.addColorStop(.5, colore + '80'); g.addColorStop(1, colore + '00'); c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.restore(); };
    const linea = (pts, sp, colore, a = 1) => { c.save(); c.globalAlpha = a; c.strokeStyle = colore; c.lineWidth = sp * s; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(X(pts[0][0]), Y(pts[0][1])); for (let i = 1; i < pts.length; i += 2) c.quadraticCurveTo(X(pts[i][0]), Y(pts[i][1]), X(pts[i + 1][0]), Y(pts[i + 1][1])); c.stroke(); c.restore(); };
    c.fillStyle = p.pelle; c.fillRect(0, 0, L, L);
    // carnagione: fronte e naso chiari, guance calde, ombre leggere
    sfuma(0, .13, .17, .09, '#fff0df', .30); sfuma(0, -.02, .024, .07, '#fff0df', .30); sfuma(0, -.185, .05, .03, '#fff0df', .18);
    for (const k of [-1, 1]) { sfuma(k * .10, -.050, .075, .055, p.guance, .42); sfuma(k * .088, -.012, .05, .02, '#fff0df', .22); sfuma(k * p.occhi.x, p.occhi.y + .006, .062, .040, p.scuro, .42); sfuma(k * .036, -.02, .018, .05, p.scuro, .20); }
    sfuma(0, -.056, .036, .022, p.guance, .34); sfuma(0, -.150, .055, .014, p.scuro, .40); sfuma(0, -.082, .035, .012, p.scuro, .24); sfuma(0, -.262, .15, .05, p.scuro, .45);
    if (p.barba) { // barba di qualche giorno: baffi, pizzetto, mandibola
      const zone = [[-.028, -.088, .044, .014, .55], [.028, -.088, .044, .014, .55], [0, -.180, .066, .044, .6], [-.056, -.135, .024, .055, .4], [.056, -.135, .024, .055, .4], [-.128, -.125, .062, .11, .42], [.128, -.125, .062, .11, .42], [0, -.225, .15, .05, .5], [-.09, -.18, .07, .06, .35], [.09, -.18, .07, .06, .35]];
      for (const [x, y, a, b, q] of zone) sfuma(x, y, a, b, '#6b5046', q * p.barba * 1.3);
      c.fillStyle = '#2b1f1c'; for (let i = 0; i < 15000; i++) { const x = (r() - .5) * .40, y = -.066 - r() * .18; let d = 0; for (const [zx, zy, a, b, q] of zone) d = Math.max(d, q * (1 - Math.hypot((x - zx) / a, (y - zy) / b))); if (r() < d * 1.7) { c.globalAlpha = .06 + .13 * r(); c.fillRect(X(x), Y(y), Math.max(1, s * .0015), Math.max(1, s * .0027)); } } c.globalAlpha = 1;
    }
    // sopracciglia folte, a pelo
    const q = p.ciglia, su = espr === 'stupore' ? .019 : espr === 'risata' ? .006 : 0;
    for (const k of [-1, 1]) {
      const cy = u => q.y + su - q.inc * (u - .5) * .03 + q.arco * Math.sin(Math.pow(u, 1.25) * PI) - .006 * u * u, sp = u => q.sp * mix(.95, .30, Math.pow(u, 1.6)) * Math.min(1, .45 + u * 5);
      c.save(); c.globalAlpha = .62; c.fillStyle = q.col; c.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 16; c.lineTo(X(k * mix(.021, .116, u)), Y(cy(u) + sp(u) / 2)); } for (let i = 16; i >= 0; i--) { const u = i / 16; c.lineTo(X(k * mix(.021, .116, u)), Y(cy(u) - sp(u) / 2)); } c.closePath(); c.fill(); c.restore();
      for (let i = 0; i < 150; i++) { const u = r(), x = mix(.019, .112, u), y = cy(u) + (r() - .5) * sp(u) * 1.25, l = mix(.007, .013, r()); linea([[k * x, y - .001], [k * (x + l * .5), y + .0022], [k * (x + l), y + (u < .3 ? .0045 : -.001)]], .0020, q.col, .7); }
    }
    // occhi
    const o = p.occhi, apri = { base: 1, risata: .64, stupore: 1.5, chiusi: 0 }[espr], h = o.h * apri, w = o.w;
    for (const k of [-1, 1]) {
      const x0 = k * o.x, y0 = o.y + (espr === 'risata' ? .002 : 0), I = -k * w, F = k * w; // I = verso il naso, F = verso fuori
      if (apri) {
        c.save(); c.beginPath(); c.moveTo(X(x0 + I), Y(y0 - .004)); c.quadraticCurveTo(X(x0 + I * .12), Y(y0 + h * 2.05), X(x0 + F), Y(y0 + .002)); c.quadraticCurveTo(X(x0 + F * .05), Y(y0 - h * 1.45), X(x0 + I), Y(y0 - .004)); c.closePath();
        c.fillStyle = '#f1e8e0'; c.fill(); c.clip();
        const ri = .0190, yi = y0 + .0018, g = c.createRadialGradient(X(x0), Y(yi), 0, X(x0), Y(yi), ri * s); g.addColorStop(0, '#0b0605'); g.addColorStop(.40, '#0b0605'); g.addColorStop(.50, o.col); g.addColorStop(.84, o.col); g.addColorStop(1, '#1a100b');
        c.fillStyle = g; c.beginPath(); c.arc(X(x0), Y(yi), ri * s, 0, TAU); c.fill();
        c.globalAlpha = .35; c.fillStyle = '#ffdca8'; c.beginPath(); c.ellipse(X(x0), Y(yi - .0095), .009 * s, .005 * s, 0, 0, TAU); c.fill();
        c.globalAlpha = .96; c.fillStyle = '#fff'; c.beginPath(); c.arc(X(x0 - .0062), Y(yi + .0070), .0052 * s, 0, TAU); c.fill(); c.globalAlpha = .55; c.beginPath(); c.arc(X(x0 + .0072), Y(yi - .0065), .0028 * s, 0, TAU); c.fill();
        c.globalAlpha = .38; c.fillStyle = '#4a2c22'; c.beginPath(); c.ellipse(X(x0), Y(y0 + h * 1.35), w * 1.1 * s, h * .62 * s, 0, 0, TAU); c.fill(); c.restore();
        linea([[x0 + I, y0 - .004], [x0 + I * .12, y0 + h * 2.05], [x0 + F * 1.04, y0 + .0005]], espr === 'risata' ? .0062 : .0048, '#24140e', .95);
        linea([[x0 + I * .95, y0 - .005], [x0 + F * .05, y0 - h * 1.45], [x0 + F, y0 + .002]], .0016, '#7a4d3a', .7);
        linea([[x0 + I * .8, y0 + h * .9 + .007], [x0, y0 + h * 2 + .0095], [x0 + F * 1.02, y0 + h * .4 + .007]], .0019, p.scuro, .9);
      } else { linea([[x0 + I, y0 + .001], [x0, y0 - .013], [x0 + F * 1.08, y0 + .003]], .0052, '#20120d', .95); linea([[x0 + I * .8, y0 + .014], [x0, y0 + .016], [x0 + F, y0 + .012]], .0018, p.scuro, .8); }
      if (espr === 'risata' || p.bocca === 'denti') linea([[x0 + I * .7, y0 - h - .008], [x0, y0 - h - .0125], [x0 + F * .9, y0 - h * .4 - .006]], .0019, p.scuro, .75);
    }
    // narici e ali del naso
    for (const k of [-1, 1]) { c.save(); c.globalAlpha = .42; c.fillStyle = '#6b392b'; c.beginPath(); c.ellipse(X(k * .0145), Y(-.0672), .0060 * s, .0024 * s, k * .3, 0, TAU); c.fill(); c.restore(); linea([[k * .036, -.044], [k * .043, -.055], [k * .035, -.066]], .0020, p.scuro, .55); }
    // bocca
    const arco = (x0, y0, w, su, giu, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(X(x0 - w), Y(y0)); c.bezierCurveTo(X(x0 - w * .45), Y(y0 + su), X(x0 + w * .45), Y(y0 + su), X(x0 + w), Y(y0)); c.bezierCurveTo(X(x0 + w * .55), Y(y0 - giu), X(x0 - w * .55), Y(y0 - giu), X(x0 - w), Y(y0)); c.closePath(); };
    const pieghe = a => { for (const k of [-1, 1]) linea([[k * .046, -.062], [k * .072, -.084], [k * .077, -.112]], .0026, p.scuro, a); };
    const denti = (w, y, n) => { c.save(); c.globalAlpha = .20; c.fillStyle = '#7c5a4c'; for (let i = -n; i <= n; i++) c.fillRect(X(i * w), Y(y), .0012 * s, .03 * s); c.restore(); };
    if (espr === 'risata') {
      pieghe(.8); arco(0, -.092, .070, -.007, .092, '#b9665a'); c.fill(); arco(0, -.0955, .063, -.007, .078, '#4d1418'); c.save(); c.fill(); c.clip();
      c.fillStyle = '#fcf8f2'; c.beginPath(); c.moveTo(X(-.07), Y(-.08)); c.lineTo(X(.07), Y(-.08)); c.lineTo(X(.055), Y(-.110)); c.quadraticCurveTo(X(0), Y(-.124), X(-.055), Y(-.110)); c.fill(); denti(.0112, -.095, 4);
      c.fillStyle = '#d4656b'; c.beginPath(); c.ellipse(X(0), Y(-.152), .034 * s, .016 * s, 0, 0, TAU); c.fill(); c.restore();
    } else if (espr === 'stupore') { c.fillStyle = '#b9665a'; c.beginPath(); c.ellipse(X(0), Y(-.122), .028 * s, .035 * s, 0, 0, TAU); c.fill(); c.fillStyle = '#4d1418'; c.beginPath(); c.ellipse(X(0), Y(-.122), .020 * s, .027 * s, 0, 0, TAU); c.fill(); }
    else if (p.bocca === 'denti') { // sorriso largo con i denti
      pieghe(.85); arco(0, -.0940, .066, -.006, .058, '#cc8573'); c.fill(); arco(0, -.0965, .061, -.006, .047, '#7a3a34'); c.save(); c.fill(); c.clip(); arco(0, -.0950, .059, -.003, .043, '#fbf6ef'); c.fill(); denti(.0112, -.092, 5); c.restore(); linea([[-.026, -.146], [0, -.151], [.026, -.146]], .0032, p.scuro, .5);
    } else if (p.bocca === 'sorriso') { // sorriso un po' storto, denti appena visibili
      pieghe(.6); c.save(); c.translate(X(.004), Y(-.108)); c.rotate(-.075); c.translate(-X(.004), -Y(-.108)); arco(.004, -.1015, .056, -.003, .041, '#cb8673'); c.fill(); arco(.004, -.1035, .050, -.004, .028, '#8a463e'); c.save(); c.fill(); c.clip(); arco(.004, -.1030, .048, -.003, .024, '#fbf6ef'); c.fill(); denti(.0112, -.1, 4); c.restore(); c.restore(); linea([[-.022, -.138], [.004, -.143], [.030, -.137]], .003, p.scuro, .5);
    } else if (p.bocca === 'serio') { arco(0, -.1105, .043, .010, .019, '#d79c8b'); c.fill(); linea([[-.045, -.1105], [0, -.1155], [.047, -.1075]], .0032, '#7d4640', .9); linea([[.047, -.1075], [.052, -.105], [.053, -.101]], .0022, p.scuro, .7); }
    else { pieghe(.55); arco(0, -.1055, .049, .004, .025, '#c08168'); c.fill(); linea([[-.055, -.0995], [0, -.1195], [.057, -.0985]], .0034, '#6f3a30', .92); for (const k of [-1, 1]) linea([[k * .055, -.0995], [k * .060, -.097], [k * .0615, -.092]], .0022, p.scuro, .8); }
  });
}

/* ---------- Capelli ---------- */
const nor = (h, x, y, z) => V(x / h.a / h.a, y / h.b / h.b * .85, z / h.c / h.c).normalize();
const sopra = (h, f, e, d) => { const [x, y, z] = pelleTesta(h, f, lim(e, -1.38, 1.52), false), N = nor(h, x, y, z), giu = Math.max(0, -e - .8) * .16; return V(x, y - giu, z).addScaledVector(N, d); };
const sfum = (a, b, u) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), lim(u)).getHexString();
// Massa dei capelli: limite(f) = fin dove scendono (gradi), spess(f, e) = spessore
function massa(P, h, limite, spess, col, { righe = 26, colonne = 72, rug = .012, bordo = .3 } = {}) {
  const pos = [], idx = [], w = colonne + 1, cs = [];
  for (let i = 0; i <= righe; i++) for (let j = 0; j <= colonne; j++) {
    const f = (j / colonne - .5) * TAU, F = f / G, l = limite(F) * G, u = i / righe, e = mix(1.52, l, Math.pow(u, .9)), E = e / G, b = 1 - liscio(1 - bordo, 1, u) * .82, d = spess(F, E) * b + (rumore(f * 5 + 20 + (j === colonne ? 0 : 0), E * .11) - .5) * rug * 2 * b;
    const p = sopra(h, f, e, d); pos.push(p.x, p.y, p.z); cs.push(u);
  }
  for (let i = 0; i < righe; i++) for (let j = 0; j < colonne; j++) { const a = i * w + j, b = a + w; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); let i = 0; P.add(g, typeof col === 'function' ? () => col(cs[i++]) : col);
}
// Ciocca lungo la testa: da (f0,e0) a (f1,e1) in gradi, passando per (fm,em); d = distanza a inizio, metà, fine
function ciocca(P, h, { f0, f1, e0, e1, d, r, onda = 0, fr = 2, fase = 0, col, anelli = 9, lati = 5, piatto = .7, fm = null, em = null, punta = .05 }) {
  const pts = [], n = Math.max(6, Math.round(fr * 5)), q = (a, b, m, u) => m === null ? mix(a, b, u) : (1 - u) * (1 - u) * a + 2 * u * (1 - u) * m + u * u * b;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), f = q(f0, f1, fm, u) * G, e = q(e0, e1, em, u) * G, k = u < .5 ? mix(d[0], d[1], liscio(0, 1, u * 2)) : mix(d[1], d[2], liscio(0, 1, u * 2 - 1)), a = u * fr * TAU + fase, o = onda * Math.min(1, u * 3 + .25);
    pts.push(sopra(h, f, e, k + Math.cos(a) * o * .8).add(V(Math.cos(f), 0, -Math.sin(f)).multiplyScalar(Math.sin(a) * o)));
  }
  P.add(tubo(pts, u => r * Math.pow(Math.sin(PI * mix(.2, 1 - punta, u)), .6), { anelli, lati, piatto }), col);
}
const g180 = f => f > 180 ? f - 360 : f;
// Ogni pettinatura: M = massa (fa ombra), P = ciocche
const CAPELLI = {
  ricci(M, P, h, q) {
    const r = seme(11), c0 = '#1a120e', c1 = '#2b201b', c2 = '#493930', c3 = '#705a4a', lim_ = F => { const a = Math.abs(F + 3); return a < 12 ? 47 : a < 38 ? mix(47, 19, (a - 12) / 26) : a < 54 ? mix(19, -20, (a - 38) / 16) : a < 80 ? mix(-20, -46, (a - 54) / 26) : -52; };
    const sp = (F, E) => { const a = Math.abs(F); return mix(.066, mix(.080, .100, liscio(30, 75, a)), liscio(75, 18, E)) * mix(1, .80, liscio(-15, -52, E)) * mix(.5, 1, Math.max(liscio(18, 60, a), liscio(50, 72, E))); };
    massa(M, h, lim_, sp, u => sfum(c0, c1, u * .6), { rug: .022 });
    // ogni ricciolo è un ciuffetto di tre fili attorcigliati insieme
    const riccio = (o, cl, r0) => { const base = r() * TAU; for (let j = 0; j < 3; j++) { const dx = (r() - .5) * 3.2, de = (r() - .5) * 3, k = (r() - .5) * .010; ciocca(P, h, { ...o, f0: o.f0 + dx, f1: o.f1 + dx * 1.4, e0: o.e0 + de, e1: o.e1 + de + (r() - .5) * 4, d: o.d.map(v => v + k), fase: base + j * .42, r: r0 * mix(.8, 1.1, r()), col: sfum(cl, r() < .5 ? c1 : c3, r() * .35), anelli: 7, lati: 3, piatto: .9 }); } };
    for (let i = 0; i < 330 * q; i++) {
      const F = g180(r() * 360), l = lim_(F), E = mix(l + 2, 85, Math.pow(r(), .85)), a = Math.abs(F), lung = mix(9, 19, r()), d = sp(F, E), alto = lim((E + 15) / 85);
      riccio({ f0: F, f1: F + (r() - .5) * 28 + Math.sign(F + 3) * mix(4, 0, liscio(40, 90, a)), e0: Math.min(86, E + lung * .5), e1: Math.max(l - 6, E - lung), d: [d * .8, d + .008 + r() * .016, d * mix(.7, 1.08, r())], onda: mix(.010, .017, r()), fr: .9 + r() * .9 }, r() < .55 ? sfum(c1, c2, r()) : sfum(c2, c3, r() * mix(.2, 1, alto)), mix(.0068, .0095, r()) / Math.sqrt(q));
    }
    // attorno al viso
    for (const k of [-1, 1]) {
      for (let i = 0; i < 26 * q; i++) { const u = r(), fe = mix(18, 58, u) * k - 3; riccio({ f0: -3 + k * r() * 9, f1: fe, fm: k * mix(12, 30, u), e0: 60 + r() * 12, em: 54, e1: mix(40, 6, u) + r() * 7, d: [.030, .056 + r() * .020, .020 + r() * .018], onda: .008 + r() * .006, fr: 1 + r() * .7 }, sfum(c2, c3, r() * .8), .0085 / Math.sqrt(q)); }
      for (let i = 0; i < 46 * q; i++) { const F = k * mix(46, 78, r()) - 3, l = lim_(F), E = mix(Math.max(-46, l - 4), 26, r()); riccio({ f0: F + k * 5, f1: F + k * (r() - .55) * 14, e0: E + 9, e1: E - 11, d: [.045, .046 + r() * .030, .022 + r() * .030], onda: .010 + r() * .006, fr: 1 + r() * .8 }, sfum(c1, c2, r()), .0085 / Math.sqrt(q)); }
    }
  },
  corti(M, P, h, q) {
    const r = seme(23), c1 = '#0f0d11', c2 = '#2c282d', lim_ = F => { const a = Math.abs(F); return a < 44 ? 35 - F * .07 + Math.sin(F * .5) * 1.2 : a < 62 ? mix(34, 26, (a - 44) / 18) : a < 120 ? 27 : mix(27, 10, liscio(120, 170, a)); };
    const sp = (F, E) => mix(.012, .058, liscio(22, 62, E)) * mix(1, .8, liscio(60, 120, Math.abs(F)));
    massa(M, h, lim_, sp, '#131015', { rug: .005, bordo: .2 });
    // sfumatura ai lati e sulla nuca
    massa(M, h, F => { const a = Math.abs(F); return a < 46 ? 48 : a < 66 ? mix(48, 0, liscio(46, 66, a)) : a < 110 ? -5 : mix(-5, -34, liscio(110, 160, a)); }, (F, E) => mix(.0045, .012, liscio(5, 34, E)), u => sfum('#171317', '#b08a76', liscio(.50, 1.0, u)), { rug: 0, bordo: .1 });
    for (let i = 0; i < 330 * q; i++) { const f = (r() - .5) * 118, l = lim_(f), e0 = mix(48, 87, r()); ciocca(P, h, { f0: f * .62 - 14, f1: f * .84 + 6, e0, e1: Math.max(l - 5 + r() * 10, e0 - 44 + r() * 10), d: [.040, .066 + r() * .012, .014 + r() * .010], r: (.0095 + r() * .005) / Math.sqrt(q), onda: .002, col: sfum(c1, c2, r() * r() * 1.1), anelli: 5, lati: 4 }); }
    for (let i = 0; i < 270 * q; i++) { const g = g180(mix(46, 314, r())), l = lim_(g), e0 = mix(l + 10, 84, r()), d = sp(g, e0); ciocca(P, h, { f0: g, f1: g + (r() - .5) * 12, e0, e1: Math.max(l - 6 + r() * 8, e0 - 26), d: [d * .8, d + .006, Math.max(.003, sp(g, Math.max(l, e0 - 26)) * .8)], r: (.0090 + r() * .004) / Math.sqrt(q), col: sfum(c1, c2, r() * .7), anelli: 4, lati: 4 }); }
  },
  ciuffo(M, P, h, q) {
    const r = seme(5), c0 = '#423122', c1 = '#604831', c2 = '#8c6c4a', c3 = '#c2a176', t = u => sfum(c1, sfum(c2, c3, r()), u + (r() - .5) * .5);
    const lim_ = F => F > 24 ? (F < 60 ? mix(47, 24, liscio(24, 60, F)) : F < 88 ? mix(24, 4, liscio(60, 88, F)) : mix(4, -34, liscio(100, 155, F))) : F > -84 ? mix(47, 8, Math.pow(lim((24 - F) / 108), .82)) : mix(8, -34, liscio(-98, -155, F));
    const sp = (F, E) => mix(.026, .070, liscio(-10, 58, E)) * mix(.62, 1, Math.min(1, Math.abs(F - 26) / 24 + liscio(48, 70, E)));
    massa(M, h, lim_, sp, u => sfum(c0, c1, .3 + u * .4), { rug: .008 });
    // ciuffo che parte dalla riga e attraversa la fronte
    for (let i = 0; i < 105 * q; i++) { const u = r(), f1 = mix(12, -86, u), l = lim_(f1); ciocca(P, h, { f0: 27 + (r() - .5) * 10, f1, fm: mix(18, -36, u), e0: mix(52, 74, r()), em: mix(58, 66, u), e1: l - 3 + r() * 13, d: [.022, .066 + r() * .024, .020 + r() * .016], r: .0125 + r() * .007, onda: .005, fr: .9, fase: r() * 6, col: t(.55 + r() * .4), anelli: 10, lati: 5 }); }
    for (let i = 0; i < 60 * q; i++) { const u = r(), f1 = mix(32, 100, u), l = lim_(f1); ciocca(P, h, { f0: 27 + (r() - .5) * 8, f1, fm: mix(33, 66, u), e0: mix(54, 74, r()), em: mix(52, 60, u), e1: l - 3 + r() * 12, d: [.022, .056 + r() * .018, .020 + r() * .014], r: .0125 + r() * .006, onda: .006, fr: 1, fase: r() * 6, col: t(.4 + r() * .4), anelli: 9, lati: 5 }); }
    for (let i = 0; i < 170 * q; i++) { const g = g180(mix(74, 286, r())), l = lim_(g), e0 = mix(l + 24, 84, r()); ciocca(P, h, { f0: g * .92, f1: g + (r() - .5) * 14, e0, e1: Math.max(l - 3, e0 - mix(24, 62, r())), d: [sp(g, e0) * .8, sp(g, e0) + .006 + r() * .012, .012 + r() * .018], r: .0115 + r() * .006, onda: .007, fr: 1, fase: r() * 6, col: t(.12 + .5 * lim((e0 + 10) / 80) + r() * .25), anelli: 7, lati: 5 }); }
    for (let i = 0; i < 46 * q; i++) { const f = 24 - r() * 150; ciocca(P, h, { f0: 40 + r() * 60, f1: f, fm: f * .4 + 20, e0: 72 + r() * 10, em: 86, e1: mix(48, 64, r()), d: [.055, .080 + r() * .010, .058], r: .0115 + r() * .006, onda: .004, fr: .8, fase: r() * 6, col: t(.7 + r() * .4), anelli: 8, lati: 5 }); }
  },
  folti(M, P, h, q) {
    const r = seme(31), c1 = '#0b0a0d', c2 = '#2e2b32', t = () => sfum(c1, c2, r() * r() * 1.3), lim_ = F => { const a = Math.abs(F); return a < 34 ? 19 - a * .06 : a < 56 ? mix(17, -9, liscio(34, 56, a)) : a < 100 ? mix(-9, -20, (a - 56) / 44) : mix(-20, -47, liscio(100, 140, a)); };
    const sp = (F, E) => mix(.040, mix(.092, .112, liscio(50, 85, E)), liscio(-34, 26, E)) * mix(.80, 1, Math.max(liscio(30, 62, Math.abs(F)), liscio(20, 46, E)));
    massa(M, h, lim_, sp, '#0f0c10', { rug: .016 });
    // frangia fino alle sopracciglia
    for (let i = 0; i < 120 * q; i++) { const f = (r() - .5) * 124, l = lim_(f); ciocca(P, h, { f0: f * .5 - 8, f1: f + (r() - .5) * 10, e0: mix(52, 80, r()), em: 52, e1: l - 4 + r() * 12, d: [.075, .108 + r() * .020, .032 + r() * .022], r: .0125 + r() * .007, onda: .008 + r() * .006, fr: 1 + r() * .8, fase: r() * TAU, col: t(), anelli: 8, lati: 3 }); }
    // lati, nuca e volume, mossi
    for (let i = 0; i < 330 * q; i++) { const g = g180(mix(46, 314, r())), l = lim_(g), e0 = mix(l + 14, 82, r()), d = sp(g, e0); ciocca(P, h, { f0: g + (r() - .5) * 14, f1: g + (r() - .5) * 20, e0, e1: Math.max(l - 4, e0 - mix(20, 46, r())), d: [d * .85, d + .006 + r() * .018, d * mix(.55, 1.12, r())], r: .0125 + r() * .008, onda: .010 + r() * .009, fr: .9 + r() * .8, fase: r() * TAU, col: t(), anelli: 7, lati: 3 }); }
    for (let i = 0; i < 90 * q; i++) { const f = r() * 360 - 180; ciocca(P, h, { f0: f + 50, f1: f, e0: mix(66, 86, r()), e1: mix(34, 58, r()), d: [.100, .124 + r() * .026, .085 + r() * .035], r: .013 + r() * .007, onda: .010, fr: 1.1, fase: r() * TAU, col: t(), anelli: 7, lati: 3 }); }
    for (const k of [-1, 1]) for (let i = 0; i < 9; i++) ciocca(P, h, { f0: k * (72 + r() * 26), f1: k * (62 + r() * 34), e0: 0 - r() * 12, e1: -30 - r() * 13, d: [.030, .036 + r() * .02, .044 + r() * .04], r: .010 + r() * .004, onda: .014, fr: 1.4, fase: r() * TAU, col: t(), anelli: 8, lati: 3 }); // riccioli sul collo
  }
};

/* ---------- Vestiti ---------- */
const davanti = (an, x, y) => { let i = 0; while (i < an.length - 2 && an[i + 1][0] < y) i++; const [y0, a0, b0, c0 = 0, q = 2.3] = an[i], [y1, a1, b1, c1 = 0] = an[i + 1], u = lim((y - y0) / (y1 - y0)), a = mix(a0, a1, u), b = mix(b0, b1, u); return mix(c0, c1, u) + b * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / a, q)), 1 / q); };
const anello = (an, y) => { let i = 0; while (i < an.length - 2 && an[i + 1][0] < y) i++; const u = lim((y - an[i][0]) / (an[i + 1][0] - an[i][0])); return [mix(an[i][1], an[i + 1][1], u), mix(an[i][2], an[i + 1][2], u)]; };
const fiocco = (c, x, y, r, col, sp) => { c.save(); c.translate(x, y); c.strokeStyle = col; c.lineWidth = sp; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.rotate(PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, r); c.moveTo(0, r * .62); c.lineTo(r * .26, r * .86); c.moveTo(0, r * .62); c.lineTo(-r * .26, r * .86); c.stroke(); } c.restore(); };
function stoffa(chi, p) { // metà sinistra = davanti, metà destra = dietro
  return tela(1024, 512, c => {
    c.fillStyle = p.maglia; c.fillRect(0, 0, 1024, 512); const chiaro = chi === 'biondo', r = seme(3), X = x => 256 + x / .7 * 512, Y = y => 512 - (y + .16) / .76 * 512;
    const piega = (x, y, l, a, larga, forza) => { const g = c.createLinearGradient(-larga, 0, larga, 0), k = chiaro ? '112,116,146' : '0,0,8', q = chiaro ? '255,255,255' : '128,134,180'; g.addColorStop(0, `rgba(${k},0)`); g.addColorStop(.42, `rgba(${k},${(chiaro ? .20 : .30) * forza})`); g.addColorStop(.66, `rgba(${q},${(chiaro ? .5 : .13) * forza})`); g.addColorStop(1, `rgba(${q},0)`); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = g; c.filter = 'blur(2px)'; c.beginPath(); c.ellipse(0, 0, larga, l / 2, 0, 0, TAU); c.fill(); c.restore(); };
    for (const o of [0, 512]) for (const k of [-1, 1]) { // pieghe morbide: dalle ascelle verso il centro e in vita
      for (let i = 0; i < 4; i++) piega(o + 256 + k * (118 - i * 13), 190 + i * 42, 120 - i * 14, k * (.75 - i * .13), 15, .9 - i * .15);
      for (let i = 0; i < 5; i++) piega(o + 256 + k * (30 + i * 26 + r() * 10), 400 + r() * 50, 90 + r() * 60, k * (-.35 + r() * .5), 13 + r() * 7, .75);
      piega(o + 256 + k * 60, 120, 90, k * -1.2, 14, .5);
    }
    c.fillStyle = chiaro ? 'rgba(120,125,150,.18)' : 'rgba(0,0,0,.25)'; c.fillRect(0, Y(p.busto[0][0] + .022), 1024, 2.5); // orlo
    const scollo = chi === 'riccio' ? null : { occhiali: [.128, .490], biondo: [.112, .496], moro: [.106, .512] }[chi];
    if (scollo) { c.fillStyle = p.pelle; c.beginPath(); c.moveTo(X(-scollo[0]), 0); c.lineTo(X(-scollo[0]), Y(p.busto.at(-1)[0] - .012)); c.quadraticCurveTo(X(-scollo[0] * .8), Y(scollo[1]), X(0), Y(scollo[1])); c.quadraticCurveTo(X(scollo[0] * .8), Y(scollo[1]), X(scollo[0]), Y(p.busto.at(-1)[0] - .012)); c.lineTo(X(scollo[0]), 0); c.fill(); c.fillRect(512, 0, 512, Y(p.busto.at(-1)[0] - .016)); }
    if (chi === 'riccio') fiocco(c, X(-.105), Y(.345), 11, '#f2f3f8', 2.4);
    if (chi === 'occhiali') { c.fillStyle = '#b9bccd'; c.fillRect(X(.125), Y(.335), 17, 5); }
    if (chi === 'biondo') { c.fillStyle = '#28305a'; c.fillRect(X(.098), Y(.36), 11, 15); c.fillStyle = '#d0384a'; c.fillRect(X(.098) + 11, Y(.36), 10, 15); }
    if (chi === 'moro') { fiocco(c, X(-.055), Y(.30), 21, '#c22a35', 4); c.strokeStyle = '#d9d9de'; c.lineWidth = 3; c.beginPath(); c.moveTo(X(-.03), Y(.305)); c.lineTo(X(.045), Y(.298)); c.stroke(); }
  });
}
function geoBusto(p) {
  const g = sezioni(p.busto, 44, (a, y) => { const b = liscio(.36, .0, y); return (.0045 * Math.sin(a * 3 + y * 24) + .0035 * Math.sin(a * 7 - y * 33) + .003 * Math.sin(a * 11 + y * 15)) * (.35 + b); }), P = g.attributes.position, U = g.attributes.uv;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), dietro = P.getZ(i) < -.002; U.setXY(i, dietro ? .75 - x / 1.4 : .25 + x / 1.4, (P.getY(i) + .16) / .76); } return g;
}

/* ---------- Mani e scarpe ---------- */
function mano(P, L, lato, pelle, scala = 1) { // dita leggermente piegate; il pollice guarda avanti
  const s = scala; P.add(palla(1, 12, 10), pelle, [0, L + .038 * s, 0], [0, 0, 0], [.020 * s, .050 * s, .037 * s]);
  for (let i = 0; i < 4; i++) { const z = (.027 - i * .018) * s, l = [.92, 1, .96, .78][i]; P.add(tubo([[0, L + .07 * s, z], [-lato * .004 * s, L + (.07 + .032 * l) * s, z * 1.05], [-lato * .016 * s, L + (.07 + .058 * l) * s, z * 1.05]], u => mix(.0112, .0085, u) * s, { anelli: 5, lati: 7 }), pelle); P.add(palla(.0088 * s, 7, 6), pelle, [-lato * .016 * s, L + (.07 + .058 * l) * s, z * 1.05]); }
  P.add(tubo([[0, L + .012 * s, .024 * s], [-lato * .006 * s, L + .04 * s, .046 * s], [-lato * .014 * s, L + .066 * s, .05 * s]], u => mix(.0135, .0095, u) * s, { anelli: 5, lati: 7 }), pelle); P.add(palla(.0098 * s, 7, 6), pelle, [-lato * .014 * s, L + .066 * s, .05 * s]);
}
// Forma di scarpa: sezioni dal tallone alla punta [z, larghezza, altezza]
function sagoma(sez, basso, lati = 16, q = 2.4) {
  const pos = [], idx = [], w = lati + 1; for (const [z, a, al] of sez) for (let j = 0; j <= lati; j++) { const t = j / lati * PI, x = Math.cos(t), y = Math.sin(t), k = Math.pow(Math.pow(Math.abs(x), q) + Math.pow(y, q), -1 / q); pos.push(x * k * a, basso + y * k * al, z); }
  for (let i = 0; i < sez.length - 1; i++) for (let j = 0; j < lati; j++) { const a = i * w + j, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function scarpa(tipo) {
  const P = new Pezzi(), nera = tipo === 'nere', bi = tipo === 'bicolore', suola = nera ? '#1b1b1f' : '#f4f3f1', base = nera ? '#26262b' : '#f4f3f1', nero = '#17171b';
  const pianta = [[-.085, .012, 0], [-.080, .038, 0], [-.060, .049, 0], [-.01, .050, 0], [.05, .052, 0], [.11, .058, 0], [.155, .055, 0], [.190, .040, 0], [.206, .014, 0]], bordo = new THREE.Shape(); pianta.forEach(([z, a], i) => i ? bordo.lineTo(a, z) : bordo.moveTo(a, z)); [...pianta].reverse().forEach(([z, a]) => bordo.lineTo(-a, z));
  P.add(new THREE.ExtrudeGeometry(bordo, { depth: .026, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 2 }).rotateX(PI / 2), suola, [0, -.044, 0]);
  P.add(sagoma([[-.084, .008, .05], [-.078, .034, .092], [-.055, .045, .108], [-.01, .047, .102], [.035, .048, .086], [.075, .051, .068], [.115, .054, .054], [.155, .051, .044], [.185, .037, .031], [.202, .010, .010]], -.050), (x, y, z) => bi ? (z > .150 || (z > .105 && y < -.022) || z < -.03 || (z < .075 && z > -.01 && y > -.002) ? nero : base) : tipo === 'bianche' && z < -.055 && y > -.01 ? '#2b3152' : base);
  P.add(new THREE.TorusGeometry(.043, .013, 8, 20).rotateX(PI / 2), nera ? '#1e1e22' : bi ? nero : '#e6e5e4', [0, .048, -.018], [.12, 0, 0], [1, 1, 1.15]);
  P.add(scatola(.036, .012, .10, .006), nera ? '#303037' : bi ? '#ececea' : '#ffffff', [0, .030, .050], [.44, 0, 0]);
  for (let i = 0; i < 5; i++) P.add(new THREE.CapsuleGeometry(.0045, .044, 2, 6), nera ? '#44444c' : bi ? nero : '#2b3152', [0, .050 - i * .0095, .016 + i * .018], [0, 0, PI / 2 + (i % 2 ? .12 : -.12)]);
  return P;
}

/* ---------- Costruzione ---------- */
export function creaPersona(chi, mat, alta = true) {
  const p = ASPETTO[chi], h = p.testa, radice = new THREE.Group(), corpo = new THREE.Group(), testa = new THREE.Group(), om = m => { m.castShadow = m.receiveShadow = true; return m; };
  radice.add(corpo); corpo.add(testa); corpo.position.y = p.anca;
  const M = (o, x = {}) => new THREE.MeshStandardMaterial({ roughness: .86, ...o, ...x });
  // busto con maglia
  corpo.add(om(new THREE.Mesh(geoBusto(p), M({ map: stoffa(chi, p) }))));
  // bacino, collo, colletto
  const fisso = new Pezzi(), [rc, , yT] = p.collo, sp = p.busto.at(-1)[0];
  fisso.add(sezioni(p.bacino, 26), (x, y, z) => sfum(p.pantaloni, p.pantLuce, lim(z / .13) * .32));
  fisso.add(tubo([[0, sp - .07, -.012], [0, sp + .04, -.012], [0, yT - .13, -.006]], u => rc * mix(1.12, .97, liscio(0, .5, u)), { anelli: 8, lati: 18 }), (x, y) => sfum(p.scuro, p.pelle, liscio(yT - .14, sp + .0, y) * .7 + .15));
  if (chi === 'riccio') { // polo: colletto, abbottonatura aperta, bottoni
    for (const k of [-1, 1]) { // colletto steso: dal collo verso le spalle, a punta davanti
      const pos = [], idx = [], n = 22; for (let i = 0; i <= n; i++) { const u = i / n, a = k * mix(PI, .30, u), s0 = Math.sin(a), c0 = Math.cos(a), yi = mix(sp + .052, sp + .006, liscio(.45, 1, u)), ri = mix(.079, .083, u), L = mix(.046, .078, liscio(.6, 1, u)), ap = k * mix(PI, .52, u); const e = [Math.sin(ap) * (ri + L * .86), yi - L * mix(.72, 1.02, liscio(.5, 1, u)), Math.cos(ap) * (ri * .96 + L * .80) + .012]; const p0 = [s0 * ri, yi, c0 * ri * .96 - .006], m = [(p0[0] + e[0]) / 2 + s0 * .008, (p0[1] + e[1]) / 2 + .012, (p0[2] + e[2]) / 2 + c0 * .008]; for (const [q, d] of [[p0, 0], [m, 0], [e, 0], [e, -.009], [m, -.009], [p0, -.009]]) pos.push(q[0], q[1] + d, q[2]); }
      for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const a = i * 6 + j, b = i * 6 + (j + 1) % 6, c = a + 6, d = b + 6; k > 0 ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); } const o = n * 6; k > 0 ? idx.push(o, o + 1, o + 5, o + 1, o + 4, o + 5, o + 1, o + 2, o + 4, o + 2, o + 3, o + 4) : idx.push(o, o + 5, o + 1, o + 1, o + 5, o + 4, o + 1, o + 4, o + 2, o + 2, o + 4, o + 3);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const gg = g.toNonIndexed(); gg.computeVertexNormals(); fisso.add(gg, '#2c3157');
    }
    fisso.add(new THREE.CircleGeometry(1, 3).rotateZ(-PI / 2), p.pelle, [0, sp - .055, davanti(p.busto, 0, sp - .055) + .004], [-.42, 0, 0], [.036, .062, 1]);
    fisso.add(scatola(.034, .15, .010, .004), '#2b3054', [0, sp - .175, davanti(p.busto, 0, sp - .175) + .003], [-.10, 0, 0]);
    for (const y of [.13, .20]) fisso.add(new THREE.CylinderGeometry(.0095, .0095, .006, 12).rotateX(PI / 2), '#f4f2ec', [0, sp - y, davanti(p.busto, 0, sp - y) + .011]);
    fisso.add(new THREE.TorusGeometry(1, .06, 8, 30).rotateX(PI / 2), '#17171b', [0, -.012, 0], [0, 0, 0], [.196, .25, .134]);
  } else { // bordino dello scollo, appoggiato alla maglia
    const [lx, ly] = { occhiali: [.128, .490], biondo: [.112, .496], moro: [.106, .512] }[chi], pts = [];
    for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, c = Math.cos(a), y = c > 0 ? mix(sp - .012, ly, Math.pow(c, 1.4)) : sp - .014, [q0, q1] = anello(p.busto, y); pts.push(V(Math.sin(a) * Math.min(q0, mix(q0, lx, .5)) * 1.0, y + .002, c * q1 + .002)); }
    fisso.add(tubo([...pts, pts[0]], .0085, { anelli: 72, lati: 6 }), chi === 'biondo' ? '#e6e6ec' : chi === 'moro' ? '#222228' : '#1b1e3c');
  }
  if (chi === 'moro') fisso.add(new THREE.TorusGeometry(1, .09, 8, 40).rotateX(PI / 2), '#1c1c22', [0, -.098, 0], [0, 0, 0], [.206, .24, .144]);
  corpo.add(fisso.mesh(mat.matto));
  // testa
  testa.position.set(0, yT, .012); testa.scale.setScalar(.93);
  const visi = {}, L = alta ? 1024 : 512; for (const e of ['base', 'risata', 'stupore', 'chiusi']) visi[e] = dipingiViso(p, e, e === 'base' ? L : L / 2);
  const mv = M({ map: visi.base, roughness: .62 }), faccia = om(new THREE.Mesh(geoTesta(h, alta ? 88 : 60, alta ? 74 : 52), mv)); testa.add(faccia);
  const te = new Pezzi();
  for (const k of [-1, 1]) { const ex = h.a * h.largo * .985; te.add(palla(1, 14, 12), p.pelle, [k * ex, .006, -.018], [0, k * .42, k * -.10], [.017, .041, .027]); te.add(new THREE.TorusGeometry(.024, .0065, 7, 18, 4.2), p.pelle, [k * (ex + .010), .010, -.012], [0, k * (PI / 2 - .35), .5], [1, 1.35, 1]); te.add(palla(1, 10, 8), p.scuro, [k * (ex + .012), .003, -.010], [0, 0, 0], [.006, .017, .011]); }
  testa.add(te.mesh(mat.pelle)); const cm = new Pezzi(), cp = new Pezzi(); CAPELLI[p.capelli](cm, cp, h, alta ? 1 : .46);
  const capelli = cp.mesh(mat.capelli); capelli.castShadow = false; testa.add(cm.mesh(mat.capelli), capelli);
  let occhiali = null;
  if (chi === 'occhiali') { // lenti scure sfumate, montatura sottile
    const lente = new THREE.Shape(); lente.moveTo(-.054, .027); lente.quadraticCurveTo(0, .034, .050, .029); lente.quadraticCurveTo(.060, .012, .052, -.012); lente.quadraticCurveTo(.040, -.038, .004, -.037); lente.quadraticCurveTo(-.044, -.036, -.054, -.006); lente.closePath();
    const O = new Pezzi(), T = new Pezzi(), curva = g => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, P.getZ(i) - Math.pow(P.getX(i), 2) * 1.9); g.computeVertexNormals(); return g; };
    for (const k of [-1, 1]) {
      const g = new THREE.ExtrudeGeometry(lente, { depth: .004, bevelEnabled: true, bevelSize: .003, bevelThickness: .002, bevelSegments: 2, curveSegments: 14 }); g.scale(k, 1, 1); if (k < 0) { const ix = g.attributes.position; for (let i = 0; i < ix.count; i += 3) for (const at of [g.attributes.position, g.attributes.normal]) { const a = [at.getX(i), at.getY(i), at.getZ(i)]; at.setXYZ(i, at.getX(i + 2), at.getY(i + 2), at.getZ(i + 2)); at.setXYZ(i + 2, ...a); } }
      g.translate(k * .0665, 0, 0); curva(g); O.add(g, (x, y) => sfum('#5b4a46', '#0c0b0e', liscio(-.034, .012, y)));
      const sp0 = lente.getSpacedPoints(40).slice(0, 40), bordo = [...sp0.slice(5), ...sp0.slice(0, 5)].map(q => V(k * (q.x + .0665), q.y, .005 - Math.pow(q.x + .0665, 2) * 1.9)); T.add(tubo([...bordo, bordo[0]], .0030, { anelli: 60, lati: 6 }), '#3b3a40');
      T.add(tubo([[k * .117, .020, -.024], [k * .139, .018, -.060], [k * .150, .006, -.165], [k * .148, -.016, -.225]], u => .0046, { anelli: 14, lati: 6 }), '#1d1c20');
    }
    T.add(tubo([[-.020, .021, .004], [0, .026, .010], [.020, .021, .004]], .0036, { anelli: 8, lati: 6 }), '#4a484f'); T.add(tubo([[-.016, .002, .002], [0, .008, .010], [.016, .002, .002]], .0030, { anelli: 8, lati: 6 }), '#4a484f');
    occhiali = new THREE.Group(); occhiali.add(O.mesh(mat.vetro, false), T.mesh(mat.lucido, false)); occhiali.position.set(0, .046, h.c + .008); occhiali.scale.set(1.26, 1.24, 1.02); testa.add(occhiali);
  }
  // braccia: braccio (con manica) + avambraccio e mano
  const arti = {}, [m0, m1] = p.manica, [b0, b1, b2] = p.pelleBraccio, lunghe = p.maniche === 'lunghe';
  for (const k of [-1, 1]) {
    const a = new Pezzi(), b = new Pezzi(), A = p.braccio, B = p.avambraccio;
    a.add(palla(m0 * .94, 18, 14), p.maglia);
    if (lunghe) { a.add(tubo([[0, 0, 0], [0, A * .5, .004], [0, A, 0]], u => mix(m0, m1, u) + .004 * Math.sin(u * 26), { anelli: 18, lati: 14 }), (x, y) => sfum('#0d0d11', '#25252c', .5 + .5 * Math.sin(y * 85 + x * 20))); a.add(palla(m1 * .98, 14, 10), p.maglia, [0, A, 0]); b.add(tubo([[0, 0, 0], [0, B * .45, .003], [0, B * .86, 0]], u => mix(b1, b2, u) + .004 * Math.sin(u * 30), { anelli: 18, lati: 14 }), (x, y) => sfum('#0d0d11', '#25252c', .5 + .5 * Math.sin(y * 95))); b.add(new THREE.CylinderGeometry(b2 * .86, b2 * .92, .034, 16), '#1d1d23', [0, B * .90, 0]); }
    else { a.add(tubo([[0, -.01, 0], [0, A * .38, .002], [0, A * .70, 0]], u => mix(m0, m1, u) + .0035 * Math.sin(u * 17), { anelli: 14, lati: 16 }), p.maglia); a.add(new THREE.TorusGeometry(m1 - .004, .005, 6, 22).rotateX(PI / 2), chi === 'biondo' ? '#dedfe7' : '#1c1f3a', [0, A * .70, 0]); a.add(tubo([[0, A * .5, 0], [0, A * .8, 0], [0, A, 0]], u => mix(b0, b1, u), { anelli: 7, lati: 14 }), p.pelle); a.add(palla(b1 * 1.0, 14, 10), p.pelle, [0, A, 0]); b.add(tubo([[0, 0, 0], [0, B * .3, .004], [0, B * .98, 0]], u => u < .28 ? mix(b1, b1 * 1.05, u / .28) : mix(b1 * 1.05, b2 * .82, (u - .28) / .72), { anelli: 12, lati: 14 }), p.pelle); }
    mano(b, B, k, p.pelle, chi === 'occhiali' ? 1.14 : 1.05);
    arti[k] = { braccio: a.mesh(mat.matto), avam: b.mesh(mat.matto) }; radice.add(arti[k].braccio, arti[k].avam);
  }
  // gambe e scarpe
  const [q0, q1, q2, q3] = p.gamba, jeans = (g, basso) => (x, y, z) => { const Y = basso ? y + p.coscia : y, chiaro = lim(z / g + .15) * liscio(.04, .22, Y) * mix(1, .12, liscio(.30, .78, Y)) * .85 + .05 * Math.sin(Y * 60 + x * 30); return sfum(p.pantaloni, p.pantLuce, lim(chiaro + .08)); };
  for (const k of [-1, 1]) {
    const a = new Pezzi(), b = new Pezzi(), A = p.coscia, B = p.stinco, sciolti = chi === 'moro' ? 1 : .45;
    a.add(palla(q0 * .97, 16, 12), p.pantaloni); a.add(tubo([[0, 0, 0], [0, A * .5, .004], [0, A, 0]], u => mix(q0 * .93, mix(q0, q1, .45), liscio(0, .45, u)) * (u < .45 ? 1 : 1) + (u > .45 ? mix(0, q1 - mix(q0, q1, .45), (u - .45) / .55) : 0) + .0025 * Math.sin(u * 20 + k), { anelli: 16, lati: 18 }), jeans(q0, false)); a.add(palla(q1 * .985, 16, 12), (x, y, z) => jeans(q1, true)(x, y, z), [0, A, 0]);
    b.add(tubo([[0, 0, 0], [0, B * .5, -.006], [0, B + .012, 0]], u => mix(q2, q3, u) + (u > .72 ? .008 * sciolti * Math.sin((u - .72) * 62) : .002 * Math.sin(u * 22)), { anelli: 24, lati: 18 }), jeans(q2, true));
    arti['g' + k] = { coscia: a.mesh(mat.matto), stinco: b.mesh(mat.matto), scarpa: scarpa(p.scarpe).mesh(mat.scarpe) }; radice.add(...Object.values(arti['g' + k]));
  }
  const ombra = contatto(.95, .8); return new Persona({ chi, p, radice, corpo, testa, arti, mv, visi, occhiali, ombra, capelli });
}

/* ---------- Movimento ---------- */
const S1 = V(), S2 = V(), T1 = V(), T2 = V(), m1 = V(), f1 = V(), polo = V(), eu = new THREE.Euler();
export class Persona {
  constructor(o) {
    Object.assign(this, o); this.pos = V(); this.giro = 0; this.fase = Math.random() * 6; this.cammino = 0; this.chino = 0; this.piega = 0; this.rollio = 0; this.torsione = 0; this.salto = 0;
    this.mani = { [-1]: V(-.3, .85, .08), 1: V(.3, .85, .08) }; this.sguardo = { x: 0, y: 0, z: 0 }; this.batti = 2 + Math.random() * 3; this.espr = 'base'; this.dirPasso = V(0, 0, 1); this.gomiti = 0;
  }
  viso(e) { const v = this.occhiChiusi > 0 && e === 'base' ? 'chiusi' : e; if (v !== this.espr) { this.espr = v; this.mv.map = this.visi[v]; } }
  // bersagli delle mani nello spazio della persona; piedi, ginocchia e gomiti si calcolano da soli
  posa(dt, t) {
    const { p, corpo, arti } = this, giu = this.chino * .34, passi = this.cammino, dond = Math.abs(Math.sin(this.fase)) * .028 * passi;
    this.radice.position.set(this.pos.x, this.salto, this.pos.z); this.radice.rotation.y = this.giro;
    corpo.position.set(0, p.anca - giu - .012 - passi * .02 + dond + Math.sin(t * 2 + p.anca * 40) * .003, -this.chino * .07 - this.piega * .05); corpo.rotation.set(this.piega + this.chino * .32, this.torsione, this.rollio);
    this.testa.rotation.set(this.sguardo.x - (this.piega + this.chino * .32) * .55, this.sguardo.y, this.sguardo.z - this.rollio * .5);
    corpo.updateMatrix();
    for (const k of [-1, 1]) {
      S1.set(k * (p.spallaX - .040), p.spallaY - .088, -.004).applyMatrix4(corpo.matrix); T1.copy(this.mani[k]);
      polo.set(k * (.55 + this.gomiti), -.75, -.75); snodo(S1, T1, p.braccio, p.avambraccio + .05, polo, m1, f1);
      const a = arti[k]; lungo(a.braccio, S1, m1, polo); lungo(a.avam, m1, f1, polo);
      const f = this.fase + (k > 0 ? 0 : PI), av = Math.sin(f) * .20 * passi, su = Math.max(0, Math.cos(f)) * .13 * passi, inAria = Math.min(1, this.salto * 5);
      S2.set(k * p.ancaX, -.045, 0).applyMatrix4(corpo.matrix); T2.set(k * (p.ancaX + .022 + this.chino * .05) + this.dirPasso.x * av, .078 + su + inAria * .05, this.dirPasso.z * av - inAria * .06 * (k > 0 ? 1 : .2));
      const g = arti['g' + k]; polo.set(k * (.12 + this.chino * .3), 0, 1); snodo(S2, T2, p.coscia, p.stinco, polo, m1, f1); lungo(g.coscia, S2, m1, polo); lungo(g.stinco, m1, f1, polo); g.scarpa.position.copy(f1); g.scarpa.rotation.set(su * 2.4 - Math.max(0, av) * .5 + inAria * .5, k * .12, 0);
    }
    this.ombra.position.set(this.pos.x, .015, this.pos.z); this.ombra.scale.setScalar(1 - Math.min(.5, this.salto * .7));
  }
}
// come osso(), ma con il davanti del pezzo tenuto verso "davanti"
const by = V(), bz = V(), bx = V(), mm = new THREE.Matrix4();
function lungo(m, A, B, rif) { by.subVectors(B, A).normalize(); bz.set(-rif.x * .15, .12, 1); bz.addScaledVector(by, -bz.dot(by)); if (bz.lengthSq() < .01) bz.set(0, 1, 0).addScaledVector(by, -by.y); bz.normalize(); bx.crossVectors(by, bz); m.position.copy(A); m.quaternion.setFromRotationMatrix(mm.makeBasis(bx, by, bz)); }
