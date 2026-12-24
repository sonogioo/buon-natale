// Pagina: titolo, lettera, password. La scena 3D vive in scena.js; se non parte, la pagina funziona lo stesso.
const $ = i => document.getElementById(i), corpo = document.body, calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, Q = new URLSearchParams(location.search);
let scena = null, stato = 'attesa';

/* titolo: lettera per lettera */
for (const h of document.querySelectorAll('[data-lettere]')) { const t = h.textContent; h.setAttribute('aria-label', t); h.innerHTML = ''; let i = 0; for (const p of t.split(' ')) { const w = document.createElement('span'); w.className = 'parola'; w.ariaHidden = 'true'; for (const c of p) { const s = document.createElement('span'); s.textContent = c; s.style.setProperty('--i', i++); w.append(s); } h.append(w, ' '); } }
/* messaggio: parola per parola, come scritto a mano */
{ const m = $('messaggio'), ps = m.textContent.trim().split(/\s+/); m.textContent = ''; ps.forEach((p, i) => { const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--i', i); m.append(s, ' '); }); }
/* filo di lucine in alto */
const fili = () => { const W = innerWidth, n = Math.max(2, Math.round(W / 260)), col = ['#ffd166', '#ff5b6b', '#7fe0b2', '#ff9fd0', '#8fc7ff']; let d = '', b = '', k = 0; for (let i = 0; i < n; i++) { const x0 = i / n * W, x1 = (i + 1) / n * W, y0 = i % 2 ? 7 : 3, y1 = i % 2 ? 3 : 7, h = 30 + (i * 37 % 13); d += `M${x0} ${y0}Q${(x0 + x1) / 2} ${h * 1.75} ${x1} ${y1}`; const m = Math.round((x1 - x0) / 34); for (let j = 1; j < m; j++) { const u = j / m, x = x0 + (x1 - x0) * u, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * h * 1.75 + u * u * y1, a = (u - .5) * -26; b += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><rect x="-2.6" y="-1" width="5.2" height="6" rx="1.4" fill="#2b1f3a"/><g class="b" style="animation-delay:-${(k * .53 % 3).toFixed(2)}s"><circle cy="12" r="17" fill="url(#g${k % 5})"/><path d="M0 4.4C5.2 6 6 13.4 0 19.6C-6 13.4 -5.2 6 0 4.4Z" fill="${col[k % 5]}"/><path d="M-1.8 7.6Q-3.4 11 -1.8 14" stroke="#fff" stroke-opacity=".75" stroke-width="1.3" fill="none" stroke-linecap="round"/></g></g>`; k++; } } $('fili').setAttribute('viewBox', `0 0 ${W} 74`); $('fili').innerHTML = `<defs>${col.map((c, i) => `<radialGradient id="g${i}"><stop stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs><path d="${d}" fill="none" stroke="#2b1f3a" stroke-width="2.4"/>${b}`; }; fili(); addEventListener('resize', fili);

/* musica: Feliz Navidad ufficiale dal lettore di SoundCloud, piano e senza pubblicità. Ne suonano i primi 30 secondi in loop: verso la fine sfuma e riparte. Si carica solo quando si apre il regalo */
const radio = $('radio'), brano = $('brano'), VOLUME = 18; let lettore = null, spenta = false;
const spegni = () => { spenta = true; lettore = null; brano.remove(); radio.hidden = true; };
function musica() {
  if (lettore || spenta || !radio.hidden) return; radio.hidden = false; const s = document.createElement('script');
  s.onload = () => {
    if (spenta) return; brano.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://soundcloud.com/jose-feliciano-official/feliz-navidad-2') + '&color=%23c9203b&auto_play=false&hide_related=true&show_comments=false&show_teaser=false&show_artwork=false';
    const E = SC.Widget.Events, w = lettore = SC.Widget(brano); let ora = -1, fine = 30000; const volume = v => { if (v !== ora) w.setVolume(ora = v); };
    w.bind(E.READY, () => { volume(VOLUME); w.getCurrentSound(b => { if (b?.duration) fine = b.duration; }); w.play(); });
    w.bind(E.PLAY_PROGRESS, p => volume(Math.round(VOLUME * Math.min(1, Math.max(0, (fine - p.currentPosition) / 2500)))));
    w.bind(E.FINISH, () => { w.seekTo(0); w.play(); }); w.bind(E.ERROR, spegni);
  };
  s.src = 'https://w.soundcloud.com/player/api.js'; s.onerror = spegni; document.head.append(s);
}
$('zitto').addEventListener('click', spegni);
const spazio = r => { radio.style.setProperty('--sotto', r.bottom + 'px'); scena?.mostra('lettera', r); };

/* eventi dalla scena */
const dono = $('dono');
function eventi(n, x, y, w, h) {
  if (n === 'dono') { dono.style.transform = `translate(${x - w / 2}px,${y - h / 2}px)`; dono.style.width = w + 'px'; dono.style.height = h + 'px'; return; }
  if (n === 'titolo') return corpo.classList.add('titolo'); if (n === 'pronto') { if (stato === 'attesa') stato = 'chiuso'; return; }
  if (n === 'lettera') return apriLettera(); if (n === 'giraffa' && stato === 'riposta') apriLettera();
}
function apri() {
  if (stato === 'riposta') { scena?.tocca(); return apriLettera(); } if (stato !== 'chiuso' && stato !== 'attesa') return; stato = 'apre'; musica(); corpo.classList.add('titolo', 'via', 'cinema'); dono.setAttribute('aria-label', 'Riapri la lettera');
  if (scena) scena.apri(); else setTimeout(apriLettera, 350);
}
const let_ = $('lettera'), foglio = $('foglio');
function apriLettera() {
  const prima = stato !== 'riposta'; stato = 'lettera'; corpo.classList.remove('cinema'); corpo.classList.add('aperta', 'via'); let_.hidden = false; const r = foglio.getBoundingClientRect(); spazio(r); const b = scena ? scena.busta() : { x: innerWidth / 2, y: innerHeight * .8 };
  if (!calmo) foglio.animate([{ transform: `translate(${b.x - r.left - r.width / 2}px,${b.y - r.top - r.height / 2}px) rotate(-9deg) scale(.10)`, opacity: .2 }, { opacity: 1, offset: .25 }, { transform: 'translate(0,-10px) rotate(1.6deg) scale(1.04)', offset: .78 }, { transform: 'none' }], { duration: prima ? 1050 : 650, easing: 'cubic-bezier(.3,.8,.3,1)' });
  setTimeout(() => let_.classList.add('scritta'), calmo ? 0 : prima ? 820 : 0); let_.focus({ preventScroll: true });
}
$('chiudi').addEventListener('click', () => { stato = 'riposta'; corpo.classList.remove('aperta'); const a = calmo ? null : foglio.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(0,60px) rotate(-5deg) scale(.3)', opacity: 0 }], { duration: 380, easing: 'ease-in' }); const f = () => { let_.hidden = true; }; a ? a.onfinish = f : f(); scena?.mostra('chiuso'); dono.focus({ preventScroll: true }); });
dono.addEventListener('click', apri); dono.addEventListener('pointerenter', () => stato === 'chiuso' && scena?.scuoti()); $('invito').addEventListener('click', apri);

/* password: le credenziali sono cifrate (AES-GCM, chiave PBKDF2) e si leggono solo con quella giusta */
const B = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), box = {"s": "A8sD6O8dZttOQWbyI8S2zg==", "i": "3/Pxi1TA6yyYBgsY", "d": "1guTx6Bdu/2ZfO0QJH93Nt1OmCa6o/Py+hPRymOS7Btl3eRfeaQ8CCj3mTfZFJQ27AjuMokrlQXedZkaAsG4"};
$('lucchetto').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.currentTarget, b = f.querySelector('button'), v = $('codice').value.toLowerCase().replace(/[^a-z0-9]/g, ''); if (!v) return $('codice').focus(); b.disabled = true; $('errore').textContent = '';
  try {
    const S = crypto.subtle, m = await S.importKey('raw', new TextEncoder().encode(v), 'PBKDF2', false, ['deriveKey']), k = await S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: B(box.s), iterations: 600000 }, m, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const [a, p] = JSON.parse(new TextDecoder().decode(await S.decrypt({ name: 'AES-GCM', iv: B(box.i) }, k, B(box.d)))); { const [u, d] = a.split('@'); $('em').replaceChildren(u, document.createElement('wbr'), '@' + d); } $('pw').textContent = p; $('codice').blur(); f.classList.add('aperto');
    setTimeout(() => { $('retro').hidden = false; foglio.classList.add('girato'); $('fronte').inert = true; spazio(let_.getBoundingClientRect()); scena?.festa(); $('retro').focus({ preventScroll: true }); }, calmo ? 0 : 620);
  } catch { $('errore').textContent = 'Password sbagliata, riprova'; if (!calmo) f.animate([0, -9, 8, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 380); } b.disabled = false;
});
$('retro').addEventListener('click', async e => { const b = e.target.closest('button[data-c]'); if (!b) return; const d = $(b.dataset.c); try { await navigator.clipboard.writeText(d.textContent); b.classList.add('fatto'); b.lastElementChild.textContent = 'Fatto'; setTimeout(() => { b.classList.remove('fatto'); b.lastElementChild.textContent = 'Copia'; }, 1600); } catch { getSelection().selectAllChildren(d); } });

addEventListener('resize', () => { if (stato === 'lettera') setTimeout(() => spazio(let_.getBoundingClientRect()), 60); });

/* partenza */
const piatto = () => { if (scena) return; corpo.classList.add('piatto', 'titolo', 'partita'); stato = 'chiuso'; };
const guardia = setTimeout(piatto, 15000);
(async () => {
  try {
    await document.fonts?.ready; const mob = matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 480, { avvia } = await import('scena'); if (corpo.classList.contains('piatto')) return; scena = avvia({ canvas: $('scena'), eventi, piccolo: mob || Q.has('piccolo'), calmo, prova: Q.has('prova') }); clearTimeout(guardia); corpo.classList.add('partita'); if (calmo || Q.has('prova')) { stato = 'chiuso'; corpo.classList.add('titolo'); } if (Q.has('prova')) window.natale = { ...scena.prova, scena, apri };
  } catch (e) { console.warn(e); clearTimeout(guardia); piatto(); }
})();
