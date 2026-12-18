// ============================================================
//  ORTHALIS — silnik rozgrywki
//  Wszystkie liczby, teksty, dźwięki i grafiki pochodzą z folderu dane/.
//  Ten plik zmienia Claude (nowe rodzaje ataków, ruchów, efektów).
// ============================================================
window.GRA = (() => {
const W = 960, H = 540, GROUND = 462;
const cv = document.getElementById('gra'), ctx = cv.getContext('2d');
let K = 1, OX = 0, OY = 0;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - (1 - t) * (1 - t);
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const rectHit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const box = e => ({ x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h });
// Rozdzielczość rysowania ograniczona do ok. Full HD — na dużych monitorach obraz jest skalowany, a gra nie zwalnia
// Jakość grafiki (Opcje): wysoka = do Full HD, średnia = 1280×720, niska = 960×540 i mniej efektów
const JAK = () => (window.OPCJE && window.OPCJE.jakosc) || 'wysoka';
const MAXW = { wysoka: 1920, srednia: 1280, niska: 960 };
function fit() { const vw = innerWidth, vh = innerHeight, s = Math.min(vw / W, vh / H), mw = MAXW[JAK()] || 1920, d = Math.min(devicePixelRatio || 1, 2, mw / (W * s), (mw * 9 / 16) / (H * s)) || 1; cv.width = Math.round(vw * d); cv.height = Math.round(vh * d); K = s * d; OX = (vw - W * s) / 2 * d; OY = (vh - H * s) / 2 * d; }
addEventListener('resize', fit); fit();
let WIN = null;
function winieta() { if (WIN) return WIN; WIN = document.createElement('canvas'); WIN.width = 480; WIN.height = 270; const c = WIN.getContext('2d'), v = c.createRadialGradient(240, 135, 270 * .45, 240, 135, 270 * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = v; c.fillRect(0, 0, 480, 270); return WIN; }

/* ---------- obrazki ---------- */
const obrazy = {};
const WERSJA_OBR = (((document.querySelector('script[src*="js/gra.js"]') || {}).src || '').match(/\?v=[^&]+/) || [''])[0];
function obraz(src) { if (!src) return null; if (!obrazy[src]) { const i = new Image(); i.src = /^(data:|blob:|https?:)/.test(src) ? src : src + WERSJA_OBR; obrazy[src] = i; } const i = obrazy[src]; return i.complete && i.naturalWidth ? i : null; }
function postac(n) { const p = POSTACIE[n]; if (!p) return null; if (p.jak) { const b = POSTACIE[p.jak]; return Object.assign({}, b, p, { czesci: b.czesci, kolejnosc: b.kolejnosc, srodek: b.srodek, szkielet: b.szkielet, portret: b.portret }); } return p; }
for (const n in POSTACIE) { const p = postac(n); for (const k in (p.czesci || {})) obraz(p.folder + '/' + k + '.png'); for (const k in (p.klatki || {})) [].concat(p.klatki[k]).forEach(f => obraz(p.folder + '/' + f)); if (p.pocisk) obraz(p.folder + '/' + p.pocisk); }
// Postać z klatek (osobne obrazki póz). Stopy na dole obrazka, środek w poziomie.
// Klatka może być jednym plikiem albo listą plików (animacja) — o.i wybiera numer klatki.
const maKlatki = n => !!(POSTACIE[n] && POSTACIE[n].klatki);
const wzrost = (n, sk, dom) => POSTACIE[n] && POSTACIE[n].wysokosc ? Math.round(POSTACIE[n].wysokosc * sk * .94) : Math.round(420 * sk * dom);
const ileKlatek = (nazwa, klatka) => { const P = POSTACIE[nazwa], k = P && P.klatki && P.klatki[klatka]; return Array.isArray(k) ? k.length : k ? 1 : 0; };
function rysujKlatke(c, nazwa, klatka, x, y, face, s, o = {}) {
  const P = POSTACIE[nazwa]; if (!P || !P.klatki) return; let k = P.klatki[klatka] || P.klatki.stoi; if (Array.isArray(k)) k = k[((Math.floor(o.i || 0) % k.length) + k.length) % k.length];
  const im = obraz(P.folder + '/' + k); if (!im) return; s *= P.skalaObrazkow || 1;
  const odwr = (P.patrzy === 'lewo') ? face > 0 : face < 0, w = im.naturalWidth * s, h = im.naturalHeight * s;
  c.save(); c.translate(x + (o.dx || 0) * face, y + (o.dy || 0)); c.rotate((o.rot || 0) * face); c.scale((odwr ? -1 : 1) * (o.sx || 1), o.sy || 1); c.drawImage(im, -w / 2, -h, w, h); c.restore();
  if (P.nici && P.nici[k] && !o.bezNici) rysujNici5(c, P.nici[k], x + (o.dx || 0) * face, y + (o.dy || 0) - h, w, odwr);
}

// Rysuje postać złożoną z części. A = poza (kąty i przesunięcia części). Grafiki patrzą w lewo.
function rysujRig(c, nazwa, x, y, face, s, A, opcje = {}) {
  const P = postac(nazwa); if (!P) return;
  c.save(); c.translate(x, y + (A.dy || 0)); c.rotate((A.lean || 0) * face);
  c.scale((face > 0 ? -s : s) * (A.sx ?? 1), s * (A.sy ?? 1)); c.translate(-P.srodek, -420);
  if (opcje.filtr) c.filter = opcje.filtr;
  for (const k of P.kolejnosc) {
    if (opcje.bezBroni && k === 'miecz') continue;
    const r = P.czesci[k], i = obraz(P.folder + '/' + k + '.png'); if (!i) continue;
    const dy = k === 'tulow' || k === 'pioro' ? (A.tulowDy || 0) : (k === 'miecz' || k === 'tarcza' || k === 'reka2') ? (A[k + 'Dy'] || 0) + (A.tulowDy || 0) : (A[k + 'Dy'] || 0);
    c.save(); c.translate(r.px + (A[k + 'Dx'] || 0), r.py + dy); c.rotate(A[k] || 0); c.drawImage(i, r.x - r.px, r.y - r.py, r.w, r.h); c.restore();
  }
  c.restore();
}
const pozaBaza = () => ({ dy: 0, lean: 0, sx: 1, sy: 1, pioro: 0, tulow: 0, tulowDy: 0, noga1: 0, noga2: 0, noga1Dy: 0, noga2Dy: 0, tarcza: 0, tarczaDx: 0, tarczaDy: 0, miecz: 0, mieczDx: 0, mieczDy: 0, reka2: 0, reka2Dx: 0 });
function chod(cel, ph, sila = .42) { cel.noga1 = Math.sin(ph) * sila; cel.noga2 = -Math.sin(ph) * sila; cel.noga1Dy = -Math.max(0, Math.cos(ph)) * 10; cel.noga2Dy = -Math.max(0, -Math.cos(ph)) * 10; cel.dy = -Math.abs(Math.sin(ph)) * 4; cel.lean = -.04; cel.miecz = -Math.sin(ph) * .12; cel.reka2 = Math.sin(ph) * .25; cel.tarcza = Math.sin(ph) * .05; }
function dojdz(A, cel, dt, szybkie = []) { for (const k in cel) { const sp = szybkie.includes(k) ? 55 : 14; A[k] = (k === 'sx' || szybkie.includes('*' + k)) ? cel[k] : lerp(A[k] ?? cel[k], cel[k], Math.min(1, dt * sp)); } }

/* ---------- dźwięk: plik z danych albo dźwięk zastępczy ---------- */
let AC = null, master;
function audio() { if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .4; master.connect(AC.destination); } catch (e) { AC = null; } }
const glosnoscEf = () => (window.DZW ? window.DZW.efekty() : 1);
function tone(f, d, type = 'square', vol = .12, slide = 0, delay = 0) { if (!AC || glosnoscEf() <= 0) return; vol *= glosnoscEf(); const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .03); }
let NB = null;
function noise(d, vol = .2, freq = 1200) { if (!AC || glosnoscEf() <= 0) return; vol *= glosnoscEf(); if (!NB) { NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = NB.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), t = AC.currentTime; s.buffer = NB; f.type = 'lowpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d + .02); }
const ZAST = { swing: () => noise(.13, .14, 3200), hit: () => { noise(.09, .22, 900); tone(150, .09, 'square', .07, -70); }, shield: () => { noise(.12, .25, 600); tone(110, .15, 'square', .1, -40); }, hurt: () => tone(240, .25, 'sawtooth', .13, -130), jump: () => tone(320, .11, 'square', .04, 220), land: () => noise(.08, .08, 600), boom: () => { noise(.55, .32, 500); tone(90, .45, 'sine', .28, -50); }, dash: () => { noise(.18, .12, 1800); tone(200, .25, 'sawtooth', .06, 200); }, heal: () => [0, .08, .16].forEach((d, i) => tone(520 + i * 140, .3, 'sine', .09, 0, d)), roar: () => { tone(90, 1, 'sawtooth', .16, -35); noise(.8, .14, 600); }, rzut: () => { noise(.25, .15, 2500); tone(500, .3, 'sawtooth', .04, -300); }, wiatr: () => noise(.6, .1, 900), noz: () => tone(950, .07, 'triangle', .06, -450), phase: () => [0, .16, .32].forEach((d, i) => tone([392, 494, 587][i], .45, 'triangle', .09, 0, d)), die: () => tone(300, 1.1, 'sawtooth', .14, -260), dalej: () => tone(660, .06, 'triangle', .05), win: () => [0, .15, .3, .5].forEach((d, i) => tone([392, 494, 587, 784][i], .6, 'triangle', .1, 0, d)), smierc: () => { noise(.3, .12, 700); tone(160, .4, 'sawtooth', .06, -80); } };
// graj('ścieżka', 'zastępczy') — jeśli w danych jest plik, gra plik; jeśli nie, dźwięk zastępczy
// Głosy i okrzyki (Opcje): ryki, krzyki, jęki i stęknięcia. Rozpoznawane po nazwie pliku; ZAMIAST_GLOSU = zwykły efekt, gdy głos był jedynym sygnałem ataku
const GLOS_PLIK = /\/(ryk|krzyk|wycie|obrazenia|smierc|skok|przywolanie)(-\d+)?\.(ogg|mp3|wav|m4a)$|\/(garros|nadu|wilk|umezar)\/trafiony|\/r-przodkowie\./i, GLOS_ZAST = ['roar', 'hurt', 'die'];
const ZAMIAST_GLOSU = [[/\/r-przodkowie\./, 'boom'], [/\/krzyk\./, 'wiatr']];
function graj(plik, zast) { if (Array.isArray(plik)) plik = plik.length ? plik[Math.floor(Math.random() * plik.length)] : '';
  if (!OPT('okrzyki', true)) { if (plik && GLOS_PLIK.test(plik)) { const z = ZAMIAST_GLOSU.find(q => q[0].test(plik)); if (z) ZAST[z[1]](); return; } if (GLOS_ZAST.includes(zast)) zast = null; }
  if (plik && window.DZW && window.DZW.efekt(plik) !== false) return; if (zast && ZAST[zast]) ZAST[zast](); }
// wszystkie pliki dźwięków użyte w danych — wczytywane z góry, żeby pierwszy cios nie miał opóźnienia
function plikiDzwiekow() { const z = new Set(), zbierz = o => { if (!o) return; if (typeof o === 'string') { if (/\.(ogg|mp3|wav|m4a)$/i.test(o)) z.add(o); } else if (typeof o === 'object') for (const k in o) zbierz(o[k]); }; zbierz(DZWIEKI_OGOLNE); zbierz(HB.dzwieki); zbierz(HB.umiejetnosci); zbierz(WROGOWIE); zbierz(BOSS() && BOSS().dzwieki); zbierz(BOSS() && BOSS().ataki); return [...z]; }
function glos(linia) { if (window.DZW) window.DZW.glos(linia && typeof linia[2] === 'string' ? linia[2] : null); liniaFx(linia); }
// efekty linii dialogu: ['Kto', 'Tekst', { anim: { wortes: 'wycie' }, wstrzas: 8, blysk: '200,240,255', portal: true, przedmiot: true }]
function liniaFx(L) { if (!L || !G) return; const o = [L[2], L[3]].find(x => x && typeof x === 'object'); if (!o) return;
  // anim: { postac: 'klatka' } — 'klatka!' = zagraj raz i zatrzymaj się na ostatniej; ustawienie animacji odsłania ukrytą postać
  if (o.anim) for (const k in o.anim) for (const n of G.npc) if (n.postac === k) { const v = o.anim[k]; n.klatka = v.replace('!', ''); n.razT = v.endsWith('!') ? G.t : null; n.ukryty = false; }
  // zabij: ['postac'] — kamienne kolce przebijają te postacie (kara bogini)
  if (o.zabij) for (const n of G.npc) if (o.zabij.includes(n.postac) && !n.martwy) { n.martwy = 1; G.korzenie = G.korzenie || []; G.korzenie.push({ x: n.x, t: 0, war: .35 + Math.random() * .3, dmg: 0, kamien: 1, trzyma: 1.4 }); setTimeout(() => { if (!G) return; n.klatka = 'smierc'; n.razT = G.t; burst(n.x, n.y - 50, 18, '#7a6a55', 240, .6, 4); }, 600); }
  // znika: bohaterowie zostają wciągnięci w portal
  if (o.znika) { const pk = G.portal ? G.portal.x : G.p.x; [G.p, G.tow].filter(Boolean).forEach(q => { burst(q.x, q.y - 60, 30, '#ffb347', 260, .7, 4); for (let i = 0; i < 14; i++) G.parts.push({ x: q.x + rnd(-20, 20), y: q.y - rnd(10, 120), vx: (pk - q.x) * rnd(.8, 1.6), vy: rnd(-40, 40), life: .7, max: .7, col: '#ffcf70', size: 4, grav: 0 }); }); G.ukryjBohatera = true; if (G.tow) G.tow.alpha = 0; }
  if (o.ukryj) for (const n of G.npc) if (o.ukryj.includes(n.postac)) n.ukryty = true;
  if (o.wstrzas) shake(o.wstrzas); if (o.blysk) G.fx.push({ k: 'flash', t: 0, d: .5, col: o.blysk });
  if (o.bossZnika && G.boss) { G.boss.znika11 = 0; burst(G.boss.x, G.boss.y - 90, 40, '#b07cff', 300, .8, 5); }
  rozplyw12(o); porwanieFx(o); linia3(o); linia4(o); linia5(o); if (o.tytul) tytul(String(o.tytul[0]).replace(/\{gracz\}/g, HB.imie), String(o.tytul[1] || '').replace(/\{gracz\}/g, HB.imie), o.tytul[2] || 2.6); if (o.portal && G.portal) G.portal.on = 1; if (o.przedmiot && G.przedmiot) G.przedmiot.on = 1; }

/* ---------- wilk (rysowany kodem) ---------- */
const OUT = '#170f0a';
function shade(hex, a) { const n = parseInt(hex.slice(1), 16); const r = clamp((n >> 16) + a, 0, 255), g = clamp(((n >> 8) & 255) + a, 0, 255), b = clamp((n & 255) + a, 0, 255); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
function limb(c, x1, y1, x2, y2, w, col) { c.lineCap = 'round'; c.strokeStyle = OUT; c.lineWidth = w + 4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function fillOut(c, col, lw = 2.5) { c.fillStyle = col; c.fill(); c.lineWidth = lw; c.strokeStyle = OUT; c.stroke(); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function glow(c, x, y, r, col) { if (JAK() === 'niska' && r < 80) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function drawWolf(c, x, y, face, sc, col, st) {
  c.save(); c.translate(x, y); c.scale(face * sc, sc);
  const w = st.walk || 0, a = st.moving ? Math.sin(w) * .6 : 0, t = st.t || 0, cr = st.crouch ? 6 : 0, dark = shade(col, -30);
  [[-22, a], [18, -a]].forEach(([lx, aa]) => limb(c, lx, -28 + cr, lx + Math.sin(aa) * 14, -2, 7, dark));
  c.lineCap = 'round'; c.strokeStyle = OUT; c.lineWidth = 9; c.beginPath(); c.moveTo(-28, -36 + cr); c.quadraticCurveTo(-44, -40, -50, -52 + Math.sin(t * 5) * 4); c.stroke(); c.strokeStyle = col; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.ellipse(-2, -34 + cr, 31, 13, -.05, 0, 7); fillOut(c, col); c.fillStyle = shade(col, 35); c.beginPath(); c.ellipse(-4, -40 + cr, 22, 5, -.05, 0, 7); c.fill();
  [[-14, -a], [24, a]].forEach(([lx, aa]) => limb(c, lx, -28 + cr, lx + Math.sin(aa) * 14, -2, 7, col));
  c.save(); c.translate(30, -44 + cr);
  c.beginPath(); c.moveTo(-4, -8); c.lineTo(2, -22); c.lineTo(8, -8); fillOut(c, dark, 2);
  c.beginPath(); c.ellipse(4, 0, 13, 10, 0, 0, 7); fillOut(c, col);
  c.save(); c.rotate(st.jaw ? .5 : 0); c.beginPath(); c.moveTo(8, 2); c.lineTo(26, 5); c.lineTo(10, 9); c.closePath(); fillOut(c, dark, 2); c.restore();
  c.beginPath(); c.moveTo(8, -6); c.lineTo(26, 0); c.lineTo(24, 4); c.lineTo(8, 4); c.closePath(); fillOut(c, col, 2);
  glow(c, 8, -3, 6, '#ffcc55'); c.restore(); c.restore();
}

/* ---------- typy wrogów: wartości techniczne zależne od "typ" ---------- */
const TYP_WROGA = { wrecz: { strike: .25, rec: .55 }, dystans: { strike: .25, rec: .9, ranged: 1 }, ciezki: { strike: .3, rec: 1, heavy: 1, slam: 1 }, wilk: { strike: .35, rec: .55, wolf: 1, lunge: 430 } };
function defWroga(id) {
  let d = WROGOWIE[id]; if (!d) { console.warn('Brak wroga w dane/wrogowie.js:', id); return null; }
  if (M && M.trudny) { const K = TRUDNY_WROG, L = lukTrudny(); d = Object.assign({}, d, { zdrowie: Math.round((d.zdrowie || 100) * K.zdrowie * L.h), obrazenia: Math.round((d.obrazenia || 10) * K.obrazenia * L.d), odnowienie: +((d.odnowienie || 1) * K.odnowienie).toFixed(2), doswiadczenie: 0 }, d.trudny || {}); }
  else if (M && M.skalujDoBohatera && window.ROZWOJ_API) { const g = Math.max(0, ROZWOJ_API.poziom(M.bohater || 'redan').poziom - (M.poziomStatow || M.poziom || 1)); if (g) d = Object.assign({}, d, { zdrowie: Math.round((d.zdrowie || 100) * (1 + TRUDNY_ZA_POZIOM.zdrowie * g)), obrazenia: Math.round((d.obrazenia || 10) * (1 + TRUDNY_ZA_POZIOM.obrazenia * g)) }); }
  const t = TYP_WROGA[d.typ] || TYP_WROGA.wrecz, sk = d.skala || .29, kl = POSTACIE[d.postac] && POSTACIE[d.postac].klatki;
  return Object.assign({ id, n: d.nazwa, hp: d.zdrowie, dmg: d.obrazenia, spd: d.szybkosc, range: d.zasieg, wind: d.zamach, cd: d.odnowienie, keep: d.dystans || 320, pspd: d.predkoscPocisku || 560, w: t.wolf ? 70 : t.heavy ? 64 : 44, h: t.wolf ? (kl ? 66 : 42) : wzrost(d.postac, sk, .97), rig: d.postac, sc: sk, col: d.kolor || '#8a8692', snd: d.dzwieki || {}, xp: d.doswiadczenie != null ? d.doswiadczenie : Math.round((d.zdrowie || 100) / 10), klatki: !!(POSTACIE[d.postac] && POSTACIE[d.postac].klatki), wycie: d.szansaWycia || 0, szer: d.szerokosc || 1, przyzywa: d.przyzywa || null, lob: d.pocisk === 'bomba', R: d.promienWybuchu || 75, wrecz: d.wrecz || null, spec: d.specjalne || {} }, t, d.ciezki ? { heavy: 1 } : {}, d.wysokoscCiala ? { h: d.wysokoscCiala, w: d.szerokoscCiala || 40 } : {});
}

/* ---------- tło ---------- */
function eachI(off, S, fn) { const i0 = Math.floor(off / S) - 1, i1 = i0 + Math.ceil(W / S) + 3; for (let i = i0; i <= i1; i++) fn(i * S + hash(i) * S * .5 - off, i); }
function rysujTloObraz(c, cx, im) {
  // panorama: przesuwa się od lewej krawędzi (start misji) do prawej (arena bossa)
  const h = H * 1.0, w = h * im.naturalWidth / im.naturalHeight, koniec = Math.max(1, M.boss.x - W / 2), k = clamp(cx / koniec, 0, 1);
  const off = (w - W) * k; c.drawImage(im, -off, 0, w, h);
}
function ridge(c, off, base, amp, f, col, seed = 0, sharp = 0) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 12; x += 12) { const wx = x + off; c.lineTo(x, base - (Math.sin(wx * f + seed) * amp + Math.sin(wx * f * 2.3 + 1 + seed) * amp * .45 + Math.abs(Math.sin(wx * f * 4.7 + seed * 2)) * amp * sharp)); } c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill(); }
function rysujTloKod(c, cx, t) {
  const g = c.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#231d3e'); g.addColorStop(.45, '#7a3f55'); g.addColorStop(.78, '#e07a4e'); g.addColorStop(1, '#f6b36a'); c.fillStyle = g; c.fillRect(0, 0, W, GROUND);
  glow(c, 690, 300, 300, 'rgba(255,190,120,.55)'); c.fillStyle = '#ffe2b0'; c.beginPath(); c.arc(690, 300, 46, 0, 7); c.fill();
  ridge(c, cx * .05, 300, 70, .0035, '#5b4a74', 1, .5); ridge(c, cx * .1, 340, 60, .005, '#6e3946', 3, .8); ridge(c, cx * .18, 372, 45, .007, '#4d2a33', 5, 1); ridge(c, cx * .32, 408, 26, .01, '#2c2128', 7);
}
function rysujTlo(c, cx, t) {
  if (G.tloSceny && G.planszaSceny) { const ts = obraz(G.tloSceny); if (ts) { const g0 = 168, sk = Math.min(W / ts.naturalWidth, (H - g0 - 44) / ts.naturalHeight), w = ts.naturalWidth * sk, h = ts.naturalHeight * sk, x0 = (W - w) / 2, y0 = g0 + (H - g0 - 44 - h) / 2; c.fillStyle = '#120c18'; c.fillRect(0, 0, W, H); c.drawImage(ts, x0, y0, w, h); etykiety5(c, x0, y0, w, h); return; } }
  if (G.tloSceny) { const ts = obraz(G.tloSceny) || (G.tloScenyZapas && obraz(G.tloScenyZapas)); if (ts) { const sk = Math.max(W / ts.naturalWidth, H / ts.naturalHeight); c.drawImage(ts, (W - ts.naturalWidth * sk) / 2, H - ts.naturalHeight * sk, ts.naturalWidth * sk, ts.naturalHeight * sk); etykiety5(c, (W - ts.naturalWidth * sk) / 2, H - ts.naturalHeight * sk, ts.naturalWidth * sk, ts.naturalHeight * sk); return; } }
  const im = M.tlo && obraz(M.tlo.obraz);
  if (im) rysujTloObraz(c, cx, im); else rysujTloKod(c, cx, t);
  // droga i pas trawy przesuwają się razem z postaciami (stopy się nie ślizgają)
  const droga = (M.tlo && M.tlo.kolorDrogi) || '#5e4430', trawa = (M.tlo && M.tlo.kolorTrawy) || '#3d2f22';
  const gr = c.createLinearGradient(0, GROUND - 14, 0, GROUND + 4); gr.addColorStop(0, droga + '00'); gr.addColorStop(1, droga); c.fillStyle = gr; c.fillRect(0, GROUND - 14, W, 18);
  c.fillStyle = droga; c.fillRect(0, GROUND + 4, W, 30); c.fillStyle = trawa; c.fillRect(0, GROUND + 34, W, H - GROUND - 34);
  const S = 64, i0 = Math.floor(cx / S);
  for (let i = i0; i < i0 + 17; i++) { const x = i * S - cx;
    c.fillStyle = 'rgba(60,35,15,.28)'; if (hash(i) > .4) c.fillRect(x + hash(i + 1) * 40, GROUND + 8 + hash(i + 2) * 20, 9 + hash(i + 3) * 10, 4);
    c.fillStyle = 'rgba(255,230,190,.16)'; if (hash(i + 6) > .55) c.fillRect(x + hash(i + 5) * 50, GROUND + 16, 14, 2);
    c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 3; k++) { const gx = x + k * 21 + hash(i * 3 + k) * 12; c.beginPath(); c.moveTo(gx, GROUND + 36); c.lineTo(gx + 3, GROUND + 26 - hash(i + k) * 8); c.lineTo(gx + 6, GROUND + 36); c.fill(); } }
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, GROUND + 33, W, 2);
}

/* ---------- stan gry ---------- */
let G = null, M = null, HB = null, naKoniec = null, wlaczona = false;
const keys = {}, pressed = {};
// Klawisze ustawia gracz w menu Sterowanie (zapisane w opcjach); tu tylko domyślne na wypadek braku
const BIND_DOM = { pomin: ['KeyX'], left: ['ArrowLeft'], right: ['ArrowRight'], down: ['ArrowDown'], jump: ['Space'], Q: ['KeyQ'], W: ['KeyW'], E: ['KeyE'], R: ['KeyR'], Shift: ['ShiftLeft', 'ShiftRight'], pauza: ['KeyP'], talenty: ['KeyT'] };
const kody = a => a === 'dalej' ? [...kody('jump'), 'Enter'] : (window.KLAW ? KLAW.kody(a) : BIND_DOM[a]) || [];
const nazwaKl = a => window.KLAW ? KLAW.nazwa(a) : a;
const OPT = (k, d) => (window.OPCJE && window.OPCJE[k] !== undefined) ? window.OPCJE[k] : d;
const KLAWISZE = ['Q', 'W', 'E', 'R', 'Shift'];
const SKALA_RIG = .30;   // wielkość postaci z części (np. kapitan w scenach)
const KULA = () => Object.assign({ obraz: '', leczy: .18, szansa: .18, wielkosc: 34 }, (typeof PRZEDMIOTY !== 'undefined' && PRZEDMIOTY.kulaZdrowia) || {});
const OGL = a => G && G.p && G.p.ogl > 0 && G.stan === 'gra' && a !== 'pauza' && a !== 'pomin';
const held = a => !OGL(a) && kody(a).some(k => keys[k]), tap = a => !OGL(a) && kody(a).some(k => pressed[k]);
addEventListener('keydown', e => { if (!wlaczona) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code) || Object.keys(BIND_DOM).some(a => kody(a).includes(e.code))) e.preventDefault(); if (!keys[e.code]) pressed[e.code] = true; keys[e.code] = true; audio(); });
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; if (wlaczona && G && G.stan === 'gra') pauza(); });
cv.addEventListener('pointerdown', e => { if (G && G.stan === 'scena') pressed.Enter = true;
  if (G && G.stan === 'wybor' && G.wybor) { const r = cv.getBoundingClientRect(); G.wybor.klik = { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
  const I = G && G.ikTal; if (I && G.stan === 'gra') { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; if (x >= I.x && x <= I.x + I.w && y >= I.y && y <= I.y + I.h) otworzTalenty(); } });
const odblokuj = id => { if (window.ODBLOKUJ) window.ODBLOKUJ(id); };
// kilku bossów naraz (np. dwie bestie): BIEZ = boss, którego właśnie liczymy/rysujemy
let BIEZ = null;
/* ---------- POZIOM TRUDNY ----------
   M.trudny = true (wybór w briefingu). Bossowie: zdrowie, obrażenia, odnowienia i przerwa przeliczone przez TRUDNY_BOSS,
   a potem nadpisane polem trudny w dane/bossowie.js:
     trudny: { zdrowie, przerwa, ataki: { nazwa: { pola do nadpisania } }, fazy: { 1: { dodaj: ['atak'], ...pola fazy } }, mechanika: 'opis' }
   Wrogowie: TRUDNY_WROG + pole trudny w dane/wrogowie.js ({ zdrowie, obrazenia, ... }). */
const TRUDNY_BOSS = { zdrowie: 1.4, obrazenia: 1.25, odnowienie: .75, przerwa: .6, kulaCo: .15 };
const TRUDNY_WROG = { zdrowie: 1.5, obrazenia: 1.35, odnowienie: .75, kontraPo: [3, 4] };
// trudny jest dla bohatera z maksymalnym poziomem, więc wcześniejsze misje dociągamy do niego: za każdy poziom różnicy
// między maksem a zalecanym poziomem misji wrogowie mają +8% zdrowia, bossowie +16% zdrowia, a wszyscy +4,5% obrażeń
const TRUDNY_ZA_POZIOM = { zdrowie: .08, obrazenia: .045, zdrowieBossa: .16, zdrowieBossaNorm: .1 };
function lukTrudny() { const mx = (typeof ROZWOJ !== 'undefined' && ROZWOJ.maxPoziom) || 20; const g = Math.max(0, mx - ((M && (M.poziomStatow || M.poziom)) || 1)); return { h: 1 + TRUDNY_ZA_POZIOM.zdrowie * g, hb: 1 + TRUDNY_ZA_POZIOM.zdrowieBossa * g, d: 1 + TRUDNY_ZA_POZIOM.obrazenia * g }; }
const _bossT = {};
// skalujDoBohatera: boss rośnie razem z bohaterem, gdy ten ma wyższy poziom niż poziomStatow misji (albo poziom) — +10% zdrowia i +4,5% obrażeń za poziom
const _bossS = {};
function bossSkal(id, B) { if (!(M && M.skalujDoBohatera && window.ROZWOJ_API)) return B; const g = Math.max(0, ROZWOJ_API.poziom(M.bohater || 'redan').poziom - (M.poziomStatow || M.poziom || 1)); if (!g) return B;
  const k = id + ':' + g; if (_bossS[k]) return _bossS[k]; const ataki = {}, mn = 1 + TRUDNY_ZA_POZIOM.obrazenia * g;
  for (const [n, a] of Object.entries(B.ataki || {})) { const q = Object.assign({}, a); for (const x of Object.keys(q)) if (/^obrazenia/.test(x) && typeof q[x] === 'number') q[x] = Math.round(q[x] * mn); ataki[n] = q; }
  return _bossS[k] = Object.assign({}, B, { zdrowie: Math.round(B.zdrowie * (1 + (TRUDNY_ZA_POZIOM.zdrowieBossaNorm || .1) * g)), ataki }); }
function bossDef(id) { const B = BOSSOWIE[id]; if (!B) return B; if (!(M && M.trudny)) return bossSkal(id, B); if (_bossT[id]) return _bossT[id];
  const T = B.trudny || {}, K = TRUDNY_BOSS, L = lukTrudny(), ataki = {};
  for (const [n, a] of Object.entries(B.ataki || {})) { const q = Object.assign({}, a); for (const k of Object.keys(q)) if (/^obrazenia/.test(k) && typeof q[k] === 'number') q[k] = Math.round(q[k] * K.obrazenia * L.d);
    if (typeof q.odnowienie === 'number') q.odnowienie = +(q.odnowienie * K.odnowienie).toFixed(2); ataki[n] = Object.assign(q, (T.ataki || {})[n] || {}); }
  for (const [n, a] of Object.entries(T.ataki || {})) if (!ataki[n]) { const q = Object.assign({}, a); for (const k of Object.keys(q)) if (/^obrazenia/.test(k) && typeof q[k] === 'number') q[k] = Math.round(q[k] * L.d); ataki[n] = q; }
  const fazy = (B.fazy || []).map((F, i) => { const t = (T.fazy || {})[i + 1]; if (!t) return F; const q = Object.assign({}, F, t); if (t.dodaj) q.ataki = (F.ataki || []).concat(t.dodaj); delete q.dodaj; return q; });
  const inne = Object.assign({}, T); ['mechanika', 'ataki', 'fazy', 'zdrowie', 'przerwa'].forEach(k => delete inne[k]);
  return _bossT[id] = Object.assign({}, B, inne, { zdrowie: T.zdrowie || Math.round(B.zdrowie * K.zdrowie * L.hb), przerwa: T.przerwa || +((B.przerwa || .75) * K.przerwa).toFixed(2), ataki, fazy }); }
function resetTrudny() { for (const k in _bossT) delete _bossT[k]; for (const k in _bossS) delete _bossS[k]; }
const BOSS = () => bossDef((BIEZ && BIEZ.bid) || M.boss.id);
function dlaBossow(fn) { const pb = BIEZ; for (const b of (G.bossy || (G.boss ? [G.boss] : []))) { BIEZ = b; fn(b); } BIEZ = pb; }
function zBossem(b, fn) { const pb = BIEZ; BIEZ = b && b.isBoss ? b : pb; try { return fn(); } finally { BIEZ = pb; } }

// misja z etapami (pole etapy w pliku misji): każdy etap ma własne tło, fazy, bossa, sceny i muzykę
function ustawEtap(i) { if (!M.etapy) return; M.etapIdx = i; Object.assign(M, M.etapy[i]); }
function zacznijEtap(i) { const stary = G; ustawEtap(i); M._kp11 = null; if (M.etapy[i].bohater) { HB = BOHATEROWIE[M.bohater] || BOHATEROWIE.redan; HB.dzwieki = HB.dzwieki || {}; if (window.DZW && DZW.wczytaj) DZW.wczytaj(plikiDzwiekow()); } if (window.DZW && DZW.muzyka) DZW.muzyka(M.muzyka || MUZYKA_MENU); nowaGra(true); G.zabici = stary.zabici; G.smierci = stary.smierci; if (!G.przej) G.przej = stary.przej; }
function nowaGra(kolejnyEtap) {
  if (!kolejnyEtap && M.etapy) ustawEtap(0);
  if (!kolejnyEtap && M._bohOryg) { M.bohater = M._bohOryg.b; M.towarzysz = M._bohOryg.t; M._kp11 = null; HB = BOHATEROWIE[M.bohater] || HB; HB.dzwieki = HB.dzwieki || {}; }
  if (!kolejnyEtap) M._wybor = null; if (M.boss && M.boss.potem) M.boss.obrona = null;
  // boss zależny od bohatera (boss.wgBohatera w pliku misji): każdy walczy ze swoją bestią, towarzysz dokłada drugą
  if (M.boss && M.boss.wgBohatera) { const WB = M.boss.wgBohatera; M.boss.id = WB[M.bohater || 'redan'] || Object.values(WB)[0]; M.boss.drugi = M.boss.drugiZTowarzyszem && M.towarzysz && WB[M.towarzysz] && WB[M.towarzysz] !== M.boss.id ? WB[M.towarzysz] : null; }
  G = { t: 0, camX: 0, shake: 0, hitstop: 0, slowmo: 0, enemies: [], projs: [], parts: [], texts: [], fx: [], drops: [], trupy: [], fazy: M.fazy.map(f => ({ ...f, done: false })), arena: null, faza: -1, fala: 0, falaT: 0, wedI: 0, maxX: M.start, cp: 0, boss: null, bossStart: false, dq: [], dlg: null, tytul: null, stan: 'gra', zabici: 0, smierci: 0, platformy: [], npc: [], scena: null };
  init10(); wczytajMody(); spawnRedan(M.start); wszyscyTowarzysze12(); ustawDruzyne(); stworzTowarzysza(); stworzTowarzysza2(); stworzNadine();
  const sc = M.scenaStart;
  if (sc && sc.sceny && sc.sceny.length) { scenyKolejno(sc.sceny, 0); return; }
  if (sc && sc.dialog && sc.dialog.length) {
    (sc.postacie || []).forEach(n => G.npc.push({ postac: n.postac, x: M.start + (n.x || -170), y: GROUND, face: (n.x || -170) < 0 ? 1 : -1, anim: {}, walk: 0, vx: 0 }));
    if (G.npc.length) G.p.face = Math.sign(G.npc[0].x - G.p.x) || 1;
    scena(sc.dialog, () => { G.p.face = 1; tytulStartu(); });
  } else tytulStartu();
}
// kilka scen po kolei (każda może mieć własne tło, np. brama miasta, komnata króla)
// gdy grasz innym bohaterem niż domyślny, jego miejsce w scenach zajmuje bohater domyślny (np. Redan zamiast Matroxa)
const skalaBohSceny = n => n.skala != null ? n.skala : (Object.values(BOHATEROWIE).find(B => B.postac === n.postac) || {}).skala;
function zamienPostac(n) { const D = BOHATEROWIE[M.bohaterDomyslny || 'redan']; if (n.towarzysz && D && D !== HB && n.postac === HB.postac) return Object.assign({}, n, { postac: D.postac }); return n; }
// płynne przejście (ściemnienie) między scenami z różnym tłem
function przejscie(fn, d = .9) { G.przej = { t: fn ? 0 : d / 2, d, fn, zrob: !fn }; if (fn) G.stan = 'przejscie'; }
const tytulStartu = () => M.nazwaEtapu ? tytul(M.nazwaEtapu, M.podtytulEtapu || M.nazwa, 3) : tytul(M.kampaniaNazwa || M.nazwa, M.kampaniaNazwa ? M.nazwa : '', 3);
function scenyKolejno(lista, i, juz) {
  const zmiana = i > 0 && (i >= lista.length ? !!lista[i - 1].tlo : (lista[i].tlo || null) !== (lista[i - 1].tlo || null) || !!lista[i].bezBohatera !== !!lista[i - 1].bezBohatera);
  if (zmiana && !juz) { przejscie(() => scenyKolejno(lista, i, true)); return; }
  if (i === 0) przejscie(null);
  if (i >= lista.length && lista.poKoncu) { G.ukryjBohatera = false; G.tloSceny = null; G.podlogaSceny = null; G.p.y = GROUND; G.npc = []; G.portal = null; lista.poKoncu(); return; }
  if (i >= lista.length) { G.ukryjBohatera = false; G.portal = null; G.tloSceny = null; G.podlogaSceny = null; G.p.y = GROUND; G.npc = []; G.p.face = 1; tytulStartu(); return; }
  const S = lista[i], BAZA = lista.baza != null ? lista.baza : M.start; if (S.przedmiot) G.przedmiot = { obraz: S.przedmiot.obraz, skala: S.przedmiot.skala || .12, on: S.przedmiot.odRazu ? 1 : 0, t: 0 }; else if (!lista.poKoncu) G.przedmiot = null; G.portal = S.portal ? { x: S.portal.ekranX != null ? G.camX + S.portal.ekranX : BAZA + (S.portal.x || 150), t: 0, poLinii: S.portal.poLinii || 0, kolor: S.portal.kolor, on: S.portal.otwarty ? 1 : 0 } : null; G.ukryjBohatera = !!S.bezBohatera; G.tloSceny = S.tlo || null; G.planszaSceny = !!S.plansza; if (S.tlo && G.boss && G.boss.stan === 'pokonany') G.platformy = []; G.podlogaSceny = S.tlo ? (S.podloga || 505) : null; G.p.y = G.podlogaSceny || GROUND; G.tloScenyZapas = S.tloZapas || null; if (S.tloZapas) obraz(S.tloZapas); G.npc = []; if (S.graczEkranX != null) G.p.x = G.camX + S.graczEkranX;
  (S.postacie || []).filter(n => (!n.gdy || n.gdy === M._wybor) && (!n.gracz || n.gracz === M.bohater) && (!n.bezGracza || ![].concat(n.bezGracza).includes(M.bohater))).map(zastepczaCH).map(n => n.postac === '@tow' ? (M.towarzysz ? Object.assign({}, n, { postac: BOHATEROWIE[M.towarzysz].postac, towarzysz: !!G.tow }) : null) : n).filter(Boolean).map(zamienPostac).forEach(n => { if (n.towarzysz && G.tow && G.tow.postac === n.postac) { G.tow.x = n.ekranX != null ? G.camX + n.ekranX : BAZA + (n.x != null ? n.x : 200); G.tow.face = n.patrzy || -1; return; } const x = n.ekranX != null ? G.camX + n.ekranX : BAZA + (n.x != null ? n.x : 200); G.npc.push({ klatka: n.anim, ukryty: !!n.ukryty, postac: n.postac, x, y: n.ekranY != null ? n.ekranY : (G.podlogaSceny || GROUND), face: n.patrzy || (x > G.p.x ? -1 : 1), anim: {}, walk: 0, vx: 0, sk: skalaBohSceny(n), bezCienia: !!n.bezCienia, zaslonaY: n.zaslonaY }); });
  G.p.face = G.npc.length ? Math.sign(G.npc[0].x - G.p.x) || 1 : 1;
  scena(S.dialog || [], () => S.wybor ? wyborDruzyny(S.wybor, () => scenyKolejno(lista, i + 1)) : scenyKolejno(lista, i + 1));
}
// Rozwój: bonusy z poziomu i talentów (liczone w menu, dane/rozwoj.js)
const MOD = () => (G && G.mod) || {};
const ZAS = () => { const Z = HB.zasob; return Z && Z.dusze && MOD().duszeMax ? Object.assign({}, Z, { max: Z.max + MOD().duszeMax }) : Z || null; };
function wczytajMody() { G.mod = window.ROZWOJ_API ? ROZWOJ_API.mody(M.bohater || 'redan') : { poziom: 1, zdrowieMn: 1, obrazeniaMn: 1 }; }
function maxZdrowie() { return Math.round(HB.zdrowie * (MOD().zdrowieMn || 1)); }
function spawnRedan(x) { const stary = G.p; G.p = { x, y: GROUND, vx: 0, vy: 0, w: 44, h: wzrost(HB.postac, HB.skala, .94), face: 1, onGround: true, hp: maxZdrowie(), max: maxZdrowie(), zas: ZAS() && ZAS().regen ? ZAS().max : (ZAS() && ZAS().start) || 0, niew: 0, trucBuff: 0, walkaT: 99, bastion: (MOD().bastion || 0) > 0 && !(stary && stary.bastionUzyty), bastionUzyty: !!(stary && stary.bastionUzyty), brakT: 0, cd: { Q: 0, W: 0, E: 0, R: 0, Shift: 0 }, akcja: null, kombo: 0, komboT: 0, iframes: 1, kbT: 0, flash: 0, walk: 0, dead: false, dieT: 0, anim: {}, zeskok: 0 }; }
/* ---------- towarzysz: walczy sam, nie ma życia, zadaje część obrażeń (BOHATEROWIE.x.towarzysz) ---------- */
function liczMocTowarzysza(w) { const R = typeof ROZWOJ !== 'undefined' ? ROZWOJ : {}, za = (R.zaPoziom || {}).obrazenia || .03, A = w.T.towarzysz || {}; w.mn = (1 + za * (w.poziom - 1)) * (A.mnoznik != null ? A.mnoznik : .25); }
function stworzTowarzysza() {
  G.tow = null; const id = M.towarzysz; if (!id || !BOHATEROWIE[id] || id === M.bohater || id === M._towSoj) return; const T = BOHATEROWIE[id], P = POSTACIE[T.postac]; if (!P) return;
  const w = { id, T, postac: T.postac, sk: T.skala || P.skala || .55, x: G.p.x - 80, y: GROUND, face: 1, stan: 'stoi', t: 0, walk: 0, cd: { atak: 0, rzut: 2, cien: 6, trucizna: 9, tarcza: 3, szarza: 5 }, buff: 0, noze: [], martwy: 0, akcja: null, alpha: 1,
    poziom: window.ROZWOJ_API ? ROZWOJ_API.poziom(id).poziom : 1 }; liczMocTowarzysza(w); G.tow = w;
}
function zadajTow(e, dmg, dir, o) { const w = G.tow; if (!e || e.dead) return; trafWroga(e, Math.max(1, dmg * w.mn), dir, Object.assign({ kb: 120 }, o || {})); if (w.buff > 0 && !(e.trucGracz && e.trucT > 0)) { e.trucT = (w.T.towarzysz.trucizna || {}).czasDot || 4; e.trucDps = ((w.T.towarzysz.trucizna || {}).obrazeniaNaSek || 8) * w.mn; e.trucGracz = 0; } }
function aktualizujTowarzysza(dt) {
  const w = G.tow; if (!w) return; const p = G.p, A = w.T.towarzysz || {}; w.t += dt; for (const k in w.cd) w.cd[k] -= dt; w.buff -= dt;
  for (const n of w.noze) { n.x += n.vx * dt; n.t += dt; for (const e of targets()) if (!n.hit && Math.abs(e.x - n.x) < (e.w || 40) * .6 + 8 && n.y > e.y - e.h && n.y < e.y + 5) { n.hit = 1; zadajTow(e, (A.rzut || {}).obrazenia || 12, Math.sign(n.vx), { kb: 60 }); } }
  w.noze = w.noze.filter(n => !n.hit && n.t < 1.1);
  if (G.stan !== 'gra') { w.akcja = null; return; }
  if (p.dead) { w.akcja = null; w.martwy += dt; if (w.martwy > .6 && w.stan !== 'smierc') { w.stan = 'smierc'; w.t = 0; } return; }
  if (w.akcja) { const a = w.akcja; a.t += dt;
    if (A.styl === 'wojownik' && a.n === 'atak') { if (!a.h1 && a.t > .2) { a.h1 = 1; trafTow(110, (A.atak || {}).obrazenia || 22); } if (a.t > .45) w.akcja = null; }
    else if (a.n === 'tarcza') { if (!a.h1 && a.t > .15) { a.h1 = 1; for (const e of targets()) if ((e.x - w.x) * w.face > -15 && Math.abs(e.x - w.x) < 100 && Math.abs(e.y - w.y) < 140) zadajTow(e, (A.tarcza || {}).obrazenia || 10, w.face, { kb: 300, stun: (A.tarcza || {}).ogluszenie || 1 }); } if (a.t > .45) w.akcja = null; }
    else if (a.n === 'szarza') { a.hit = a.hit || new Set(); w.x += w.face * 680 * dt; for (const e of targets()) if (!a.hit.has(e) && Math.abs(e.x - w.x) < 50 && Math.abs(e.y - w.y) < 140) { a.hit.add(e); zadajTow(e, (A.szarza || {}).obrazenia || 30, w.face, { kb: 380 }); } if (G.arena) w.x = clamp(w.x, G.arena[0] + 20, G.arena[1] - 20); if (a.t > .42) w.akcja = null; }
    else if (a.n === 'atak') { if (!a.h1 && a.t > .14) { a.h1 = 1; trafTow(85, (A.atak || {}).obrazenia || 14); } if (!a.h2 && a.t > .32) { a.h2 = 1; trafTow(90, (A.atak || {}).obrazenia || 14); } if (a.t > .5) w.akcja = null; }
    else if (a.n === 'rzut') { if (!a.rz && a.t > .18) { a.rz = 1; for (let i = 0; i < ((A.rzut || {}).ile || 2); i++) w.noze.push({ x: w.x + w.face * 30, y: w.y - 70 - i * 12, vx: w.face * 900, t: 0 }); graj(DZWIEKI_OGOLNE.zamach || null, 'swing'); } if (a.t > .45) w.akcja = null; }
    else if (a.n === 'trucizna') { if (a.t > .6) { w.buff = (A.trucizna || {}).czas || 6; w.akcja = null; } }
    else if (a.n === 'cien') { const e = a.cel; if (!a.dym) { a.dym = 1; dymV(w.x, w.y); } if (a.t < .35) { w.alpha = 1 - a.t / .35; } else if (!a.tp) { a.tp = 1; if (e && !e.dead) { const st = -(e.face || 1); w.x = e.x + st * 55; w.face = Math.sign(e.x - w.x) || 1; } dymV(w.x, w.y); }
      else { w.alpha = Math.min(1, (a.t - .35) / .12); if (!a.h && a.t > .5) { a.h = 1; if (e && !e.dead) { iksV(e); zadajTow(e, (A.cien || {}).obrazenia || 30, w.face, { kb: 200 }); } } if (a.t > .75) { w.alpha = 1; w.akcja = null; } } }
    return; }
  // wybór celu: najbliższy wróg niedaleko bohatera
  let cel = null, best = 1e9; for (const e of targets()) { const d = Math.abs(e.x - w.x); if (Math.abs(e.x - p.x) < 560 && d < best) { best = d; cel = e; } }
  const idz = (tx, v) => { const d = tx - w.x; if (Math.abs(d) > 10) { w.x += Math.sign(d) * Math.min(v * dt, Math.abs(d)); w.walk += dt * v / 34; w.stan = 'chod'; w.face = Math.sign(d); return true; } w.stan = 'stoi'; return false; };
  if (Math.abs(p.x - w.x) > 900) { w.x = p.x - p.face * 80; w.y = GROUND; }
  if (!cel) { if (!idz(p.x - p.face * 75, Math.abs(p.x - w.x) > 200 ? 300 : 230)) w.face = p.face; }
  else { w.face = Math.sign(cel.x - w.x) || w.face;
    if (A.styl === 'wojownik') {
      if (best < 110 && w.cd.tarcza <= 0) { w.akcja = { n: 'tarcza', t: 0 }; w.cd.tarcza = (A.tarcza || {}).odnowienie || 6; }
      else if (best > 160 && best < 420 && w.cd.szarza <= 0) { w.akcja = { n: 'szarza', t: 0 }; w.cd.szarza = (A.szarza || {}).odnowienie || 9; }
      else if (best > 90) idz(cel.x - Math.sign(cel.x - w.x) * 80, 230);
      else { w.stan = 'stoi'; if (w.cd.atak <= 0) { w.akcja = { n: 'atak', t: 0 }; w.cd.atak = (A.atak || {}).odnowienie || .7; } } }
    else if (w.cd.trucizna <= 0 && best < 400) { w.akcja = { n: 'trucizna', t: 0 }; w.cd.trucizna = (A.trucizna || {}).odnowienie || 16; }
    else if (w.cd.cien <= 0 && best < 450) { w.akcja = { n: 'cien', t: 0, cel }; w.cd.cien = (A.cien || {}).odnowienie || 9; }
    else if (best > 170 && w.cd.rzut <= 0) { w.akcja = { n: 'rzut', t: 0 }; w.cd.rzut = (A.rzut || {}).odnowienie || 4; }
    else if (best > 75) idz(cel.x - Math.sign(cel.x - w.x) * 65, 240);
    else { w.stan = 'stoi'; if (w.cd.atak <= 0) { w.akcja = { n: 'atak', t: 0 }; w.cd.atak = (A.atak || {}).odnowienie || .6; } } }
  if (G.arena) w.x = clamp(w.x, G.arena[0] + 20, G.arena[1] - 20);
}
function trafTow(zs, dmg) { const w = G.tow; for (const e of targets()) if ((e.x - w.x) * w.face > -15 && Math.abs(e.x - w.x) < zs + (e.w || 40) * .4 && Math.abs(e.y - w.y) < 140) zadajTow(e, dmg, w.face); }
function rysujTowarzysza(c, w) {
  const P = POSTACIE[w.postac], ile = n => [].concat(P.klatki[n] || []).length, a = w.akcja; let n = 'stoi', i = Math.floor(G.t * 2);
  if (w.stan === 'smierc') { n = 'smierc'; i = Math.min(2, Math.floor(w.t / .18)); }
  else if (w.kleczy && KLECZY[w.postac]) { n = KLECZY[w.postac][0]; i = 0; }
  else if (a) { if (a.n === 'atak' && !P.klatki.atak) { n = 'ciecie'; i = a.t < .18 ? 0 : a.t < .3 ? 1 : 2; } else if (a.n === 'tarcza') { n = 'tarcza'; i = a.t < .14 ? 0 : 1; } else if (a.n === 'szarza') { n = P.klatki.szarza ? 'szarza' : 'tarcza'; i = P.klatki.szarza ? 0 : 1; } else if (a.n === 'atak') { n = 'atak'; i = a.t < .14 ? 0 : a.t < .32 ? 1 : 2; } else if (a.n === 'rzut') { n = 'rzut'; i = a.t < .18 ? 0 : 1; } else if (a.n === 'trucizna') { n = 'trucizna'; i = Math.floor(a.t * 5) % 2; } else if (a.n === 'cien') { n = 'cien'; i = a.t < .35 ? 1 : 2; } }
  else if (w.stan === 'chod') { n = 'chod'; i = Math.floor(w.walk * 1.2); }
  if (!P.klatki[n]) n = 'stoi'; i = (n === 'chod' || n === 'stoi') ? Math.max(0, i) % Math.max(1, ile(n)) : Math.min(Math.max(0, i), ile(n) - 1);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(w.x, ((G.stan === 'scena' && G.podlogaSceny) || GROUND) + 3, 30, 6, 0, 0, 7); c.fill();
  const wy = (G.stan === 'scena' && G.podlogaSceny) || w.y; c.save(); c.globalAlpha *= w.alpha; rysujKlatke(c, w.postac, n, w.x, wy, w.face, w.sk, { i }); c.restore();
  if (w.buff > 0 && Math.random() < .5) G.parts.push({ x: w.x + w.face * rnd(10, 30), y: w.y - rnd(50, 80), vx: 0, vy: -30, life: .4, max: .4, col: '#7dff4a', size: 2.5, grav: 0 });
  const nz = P.pocisk && obraz(P.folder + '/' + P.pocisk); for (const k of w.noze) { if (nz) { c.save(); c.translate(k.x, k.y); c.scale(k.vx > 0 ? 1 : -1, 1); const s = .5; c.drawImage(nz, -nz.naturalWidth * s / 2, -nz.naturalHeight * s / 2, nz.naturalWidth * s, nz.naturalHeight * s); c.restore(); } else { c.fillStyle = '#ccc'; c.fillRect(k.x - 10, k.y - 2, 20, 4); } }
  if (G.stan === 'gra' || G.stan === 'scena') { c.font = '600 11px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillText(w.T.imie, w.x + 1, wy - wzrost(w.postac, w.sk, .95) - 5); c.fillStyle = '#cfe8ff'; c.fillText(w.T.imie, w.x, wy - wzrost(w.postac, w.sk, .95) - 6); c.textAlign = 'left'; }
}
// '@gracz' jako mówiący = bohater, którym grasz
const kto = l => { if (!l) return l; const zam = t => typeof t === 'string' ? t.replace(/\{gracz\}/g, HB.imie).replace(/\{tow\}/g, IMIE(M.towarzysz)).replace(/\{trzeci\}/g, IMIE(trzeciBohater())) : t, k = { '@gracz': HB.imie, '@tow': IMIE(M.towarzysz), '@trzeci': IMIE(trzeciBohater()) }[l[0]] || l[0]; return [k, zam(l[1])].concat(l.slice(2)); };
function scena(linie, poKoncu) { linie = (linie || []).filter(filtrLinii).map(kto); if (!linie.length) { G.stan = 'gra'; G.scena = null; if (poKoncu) poKoncu(); return; } G.stan = 'scena'; G.scena = { linie, i: 0, t: 0, poKoncu }; G.dlg = null; glos(linie[0]); }
function tytul(a, b, d) { G.tytul = { a, b, t: 0, d }; }
function mow(lines, delay = 0) { (lines || []).filter(filtrLinii).map(kto).forEach((l, i) => G.dq.push({ kto: l[0], txt: l[1], l, t: -(delay + i * .1), d: Math.max(3.2, l[1].length * .065) })); }
function text(x, y, s, col = '#fff', size = 16) { G.texts.push({ x, y, s, col, size, t: 0 }); }
function burst(x, y, n, col, spd = 200, life = .6, size = 3, grav = 400) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = rnd(.3, 1) * spd; G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - spd * .3, life, max: life, col, size: rnd(size * .6, size * 1.3), grav }); } }
function shake(n) { if (!OPT('wstrzas', true)) return; G.shake = Math.max(G.shake, n); }
function heal(n) { const p = G.p; const b = p.hp; p.hp = Math.min(p.max, p.hp + n); if (p.hp - b >= 3) text(p.x, p.y - 140, '+' + Math.round(p.hp - b), '#7dff8a', 15); }
function targets() { const a = G.enemies.filter(e => !e.dead && !e.pod); for (const b of (G.bossy || (G.boss ? [G.boss] : []))) if (!b.dead && b.stan === 'walka') a.push(b); return a; }
function spawnEnemy(type, x, arena) { const d = defWroga(type); if (!d) return; const e = { type, def: d, x, y: GROUND, vx: 0, vy: 0, hp: d.hp, max: d.hp, face: x > G.p.x ? -1 : 1, w: d.w, h: d.h, state: 'move', t: 0, cd: rnd(.3, 1), flash: 0, stun: 0, walk: Math.random() * 6, t2: Math.random() * 9, arena, in: false, inv: 0, anim: {} }; if (d.spec && d.spec.lot) e.y = GROUND - (d.spec.lot.wysokosc || 70); G.enemies.push(e); return e; }

/* ---------- bohater: poza ---------- */
const U = k => HB.umiejetnosci[k] || {};
function animujRedana(p, dt, t) {
  const cel = pozaBaza(), ruch = p.onGround && Math.abs(p.vx) > 20;
  cel.tulowDy = Math.sin(t * 2.4) * 3; cel.miecz = Math.sin(t * 2.4) * .03; cel.tarcza = Math.sin(t * 2.4 + 1) * .02;
  cel.pioro = Math.sin(t * 3) * .05 - clamp(Math.abs(p.vx) / 900, 0, .25);
  if (ruch) chod(cel, p.walk);
  if (!p.onGround) { cel.noga1 = .55; cel.noga2 = -.35; cel.noga1Dy = -14; cel.noga2Dy = -8; cel.miecz = p.vy < 0 ? .5 : .2; cel.pioro = p.vy < 0 ? .25 : -.2; }
  const a = p.akcja, szybkie = [];
  if (a) {
    const k = clamp(a.t / a.dur, 0, 1); szybkie.push('miecz', 'mieczDx', 'tarczaDx', 'lean', 'reka2');
    if (a.typ === 'kombo') {
      if (a.kombo === 0) { cel.miecz = k < .35 ? lerp(0, 2.4, easeOut(k / .35)) : lerp(2.4, -.35, easeOut((k - .35) / .4)); cel.lean = k < .35 ? .04 : -.1; }
      else if (a.kombo === 1) { cel.miecz = k < .3 ? lerp(0, -.6, k / .3) : lerp(-.6, 1.7, easeOut((k - .3) / .4)); cel.lean = -.08; }
      else { cel.miecz = k < .3 ? lerp(0, .9, k / .3) : .85; cel.mieczDx = k < .3 ? lerp(0, 30, k / .3) : lerp(-60, -20, (k - .3) / .7); cel.lean = k < .3 ? .06 : -.14; cel.noga1 = .35; cel.noga2 = -.3; }
    }
    if (a.typ === 'tarcza') { const pch = k < .3 ? k / .3 : 1 - (k - .3) / .7; cel.tarczaDx = -70 * pch; cel.tarcza = -.15 * pch; cel.reka2 = 1.2 * pch; cel.lean = -.12 * pch; cel.noga1 = .3 * pch; cel.noga2 = -.3 * pch; }
    if (a.typ === 'szarza') { cel.lean = -.2; cel.tarczaDx = -45; cel.miecz = -.4; const f = t * 22; cel.noga1 = Math.sin(f) * .6; cel.noga2 = -Math.sin(f) * .6; cel.pioro = -.35; }
    if (a.typ === 'wir') { const kat = a.t * Math.PI * 2 * 2.6; cel.miecz = .4 + kat; szybkie.push('*miecz'); cel.lean = Math.sin(kat) * .1; cel.tulow = Math.sin(kat) * .05; cel.tulowDy = 4; cel.noga1 = .4; cel.noga2 = -.4; cel.dy = 2; cel.tarczaDx = -18 * Math.cos(kat); cel.tarcza = -.1 * Math.sin(kat); cel.pioro = -.2 - Math.sin(kat) * .2; }
    if (a.typ === 'skok') { if (!a.lad) { cel.miecz = 2.5; cel.noga1 = .6; cel.noga2 = -.2; cel.pioro = .4; } else { const kk = clamp((a.t - a.lad) / .25, 0, 1); cel.miecz = lerp(2.5, -.45, easeOut(kk)); cel.lean = -.12; cel.sy = 1 - .08 * Math.sin(kk * Math.PI); } }
    if (a.typ === 'pocisk') { cel.miecz = k < .4 ? lerp(0, 2.2, k / .4) : lerp(2.2, .6, easeOut((k - .4) / .3)); cel.lean = k < .4 ? .06 : -.1; }
  }
  if (p.kbT > 0) { cel.lean = .16; cel.miecz = .3; }
  if (p.dead) { cel.lean = clamp(p.dieT * 2.2, 0, 1.45); cel.dy = 0; }
  dojdz(p.anim, cel, dt, szybkie);
}
function animujNpc(n, dt, t) { const cel = pozaBaza(); cel.tulowDy = Math.sin(t * 2.2) * 3; cel.pioro = Math.sin(t * 3) * .05; if (Math.abs(n.vx) > 10) chod(cel, n.walk); dojdz(n.anim, cel, dt); }
function animujWroga(e, dt) {
  const d = e.def, cel = pozaBaza(), k = e.state === 'strike' ? clamp(e.t / d.strike, 0, 1) : 0;
  cel.tulowDy = Math.sin(e.t2 * 2.4) * 3; cel.reka2 = Math.sin(e.t2 * 2.4) * .05;
  if (Math.abs(e.vx) > 8) chod(cel, e.walk, .38);
  if (e.state === 'wind') { if (d.ranged) { cel.reka2 = 1.2; cel.miecz = -.3; } else { cel.miecz = d.slam ? 2.6 : 2.1; cel.lean = .08; } cel.noga1 = .2; cel.noga2 = -.2; }
  if (e.state === 'strike') { if (d.ranged) { cel.reka2 = lerp(1.2, -.6, easeOut(k)); cel.lean = -.08; } else { cel.miecz = lerp(d.slam ? 2.6 : 2.1, -.4, easeOut(Math.min(1, k * 2))); cel.lean = -.12; if (d.slam) cel.sy = 1 - .05 * Math.sin(k * Math.PI); } }
  if (e.state === 'stun') { cel.lean = .18; cel.miecz = .4; }
  dojdz(e.anim, cel, dt, ['miecz', 'lean', 'reka2']);
}

/* ---------- bohater: umiejętności ---------- */
const CZAS = { kombo: [.42, .38, .4], tarcza: .45, szarza: .42, wir: 1.15, skok: 9, pocisk: .45, odlamek: .36 };
const kosztU = u => ZAS() && u.koszt ? Math.round(u.koszt * (MOD().berserker ? .8 : 1)) : 0;
function uzyj(k) {
  const p = G.p, u = U(k); if (blokS(k)) return; if (!u.typ || p.cd[k] > 0 || p.dead) return;
  if (p.wyp > 0) { if (p.brakT <= 0) { text(p.x, p.y - 150, 'Wypalony!', '#c8b8a8', 15); p.brakT = .8; } return; }
  if (M.cicho && k !== 'Shift') { if (p.brakT <= 0) { text(p.x, p.y - 150, 'Żadnych czarów — zdradzisz nas!', '#c8ffcf', 15); p.brakT = .9; } return; }
  if (p.cisza && k !== 'Q') { if (p.brakT <= 0) { text(p.x, p.y - 150, 'Pieczęć ciszy!', '#d6a8ff', 15); p.brakT = .8; } return; }
  if (p.akcja && !(u.typ === 'kombo' && p.akcja.typ === 'kombo' && p.akcja.t > p.akcja.dur * .6)) return;
  const koszt = p.przeg > 0 ? 0 : kosztU(u);
  if (koszt > 0 && p.zas < koszt) { if (p.brakT <= 0) { text(p.x, p.y - 150, 'Za mało: ' + ZAS().nazwa + '!', '#ff8a6a', 15); p.brakT = .8; p.brak = k; } return; }
  p.zas -= koszt;
  const f = p.face, akc = (dur, extra = {}) => { p.akcja = Object.assign({ k, u, typ: u.typ, t: 0, dur, hit: new Set() }, extra); };
  p.cd[k] = (u.odnowienie || 1) * Math.max(.3, 1 - (MOD().odnowienia || 0));
  if (uzyjH(u, p, f, akc)) { dodajZar(u.zar || 0); return; }
  if (uzyjS(u, p, f, akc)) return;
  switch (u.typ) {
    case 'kombo': p.kombo = p.komboT > 0 ? (p.kombo + 1) % 3 : 0; p.komboT = .8; akc(CZAS.kombo[p.kombo] / (1 + (MOD().zwinnosc || 0)), { kombo: p.kombo }); graj(u.dzwiek, 'swing'); break;
    case 'tarcza': akc(CZAS.tarcza); p.iframes = Math.max(p.iframes, .3); graj(u.dzwiek, 'swing'); break;
    case 'szarza': akc(CZAS.szarza); p.iframes = Math.max(p.iframes, .45); graj(u.dzwiek, 'dash'); break;
    case 'wir': akc(CZAS.wir, { tick: 0 }); break;   // dźwięk gra przy każdym obrocie
    case 'skok': akc(CZAS.skok, { lad: 0 }); p.vy = -820; p.vx = f * 260; p.onGround = false; p.iframes = Math.max(p.iframes, .6); graj(u.dzwiek, 'jump'); break;
    case 'pocisk': akc(CZAS.pocisk, { rzucil: false }); graj(u.dzwiek, null); break;
    case 'noze': akc(.4, { rzucil: false }); graj(u.dzwiek, 'swing'); break;
    case 'cien': { let cel = null, best = 1e9; for (const e of targets()) { const d = Math.abs(e.x - p.x) + ((e.x - p.x) * f < 0 ? 120 : 0); if (Math.abs(e.x - p.x) < (u.zasieg || 420) && Math.abs(e.y - p.y) < 160 && d < best) { best = d; cel = e; } }
      akc(.55, { cel, x0: p.x }); p.iframes = Math.max(p.iframes, .6); graj(u.dzwiek, 'dash'); dymV(p.x, p.y); break; }
    case 'odlamek': akc(CZAS.odlamek, { rzucil: false }); graj(u.dzwiek, 'swing'); break;
    case 'fala': { G.falaNr = (G.falaNr || 0) + 1; const ts = !!MOD().tsunami && G.falaNr % 3 === 0; akc(MOD().drugaFala ? .78 : .55, { ts }); graj(u.dzwiek, 'splash'); break; }
    case 'mgla': { akc(.6); const czas = u.czas || 4; G.mglyN.push({ x: p.x, r: u.promien || 135, t: 0, czas, leczy: p.max * (u.leczenie || .24) * (1 + (MOD().mglaLeczy || 0)) / czas, spow: u.spowolnienie || .5, acc: 0 }); if (MOD().skorupa) { p.skorupa = Math.round(p.max * .15); text(p.x, p.y - p.h - 30, 'Lodowa skorupa!', '#bfefff', 15); } graj(u.dzwiek, 'heal'); break; }
    case 'wiezienie': akc(.7, { wyb: false }); graj(u.dzwiek, 'charge'); break;
    case 'slizg': akc(Math.max(.2, (u.dystans || 300) / 900), { x0: p.x }); p.iframes = Math.max(p.iframes, .4); graj(u.dzwiek, 'dash'); break;
    case 'trucizna': akc(.5); p.trucBuff = (u.czas || 8); graj(u.dzwiek, null); burst(p.x, p.y - 70, 18, '#7dff4a', 160, .6, 3, -100); break;
    case 'znikniecie': akc(.4); p.niew = (u.czas || 3) + (MOD().znikniecieCzas || 0); p.zaskoczenie = true; if (MOD().znikniecieLeczy) heal(Math.round(p.max * MOD().znikniecieLeczy)); graj(u.dzwiek, null); dymV(p.x, p.y, 1.15);
      for (const e of G.enemies) if (!e.dead && (e.state === 'wind' || e.state === 'move')) { e.state = 'move'; e.cd = Math.max(e.cd, 1); } break;
  }
}
// trucizna (Zatrute ostrza bohatera)
function zatruj(e) { if (e.def && e.def.spec && (e.def.spec || {}).nietykalny) return; const R = HB.umiejetnosci && HB.umiejetnosci.R || {}, m = MOD(); e.trucT = (R.czasTrucizny || 4) + (m.truciznaCzas || 0); e.trucDps = (R.obrazeniaNaSek || 10) * (1 + (m.truciznaMn || 0)) * (m.obrazeniaMn || 1); e.trucGracz = 1; }
function aktualizujTrucizny(dt) {
  for (const e of targets()) if (e.trucT > 0) { e.trucT -= dt; e.trucTick = (e.trucTick || 0) - dt; if (Math.random() < dt * 10) G.parts.push({ x: e.x + rnd(-15, 15), y: e.y - rnd(20, e.h), vx: 0, vy: -40, life: .5, max: .5, col: '#7dff4a', size: 3, grav: 0 });
    if (e.trucTick <= 0) { e.trucTick = .5; const d = Math.max(1, Math.round((e.trucDps || 8) * .5)); e.hp -= d; if (OPT('liczby', true)) text(e.x + rnd(-8, 8), e.y - e.h - 4, d, '#7dff4a', 13);
      if (e.trucGracz && MOD().energiaZaTrucizne) dodajZasob(MOD().energiaZaTrucizne); if (e.isBoss) bossFaza(e); if (e.hp <= 0) { if (e.isBoss) e.hp = 1; else zabij(e); } } }
}
// Zew bestii (pole zewBestii w pliku misji): rośnie z postępem misji, przy bossie = 100%
function aktualizujZew(dt) { const Z = M.zewBestii; if (!Z || !G.p) { G.zew = 0; return; }
  const kon = M.boss.x - 320 - M.start, cel = G.bossStart ? 1 : clamp((G.maxX - M.start) / kon, 0, 1) * (Z.przedBossem || .8);
  G.zew = (G.zew || 0) + (cel - (G.zew || 0)) * Math.min(1, dt * 1.5); G.zewBicie = (G.zewBicie || 0) + dt * (1 + G.zew * 1.6);
  G.zewKom = G.zewKom || 0; const K = Z.komunikaty || []; if (G.zewKom < K.length && G.zew >= K[G.zewKom].od && G.stan === 'gra' && !G.dlg) { const k = K[G.zewKom++]; mow([[HB.imie, k.tekst]]); shake(6); } }
function rysujObserwatora(c) { const O = G.obserwator; if (!O || !G.arena) return; O.t += 1 / 60; const x = G.arena[1] - (O.odKrawedzi || 150), a = Math.min(O.alfa || .55, O.t * .4);
  c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x, GROUND - 80, 10, x, GROUND - 80, 220); g.addColorStop(0, 'rgba(150,220,255,.35)'); g.addColorStop(1, 'rgba(150,220,255,0)'); c.fillStyle = g; c.fillRect(x - 230, GROUND - 300, 460, 320);
  rysujKlatke(c, O.postac, O.anim || 'stoi', x, GROUND - (O.wyzej || 0), -1, O.skala || POSTACIE[O.postac].skala, { i: Math.floor(G.t * 1.5) }); c.restore(); }
// poziom trudny: wróg bity seriami co kilka ciosów wyrywa się z ogłuszenia (błysk) i od razu atakuje — wygląda, jakby otrząsnął się z ciosu
function kontraWroga(e, o) { if (!(M && M.trudny) || o.stun || e.dead) return false; const K = TRUDNY_WROG, p = G.p;
  e.seria = G.t - (e.ostCios || -9) < 1.1 ? (e.seria || 0) + 1 : 1; e.ostCios = G.t; if (!e.prog) e.prog = K.kontraPo[0] + Math.floor(Math.random() * (K.kontraPo[1] - K.kontraPo[0] + 1));
  if (e.seria < e.prog || e.def.wolf) return false; e.seria = 0; e.prog = 0; e.face = Math.sign(p.x - e.x) || e.face; e.vx = 0;
  if (Math.abs(p.x - e.x) > (e.def.range || 80) * 1.4 && !e.def.ranged) { e.state = 'move'; e.cd = 0; } else { e.state = 'wind'; e.t = (e.def.wind || .5) * .45; e.cd = 0; }
  e.flash = .25; burst(e.x, e.y - e.h * .6, 12, '#ffffff', 200, .35, 3); text(e.x, e.y - e.h - 22, 'Kontra!', '#ff9a7a', 14); return true; }
// poziom trudny: boss gubi kulę zdrowia za każde 15% straconego zdrowia (TRUDNY_BOSS.kulaCo)
function kulaTrudny(e) { if (!(M && M.trudny) || !e.isBoss || e.dead || !(e.max > 0)) return; const co = TRUDNY_BOSS.kulaCo || .15; if (e.prog12 == null || e.hp / e.max > e.prog12 + co + .01) e.prog12 = e.hp / e.max - co;
  while (e.hp > 0 && e.hp / e.max <= e.prog12) { e.prog12 -= co; G.drops.push({ x: e.x, y: Math.min(e.y, GROUND) - 60, vy: -320, vx: rnd(-90, 90), t: 0 }); } }
function trafWroga(e, dmg, dir, o = {}) { const r = zBossem(e, () => trafWroga0(e, dmg, dir, o)); kulaTrudny(e); return r; }
function trafWroga0(e, dmg, dir, o = {}) {
  if (e.dead || e.inv > 0 || e.pod) return;
  { const r11 = trafWroga11(e, dmg, dir, o); if (r11 === true) return; if (typeof r11 === 'number') dmg = r11; }
  { const r5 = trafWroga5(e, dmg, dir, o); if (r5 === true) return; if (typeof r5 === 'number') dmg = r5; }
  { const rC = trafWrogaCH(e, dmg, dir); if (typeof rC === 'number') dmg = rC; }
  { const rG = trafWrogaGL(e, dmg, dir); if (rG === 0) return; if (typeof rG === 'number') dmg = rG; }
  { const rU = trafWrogaUM(e, dmg); if (rU === 0) return; if (typeof rU === 'number') dmg = rU; }
  if (trafWroga7(e, dmg, dir, o)) return;
  if (e.bariera) { if (!(e.barTxt > G.t)) { e.barTxt = G.t + .8; text(e.x, e.y - e.h - 22, 'Bariera! Rozbij kotwice!', '#d6a8ff', 15); } burst(e.x + rnd(-30, 30), e.y - e.h * .5, 8, '#d6a8ff', 160, .4, 3); e.inv = .12; return; }
  if ((e.def.spec || {}).nietykalny) { if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + .9; text(e.x, e.y - e.h - 22, ((e.def.spec || {}).nietykalny.napis) || 'Tarcza ołtarza', '#ffb347', 15); } burst(e.x, e.y - e.h * .5, 8, '#ffb347', 160, .4, 3); e.inv = .15; return; }
  const gracz = !!o.u, m = MOD(), p = G.p;
  if (gracz) { dmg *= m.obrazeniaMn || 1; if (m.egzekutor && e.hp / e.max < .3) dmg *= 1 + m.egzekutor; if (m.krwawaFuria && ZAS() && p.zas >= ZAS().max * .8) dmg *= 1 + .05 * m.krwawaFuria; if (o.u.typ === 'kombo' && p.akcja && p.akcja.kombo === 2 && m.rozplatanie) dmg *= 1 + m.rozplatanie; if (m.zatruciBonus && e.trucT > 0) dmg *= 1 + m.zatruciBonus; if (m.cienMn && o.u.typ === 'cien') dmg *= 1 + m.cienMn; }
  if (gracz && G.zew && M.zewBestii) dmg *= 1 + G.zew * (M.zewBestii.obrazenia || .3);
  if (e.isBoss && e.sztandar && !e.sztandar.dead) { dmg *= 1 - ((e.sztandar.def.spec.sztandar || {}).redukcjaGenerala || .75); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 2.2; text(e.x, e.y - e.h - 44, 'Sztandar go chroni — zetnij sztandar!', '#d6a8ff', 15); } }
  else if (!e.isBoss && !(e.def.spec || {}).sztandar) { const sz = G.enemies.find(q => !q.dead && (q.def.spec || {}).sztandar && Math.abs(q.x - e.x) < (q.def.spec.sztandar.zasieg || 300)); if (sz) { dmg *= 1 - (sz.def.spec.sztandar.redukcja || .5); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 1.5; text(e.x, e.y - e.h - 22, 'Sztandar!', '#d6a8ff', 13); } } }
  if (e.isBoss && e.act && e.act.n === 'wyrywa') dmg *= (BOSS().ataki.wyrywa || {}).bonusObrazen || 1.6;
  if (o.u && o.u.typ === 'fala' && e.zamrozT > 0) { dmg *= 2 * (1 + (MOD().roztrzaskanie || 0)); roztrzaskaj(e, dmg); }
  let zUkrycia = false; if (gracz && p.niew > 0) { zUkrycia = true; dmg *= 2 + (m.zaskoczenie || 0); p.niew = 0; burst(p.x, p.y - 60, 14, '#222', 160, .5, 4, 0); if (m.zaskoczenie && !e.isBoss) o = Object.assign({}, o, { stun: 1.5 }); }
  dmg = Math.round(dmg * rnd(.9, 1.1)); const kryt = o.kryt || zUkrycia || Math.random() < .12 + (gracz ? m.kryt || 0 : 0); if (kryt) dmg = Math.round(dmg * 1.6);
  if (gracz && kryt && m.energiaZaKryt) dodajZasob(m.energiaZaKryt);
  if (gracz && p.trucBuff > 0) zatruj(e);
  if (gracz && ZAS() && o.u.typ === 'kombo' && p.akcja && !p.akcja.szal) { p.akcja.szal = true; dodajZasob(ZAS().zaTrafienie + (m.gniew || 0)); }   // Szał raz na zamach, nie za każdego wroga
  if (gracz) p.walkaT = 0;
  if (e.isBoss && G.enemies.some(k => !k.dead && (k.def.spec || {}).krysztal)) { dmg = Math.max(1, Math.round(dmg * (1 - ((BOSS().krysztaly || {}).redukcja || .85)))); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 1.2; text(e.x, e.y - e.h - 30, 'Chronią go kryształy!', '#ffb347', 15); } }
  { const S7 = e.def.spec || {};
    if (S7.zar && e.state !== 'rozgrzany' && e.state !== 'wybucha') { e.zar = (e.zar || 0) + 1; e.zarT = 0; }
    if (S7.toczenie && e.state === 'toczy') { dmg = Math.max(1, Math.round(dmg * .3)); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 1; text(e.x, e.y - e.h - 18, 'Odbija się!', '#c9b89a', 14); } }
    if (S7.toczenie && e.state === 'oszolom') { dmg = Math.round(dmg * (S7.toczenie.bonusObrazen || 2)); }
    if (S7.pancerz && e.state !== 'stun' && !(e.zamrozT > 0) && Math.sign(G.p.x - e.x) === e.face && G.p.onGround) { dmg = Math.max(1, Math.round(dmg * (1 - (e.mur ? 1 : (S7.pancerz.redukcja || .85))))); if (o.stun && S7.pancerz.ogluszalny) { e.state = 'stun'; e.t = 0; e.stun = o.stun; text(e.x, e.y - e.h - 36, 'Ogłuszony!', '#ffe27a', 15); } e.blokT = .45; if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + .9; text(e.x, e.y - e.h - 18, e.mur ? 'Mur tarcz! Rozdziel ich albo zajdź od tyłu' : (S7.pancerz.tekst || 'Pancerz! Zajdź od tyłu'), '#7fe0e0', 14); } burst(e.x + e.face * 25, e.y - e.h * .5, 6, '#bff', 180, .3, 2); if (gracz) graj(DZWIEKI_OGOLNE.blok, 'shield'); e.flash = .06; e.hp -= dmg; if (OPT('liczby', true)) text(e.x, e.y - e.h - 6, dmg, '#9cc', 13); if (e.hp <= 0) zabij(e); return; } }
  if (e.isBoss && BOSS().pancerzSkaly && !(e.oszolom > 0)) { dmg = Math.max(1, Math.round(dmg * (1 - BOSS().pancerzSkaly))); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 2.5; text(e.x, e.y - e.h - 30, 'Skała go chroni — zwab go w filar!', '#c9b89a', 15); } }
  if (e.isBoss && G.enemies.some(k => !k.dead && (k.def.spec || {}).odbicie) && e.hp > 0) { G.enemies.filter(k => !k.dead && (k.def.spec || {}).odbicie).forEach(k => { k.dead = true; burst(k.x, k.y - k.h / 2, 24, '#7fe0ff', 260, .5, 4); }); text(e.x, e.y - e.h - 30, 'Prawdziwy!', '#bff', 18); }
  if (e.isBoss && e.oslabiony > 0) { dmg = Math.round(dmg * ((BOSS().ataki.uderzenie || {}).bonusObrazen || 1.5)); }
  if (e.oslona > 0) { const ab = Math.min(e.oslona, dmg); e.oslona -= ab; dmg -= ab; burst(e.x, e.y - e.h * .5, 8, '#ffb347', 160, .4, 3); if (e.oslona <= 0) { e.oslona = 0; burst(e.x, e.y - e.h * .5, 22, '#d89a3a', 260, .6, 4); graj(DZWIEKI_OGOLNE.blok, 'shield'); } if (dmg <= 0) { e.flash = .08; if (OPT('liczby', true)) text(e.x, e.y - e.h - 8, 'osłona', '#ffb347', 14); return; } }
  trafV(e, dir, kryt, o); e.hp -= dmg; e.flash = .12; if (OPT('liczby', true)) text(e.x + rnd(-10, 10), e.y - e.h - 8, dmg + (kryt ? '!' : ''), kryt ? '#ffd34a' : '#fff', kryt ? 22 : 16);
  burst(e.x, e.y - e.h * .5, 7, e.def && e.def.wolf ? '#ddd' : '#c33', 170, .4, 3);
  if (gracz) trafH(e, dmg, o, m); trafS(e, dmg);
  if (o.u && o.u.chlod) dodajChlod(e, o.u.chlod); if (o.chlod) dodajChlod(e, o.chlod);
  if (o.u && o.u.typ === 'odlamek' && G.efV) dodV({ n: 'rozwiew', src: FXN('blok_peka.png'), x: e.x - dir * (e.w || 40) * .25, y: e.y - Math.min(66, e.h * .6), h: 46, f: dir, d: .24, un: 4, ro: .5, sxr: 0 });
  if (o.u && o.u.dzwiekTrafienia) graj(o.u.dzwiekTrafienia); else if (e.isBoss) graj(BOSS().dzwieki && BOSS().dzwieki.trafiony, 'hit'); else graj(e.def.snd.trafiony, 'hit');
  const bezStunu = bezStunuS(e) || (e.def.spec || {}).burza || (e.def.spec || {}).pikowanie || (e.def.spec || {}).kotwica || ['zar', 'rozgrzany', 'wybucha', 'zrywa', 'znika', 'pojawia', 'bicz', 'zamachS', 'rzutS', 'pochodniaS', 'rzut2S'].includes(e.state);
  if (!e.isBoss && !e.def.heavy && !bezStunu && !(e.zamrozT > 0) && e.state !== 'skokP') { if (!kontraWroga(e, o)) { e.state = 'stun'; e.t = 0; e.vx = dir * (o.kb || 220); e.stun = o.stun || 0; } }
  if (!e.isBoss && e.def.heavy && o.stun) { e.state = 'stun'; e.t = 0; e.stun = o.stun * .5; }
  if (e.isBoss) bossFaza(e);
  if (e.hp <= 0) zabij(e);
}
function dodajZasob(n) { const p = G.p, Z = ZAS(); if (!Z || !n) return; p.zas = clamp(p.zas + n, 0, Z.max); }
// PD za wroga (osłabione, jeśli bohater ma za wysoki poziom na tę misję)
function dajPD(ile, x, y) {
  if (!window.ROZWOJ_API || !ile || M.trudny) return; if (M.pdTez && M.pdTez !== M.bohater) ROZWOJ_API.dodajPD(M.pdTez, Math.round(ile * (M.mnoznikPD || 1)), M.poziom || 1); const w = ROZWOJ_API.dodajPD(M.bohater || 'redan', Math.round(ile * (M.mnoznikPD || 1)), M.poziom || 1);
  if (w.dodane > 0) text(x, y - 20, '+' + w.dodane + ' PD', '#c9a6ff', 13);
  const pdTow = () => { if (G.tow) { const Lb = w.poziom || ROZWOJ_API.poziom(M.bohater || 'redan').poziom, Lt = ROZWOJ_API.poziom(G.tow.id).poziom, mn = Lt > Lb ? 0 : Lt === Lb ? 1 : Lt <= Lb - 2 ? 1.5 : 1.2;
    if (mn > 0) { const wt = ROZWOJ_API.dodajPD(G.tow.id, Math.round(ile * (M.mnoznikPD || 1) * mn), M.poziom || 1); if (wt.awans) { G.tow.poziom = wt.poziom; liczMocTowarzysza(G.tow); text(G.tow.x, G.tow.y - 150, G.tow.T.imie + ': poziom ' + wt.poziom + '!', '#ffd34a', 15); } } } };
  pdTow(); zTow2(pdTow);
  if (M._towSoj && window.ROZWOJ_API) { const Lb = w.poziom || ROZWOJ_API.poziom(M.bohater || 'redan').poziom, Lt = ROZWOJ_API.poziom(M._towSoj).poziom, mn = Lt > Lb ? 0 : Lt === Lb ? 1 : Lt <= Lb - 2 ? 1.5 : 1.2; if (mn > 0) { const wt = ROZWOJ_API.dodajPD(M._towSoj, Math.round(ile * (M.mnoznikPD || 1) * mn), M.poziom || 1); if (wt.awans && G.nad) text(G.nad.x, GROUND - 150, IMIE(M._towSoj) + ': poziom ' + wt.poziom + '!', '#ffd34a', 15); } }
  if (w.awans) { const staryMax = G.p.max; wczytajMody(); G.p.max = maxZdrowie(); G.p.hp = G.p.max; tytul('Poziom ' + w.poziom + '!', 'Nowy punkt talentu — naciśnij ' + (window.KLAW ? KLAW.nazwa('talenty') : 'T'), 2.6); graj(DZWIEKI_OGOLNE.fazaUkonczona, 'phase'); burst(G.p.x, G.p.y - 60, 40, '#ffd34a', 300, 1, 4, -200); G.fx.push({ k: 'ring', x: G.p.x, y: G.p.y - 60, r: 10, R: 160, t: 0, d: .7, col: '255,211,74' }); }
}
function jajoBossa(e) { const J = BOSS().jajo; if (!J || e.jajoUzyte || e.faza < (J.odFazy || 1)) return false; e.jajoUzyte = 1; e.hp = Math.max(1, Math.round(e.max * (J.zdrowie || .1))); e.act = { n: 'jajo', t: 0 }; e.y = GROUND; e.vx = 0; e.naZiemi = 0; e.oslabiony = 0; e.inv = .5; e.poza = null;
  shake(14); G.fx.push({ k: 'flash', t: 0, d: .35, col: '255,170,80' }); burst(e.x, GROUND - 40, 50, '#8a7a6a', 320, .8, 5, 200); tytul(J.tytul || 'Jajo z popiołu', J.podtytul || 'Rozbij je, zanim feniks się odrodzi!', 2.2); mow(M.boss.dialogJajo); return true; }
function zabij(e) { if (!e.isBoss && trupWstanie7(e)) return; if (e.isBoss) { if (jajoBossa(e)) return; if (wskrzesRk(e)) return; e.hp = 1; e.y = GROUND; zBossem(e, () => bossPokonany(e)); return; } e.dead = true; cialoMur(e); poSmierciWroga(e); G.zabici++; graj(e.def.snd.smierc, 'smierc'); dajPD(e.def.xp, e.x, e.y - e.h); if (MOD().zadzaKrwi) heal(G.p.max * MOD().zadzaKrwi); if (e.def.klatki && ileKlatek(e.def.rig, 'smierc')) G.trupy.push({ rig: e.def.rig, x: e.x, y: e.def.rig === 'meduza' ? GROUND + 6 : e.y, face: e.face, sc: e.def.sc, t: 0 }); burst(e.x, e.y - e.h / 2, 18, '#aaa', 260, .8, 4); if (Math.random() < KULA().szansa) G.drops.push({ x: e.x, y: e.y - 20, vy: -260, vx: rnd(-60, 60), t: 0 }); }
function ogluszRedana(t) { const p = G.p; if (p.dead) return; p.ogl = Math.max(p.ogl || 0, t); p.akcja = null; text(p.x, p.y - 160, 'Ogłuszony!', '#ffd34a', 16); }
// bomba / garnek z prochem: leci łukiem i wybucha na ziemi (lont = ile sekund leży przed wybuchem)
function rzucBombe(sx, sy, tx, dmg, o = {}) { const g = 1500, T = clamp(Math.abs(tx - sx) / (o.predkosc || 480), .55, 1.15), vx = (tx - sx) / T, vy = (GROUND - 12 - sy - .5 * g * T * T) / T;
  proj('e', 'bomba', sx, sy, vx, vy, dmg, { g, r: 12, life: 12, lont: o.lont || 0, R: o.promien || 80, obraz: o.obraz || '', sc: o.sc || .5, dzw: o.dzwiek, ogien: o.ogien || null, lod: o.lod || null }); }
function wybuch(x, y, R, dmg, dzw) { G.fx.push({ k: 'wybuch', x, y, R, t: 0, d: .8 }); shake(9); graj(dzw || (typeof DZWIEKI_OGOLNE !== 'undefined' && DZWIEKI_OGOLNE.wybuch), 'boom');
  const p = G.p; if (Math.abs(p.x - x) < R && p.y > y - R * 1.4) ranRedan(dmg, x, { nieblok: 1 }); }
function ranRedan(dmg, srcX, o = {}) {
  const p = G.p; if (p.iframes > 0 || p.dead || G.stan !== 'gra') return false;
  if (p.akcja && p.akcja.typ === 'tarcza' && Math.sign(srcX - p.x) === p.face && !o.nieblok) { text(p.x, p.y - 130, 'Blok!', '#cfe8ff', 16); graj(HB.dzwieki.blok, 'shield'); return false; }
  if (MOD().unik && Math.random() < MOD().unik) { text(p.x, p.y - 130, 'Unik!', '#d8d0ff', 16); p.iframes = Math.max(p.iframes, .25); return false; }
  if (MOD().mglaPudlo && wMgle(srcX) && Math.random() < MOD().mglaPudlo) { text(p.x, p.y - 130, 'Pudło!', '#c8f0ff', 16); p.iframes = Math.max(p.iframes, .2); return false; }
  if (G.zew && M.zewBestii) dmg *= 1 + G.zew * (M.zewBestii.otrzymane || .3);
  dmg = Math.round(ranH(dmg) * Math.max(.2, 1 - (MOD().pancerz || 0)));
  if (p.skorupa > 0) { const ab = Math.min(p.skorupa, dmg); p.skorupa -= ab; dmg -= ab; burst(p.x, p.y - 60, 10, '#cfefff', 180, .4, 3);
    if (p.skorupa <= 0) { p.skorupa = 0; G.efN.push({ klatka: 'roztrzaskanie', x: p.x, y: p.y + 6, wys: p.h * 1.1, t: 0, d: .45 }); text(p.x, p.y - p.h - 26, 'Skorupa pęka!', '#bfefff', 16); for (const e of targets()) if (Math.abs(e.x - p.x) < 170) zamroz(e, 2 + (MOD().zamrozCzas || 0)); }
    if (dmg <= 0) { p.iframes = .35; return false; } }
  p.hp -= dmg; p.walkaT = 0; if (ZAS()) dodajZasob(ZAS().zaObrazenia + (MOD().odwet || 0));
  if (p.hp <= 0 && p.bastion) { p.hp = 1; p.bastion = false; p.bastionUzyty = true; p.iframes = 2; tytul('Ostatni bastion!', '', 1.4); burst(p.x, p.y - 70, 30, '#9cc8ff', 260, .8, 4, -150); } if (OPT('liczby', true)) text(p.x, p.y - 130, '-' + dmg, '#ff5a5a', 18);
  p.iframes = .75; p.flash = .3; if (!o.noKb) { p.vx = (p.x < srcX ? -1 : 1) * 280; p.vy = -260; p.onGround = false; p.kbT = .22; p.akcja = null; }
  shake(7);
  if (p.hp <= 0 && smiercH()) p.hp = Math.max(1, p.hp);
  if (p.hp <= 0) { p.hp = 0; p.dead = true; p.dieT = 0; graj(HB.dzwieki.smierc, 'die'); G.smierci++; } else graj(HB.dzwieki.obrazenia, 'hurt');
  return true;
}
function trafStrefa(hb, dmg, dir, o, set) { trafBanke(hb); trafKlatke(hb); for (const e of targets()) { if (set && set.has(e)) continue; if (rectHit(hb, box(e))) { set && set.add(e); trafWroga(e, dmg, dir, o); G.hitstop = .045; shake(3); } } }
function fizyka(p, dt) {
  const prevY = p.y, wLocie = !p.onGround; if (p === G.p && p.ciag) { p.x += p.ciag * dt; p.ciag = 0; if (G.arena) p.x = clamp(p.x, G.arena[0] + 10, G.arena[1] - 10); } p.x += p.vx * dt; p.y += p.vy * dt; p.zeskok -= dt; let stoi = false;
  if (p.vy >= 0 && p.zeskok <= 0) for (const pl of G.platformy) { if (p.x > pl.x - 8 && p.x < pl.x + pl.w + 8 && prevY <= pl.y + 2 && p.y >= pl.y) { p.y = pl.y; p.vy = 0; stoi = true; } }
  if (p.y >= GROUND) { p.y = GROUND; p.vy = 0; stoi = true; }
  if (!stoi && p.vy === 0 && p.y < GROUND) stoi = p.zeskok <= 0 && G.platformy.some(pl => Math.abs(p.y - pl.y) < 1 && p.x > pl.x - 8 && p.x < pl.x + pl.w + 8);
  if (stoi && wLocie && p === G.p && prevY < p.y - 1) { burst(p.x, p.y, 5, '#998', 100, .3, 2, 200); graj(HB.dzwieki.ladowanie, 'land'); }
  p.onGround = stoi;
}
function aktualizujRedana(dt) {
  const p = G.p;
  if (p.dead) { p.dieT += dt; if (p.dieT > 1.6 && G.stan === 'gra') { G.stan = 'smierc'; graj(DZWIEKI_OGOLNE.porazka, null); pokazPanel('smierc'); } return; }
  for (const k in p.cd) p.cd[k] = Math.max(0, p.cd[k] - dt);
  p.walkaT += dt; p.brakT -= dt; if (ZAS() && ZAS().regen) p.zas = Math.min(ZAS().max, p.zas + ZAS().regen * (1 + (MOD().energiaRegen || 0)) * (ZAS().regenKaluza && p.onGround && wKaluzy(p.x) ? ZAS().regenKaluza * (1 + (MOD().glebia || 0)) : 1) * dt); else if (ZAS() && !ZAS().dusze && !MOD().berserker && p.walkaT > (ZAS().opoznienie || 3)) p.zas = Math.max(0, p.zas - (ZAS().spadek || 6) * dt);
  if (p.niew > 0) { p.niew -= dt; if (p.niew <= 0) { p.niew = 0; burst(p.x, p.y - 60, 14, '#222', 160, .5, 4, 0); } } p.trucBuff -= dt;
  p.iframes -= dt; p.flash -= dt; p.komboT -= dt; if (p.ogl > 0) { p.ogl -= dt; p.akcja = null; }
  const dir = (held('right') ? 1 : 0) - (held('left') ? 1 : 0), a = p.akcja;
  if (a) {
    a.t += dt; const f = p.face, u = a.u, o = { u };
    if (a.typ === 'kombo') { const ok = a.kombo === 2 ? [.12, .3] : [.16, .3]; if (a.t >= ok[0] && a.t <= ok[1]) trafStrefa({ x: f > 0 ? p.x - 10 : p.x - 125, y: p.y - 175, w: 135, h: 175 }, u.obrazenia * (a.kombo === 2 ? 1.35 : 1), f, { u, kb: a.kombo === 2 ? 320 : 200 }, a.hit); }
    if (a.typ === 'tarcza') { if (a.t >= .1 && a.t <= .25) trafStrefa({ x: f > 0 ? p.x : p.x - 95, y: p.y - 130, w: 95, h: 130 }, u.obrazenia, f, { u, kb: 380, stun: (u.ogluszenie || 1.5) + (MOD().ogluszenie || 0) }, a.hit); if (a.t < .2) G.projs.forEach(q => { if (q.from === 'e' && q.kind === 'noz' && Math.abs(q.x - (p.x + f * 40)) < 50 && Math.abs(q.y - (p.y - 60)) < 70) { q.life = 0; burst(q.x, q.y, 8, '#cfe8ff', 150, .3, 2); graj(HB.dzwieki.blok, 'shield'); } }); }
    if (a.typ === 'szarza') { p.vx = f * 760; trafStrefa({ x: p.x - 40, y: p.y - 120, w: 80, h: 120 }, u.obrazenia, f, { u, kb: 420 }, a.hit); if (Math.random() < .8) G.parts.push({ x: p.x - f * 25, y: p.y - rnd(10, 100), vx: -f * 90, vy: 0, life: .3, max: .3, col: '#ffcf8a', size: 3, grav: 0 }); }
    if (a.typ === 'wir') { a.tick -= dt; if (a.tick <= 0) { a.tick = a.dur / ((u.uderzenia || 3) + (MOD().wir || 0)); a.hit = new Set(); trafStrefa({ x: p.x - 125, y: p.y - 150, w: 250, h: 150 }, u.obrazenia, 1, { u, kb: 160 }, a.hit); graj(u.dzwiek, 'swing'); } }
    if (a.typ === 'skok') { if (!a.lad && p.onGround && a.t > .15) { a.lad = a.t; shake(14); graj(u.dzwiekTrafienia, 'boom'); if (!stylV()) burst(p.x + f * 50, p.y, 34, '#d8c8a0', 320, .7, 4, 500); if (!stylV()) G.fx.push({ k: 'ring', x: p.x + f * 40, y: p.y - 4, r: 10, R: 170, t: 0, d: .4, col: '255,220,150', flat: 1 }); for (const e of targets()) { if (Math.abs(e.x - p.x) < 170 + e.w / 2 && Math.abs(e.y - p.y) < 160) trafWroga(e, u.obrazenia, Math.sign(e.x - p.x) || 1, { kb: 380, stun: 1 }); } } if (a.lad && a.t > a.lad + .35) a.t = a.dur; }
    if (a.typ === 'pocisk' && !a.rzucil && a.t >= a.dur * .45) { a.rzucil = true; proj('p', 'pocisk', p.x + f * 40, p.y - 75, f * (u.predkosc || 700), 0, u.obrazenia, { r: 10, u, obraz: u.obrazPocisku }); }
    if (a.typ === 'noze' && !a.rzucil && a.t >= .15) { a.rzucil = true; const n = (u.ile || 3) + (MOD().noze || 0), PP = POSTACIE[HB.postac];
      for (let i = 0; i < n; i++) { const ang = (i - (n - 1) / 2) * .09; proj('p', 'nozG', p.x + f * 30, p.y - 75, f * (u.predkosc || 900) * Math.cos(ang), (u.predkosc || 900) * Math.sin(ang), u.obrazenia, { r: 9, u, obraz: PP && PP.pocisk ? PP.folder + '/' + PP.pocisk : '', sc: PP && PP.pociskSk || .55, life: 1.2, przebija: !!MOD().przebijanie }); } }
    if (a.typ === 'odlamek' && !a.rzucil && a.t >= .16) { a.rzucil = true; proj('p', 'odlamekN', p.x + f * 34, p.y - 62, f * (u.predkosc || 820), 0, u.obrazenia, { r: 11, u, obraz: FXN('odlamek1.png'), sc: .36, life: 1.3 }); }
    if (a.typ === 'fala') { const Sf = 1 + (MOD().falaMn || 0), zs = (u.zasieg || 240) * (a.ts ? 2 : 1), dmg = u.obrazenia * Sf * (a.ts ? 2 : 1), hbF = { x: f > 0 ? p.x - 10 : p.x - zs, y: p.y - 170, w: zs + 10, h: 170 };
      if (!a.h1 && a.t >= .2) { a.h1 = 1; shake(a.ts ? 12 : 5); G.faleN.push({ x: p.x + f * 30, dir: f, t: 0, d: a.ts ? 1 : .6, zs, ts: a.ts }); trafStrefa(hbF, dmg, f, { u, kb: (u.odrzut || 430) * (a.ts ? 1.4 : 1) }, a.hit);
        const Kf = u.kaluza || {}, mk = 1 + (MOD().kaluzaMn || 0); G.kaluzeN.push({ x: p.x + f * zs * .5, szer: (Kf.szer || 95) * mk * (a.ts ? 1.6 : 1), t: 0, czas: (Kf.czas || 6) * mk }); if (a.ts) tytul('Tsunami!', '', 1); }
      if (MOD().drugaFala && !a.h2 && a.t >= .55) { a.h2 = 1; a.hit = new Set(); G.faleN.push({ x: p.x + f * (zs + 20), dir: -f, t: 0, d: .5, zs: zs * .8 }); trafStrefa(hbF, dmg * MOD().drugaFala, -f, { u, kb: 160 }, a.hit); } }
    if (a.typ === 'wiezienie' && !a.wyb && a.t >= .32) { a.wyb = true; const Rw = (u.promien || 230) * (1 + (MOD().wiezienieZasieg || 0)); shake(10); G.fx.push({ k: 'flash', t: 0, d: .3, col: '200,240,255' }); G.efN.push({ klatka: 'mroz', x: p.x, y: p.y + 14, wys: Rw * 1.12, t: 0, d: .7 });
      for (const e of targets()) if (Math.abs(e.x - p.x) < Rw + (e.w || 40) * .5 && Math.abs(e.y - p.y) < 220) { trafWroga(e, u.obrazenia, Math.sign(e.x - p.x) || 1, { u, kb: 40 }); zamroz(e, (u.czasZamrozenia || 3) + (MOD().zamrozCzas || 0)); } }
    if (a.typ === 'slizg') { p.vx = f * 900; if (Math.random() < .8) G.parts.push({ x: p.x - f * 20, y: p.y - rnd(0, 20), vx: -f * 80, vy: rnd(-40, 0), life: .4, max: .4, col: '#dff6ff', size: 3, grav: 0 });
      for (const e of targets()) if (!a.hit.has(e) && Math.abs(e.x - p.x) < 50 + (e.w || 40) * .5 && Math.abs(e.y - p.y) < 140) { a.hit.add(e); trafWroga(e, u.obrazenia, f, { u, kb: 260, stun: .6 }); }
      if (a.t >= a.dur && !a.koniec) { a.koniec = 1; const x1 = Math.min(a.x0, p.x), x2 = Math.max(a.x0, p.x); G.lodyN.push({ x1, x2, t: 0, czas: (u.slad || {}).czas || 4 }); if (MOD().para) G.paraN.push({ x: (x1 + x2) / 2, r: Math.max(80, (x2 - x1) * .5), t: 0, czas: MOD().para }); } }
    aktH(a, p, f, u); aktS(a, p, f, u); aktV(a, p, f, u);
    if (a.typ === 'cien') { const e = a.cel;
      if (!a.tp && a.t >= .2) { a.tp = 1; if (e && !e.dead) { const st = -(e.face || 1); p.x = e.x + st * 58; p.face = Math.sign(e.x - p.x) || 1; } else p.x += f * 200; p.vx = 0;
        if (MOD().cienTruje) for (const q of targets()) if (Math.abs(q.x - p.x) < 170) zatruj(q); dymV(p.x, p.y, .85, 1); }
      if (a.tp && !a.h && a.t >= .3) { a.h = 1; if (e && !e.dead) { iksV(e); trafWroga(e, u.obrazenia, p.face, { u, kb: 260, kryt: 1 }); } } }
    if (a.t >= a.dur) p.akcja = null;
  }
  const melee = p.akcja && ['kombo', 'tarcza', 'pocisk', 'odlamek', 'fala', 'mgla', 'wiezienie', 'ognisty', 'sciana', 'wybuch', 'meteory', 'widmo', 'totemS', 'lalka', 'przodkowie'].includes(p.akcja.typ);
  if (p.kbT > 0) { p.kbT -= dt; p.vx *= Math.pow(.02, dt); }
  else if (!(p.akcja && (p.akcja.typ === 'szarza' || p.akcja.typ === 'skok' || p.akcja.typ === 'slizg' || p.akcja.typ === 'dusza'))) { p.vx = dir * HB.szybkosc * (MOD().krwawaFuria && ZAS() && p.zas >= ZAS().max * .8 ? 1 + .08 * MOD().krwawaFuria : 1) * (melee && p.onGround ? .3 : 1) * (p.akcja && p.akcja.typ === 'wir' ? .75 : 1) * spowolnienieGracza(p); if (dir) p.face = dir; }   // szybki obrót także w trakcie ataku (np. trzymane Q)
  if (p.siec) { p.vx = 0; }
  if (tap('jump') && p.onGround && !p.siec && !(p.akcja && (p.akcja.typ === 'szarza' || p.akcja.typ === 'slizg'))) { p.vy = -HB.skok; p.onGround = false; graj(HB.dzwieki.skok, 'jump'); burst(p.x, p.y, 6, '#bba', 120, .35, 2, 300); }
  if (tap('down') && p.onGround && p.y < GROUND - 1) { p.zeskok = .25; p.onGround = false; p.vy = 60; }
  p.cisza = G.pieczecie.some(s => !s.gas && Math.abs(p.x - s.x) < s.r && p.y > GROUND - 90);
  if (p.siec) { p.siec.t -= dt; KLAWISZE.forEach(k => { if (tap(k)) { p.siec.ciosy--; burst(p.x, p.y - 60, 10, '#a08a60', 200, .4, 3); graj(DZWIEKI_OGOLNE.zamach || null, 'swing'); } });
    if (p.siec.ciosy <= 0 || p.siec.t <= 0) { G.efN.push({ klatka: 'siec_rozcieta', rek: 1, x: p.x, y: p.y + 8, wys: p.h * 1.25, t: 0, d: .5 }); text(p.x, p.y - p.h - 22, p.siec.ciosy <= 0 ? 'Sieć przecięta!' : 'Wyplątany!', '#e8d8a8', 15); p.siec = null; p.siecOdp = G.t + 3; } }
  else KLAWISZE.forEach(k => { if (tap(k) || ((U(k).typ === 'kombo' || U(k).typ === 'odlamek' || U(k).typ === 'ognisty' || U(k).typ === 'widmo') && held(k))) uzyj(k); });
  if (!p.onGround) p.vy += 2100 * dt * (p.akcja && p.akcja.typ === 'skok' && p.vy > 0 ? 1.6 : 1);
  fizyka(p, dt);
  const lo = G.arena ? G.arena[0] + 25 : Math.max(40, G.camX + 10), hi = G.arena ? G.arena[1] - 25 : M.boss.x + W / 2 - 30; p.x = clamp(p.x, lo, hi);
  G.maxX = Math.max(G.maxX, p.x);
  if (p.onGround && Math.abs(p.vx) > 10) p.walk += dt * Math.abs(p.vx) / 34;
  if (p.onGround && Math.abs(p.vx) > 40 && HB.dzwieki && HB.dzwieki.kroki) { const kr = Math.floor(p.walk * (HB.dzwieki.krokiTempo || .6)); if (kr !== p.krokI) { p.krokI = kr; graj(HB.dzwieki.kroki); } }   // kroki (dźwięki.kroki w bohaterowie.js)
  for (const d of G.drops) if (!d.got && d.t > .35 && Math.abs(d.x - p.x) < 44 && Math.abs(d.y - (p.y - 40)) < 70) { d.got = 1; heal(p.max * KULA().leczy); graj(DZWIEKI_OGOLNE.leczenie, 'heal'); burst(d.x, d.y, 22, '#ff6a50', 220, .7, 3, -150); burst(d.x, d.y, 12, '#ffe08a', 160, .8, 2, -200); G.fx.push({ k: 'ring', x: p.x, y: p.y - 60, r: 10, R: 90, t: 0, d: .45, col: '255,120,90' }); }
}

/* ---------- AI wrogów ---------- */
function proj(from, kind, x, y, vx, vy, dmg, o = {}) { G.projs.push(Object.assign({ from, kind, x, y, vx, vy, dmg, r: 7, g: 0, life: 3, t: 0, hitSet: new Set() }, o)); }
function aktualizujWroga(e, dt) {
  const d = e.def, p = G.p; e.t += dt; e.t2 += dt; e.cd -= dt; e.flash -= dt;
  if (e.doping > 0) e.doping -= dt; if (e.chlodT > 0) { e.chlodT -= dt; if (e.chlodT <= 0) e.chlod = 0; }
  if (e.zamrozT > 0) { e.zamrozT -= dt; e.vx = 0; if (e.zamrozT <= 0) burst(e.x, e.y - e.h * .5, 16, '#cfefff', 180, .4, 3); return; }
  if (wParze(e.x) && (e.state === 'wind' || e.state === 'move')) { e.cd = Math.max(e.cd, .4); if (e.state === 'wind') e.state = 'move'; }
  if (e.arena && G.arena && !e.in && e.state !== 'stun' && !d.spec.duchS) { const cx = (G.arena[0] + G.arena[1]) / 2; e.face = Math.sign(cx - e.x) || 1; e.vx = e.face * Math.max(d.spd, 90); e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; if (e.x > G.arena[0] + 30 && e.x < G.arena[1] - 30) e.in = true; if (!d.wolf) animujWroga(e, dt); return; }
  if (specjalWroga(e, dt)) return;
  const dx = p.x - e.x, adx = Math.abs(dx);
  switch (e.state) {
    case 'move': { if (p.niew > 0) { e.vx *= Math.pow(.05, dt); if (Math.random() < dt * .8) e.face = -e.face; break; } e.face = Math.sign(dx) || e.face; let mv = 0; if (d.ranged) { if (d.wrecz && adx < d.wrecz.zasieg * 1.6) mv = adx > d.wrecz.zasieg * .8 ? e.face : 0; else if (adx < d.keep - 70) mv = -e.face; else if (adx > d.keep + 60) mv = e.face; } else if (adx > d.range * .75) mv = e.face; e.vx = mv * d.spd; if (!p.dead && adx < d.range && e.cd <= 0 && Math.abs(p.y - e.y) < 220) { e.state = 'wind'; e.t = 0; e.tryb = d.wrecz && adx < d.wrecz.zasieg + 15 ? 'wrecz' : 'rzut'; } if (d.przyzywa) e.wcd = (e.wcd || 0) - dt; if (d.wycie && e.state === 'move' && !e.wyl && adx < 520 && !(e.wcd > 0)) { e.wyl = true; if (d.przyzywa) e.wcd = 9; if (Math.random() < d.wycie) { e.state = 'wycie'; e.t = 0; e.vx = 0; graj(d.snd.wycie, 'roar'); } else if (d.przyzywa) { e.wyl = false; e.wcd = 4; } } break; }
    case 'wycie': e.vx = 0; if (d.przyzywa && !e.wezwal && e.t > .5) { e.wezwal = true; const zyw = G.enemies.filter(q => !q.dead).length; for (let i = 0; i < (d.przyzywa.ile || 1) && zyw + i < (d.przyzywa.limit || 7); i++) { const str = Math.random() < .5 ? -1 : 1, x = G.arena ? (str < 0 ? G.arena[0] - 40 : G.arena[1] + 40) : G.p.x + str * 560; spawnEnemy(d.przyzywa.wrog || 'wolf', x, !!e.arena); } }
      if (e.t >= 1.1) { e.state = 'move'; e.cd = Math.max(e.cd, .2); e.wezwal = false; if (d.przyzywa) e.wyl = false; } break;
    case 'wind': e.vx = 0; if (e.t >= d.wind) { e.state = 'strike'; e.t = 0; e.hitDone = false; graj(d.snd.atak, d.ranged ? 'noz' : d.slam ? null : 'swing'); if (d.lunge) e.vx = e.face * d.lunge;
      if (d.ranged && d.lob && e.tryb !== 'wrecz') { const PP = POSTACIE[d.rig]; rzucBombe(e.x + e.face * 25, e.y - e.h * .8, p.x + rnd(-25, 25), d.dmg, { promien: d.R, obraz: PP && PP.pocisk ? PP.folder + '/' + PP.pocisk : '', sc: d.sc * .55 * ((PP && PP.skalaPocisku) || 1), dzwiek: d.snd.wybuch, lod: (d.spec || {}).lod }); }
      else if (d.ranged && e.tryb !== 'wrecz') { const sx = e.x + e.face * 30, sy = e.y - 80, ang = Math.atan2(p.y - 60 - sy, p.x - sx); const PP = POSTACIE[d.rig]; proj('e', 'noz', sx, sy, Math.cos(ang) * d.pspd, Math.sin(ang) * d.pspd, d.dmg, { r: 6, obraz: PP && PP.pocisk ? PP.folder + '/' + PP.pocisk : '', sc: d.sc * ((PP && PP.skalaObrazkow) || 1) }); }
      if (d.slam) { const sx = e.x + e.face * 70; if (d.rig === 'rozpruwacz' || d.rig === 'niedzwiedz' || d.rig === 'zywiolak') { pekniecieV(sx, 125); for (const s of [1, -1]) kurzV(sx, GROUND, 7, s * 2); } else G.fx.push({ k: 'ring', x: sx, y: GROUND - 4, r: 10, R: 120, t: 0, d: .35, col: '200,170,120', flat: 1 }); burst(sx, GROUND, 20, '#a98', 260, .6, 4, 500); shake(9); if (!d.snd.atak) ZAST.boom(); if (Math.abs(p.x - sx) < 120 && p.y > GROUND - 60) ranRedan(d.dmg, sx); } } break;
    case 'strike': if (d.lunge) { e.vx *= Math.pow(.05, dt); if (!e.hitDone && rectHit(box(e), box(p))) { e.hitDone = true; ranRedan(d.dmg, e.x); } } else if ((!d.ranged || e.tryb === 'wrecz') && !d.slam && !e.hitDone && e.t > d.strike * .3) { const zs = e.tryb === 'wrecz' ? d.wrecz.zasieg : d.range, hb = { x: e.face > 0 ? e.x : e.x - zs, y: e.y - e.h, w: zs, h: e.h }; if (rectHit(hb, box(p))) { e.hitDone = true; ranRedan(e.tryb === 'wrecz' ? d.wrecz.obrazenia : d.dmg, e.x); } } if (e.t >= d.strike) { e.state = 'rec'; e.t = 0; } break;
    case 'rec': e.vx *= Math.pow(.01, dt); if (e.t >= d.rec) { e.state = 'move'; e.cd = d.cd * rnd(.8, 1.3); } break;
    case 'stun': e.vx *= Math.pow(.02, dt); if (e.t >= .28 + (e.stun || 0)) { e.state = 'move'; e.cd = Math.max(e.cd, .3); } break;
  }
  e.x += e.vx * dt; e.vy += 2000 * dt; e.y += e.vy * dt; if (e.y >= GROUND) { e.y = GROUND; e.vy = 0; }
  if (e.in && G.arena) e.x = clamp(e.x, G.arena[0] + 15, G.arena[1] - 15);
  if (Math.abs(e.vx) > 5) e.walk += dt * Math.abs(e.vx) / (d.wolf ? 22 : 30);
  for (const o of G.enemies) if (o !== e && !o.dead && Math.abs(o.x - e.x) < 30) e.x += (e.x < o.x ? -1 : 1) * 40 * dt;
  if (!d.wolf) animujWroga(e, dt);
}

/* ---------- zachowania specjalne wrogów (pole `specjalne` w dane/wrogowie.js) ---------- */
// kopanie: zakopuje się, sunie pod ziemią jako kopiec i wyskakuje pod bohaterem
// oslona: rzuca kamienną osłonę na najbliższego sojusznika · zlodziej: kradnie kule zdrowia
// rozpad: po śmierci rozpada się na mniejsze stwory · krysztal: nieruchomy kryształ osłaniający bossa
// obiekty walk z awatarami: filary, toczące się głazy, przypływ, bańki
function aktualizujZywioly(dt, p) {
  for (const f of (G.filary || [])) { f.t += dt; if (f.peka) f.pekaT += dt; } if (G.filary) G.filary = G.filary.filter(f => !f.peka || f.pekaT < 2.2);
  for (const g of (G.glazy || [])) { g.t += dt; if (g.y < GROUND - 26) { g.vy += 1400 * dt; g.y += g.vy * dt; g.x += g.dir * g.v * .5 * dt; if (g.y >= GROUND - 26) { g.y = GROUND - 26; shake(6); burst(g.x, GROUND, 14, '#8a7258', 220, .5, 4, 500); } }
    else { g.x += g.dir * g.v * dt; g.rot += g.dir * dt * 8; if (Math.random() < dt * 20) G.parts.push({ x: g.x - g.dir * 20, y: GROUND - 3, vx: -g.dir * 60, vy: rnd(-60, -20), life: .3, max: .3, col: '#7a6650', size: 3, grav: 500 }); }
    if (!g.traf && Math.abs(p.x - g.x) < 42 && p.y > GROUND - 70 && !p.dead) { g.traf = 1; ranRedan(g.dmg, g.x - g.dir * 30); }
    const kr = G.arena ? g.x < G.arena[0] + 20 || g.x > G.arena[1] - 20 : g.t > 5; if (kr) { g.koniec = 1; burst(g.x, GROUND - 26, 26, '#8a7258', 300, .6, 5, 500); } }
  if (G.glazy) G.glazy = G.glazy.filter(g => !g.koniec);
  const P = G.przyplyw; if (P) { P.t += dt; if (P.t > P.war) { P.tick -= dt; if (P.tick <= 0 && strefaPrzyplywu(p.x) && p.onGround && p.y > GROUND - 8 && !p.dead) { P.tick = P.co; ranRedan(P.dmg, p.x - P.strona * 40, { nieblok: 1 }); } if (Math.random() < dt * 30) G.parts.push({ x: P.strona < 0 ? rnd(G.arena ? G.arena[0] : P.mid - 480, P.mid) : rnd(P.mid, G.arena ? G.arena[1] : P.mid + 480), y: GROUND - rnd(0, 50), vx: 0, vy: -rnd(30, 80), life: .5, max: .5, col: '#bfefff', size: 2, grav: 0 }); }
    if (P.t > P.war + P.czas) G.przyplyw = null; }
  for (const q of (G.banki || [])) { q.t += dt; const dx = p.x - q.x, dy = (p.y - 60) - q.y, d = Math.hypot(dx, dy) || 1; q.vx += dx / d * 140 * dt; q.vy += dy / d * 140 * dt; const v = Math.hypot(q.vx, q.vy); if (v > 190) { q.vx *= 190 / v; q.vy *= 190 / v; } q.x += q.vx * dt; q.y += q.vy * dt + Math.sin(q.t * 6) * .4;
    if (d < 34 && !p.dead) { q.peka = 1; ranRedan(q.dmg, q.x); } else if (q.t > 4.5) q.peka = 1; if (q.peka) { burst(q.x, q.y, 6, '#cff', 200, .4, 3); rozpryskV(q.x, q.y + 26, 58 * q.sk, .32); } }
  if (G.banki) G.banki = G.banki.filter(q => !q.peka);
  aktualizujZywioly8(dt, p);
  aktualizujZywioly9(dt, p);
}
function strefaPrzyplywu(x) { const P = G.przyplyw; if (!P) return false; return P.strona < 0 ? x < P.mid : x >= P.mid; }
function trafBanke(hb) { for (const q of (G.banki || [])) if (!q.peka && rectHit(hb, { x: q.x - 18, y: q.y - 18, w: 36, h: 36 })) q.peka = 1; }
// tafla wody przypływu (arkusz autora): powtarzany pas, dwie warstwy płyną w różnym tempie
function zakresFali(P) { const L = G.arena ? G.arena[0] : P.mid - 480, R = G.arena ? G.arena[1] : P.mid + 480; return P.strona < 0 ? [L, P.mid] : [P.mid, R]; }
function wysFali(P) { return clamp(Math.min((P.t - P.war) / .4, (P.war + P.czas - P.t) / .5), 0, 1); }
function tafla(c, x0, x1, h, alfa, v, sk = 1) { const im = obraz('assets/postacie/rekwizyty2/tafla.png'); if (!im || !im.naturalWidth || h < 2) return; const s = .36 * sk, w = im.naturalWidth * s, H = im.naturalHeight * s, off = (((G.t * v) % w) + w) % w, y = GROUND + 12 - h + Math.sin(G.t * 2.4 + v) * 3;
  c.save(); c.globalAlpha *= alfa; c.beginPath(); c.rect(x0, 0, x1 - x0, GROUND + 12); c.clip(); for (let x = x0 - off; x < x1; x += w) c.drawImage(im, x, y - 16 * s, w + .6, Math.max(H, h + 22)); c.restore(); }
function rysujZywioly(c) {
  for (const f of (G.filary || [])) { const k = easeOut(Math.min(1, f.t / .4)), H = 206; if (f.peka) { const q = f.pekaT; rysujDoWys(c, 'rekwizyty', 'rumosz', 0, f.x, GROUND + 10, 66 * Math.min(1, .5 + q * 2), 1, clamp(Math.min(q / .15, (2.2 - q) / .7), 0, 1)); if (q < .55) rysujDoWys(c, 'rekwizyty', 'filar_peka', 0, f.x, GROUND + 10, H * (1 + q * .12), 1, clamp((.55 - q) / .3, 0, 1)); }
    else { const dr = k < 1 ? Math.sin(G.t * 70) * 2 : 0; glow(c, f.x, GROUND - 90, 90, 'rgba(255,160,50,.14)'); c.save(); c.beginPath(); c.rect(f.x - 120, 0, 240, GROUND + 12); c.clip(); rysujDoWys(c, 'rekwizyty', 'filar', 0, f.x + dr, GROUND + 10 + H * (1 - k), H, 1, 1); c.restore(); } }
  for (const g of (G.glazy || [])) { c.save(); c.translate(g.x, g.y - 4); c.rotate(g.rot); rysujDoWys(c, 'rekwizyty', 'glaz', 0, 0, 34, 68, 1, 1); c.restore(); }
  const P = G.przyplyw; if (P) { const [x0, x1] = zakresFali(P), d = P.strona < 0 ? 1 : -1;
    if (P.t < P.war) { const k = P.t / P.war, pul = .5 + .5 * Math.sin(G.t * 16); c.fillStyle = `rgba(80,180,255,${.12 + .12 * pul})`; c.fillRect(x0, GROUND - 8, x1 - x0, 14); tafla(c, x0, x1, 4 + 12 * k, .75, 60); rysujDoWys(c, 'rekwizyty', 'fala', 0, P.strona < 0 ? x0 + 60 : x1 - 60, GROUND + 12, 50 + 90 * k, d, .95); }
    else { const k = wysFali(P); tafla(c, x0, x1, 96 * k, .8, 38, .8); tafla(c, x0, x1, 84 * k, .95, -70); rysujDoWys(c, 'rekwizyty', 'fala', 0, P.mid - d * 46 + Math.sin(G.t * 3) * 5, GROUND + 14, (118 + 5 * Math.sin(G.t * 4)) * k, d, Math.min(1, k * 1.5)); } }
  for (const q of (G.banki || [])) { glow(c, q.x, q.y, 30 * q.sk, 'rgba(120,230,255,.3)'); const w = 1 + .05 * Math.sin(q.t * 9); rysujDoWys(c, 'rekwizyty', 'banka', 0, q.x, q.y + 22 * q.sk * w, 44 * q.sk * w, 1, .95); }
  rysujZywioly8(c);
  if (G.enemies.some(e => !e.dead && (e.def.spec || {}).odbicie)) dlaBossow(b => { if (b.stan === 'walka') glow(c, b.x, b.y - b.h * .55, 90, `rgba(220,255,255,${.3 + .15 * Math.sin(G.t * 8)})`); });
}
// spowolnienie bohatera: kałuże (meduzy) i zalana część areny (przypływ)
function spowolnienieGracza(p) { if (p !== G.p || !p.onGround) return 1; let k = 1;
  for (const q of (G.kaluze || [])) if (Math.abs(p.x - q.x) < (q.szer || 60)) k = Math.min(k, q.spowolnienie || .55);
  if (G.przyplyw && G.przyplyw.t > G.przyplyw.war && strefaPrzyplywu(p.x)) k = Math.min(k, G.przyplyw.spowolnienie || .6);
  for (const L of (G.lawy || [])) if (L.t > L.war && L.t < L.war + L.czas && Math.abs(p.x - L.x) < L.szer * .45) k = Math.min(k, .6);
  for (const q of (G.smoly || [])) if (!q.plonie && Math.abs(p.x - q.x) < q.szer * .6) k = Math.min(k, q.spow || .55);
  for (const q of (G.lodyP || [])) if (Math.abs(p.x - q.x) < q.szer * .7) k = Math.min(k, q.spow || .5);
  for (const e of G.enemies) if (!e.dead && e.state === 'czepia') k = Math.min(k, .55); for (const q of (G.kaluzeUM || [])) if (Math.abs(p.x - q.x) < 56 && p.y > GROUND - 5) k = Math.min(k, .65);
  return k; }
// ===== Rozdział 9: Brenna — smoła, runy, klatka arkaniczna, Kolos wody, Nadina =====
function rzut9(x, y, cx, typ, ref, T = .75) { G.rzuty9 = G.rzuty9 || []; const g = 900; G.rzuty9.push({ x, y, vx: (cx - x) / T, vy: (GROUND - 10 - y - .5 * g * T * T) / T, g, typ, ref, cx, rot: 0 }); }
function trafKlatke(hb) { const K = G.klatkaR; if (!K || K.hitCd > 0) return; if (rectHit(hb, { x: K.x - 48, y: GROUND - 150, w: 96, h: 150 })) { K.hp--; K.hitCd = .18; K.drz = .2; burst(K.x, GROUND - 80, 10, '#d6a8ff', 220, .4, 3); graj(DZWIEKI_OGOLNE.blok, 'shield');
    if (K.hp <= 0) { G.klatkaR = null; shake(6); pekaV('klatka4', K.x, GROUND - 78, 190); burst(K.x, GROUND - 80, 16, '#d6a8ff', 380, .6, 3); text(K.x, GROUND - 170, 'Klatka pęka!', '#e8c8ff', 18); } } }
function kolosPeka() { const K = G.kolos; if (!K) return; K.lanc = Math.max(0, K.lanc - 1); K.stan = 'peka'; K.t = 0; shake(10); G.fx.push({ k: 'flash', t: 0, d: .2, col: '200,140,255' }); text(K.x - 120, GROUND - 300, K.lanc ? 'Łańcuch pęka!' : 'Ostatni łańcuch!', '#e8c8ff', 18); }
function stworzNadine() { const S = M.sojuszniczka; G.nad = S && POSTACIE[S.postac] ? { postac: S.postac, S, x: G.p.x - 90, y: GROUND, face: 1, stan: 'stoi', t: 0, walk: 0, cd: 1, falaCd: 4, leczCd: 6, tarczaCd: 0 } : null; G.nadPoc = []; }
function aktualizujNadine(dt, p) { const N = G.nad; if (!N || G.stan !== 'gra') return; const S = N.S; N.t += dt;
  if (p.dead) { N.martwy = (N.martwy || 0) + dt; if (N.martwy > .6 && N.stan !== 'smierc') { N.stan = 'smierc'; N.t = 0; } return; } N.martwy = 0; N.cd -= dt; N.falaCd -= dt; N.leczCd -= dt; N.tarczaCd -= dt;
  const wrogowie = targets().filter(e => !e.dead && !(e.isBoss && e.stan !== 'walka') && Math.abs(e.x - N.x) < 560);
  let cel = null, best = 1e9; for (const e of wrogowie) { const d = Math.abs(e.x - N.x); if (d < best) { best = d; cel = e; } }
  if (N.stan === 'wyczuwa') { if (N.t > (N.czasW || 2)) { N.stan = 'stoi'; N.t = 0; } return; }
  if (['czar', 'pocisk', 'fala', 'leczy', 'tarcza'].includes(N.stan)) {
    if (N.stan === 'czar' && N.t > .3) { N.stan = 'pocisk'; N.t = 0; const tx = N.celX; G.nadPoc.push({ x: N.x + N.face * 40, y: GROUND - 62, vx: N.face * 620, t: 0, dmg: S.obrazenia || 20 }); graj(S.dzwiek, 'splash'); }
    if (N.stan === 'fala' && N.t > .25 && !N.hit) { N.hit = 1; shake(4); if (!S.ogien && G.faleN) G.faleN.push({ x: N.x + N.face * 30, dir: N.face, t: 0, d: .65, zs: 190 }); for (const e of targets()) if (!e.dead && (e.x - N.x) * N.face > -20 && Math.abs(e.x - N.x) < 200) trafWroga(e, (S.fala || {}).obrazenia || 26, N.face, { kb: 420 }); for (let i = 0; i < 30; i++) G.parts.push({ x: N.x + N.face * rnd(20, 190), y: GROUND - rnd(0, 60), vx: N.face * rnd(200, 420), vy: rnd(-260, -60), life: .5, max: .5, col: S.ogien ? (Math.random() < .5 ? '#ff9a3a' : '#ffd36a') : Math.random() < .5 ? '#7fd6ff' : '#e8fbff', size: rnd(2, 5), grav: 700 }); if (S.ogien) for (const e of targets()) if (!e.dead && Math.abs(e.x - N.x) < 200) e.plonT = Math.max(e.plonT || 0, 3); }
    if (N.stan === 'leczy' && N.t > .5 && !N.hit) { N.hit = 1; if (!S.ogien && G.efV) dodV({ n: 'rozwiew', src: FXN('mgla.png'), x: p.x, y: GROUND - 34, h: 100, f: 1, d: 1.1, un: 34, ro: .3, sxr: .1 }); const L = S.leczenie || {}, ile = Math.round(p.max * (L.ile || .12)); p.hp = Math.min(p.max, p.hp + ile); text(p.x, p.y - p.h - 20, '+' + ile, '#7fffb0', 18); for (let i = 0; i < 26; i++) G.parts.push({ x: p.x + rnd(-40, 40), y: p.y - rnd(0, p.h), vx: rnd(-20, 20), vy: rnd(-90, -30), life: .9, max: .9, col: Math.random() < .5 ? '#9fe8ff' : '#c8ffe8', size: 3, grav: 0 }); graj(S.dzwiekLeczenia, 'heal'); }
    const d = { czar: .35, pocisk: .35, fala: .65, leczy: 1.1, tarcza: .7 }[N.stan]; if (N.t > d) { N.stan = 'stoi'; N.t = 0; N.hit = 0; } return; }
  // leczenie bohatera
  if (S.leczenie && N.leczCd <= 0 && p.hp < p.max * (S.leczenie.prog || .6) && !p.dead) { N.stan = 'leczy'; N.t = 0; N.hit = 0; N.leczCd = S.leczenie.co || 14; N.face = Math.sign(p.x - N.x) || N.face; text(N.x, GROUND - 140, 'Lecząca mgła!', '#9fe8ff', 14); return; }
  // fala, gdy wrogowie są blisko niej
  if (S.fala && N.falaCd <= 0 && wrogowie.filter(e => Math.abs(e.x - N.x) < 170).length >= (S.fala.ile || 2)) { N.stan = 'fala'; N.t = 0; N.hit = 0; N.falaCd = S.fala.co || 8; N.face = Math.sign(cel.x - N.x) || N.face; return; }
  // lodowa tarcza, gdy wróg bierze zamach tuż przy niej
  if (!S.ogien && N.tarczaCd <= 0 && wrogowie.some(e => e.state === 'wind' && Math.abs(e.x - N.x) < 110)) { N.stan = 'tarcza'; N.t = 0; N.tarczaCd = 5; return; }
  // ruch: trzyma się za bohaterem
  const tx = p.x - (p.face || 1) * 95, dx = tx - N.x;
  if (Math.abs(dx) > 18) { const pv = Math.abs(p.vx || 0), v = Math.abs(dx) > 220 ? Math.max(270, pv * 1.15) : Math.abs(dx) > 70 || pv > 150 ? Math.max(165, pv) : 165; N.x += Math.sign(dx) * Math.min(Math.abs(dx), v * dt); N.walk += dt * v / 34; N.stan = v > 190 ? 'bieg' : 'chod'; N.face = cel && best < 400 ? Math.sign(cel.x - N.x) || N.face : Math.sign(dx); }
  else { N.stan = 'stoi'; if (cel) N.face = Math.sign(cel.x - N.x) || N.face; }
  if (cel && N.cd <= 0 && best < 520) { N.stan = 'czar'; N.t = 0; N.cd = S.odnowienie || 1.7; N.face = Math.sign(cel.x - N.x) || N.face; N.celX = cel.x; }
  if (G.arena) N.x = clamp(N.x, G.arena[0] + 20, G.arena[1] - 20);
}
function aktualizujZywioly9(dt, p) {
  aktualizujNadine(dt, p);
  for (const q of (G.nadPoc || [])) { q.t += dt; q.x += q.vx * dt; if (Math.random() < .6) G.parts.push({ x: q.x, y: q.y + rnd(-5, 5), vx: -q.vx * .1, vy: rnd(-20, 20), life: .3, max: .3, col: G.nad && G.nad.S.ogien ? '#ffae4a' : '#bfefff', size: 2.5, grav: 0 });
    for (const e of targets()) if (!e.dead && rectHit({ x: q.x - 12, y: q.y - 12, w: 24, h: 24 }, box(e))) { trafWroga(e, q.dmg, Math.sign(q.vx), { kb: 120, chlod: (G.nad && G.nad.S.chlod) || 0 }); if (G.nad && G.nad.S.ogien) e.plonT = Math.max(e.plonT || 0, 2.5); q.t = 99; burst(q.x, q.y, 10, G.nad && G.nad.S.ogien ? '#ff9a3a' : '#9fe8ff', 200, .35, 3); break; } }
  if (G.nadPoc) G.nadPoc = G.nadPoc.filter(q => q.t < 1.2);
  for (const r of (G.rzuty9 || [])) { r.vy += r.g * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.rot += dt * 9; if (r.typ === 'pochodnia' && Math.random() < .7) G.parts.push({ x: r.x, y: r.y, vx: rnd(-20, 20), vy: rnd(-60, -20), life: .35, max: .35, col: Math.random() < .5 ? '#ffcf4a' : '#ff6a20', size: 3, grav: 0 });
    if (r.y >= GROUND - 6) { r.done = 1; if (r.typ === 'wiadro') { G.smoly = G.smoly || []; const Sm = r.ref || {}; G.smoly.push({ x: r.x, szer: Sm.szer || 70, t: 0, czas: Sm.czas || 7, plonie: 0, pT: 0, czasOgnia: Sm.plonie || 3.5, dmg: Sm.obrazenia || 10, spow: Sm.spowolnienie || .55 }); burst(r.x, GROUND, 14, '#1a1410', 200, .5, 4, 600); graj(null, 'splash'); }
      else { const sm = (G.smoly || []).find(q => !q.plonie && Math.abs(q.x - r.x) < q.szer + 30); if (sm) { sm.plonie = 1; sm.pT = 0; shake(5); graj(null, 'boom'); text(sm.x, GROUND - 90, 'Smoła płonie!', '#ff9a4a', 15); } burst(r.x, GROUND - 10, 16, '#ff8a2a', 220, .4, 3); } } }
  if (G.rzuty9) G.rzuty9 = G.rzuty9.filter(r => !r.done);
  let w = 0; for (const q of (G.smoly || [])) { q.t += dt; if (q.plonie) { q.pT += dt; if (Math.random() < dt * 10) G.parts.push({ x: q.x + rnd(-q.szer * .5, q.szer * .5), y: GROUND - rnd(0, 40), vx: 0, vy: rnd(-80, -30), life: .5, max: .5, col: Math.random() < .5 ? '#ffcf4a' : '#ff6a20', size: 3, grav: 0 }); if (Math.abs(p.x - q.x) < q.szer * .6 && p.y > GROUND - 50) w = Math.max(w, q.dmg); } }
  if (G.smoly) G.smoly = G.smoly.filter(q => q.plonie ? q.pT < q.czasOgnia : q.t < q.czas);
  if (w && !p.dead) { G.smolaT = (G.smolaT || 0) - dt; if (G.smolaT <= 0) { G.smolaT = .8; ranRedan(w, p.x, { nieblok: 1, noKb: 1 }); } } else G.smolaT = 0;
  for (const r of (G.runy || [])) { r.t += dt; if (!r.wyb && r.t >= r.war) { r.wyb = 1; shake(5); if (lodRunV() && G.efN) G.efN.push({ klatka: 'mroz', x: r.x, y: GROUND + 12, wys: 112, t: 0, d: .6 }); else arkanV(r.x, 1); burst(r.x, GROUND - 10, 10, '#c89bff', 300, .5, 3); if (Math.abs(p.x - r.x) < r.r && p.y > GROUND - 60 && !p.dead) { if (ranRedan(r.dmg, r.x, { nieblok: 1, noKb: 1 }) && r.root) { ogluszRedana(r.root); text(p.x, p.y - 180, 'Związany runą!', '#d6a8ff', 15); } } } }
  if (G.runy) G.runy = G.runy.filter(r => r.t < r.war + .35);
  const K = G.klatkaR; if (K) { K.t += dt; K.hitCd -= dt; K.drz = Math.max(0, (K.drz || 0) - dt); if (!p.dead) p.x = clamp(p.x, K.x - 34, K.x + 34); }
  const Ko = G.kolos; if (Ko) aktualizujKolosa(Ko, dt, p);
}
function aktualizujKolosa(Ko, dt, p) { Ko.t += dt; const C = Ko.C, b = G.bossy && G.bossy[0];
  if (Ko.stan === 'odchodzi') { Ko.alpha = Math.max(0, 1 - Ko.t / 1.4); if (Ko.t > 1.5) G.kolos = null; return; }
  if (Ko.wolny) { Ko.tw = (Ko.tw || 0) + dt; const st = Ko.tw < 1.3 ? 'zrywa' : Ko.tw < 2.6 ? 'spokoj' : Ko.tw < 3.9 ? 'chwyta' : 'odchodzi';
    if (st !== Ko.stan) { Ko.stan = st; Ko.t = 0; if (st === 'odchodzi') { odblokuj('kolos'); shake(8); } }
    if (Ko.tw >= 3.2 && !Ko.uderzyl && b) { Ko.uderzyl = 1; const A = (BOSS().ataki || {}).uwolnienie || {}; b.bariera = false; b.hp = Math.min(b.hp, Math.round(b.max * (A.zdrowiePo || .68))); shake(16); pekaV('bariera4', b.x, b.y - b.h * .62, 210); if (G.efV) rozpryskV(b.x, GROUND, 190, .6); burst(b.x, b.y - b.h * .5, 20, '#d6a8ff', 420, .8, 4); burst(b.x, b.y - b.h * .5, 20, '#9fe8ff', 380, .8, 4); text(b.x, b.y - b.h - 30, 'Bariera pęka!', '#ffd34a', 20); graj(A.dzwiek, 'boom'); }
    return; }
  if (Ko.stan === 'peka' && Ko.t > .7) { Ko.stan = 'szarpie'; Ko.t = 0; }
  if (Ko.stan === 'szarpie' && Ko.t > .9) { Ko.stan = 'stoi'; Ko.t = 0; }
  if (!b || b.stan !== 'walka' || !b.bariera) { if (Ko.stan === 'strumien' || Ko.stan === 'zamach' || Ko.stan === 'uderzenie') { Ko.stan = 'stoi'; Ko.t = 0; } return; }
  if (Ko.stan === 'stoi') { Ko.falaT -= dt; Ko.strT -= dt;
    if (Ko.falaT <= 0) { Ko.stan = 'zamach'; Ko.t = 0; Ko.falaT = (C.fala || {}).co || 7; }
    else if (Ko.strT <= 0) { Ko.stan = 'strumien'; Ko.t = 0; Ko.strT = (C.strumien || {}).co || 11; Ko.tick = 0; text(Ko.x - 200, GROUND - 260, 'Strumień!', '#bfefff', 16); } return; }
  if (Ko.stan === 'zamach' && Ko.t > .7) { Ko.stan = 'uderzenie'; Ko.t = 0; const Fa = C.fala || {}; shake(10); G.fale = G.fale || []; G.fale.push({ x: Ko.x - 110 * Ko.sc, dir: -1, v: Fa.predkosc || 420, dmg: Fa.obrazenia || 22, ogl: Fa.ogluszenie || .5, t: 0, obraz: 'fala_morska' }); graj(Fa.dzwiek, 'splash'); return; }
  if (Ko.stan === 'uderzenie' && Ko.t > .6) { Ko.stan = 'stoi'; Ko.t = 0; return; }
  if (Ko.stan === 'strumien') { const St = C.strumien || {}; if (!p.dead && p.x > Ko.x - (St.zasieg || 700)) { p.ciag = (p.ciag || 0) - (St.sila || 360); Ko.tick -= dt; if (Ko.tick <= 0) { Ko.tick = .5; ranRedan(St.obrazenia || 6, p.x + 100, { nieblok: 1, noKb: 1 }); } }
    for (let i = 0; i < 4; i++) G.parts.push({ x: Ko.x - 115 * Ko.sc - rnd(0, 500), y: GROUND - 250 * Ko.sc + rnd(0, 150), vx: -rnd(400, 800), vy: rnd(0, 200), life: .4, max: .8, col: Math.random() < .5 ? '#9fe0ff' : '#e8fbff', size: rnd(3, 6), grav: 300 });
    if (Ko.t > (St.czas || 2.2)) { Ko.stan = 'stoi'; Ko.t = 0; } } }
function rysujLancuch(c, x1, y1, x2, y2, alfa) { const P = POSTACIE.rekwizyty, im = obraz('assets/postacie/rekwizyty2/lancuch.png'); if (!im || !im.naturalWidth) return; const dl = Math.hypot(x2 - x1, y2 - y1), seg = 84, sh = seg * im.naturalHeight / im.naturalWidth;
  c.save(); c.globalAlpha = Math.min(1, alfa + .2); c.translate(x1, y1); c.rotate(Math.atan2(y2 - y1, x2 - x1)); for (let d = 0; d < dl; d += seg * .93) { const f = Math.min(1, (dl - d) / seg); c.drawImage(im, 0, 0, im.naturalWidth * f, im.naturalHeight, d, -sh / 2, seg * f, sh); } c.restore(); }
function rysujZywioly9(c) {
  const Ko = G.kolos; if (Ko) { const fr = { stoi: 'stoi', zamach: 'zamach', uderzenie: 'uderzenie', strumien: 'strumien', peka: 'peka', szarpie: 'szarpie', zrywa: 'zrywa', spokoj: 'spokoj', chwyta: 'chwyta', odchodzi: 'odchodzi' }[Ko.stan] || 'stoi';
    c.save(); c.globalAlpha = Ko.alpha == null ? 1 : Ko.alpha; glow(c, Ko.x, GROUND - 150, 220, 'rgba(80,170,255,.18)');
    c.save(); { const od = Math.sin(G.t * 1.7), dr = Ko.stan === 'szarpie' || Ko.stan === 'peka' ? Math.sin(G.t * 34) * 3 : 0, wyp = Ko.stan === 'zamach' ? -10 * easeOut(clamp(Ko.t / .5, 0, 1)) : Ko.stan === 'uderzenie' ? 14 * (1 - clamp(Ko.t / .25, 0, 1)) : Ko.stan === 'chwyta' ? 60 * easeOut(clamp(Ko.t / .25, 0, 1)) : 0; c.translate(Ko.x - wyp + dr, GROUND + 6); c.scale(1 - od * .008, 1 + od * .014); c.translate(-Ko.x, -GROUND - 6); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(Ko.x, GROUND + 4, 130 * Ko.sc, 12, 0, 0, 7); c.fill(); rysujKlatke(c, 'kolos', fr, Ko.x, GROUND + 6, -1, Ko.sc, { i: 0 }); } c.restore();
    if (Ko.stan === 'strumien') { const C9 = (Ko.C.strumien || {}), cz = C9.czas || 2.2, w = easeOut(clamp(Ko.t / .3, 0, 1)), a = clamp((cz - Ko.t) / .25, 0, 1), im = obraz('assets/postacie/rekwizyty2/strumien' + (1 + Math.floor(G.t * 10) % 2) + '.png'), x0 = Ko.x - 108 * Ko.sc, y0 = GROUND - 248 * Ko.sc, L = 700 * w, H = 250 * (.7 + .3 * w); if (im) { c.save(); c.globalAlpha *= a; c.translate(x0, y0); c.rotate(-.27); c.scale(-1, 1); c.drawImage(im, 0, -H * .49 + Math.sin(G.t * 30) * 2, L, H); c.restore(); } }
    c.restore();
    if (!Ko.wolny) { let i = 0; for (const e of G.enemies) if (!e.dead && (e.def.spec || {}).kotwica) { const [lx, ly] = Ko.stan === 'stoi' ? [[-103, 112], [-54, 238], [36, 102]][i % 3] : [-30, 190], ty = GROUND - ly * Ko.sc, pul = .7 + .3 * Math.sin(G.t * 6 + i); glow(c, e.x, GROUND - 120, 40, 'rgba(200,140,255,.25)'); rysujLancuch(c, e.x + 12, GROUND - 134, Ko.x + lx * Ko.sc, ty, pul); i++; } } }
  for (const q of (G.smoly || [])) { const a = q.plonie ? clamp((q.czasOgnia - q.pT) / .5, 0, 1) : clamp(Math.min(q.t / .2, (q.czas - q.t) / .8), 0, 1); const w = q.szer * 1.75, iS = obraz('assets/postacie/rekwizyty2/smola.png'); if (iS) obrS(c, 'assets/postacie/rekwizyty2/smola.png', q.x, GROUND + 22, iS.naturalHeight * w / iS.naturalWidth, { alfa: a, sx: easeOut(clamp(q.t / .25, .2, 1)) }); if (q.plonie) { glow(c, q.x, GROUND - 30, 90, `rgba(255,130,40,${.3 * a})`); const sr = 'assets/postacie/rekwizyty2/smola_plonie' + (1 + Math.floor(G.t * 9 + q.x) % 2) + '.png', iP = obraz(sr), na = easeOut(clamp(q.pT / .35, .1, 1)); if (iP) obrS(c, sr, q.x, GROUND + 22, iP.naturalHeight * w / iP.naturalWidth * 1, { alfa: a, sy: na * (1 + .04 * Math.sin(G.t * 17 + q.x)) }); } }
  for (const r of (G.runy || [])) { if (!r.wyb) { const k = r.t / r.war, pul = .6 + .4 * Math.sin(G.t * (12 + 20 * k)); glow(c, r.x, GROUND - 6, r.r * 1.5, `rgba(190,110,255,${.2 + .4 * k * pul})`); if (lodRunV()) szerRig(c, 'nadina_fx', 'lod', 0, r.x, GROUND + 14, r.r * 2.4 * easeOut(clamp(r.t / .25, .1, 1)), .5 + .5 * k * pul); else rysujDoSzer(c, 'runa', r.x, GROUND + 22, r.r * 2.7 * easeOut(clamp(r.t / .25, .1, 1)), .55 + .45 * k * pul); } }
  const K = G.klatkaR; if (K) { const dr = K.drz ? rnd(-3, 3) : 0; glow(c, K.x, GROUND - 70, 110, 'rgba(200,140,255,.3)'); const kK = K.hp <= 2 ? 2 : Math.floor(K.t * (3 + K.t * 4)) % 2, wK = [446, 465, 446][kK] * .4; rysujDoWys(c, 'rekwizyty', 'klatka', kK, K.x + dr, GROUND + 14 - (1 - easeOut(clamp(K.t / .18, 0, 1))) * 220, wK, 1, 1); }
  const N = G.nad; if (N && !N.ukryta && !G.tloSceny && !G.npc.some(n => n.postac === N.postac && !n.ukryty)) { const P = POSTACIE[N.postac], ile = n => [].concat(P.klatki[n] || []).length; let n = N.stan, i = 0;
    if (n === 'stoi') i = Math.floor(G.t * 2); else if (n === 'chod' || n === 'bieg') i = Math.floor(N.walk * 1.2); else if (n === 'smierc') i = Math.min(ile('smierc') - 1, Math.floor(N.t / .18)); if (N.S.ogien && n === 'fala') n = 'wybuch'; if (N.S.ogien && n === 'czar') n = 'pocisk'; if (!P.klatki[n]) n = 'stoi';
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(N.x, GROUND + 3, 24, 6, 0, 0, 7); c.fill(); if (n === 'leczy' || n === 'tarcza') glow(c, N.x, GROUND - 60, 70, 'rgba(120,210,255,.3)'); rysujKlatke(c, N.postac, n, N.x, N.y, N.face, P.skala || 1, { i }); }
  for (const q of (G.nadPoc || [])) { if (G.nad && G.nad.S.ogien) rysujDoWys(c, 'harlan_fx', 'pocisk', 0, q.x, q.y + 16, 30, Math.sign(q.vx) || 1, .95); else if (G.nad && G.nad.S.chlod) rysujDoWys(c, 'nadina_fx', 'odlamek', Math.floor(G.t * 14) % 2, q.x, q.y + 14, 28, Math.sign(q.vx) || 1, .95); else rysujDoWys(c, 'rekwizyty', 'banka', 0, q.x, q.y + 12, 24, 1, .9); }
  for (const r of (G.rzuty9 || [])) { const im = obraz('assets/postacie/rekwizyty2/' + (r.typ === 'wiadro' ? 'wiadro' : 'pochodnia') + '.png'); if (im && im.naturalWidth) { c.save(); c.translate(r.x, r.y); c.rotate(r.rot); const s2 = r.typ === 'wiadro' ? .24 : .3; c.drawImage(im, -im.naturalWidth * s2 / 2, -im.naturalHeight * s2 / 2, im.naturalWidth * s2, im.naturalHeight * s2); c.restore(); } }
}
// ===== Rozdział 8: ogień i wiatr — płomienie na ziemi, słupy ognia, lawa, trąby powietrzne, pioruny, wichura, ściana burzy =====
function dodajOgien(x, o = {}) { G.ognie = G.ognie || []; if (G.ognie.length > 46) G.ognie.shift(); G.ognie.push({ x, t: 0, czas: o.czas || 2.4, szer: o.szer || 28, dmg: o.obrazenia || 7 }); }
function dodajPiorun(x, o = {}) { G.pioruny = G.pioruny || []; G.pioruny.push({ x: G.arena ? clamp(x, G.arena[0] + 20, G.arena[1] - 20) : x, t: 0, war: o.ostrzezenie || 1, dmg: o.obrazenia || 26, r: o.promien || 46 }); }
function granicaAreny() { return G.arena ? [G.arena[0], G.arena[1]] : [G.camX, G.camX + W]; }
function burzaGranice() { const B = G.burza; if (!B) return null; const [L, R] = granicaAreny(), z = B.zbiega, tr = B.trzyma;
  let k = B.t < z ? B.t / z : B.t < z + tr ? 1 : 1 - (B.t - z - tr) / B.cofa; k = clamp(k, 0, 1); k = k * k * (3 - 2 * k);
  return { k, lewa: lerp(L - 70, B.mid - B.szczelina, k), prawa: lerp(R + 70, B.mid + B.szczelina, k) }; }
function aktualizujZywioly8(dt, p) {
  let pali = 0;
  for (const f of (G.ognie || [])) { f.t += dt; if (Math.abs(p.x - f.x) < f.szer && p.y > GROUND - 45) pali = Math.max(pali, f.dmg); if (Math.random() < dt * 3) G.parts.push({ x: f.x + rnd(-f.szer, f.szer), y: GROUND - rnd(4, 20), vx: rnd(-10, 10), vy: rnd(-70, -30), life: .5, max: .5, col: Math.random() < .5 ? '#ffcf4a' : '#ff6a20', size: 2.5, grav: 0 }); }
  if (G.ognie) G.ognie = G.ognie.filter(f => f.t < f.czas);
  for (const L of (G.lawy || [])) { L.t += dt; const akt = L.t > L.war && L.t < L.war + L.czas; if (akt && Math.abs(p.x - L.x) < L.szer * .45 && p.onGround) pali = Math.max(pali, L.dmg);
    if (akt && Math.random() < dt * 8) G.parts.push({ x: L.x + rnd(-L.szer * .4, L.szer * .4), y: GROUND - 2, vx: 0, vy: rnd(-120, -50), life: .5, max: .5, col: Math.random() < .5 ? '#ffb030' : '#ff4a10', size: rnd(2, 4), grav: 300 });
    if (L.t > L.war && !L.wyl) { L.wyl = 1; shake(5); burst(L.x, GROUND, 20, '#ff7a20', 260, .6, 4, 400); } }
  if (G.lawy) G.lawy = G.lawy.filter(L => L.t < L.war + L.czas + .8);
  if (pali && !p.dead) { G.palT = (G.palT || 0) - dt; if (G.palT <= 0) { G.palT = .8; if (ranRedan(pali, p.x, { nieblok: 1, noKb: 1 })) burst(p.x, p.y - 30, 10, '#ff8a2a', 160, .4, 3, -100); } } else G.palT = 0;
  for (const S of (G.slupy || [])) { S.t += dt; if (S.t >= S.war && !S.wyb) { S.wyb = 1; shake(6); burst(S.x, GROUND, 18, '#ff8a2a', 300, .5, 4, 300); }
    if (S.wyb && !S.hit && S.t < S.war + S.czas && Math.abs(p.x - S.x) < 38 && p.y > GROUND - 200 && !p.dead) { S.hit = 1; ranRedan(S.dmg, S.x, { nieblok: 1 }); } }
  if (G.slupy) G.slupy = G.slupy.filter(S => S.t < S.war + S.czas);
  const [AL, AR] = granicaAreny();
  for (const T of (G.tornada || [])) { T.t += dt; T.zwrotT = (T.zwrotT == null ? 2 : T.zwrotT) - dt; if (T.zwrotT <= 0) { T.zwrotT = rnd(1.6, 2.6); T.dir = Math.sign(p.x - T.x) || T.dir; }
    T.x += T.dir * T.v * dt; if (T.x < AL + 40) { T.x = AL + 40; T.dir = 1; } if (T.x > AR - 40) { T.x = AR - 40; T.dir = -1; } T.hitT -= dt;
    if (Math.random() < dt * 25) G.parts.push({ x: T.x + rnd(-40, 40), y: GROUND - rnd(0, 160), vx: rnd(-120, 120), vy: rnd(-80, 0), life: .4, max: .4, col: Math.random() < .5 ? '#e8eef5' : '#9aa6b2', size: rnd(2, 4), grav: 0 });
    if (T.hitT <= 0 && Math.abs(p.x - T.x) < 42 && p.y > GROUND - 190 && !p.dead) { T.hitT = 1.3; if (ranRedan(T.dmg, T.x, { nieblok: 1, noKb: 1 })) { p.vy = -720; p.vx = (Math.sign(p.x - T.x) || 1) * 360; p.onGround = false; p.kbT = .3; p.akcja = null; } } }
  if (G.tornada) G.tornada = G.tornada.filter(T => T.t < T.czas);
  for (const L of (G.pioruny || [])) { L.t += dt; if (!L.done && L.t >= L.war) { L.done = 1; shake(7); G.fx.push({ k: 'flash', t: 0, d: .12, col: '230,240,255' }); burst(L.x, GROUND, 18, '#fff6b0', 300, .4, 3, 300); graj(DZWIEKI_OGOLNE.piorun || null, 'zap');
      if (Math.abs(p.x - L.x) < L.r && !p.dead) ranRedan(L.dmg, L.x, { nieblok: 1 }); } }
  if (G.pioruny) G.pioruny = G.pioruny.filter(L => L.t < L.war + .3);
  const Wd = G.wiatr; if (Wd) { Wd.t += dt; Wd.flipT -= dt; if (Wd.flipT <= 0) { Wd.dir = -Wd.dir; Wd.flipT = Wd.co; text(p.x, GROUND - 210, Wd.dir > 0 ? 'Wiatr: w prawo →' : '← Wiatr: w lewo', '#dff3ff', 16); }
    if (!p.dead && G.stan === 'gra') p.ciag = (p.ciag || 0) + Wd.dir * Wd.sila * (p.onGround ? 1 : 1.25);
    if (Math.random() < dt * 40) G.parts.push({ x: G.camX + (Wd.dir > 0 ? rnd(-40, W * .6) : rnd(W * .4, W + 40)), y: rnd(80, GROUND - 10), vx: Wd.dir * rnd(500, 800), vy: rnd(-20, 20), life: .5, max: .5, col: 'rgba(235,245,255,.8)', size: 2, grav: 0 });
    if (Wd.t > Wd.czas) G.wiatr = null; }
  const B = G.burza; if (B) { B.t += dt; const g = burzaGranice();
    if (g.k > .08 && (p.x < g.lewa || p.x > g.prawa) && !p.dead) { B.tick -= dt; if (B.tick <= 0) { B.tick = .6; ranRedan(B.dmg, p.x < g.lewa ? p.x - 100 : p.x + 100, { nieblok: 1 }); } } else B.tick = 0;
    if (B.t > B.zbiega + B.trzyma + B.cofa) G.burza = null; }
}
// rysuje rekwizyt dopasowany do zadanej szerokości
function rysujDoSzer(c, klatka, x, y, szer, alfa = 1, face = 1) { const P = POSTACIE.rekwizyty, k = P && P.klatki[klatka], im = k && obraz(P.folder + '/' + k[0]); if (!im || !im.naturalWidth) return; rysujDoWys(c, 'rekwizyty', klatka, 0, x, y, szer * im.naturalHeight / im.naturalWidth, face, alfa); }
function rysujZywioly8(c) {
  rysujZywioly9(c);
  for (const L of (G.lawy || [])) { if (L.t < L.war) { const pul = .5 + .5 * Math.sin(G.t * 14); c.fillStyle = `rgba(255,90,20,${.15 + .2 * pul})`; c.beginPath(); c.ellipse(L.x, GROUND + 2, L.szer * .5, 12, 0, 0, 7); c.fill(); c.strokeStyle = `rgba(255,160,60,${.5 + .4 * pul})`; c.lineWidth = 2; c.stroke(); }
    else { const a = clamp(Math.min((L.t - L.war) / .3, (L.war + L.czas + .8 - L.t) / .8), 0, 1); glow(c, L.x, GROUND - 10, L.szer * .6, `rgba(255,110,30,${.25 * a})`); const im = obraz('assets/postacie/rekwizyty2/lawa' + (1 + Math.floor(G.t * 3 + L.x) % 2) + '.png'); if (im && im.naturalWidth) { const w = L.szer * 1.18, h = im.naturalHeight * w / im.naturalWidth; c.save(); c.globalAlpha *= a; c.drawImage(im, L.x - w / 2, GROUND + 12 - h * .6, w, h); c.restore(); } if (Math.random() < .12) G.parts.push({ x: L.x + rnd(-.4, .4) * L.szer, y: GROUND, vx: rnd(-20, 20), vy: -rnd(50, 130), life: .7, max: .7, col: Math.random() < .5 ? '#ffd060' : '#ff7a20', size: 2.5, grav: 120 }); } }
  for (const f of (G.ognie || [])) { const a = clamp(Math.min(f.t / .15, (f.czas - f.t) / .6), 0, 1); const im = obraz('assets/postacie/rekwizyty2/plomienie.png'); if (im && im.naturalWidth) { const h = im.naturalHeight * f.szer * 2.7 / im.naturalWidth; obrS(c, 'assets/postacie/rekwizyty2/plomienie.png', f.x, GROUND + 9, h * (1 + .12 * Math.sin(G.t * 13 + f.x)), { alfa: a, face: Math.floor(G.t * 8 + f.x) % 2 ? 1 : -1 }); } }
  for (const S of (G.slupy || [])) { if (S.t < S.war) { const pul = .5 + .5 * Math.sin(G.t * 18); glow(c, S.x, GROUND - 6, 40, `rgba(255,120,30,${.3 + .3 * pul})`); rysujDoWys(c, 'rekwizyty', 'szczelina', 0, S.x, GROUND + 16, 34 + 20 * (S.t / S.war), 1, Math.min(1, .4 + S.t / S.war)); }
    else { const k = clamp((S.t - S.war) / .12, 0, 1), a = clamp((S.war + S.czas - S.t) / .25, 0, 1); glow(c, S.x, GROUND - 90, 80, `rgba(255,140,40,${.35 * a})`); rysujDoWys(c, 'rekwizyty', 'slup_ognia', Math.floor(G.t * 11 + S.x) % 2, S.x, GROUND + 14, 232 * k * (1 + .03 * Math.sin(G.t * 30)), 1, a); } }
  for (const T of (G.tornada || [])) { const a = clamp(Math.min(T.t / .4, (T.czas - T.t) / .5), 0, 1); c.save(); c.translate(T.x, 0); c.rotate(Math.sin(G.t * 5 + T.x) * .03); rysujDoWys(c, 'rekwizyty', 'tornado', Math.floor(G.t * 10) % 2, 0, GROUND + 12, 214, 1, a); c.restore(); if (Math.random() < .2) kurzV(T.x, GROUND, 1, T.dir, '200,205,215'); }
  dlaBossow(b => { const a = b.act; if (a && a.n === 'pikowanie' && a.etap === 'celuje' && a.cel != null) { const pul = .5 + .5 * Math.sin(G.t * 20); c.strokeStyle = `rgba(255,90,30,${.5 + .4 * pul})`; c.lineWidth = 3; c.beginPath(); c.ellipse(a.cel, GROUND, 110, 20, 0, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,60,20,.14)'; c.fill(); } });
  for (const e of G.enemies) if (!e.dead && e.state === 'celuje' && e.celX != null) { const pul = .5 + .5 * Math.sin(G.t * 20); c.strokeStyle = `rgba(200,230,255,${.45 + .4 * pul})`; c.lineWidth = 2; c.beginPath(); c.ellipse(e.celX, GROUND, 46, 11, 0, 0, 7); c.stroke(); }
  for (const L of (G.pioruny || [])) { if (!L.done) { const k = L.t / L.war, pul = .5 + .5 * Math.sin(G.t * (10 + 20 * k)); c.fillStyle = `rgba(255,250,170,${.12 + .25 * pul * k})`; c.beginPath(); c.ellipse(L.x, GROUND + 2, L.r, 11, 0, 0, 7); c.fill(); c.strokeStyle = `rgba(255,245,160,${.4 + .5 * pul})`; c.lineWidth = 2; c.stroke(); }
    else { const a = clamp(1 - (L.t - L.war) / .3, 0, 1); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, L.x, GROUND - 40, 90, `rgba(255,250,200,${.5 * a})`); c.globalCompositeOperation = 'source-over'; rysujDoWys(c, 'rekwizyty', 'piorun', 0, L.x, GROUND + 10, GROUND + 40, L.x % 2 ? 1 : -1, a); c.restore(); } }
  const B = G.burza; if (B) { const g = burzaGranice(), [L, R] = granicaAreny(); if (g.k > 0) { c.fillStyle = `rgba(20,24,52,${.42 * g.k})`; if (g.lewa - 170 > L - 200) c.fillRect(L - 200, 0, g.lewa - 170 - L + 200, GROUND + 80); if (g.prawa + 170 < R + 200) c.fillRect(g.prawa + 170, 0, R + 200 - g.prawa - 170, GROUND + 80);
      for (let i = 2; i >= 0; i--) { const H = GROUND + 46, kl = Math.floor(G.t * 4 + i) % 2, fa = Math.sin(G.t * 1.3 + i) * 8; rysujDoWys(c, 'rekwizyty', 'sciana_burzy', kl, g.lewa - 175 - i * 250 + fa, GROUND + 20, H, 1, g.k); rysujDoWys(c, 'rekwizyty', 'sciana_burzy', 1 - kl, g.prawa + 175 + i * 250 - fa, GROUND + 20, H, -1, g.k); } } }
  const Wd = G.wiatr; if (Wd) { const przed = Wd.flipT < .9, mig = przed ? (Math.sin(G.t * 22) > 0 ? 1 : .25) : 1, a = clamp(Math.min(Wd.t / .4, (Wd.czas - Wd.t) / .5), 0, 1) * .55 * mig;
    for (let i = 0; i < 4; i++) { const sx = G.camX + ((i * 260 + Wd.t * 420 * Wd.dir) % (W + 260) + W + 260) % (W + 260) - 130, sy = 150 + (i % 2) * 120 + Math.sin(G.t * 3 + i) * 12; glow(c, sx, sy, 70, `rgba(30,60,120,${.45 * a})`); rysujDoWys(c, 'rekwizyty', 'strzala_wiatru', 0, sx, sy + 55, 112, Wd.dir, Math.min(1, a * 1.7)); } }
}
// zachowania mobów Rozdziału 9 (okupanci Brenny) — wywoływane ze specjalWroga
function specjalWroga9(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx), wArenie = !e.arena || e.in, [AL, AR] = granicaAreny();
  // Runiczna kotwica: stoi w miejscu (trzyma łańcuch Kolosa)
  if (S.kotwica) { e.vx = 0; e.face = 1; e.state = 'move'; return true; }
  // Zaklinacz: gdy bohater podejdzie, znika w runach i pojawia się dalej
  if (S.wiez) { const Mg = S.wiez;
    if (e.state === 'znika') { e.vx = 0; e.alpha = clamp(1 - e.t / .35, 0, 1); if (e.t >= .35) { const strona = p.x < (AL + AR) / 2 ? 1 : -1; e.x = clamp(p.x + strona * (Mg.dystans || 380), AL + 40, AR - 40); e.state = 'pojawia'; e.t = 0; burst(e.x, e.y - e.h * .5, 18, '#c89bff', 240, .5, 3); } return true; }
    if (e.state === 'pojawia') { e.vx = 0; e.alpha = clamp(e.t / .35, 0, 1); e.face = Math.sign(dx) || e.face; if (e.t >= .35) { e.state = 'move'; e.alpha = 1; e.mrugT = Mg.co || 4.5; } return true; }
    e.mrugT = (e.mrugT == null ? 1 : e.mrugT) - dt; if (e.state === 'move' && wArenie && adx < (Mg.zasieg || 140) && e.mrugT <= 0 && !p.dead) { e.state = 'znika'; e.t = 0; burst(e.x, e.y - e.h * .5, 18, '#c89bff', 240, .5, 3); graj(d.snd.znika, 'shield'); return true; } }
  // Spętany żywiołak: związany z zaklinaczem; gdy zaklinacz padnie, kajdany pękają i żywiołak wraca do domu
  if (S.spetany) {
    if (!e.pan && (e.szukT = (e.szukT || 0) + dt) < 3) { let best = 1e9; for (const z of G.enemies) if (!z.dead && (z.def.spec || {}).wiez && !z.sluga) { const dd = Math.abs(z.x - e.x); if (dd < best && dd < 1200) { best = dd; e.pan = z; } } if (e.pan) e.pan.sluga = e; }
    if (e.state === 'zrywa') { e.vx = 0; if (e.t >= .9) { e.uwolniony = 1; zabij(e); } return true; }
    if (e.pan && e.pan.dead && !e.uwolniony) { e.state = 'zrywa'; e.t = 0; e.vx = 0; burst(e.x, e.y - e.h * .5, 30, '#d6a8ff', 300, .6, 4); text(e.x, e.y - e.h - 16, 'Wolny!', '#9fe8ff', 18); graj(d.snd.zrywa, 'shield'); return true; }
    if (e.state === 'szal') { e.vx = 0; if (e.t >= .45) { e.state = 'move'; e.t = 0; } return true; }
    if (e.szalT > 0) { e.szalT -= dt; e.cd -= dt * .9; if (e.state === 'move') e.x += e.vx * dt * .6; if (Math.random() < dt * 14) G.parts.push({ x: e.x + rnd(-20, 20), y: e.y - rnd(10, e.h), vx: 0, vy: -50, life: .5, max: .5, col: '#d6a8ff', size: 3, grav: 0 }); } }
  // Nadzorca: smaga spętane żywiołaki biczem — wpadają w szał (szybsze ataki)
  if (S.bicz) { const Bz = S.bicz; e.biczT = (e.biczT == null ? rnd(1.5, 3) : e.biczT) - dt;
    if (e.state === 'bicz') { e.vx = 0; const cel = e.celB; if (cel) e.face = Math.sign(cel.x - e.x) || e.face; if (!e.bDone && e.t >= .35) { e.bDone = 1; graj(d.snd.bicz, 'swing'); if (cel && !cel.dead) { cel.szalT = Bz.czas || 5; cel.state = 'szal'; cel.t = 0; text(cel.x, cel.y - cel.h - 14, 'Szał!', '#e0a8ff', 17); burst(cel.x, cel.y - cel.h * .6, 16, '#d6a8ff', 240, .4, 3); } } if (e.t >= .75) { e.state = 'move'; e.biczT = Bz.co || 6; } return true; }
    if (e.state === 'move' && e.biczT <= 0 && wArenie) { const cel = G.enemies.find(q => !q.dead && (q.def.spec || {}).spetany && !(q.szalT > 0) && q.state !== 'zrywa' && Math.abs(q.x - e.x) < (Bz.zasieg || 320)); if (cel) { e.state = 'bicz'; e.t = 0; e.bDone = 0; e.celB = cel; e.vx = 0; return true; } } }
  // Smolarz: rzuca wiadro smoły (lepka plama), potem pochodnię, która ją podpala
  if (S.smola) { const Sm = S.smola; e.smolaT = (e.smolaT == null ? rnd(1, 2.5) : e.smolaT) - dt;
    if (e.state === 'zamachS') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= .45) { e.state = 'rzutS'; e.t = 0; e.celS = clamp(p.x, AL + 40, AR - 40); rzut9(e.x + e.face * 30, e.y - 90, e.celS, 'wiadro', Sm); graj(d.snd.rzut, 'swing'); } return true; }
    if (e.state === 'rzutS') { e.vx = 0; if (e.t >= .35) { e.state = 'pochodniaS'; e.t = 0; } return true; }
    if (e.state === 'pochodniaS') { e.vx = 0; if (e.t >= (Sm.zapalenie || .7)) { e.state = 'rzut2S'; e.t = 0; rzut9(e.x + e.face * 30, e.y - 100, e.celS, 'pochodnia', Sm, .8); graj(d.snd.rzut, 'swing'); } return true; }
    if (e.state === 'rzut2S') { e.vx = 0; if (e.t >= .35) { e.state = 'move'; e.smolaT = Sm.co || 5; } return true; }
    if (e.state === 'move' && wArenie && e.smolaT <= 0 && adx > (Sm.minZasieg || 90) && adx < (Sm.zasieg || 400) && !p.dead) { e.state = 'zamachS'; e.t = 0; e.vx = 0; return true; } }
  return false; }
function rysujWroga9(c, e) { const S = e.def.spec || {};
  if (S.wiez && e.sluga && !e.sluga.dead && e.sluga.state !== 'zrywa') { const s2 = e.sluga; glow(c, s2.x, s2.y - s2.h * .8, 26, 'rgba(200,140,255,.35)'); rysujLancuch(c, e.x + e.face * 14, e.y - e.h * .55, s2.x, s2.y - s2.h * .82, .55 + .3 * Math.sin(G.t * 7)); }
  if (S.spetany && e.szalT > 0) glow(c, e.x, e.y - e.h * .5, 55, 'rgba(200,140,255,.35)');
  if (e.state === 'pochodniaS') glow(c, e.x + e.face * 20, e.y - e.h, 34, 'rgba(255,170,60,.5)');
}
// zachowania mobów Rozdziału 8 (Próby Ognia i Wiatru) — wywoływane ze specjalWroga
function specjalWroga8(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx), wArenie = !e.arena || e.in, [AL, AR] = granicaAreny();
  // Salamandra: biegnąc, zostawia za sobą płonący ślad
  if (S.slad && wArenie && Math.abs(e.vx) > 40) { e.sladT = (e.sladT || 0) - dt; if (e.sladT <= 0) { e.sladT = S.slad.co || .14; dodajOgien(e.x - e.face * 30, S.slad); } }
  // Iskrzak: dobiega do bohatera, rozżarza się i wybucha (zabity wcześniej po prostu gaśnie)
  if (S.wybuch) { const Wb = S.wybuch;
    if (e.state === 'zar') { e.vx = 0; if (Math.random() < dt * 30) G.parts.push({ x: e.x + rnd(-14, 14), y: e.y - e.h * .6, vx: rnd(-80, 80), vy: rnd(-140, -40), life: .35, max: .35, col: Math.random() < .5 ? '#fff0a0' : '#ff8a2a', size: 3, grav: 200 });
      if (e.t >= (Wb.zar || .8)) { e.dead = true; wybuch(e.x, GROUND, Wb.promien || 95, Wb.obrazenia || 32, d.snd.wybuch); burst(e.x, e.y - e.h * .5, 26, '#ffcf4a', 320, .5, 4, 200); } return true; }
    if (e.state === 'move' && wArenie && !p.dead && adx < (Wb.zasieg || 70) && Math.abs(p.y - e.y) < 130) { e.state = 'zar'; e.t = 0; e.vx = 0; text(e.x, e.y - e.h - 12, '!', '#ffcf4a', 22); graj(d.snd.zar, 'charge'); return true; } }
  // Żarowiec: każdy cios go rozgrzewa; przegrzany wybucha falą ognia (pasek żaru nad głową)
  if (S.zar) { const Z = S.zar; e.zarT = (e.zarT || 0) + dt; if (e.zarT > (Z.stygniecie || 2.5) && e.zar > 0) { e.zar--; e.zarT = 0; }
    if (e.state === 'rozgrzany') { e.vx = 0; if (Math.random() < dt * 25) G.parts.push({ x: e.x + rnd(-30, 30), y: e.y - rnd(10, e.h), vx: rnd(-30, 30), vy: rnd(-90, -40), life: .5, max: .5, col: Math.random() < .5 ? '#ffd27a' : '#ff6a20', size: 3, grav: 0 });
      if (e.t >= (Z.ostrzezenie || .9)) { e.state = 'wybucha'; e.t = 0; e.zar = 0; shake(10); G.fx.push({ k: 'ring', x: e.x, y: GROUND - 4, r: 10, R: Z.promien || 150, t: 0, d: .4, col: '255,140,40', flat: 1 }); burst(e.x, e.y - e.h * .5, 40, '#ff8a2a', 380, .7, 5); graj(d.snd.wybuch, 'boom');
        if (Math.abs(p.x - e.x) < (Z.promien || 150) && p.y > GROUND - 170 && !p.dead) ranRedan(Z.obrazenia || 32, e.x, { nieblok: 1 }); } return true; }
    if (e.state === 'wybucha') { e.vx = 0; if (e.t >= .55) { e.state = 'move'; e.cd = Math.max(e.cd, .6); } return true; }
    if ((e.zar || 0) >= (Z.max || 6) && e.state !== 'stun' && e.state !== 'strike') { e.state = 'rozgrzany'; e.t = 0; e.vx = 0; text(e.x, e.y - e.h - 16, 'Przegrzany! Odskocz!', '#ffae4a', 15); graj(d.snd.zar, 'charge'); return true; } }
  // Wichrzyk: nabiera powietrza i zdmuchuje bohatera do tyłu
  if (S.podmuch) { const Pm = S.podmuch, zs = Pm.zasieg || 420;
    if (e.state === 'wdech') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= (Pm.wdech || .7)) { e.state = 'podmuch'; e.t = 0; e.traf = 0; graj(d.snd.podmuch, 'wiatr'); } return true; }
    if (e.state === 'podmuch') { e.vx = 0; const w = (p.x - e.x) * e.face; if (w > -10 && w < zs && Math.abs(p.y - e.y) < 170 && !p.dead) { p.ciag = (p.ciag || 0) + e.face * (Pm.sila || 620) * (1 - w / (zs * 1.4)); if (!e.traf) { e.traf = 1; ranRedan(Pm.obrazenia || 10, e.x, { nieblok: 1, noKb: 1 }); } }
      if (Math.random() < dt * 40) G.parts.push({ x: e.x + e.face * rnd(30, 80), y: e.y - rnd(20, e.h * .8), vx: e.face * rnd(500, 750), vy: rnd(-30, 30), life: .45, max: .45, col: Math.random() < .5 ? '#ffffff' : '#bfe6ff', size: 2.5, grav: 0 });
      if (e.t >= (Pm.czas || .6)) { e.state = 'rec'; e.t = 0; e.podT = (Pm.co || 4.5) * rnd(.8, 1.2); } return true; }
    if (e.state === 'move' && wArenie && !p.dead) { e.podT = (e.podT == null ? rnd(1, 2.5) : e.podT) - dt; if (e.podT <= 0 && adx < zs * .85 && adx > 70) { e.state = 'wdech'; e.t = 0; e.vx = 0; return true; } } }
  // Harpia burzy: krąży wysoko, pikuje na bohatera, po ataku ląduje i wtedy można ją bić
  if (S.pikowanie && wArenie) { const H = S.pikowanie, wys = H.wysokosc || 190;
    if (e.state === 'move') { e.state = 'wzlot'; e.t = 0; }
    if (e.state === 'wzlot') { e.vx = 0; e.vy = 0; e.y += ((GROUND - wys) - e.y) * Math.min(1, dt * 4); e.walk += dt * 3; if (e.t >= .6) { e.state = 'krazy'; e.t = 0; e.pikT = (H.co || 3.2) * rnd(.8, 1.2); } return true; }
    if (e.state === 'krazy') { e.strona = e.strona || (Math.random() < .5 ? -1 : 1); if (Math.random() < dt * .3) e.strona = -e.strona; const cel = p.x + e.strona * (H.dystans || 170); e.vx = clamp((cel - e.x) * 2, -d.spd, d.spd); e.x = clamp(e.x + e.vx * dt, AL + 30, AR - 30); e.face = Math.sign(dx) || e.face; e.vy = 0; e.y = GROUND - wys + Math.sin(e.t2 * 3) * 12;
      e.pikT -= dt; if (e.pikT <= 0 && !p.dead) { e.state = 'celuje'; e.t = 0; e.celX = p.x; graj(d.snd.krzyk, 'roar'); } return true; }
    if (e.state === 'celuje') { e.vx = 0; e.face = Math.sign(p.x - e.x) || e.face; if (e.t < (H.celowanie || .65) * .7) e.celX = clamp(p.x, AL + 30, AR - 30); e.y = GROUND - wys - 24 * Math.min(1, e.t / .3);
      if (e.t >= (H.celowanie || .65)) { e.state = 'pikuje'; e.t = 0; e.x0 = e.x; e.y0 = e.y; e.trafiona = 0; } return true; }
    if (e.state === 'pikuje') { const T = Math.max(.25, Math.hypot(e.celX - e.x0, GROUND - e.y0) / (H.predkosc || 720)), k = clamp(e.t / T, 0, 1); e.x = lerp(e.x0, e.celX, k); e.y = lerp(e.y0, GROUND, k); e.face = Math.sign(e.celX - e.x0) || e.face;
      if (!e.trafiona && Math.abs(p.x - e.x) < 46 && Math.abs((p.y - 55) - (e.y - e.h * .5)) < 75 && !p.dead) { e.trafiona = 1; ranRedan(H.obrazenia || 28, e.x); }
      if (k >= 1) { e.state = 'laduje'; e.t = 0; e.y = GROUND; e.vy = 0; burst(e.x, GROUND, 16, '#c8ccd6', 240, .5, 3, 400); shake(4); } return true; }
    if (e.state === 'laduje') { e.vx = 0; e.y = GROUND; e.face = Math.sign(dx) || e.face; if (adx < d.range && e.cd <= 0 && !p.dead && e.t > .35) { e.state = 'wind'; e.t = 0; return true; } if (e.t >= (H.ladowanie || 1.8)) { e.state = 'wzlot'; e.t = 0; } return true; } }
  // Chmurnik: dryfuje nad areną, zaznacza miejsce na ziemi i uderza tam piorunem
  if (S.burza && wArenie) { const B8 = S.burza; e.vy = 0; e.y = GROUND - (B8.wysokosc || 80) + Math.sin(G.t * 2 + e.t2) * 8;
    if (e.state === 'laduje') { e.vx = 0; if (e.t >= (B8.ostrzezenie || 1) - .15) { e.state = 'strzela'; e.t = 0; } return true; }
    if (e.state === 'strzela') { e.vx = 0; if (e.t >= .5) { e.state = 'dryf'; e.t = 0; e.burT = (B8.co || 3.5) * rnd(.85, 1.2); } return true; }
    if (e.state === 'wind' || e.state === 'strike' || e.state === 'rec' || e.state === 'stun') e.state = 'dryf';
    e.state = 'dryf'; e.face = Math.sign(dx) || e.face; const cel = p.x - (Math.sign(dx) || 1) * (B8.dystans || 170); e.vx = lerp(e.vx, clamp((cel - e.x) * 1.5, -d.spd, d.spd), Math.min(1, dt * 2)); e.x = clamp(e.x + e.vx * dt, AL + 30, AR - 30); e.walk += dt * 2;
    e.burT = (e.burT == null ? rnd(1, 2) : e.burT) - dt; if (e.burT <= 0 && !p.dead && adx < 650) { e.state = 'laduje'; e.t = 0; e.vx = 0; dodajPiorun(p.x, { ostrzezenie: B8.ostrzezenie || 1, obrazenia: B8.obrazenia || 28, promien: B8.promien || 48 }); graj(d.snd.ladowanie, 'zap'); } return true; }
  return false; }
// dodatki rysowane przy mobach Rozdziału 8 (pasek żaru, poświata, smugi wiatru)
function rysujWroga8(c, e) { const S = e.def.spec || {};
  if (S.zar && (e.zar > 0 || e.state === 'rozgrzany')) { const b = box(e), k = e.state === 'rozgrzany' ? 1 : clamp(e.zar / (S.zar.max || 6), 0, 1); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(e.x - 22, b.y - 22, 44, 6); c.fillStyle = k > .8 ? '#ffe27a' : '#ff7a20'; c.fillRect(e.x - 21, b.y - 21, 42 * k, 4); }
  if (e.state === 'rozgrzany') glow(c, e.x, e.y - e.h * .5, e.h * (.8 + .2 * Math.sin(G.t * 20)), 'rgba(255,150,40,.45)');
  if (e.state === 'zar') glow(c, e.x, e.y - e.h * .5, 50 + 25 * Math.sin(G.t * 26), 'rgba(255,220,120,.55)');
  if (e.state === 'wdech') glow(c, e.x, e.y - e.h * .5, 46, 'rgba(220,240,255,.35)');
  if (e.state === 'laduje' && S.burza) glow(c, e.x, e.y - e.h * .5, 60, `rgba(255,250,160,${.3 + .2 * Math.sin(G.t * 30)})`);
}
// zachowania mobów Rozdziału 7 (Wymiar Żywiołów) — wywoływane ze specjalWroga
function specjalWrogaProb(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx), wArenie = !e.arena || e.in;
  const granice = () => G.arena ? [G.arena[0] + 25, G.arena[1] - 25] : [G.camX + 25, G.camX + W - 25];
  // Toczygłaz: zwija się w kulę i toczy przez arenę, odbijając się od krawędzi; potem oszołomiony
  if (S.toczenie) { const T = S.toczenie;
    if (e.state === 'zwija') { e.vx = 0; if (e.t >= (T.zwijanie || .45)) { e.state = 'toczy'; e.t = 0; e.odbicia = 0; e.trafT = 0; e.face = Math.sign(dx) || e.face; graj(d.snd.toczenie, 'charge'); } return true; }
    if (e.state === 'toczy') { e.vx = e.face * (T.predkosc || 430); e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 18; e.trafT -= dt; const [L, R] = granice();
      if (e.x < L || e.x > R) { e.x = clamp(e.x, L, R); e.face = -e.face; e.odbicia++; shake(5); burst(e.x, GROUND - 20, 14, '#8a7258', 220, .5, 4, 600); }
      if (Math.random() < dt * 30) G.parts.push({ x: e.x - e.face * 20, y: GROUND - 4, vx: -e.face * rnd(40, 120), vy: rnd(-90, -30), life: .4, max: .4, col: '#7a6650', size: rnd(2, 5), grav: 600 });
      if (e.trafT <= 0 && Math.abs(p.x - e.x) < e.w * .55 + 18 && p.y > GROUND - e.h * .85 && !p.dead) { e.trafT = .8; ranRedan(T.obrazenia || d.dmg, e.x - e.face * 30); }
      if (e.odbicia >= (T.odbicia || 2) || e.t > (T.czas || 3.5)) { e.state = 'oszolom'; e.t = 0; e.vx = 0; burst(e.x, e.y - e.h * .6, 10, '#ffe27a', 160, .6, 3); } return true; }
    if (e.state === 'oszolom') { e.vx = 0; if (e.t >= (T.oszolomienie || 2)) { e.state = 'move'; e.tocT = (T.co || 6) * rnd(.8, 1.2); } return true; }
    if (e.state === 'move' && wArenie) { e.tocT = (e.tocT == null ? rnd(1, 2.2) : e.tocT) - dt; if (e.tocT <= 0 && adx > 140) { e.state = 'zwija'; e.t = 0; e.vx = 0; return true; } } }
  // Magnetyt: przyciąga bohatera magnetyzmem, potem uderza; wyrwiesz się, biegnąc w drugą stronę albo skacząc
  if (S.magnes) { const Mg = S.magnes;
    if (e.state === 'przyciaga') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (p.onGround && !p.dead && adx < (Mg.zasieg || 480) * 1.2) p.ciag = (p.ciag || 0) - Math.sign(dx) * (Mg.sila || 190);
      if (Math.random() < dt * 20) { const k = Math.random(); G.parts.push({ x: lerp(p.x, e.x, k), y: lerp(p.y - 50, e.y - e.h * .55, k) + rnd(-8, 8), vx: -Math.sign(dx) * 260, vy: 0, life: .35, max: .35, col: Math.random() < .5 ? '#5fc8ff' : '#d0f0ff', size: 3, grav: 0 }); }
      if (adx < (d.range || 110) * .9 && !p.dead) { e.state = 'wind'; e.t = 0; e.vx = 0; e.magT = (Mg.co || 7) * rnd(.8, 1.2); return true; }
      if (e.t >= (Mg.czas || 1.8)) { e.state = 'move'; e.magT = (Mg.co || 7) * rnd(.8, 1.2); } return true; }
    if (e.state === 'move' && wArenie && !p.dead) { e.magT = (e.magT == null ? rnd(1.5, 3) : e.magT) - dt; if (e.magT <= 0 && adx < (Mg.zasieg || 480) && adx > 130) { e.state = 'przyciaga'; e.t = 0; e.vx = 0; graj(d.snd.magnes, 'charge'); text(e.x, e.y - e.h - 16, 'Przyciąga!', '#9fdcff', 15); return true; } } }
  // Meduza: unosi się w powietrzu, dryfuje do bohatera i parzy; po śmierci zostawia spowalniającą kałużę
  if (S.lot && wArenie) { const Lt = S.lot; e.vy = 0; e.y = GROUND - (Lt.wysokosc || 70) + Math.sin(G.t * 2.2 + e.t2) * 10;
    if (e.state === 'atakuje') { e.vx = 0; if (e.t >= .3 && !e.uzadlila) { e.uzadlila = 1; if (adx < (Lt.zasiegAtaku || 80) && !p.dead) ranRedan(Lt.obrazenia || d.dmg, e.x); burst(e.x + e.face * 30, e.y - 30, 10, '#9ff', 200, .4, 3); } if (e.t >= .7) { e.state = 'lot'; e.t = 0; e.uzadlila = 0; e.cd = Lt.odnowienie || 1.6; } return true; }
    e.state = 'lot'; e.face = Math.sign(dx) || e.face; const cel = adx > 45 ? Math.sign(dx) * (Lt.predkosc || 95) : 0; e.vx = lerp(e.vx, cel, Math.min(1, dt * 2)); e.x += e.vx * dt; if (G.arena) e.x = clamp(e.x, G.arena[0] + 20, G.arena[1] - 20);
    if (adx < 70 && e.cd <= 0 && !p.dead) { e.state = 'atakuje'; e.t = 0; graj(d.snd.atak, 'zap'); }
    e.walk += dt * 3; return true; }
  // Krab pancerny: obraca się powoli; od przodu zasłania się szczypcami (pancerz w trafWroga0)
  if (S.pancerz && e.state === 'move' && wArenie) { const Pz = S.pancerz, chce = Math.sign(dx) || e.face;
    if (chce !== e.face) { e.obrotT = (e.obrotT || 0) + dt; if (e.obrotT >= (Pz.obrot || .9)) { e.face = chce; e.obrotT = 0; } } else e.obrotT = 0;
    const mv = chce === e.face && adx > d.range * .75 ? e.face : 0; e.vx = mv * d.spd; e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; if (G.arena) e.x = clamp(e.x, G.arena[0] + 15, G.arena[1] - 15);
    if (chce === e.face && adx < d.range && e.cd <= 0 && !p.dead) { e.state = 'wind'; e.t = 0; e.vx = 0; }
    animujWroga(e, dt); return true; }
  // Topielica: znika w kałuży i wyłania się za plecami bohatera
  if (S.nurkowanie) { const N = S.nurkowanie;
    if (e.state === 'zanurza') { e.vx = 0; if (e.t >= .5) { e.state = 'podwoda'; e.t = 0; e.pod = true; e.cel = null; } return true; }
    if (e.state === 'podwoda') { e.vx = 0; const pod = N.pod || 1; if (e.cel == null && e.t >= pod - .4) { const [L, R] = granice(); e.cel = clamp(p.x - (p.face || 1) * (N.za || 85), L, R); }
      if (e.t >= pod) { e.x = e.cel != null ? e.cel : p.x; e.pod = false; e.state = 'wynurza'; e.t = 0; e.face = Math.sign(p.x - e.x) || 1; rozpryskV(e.x, GROUND + 8, 92); burst(e.x, GROUND - 6, 6, '#3a6f8a', 200, .5, 3, 500); graj(d.snd.wynurza, 'splash'); } return true; }
    if (e.state === 'wynurza') { e.vx = 0; if (e.t >= .4) { e.state = 'wind'; e.t = 0; e.cd = 0; e.nurT = (N.co || 5) * rnd(.85, 1.2); } return true; }
    if (e.state === 'move' && wArenie && !p.dead) { e.nurT = (e.nurT == null ? rnd(1.5, 3) : e.nurT) - dt; if (e.nurT <= 0) { e.state = 'zanurza'; e.t = 0; e.vx = 0; return true; } } }
  return false; }
function specjalWroga(e, dt) {
  const d = e.def, S = d.spec, p = G.p; if (e.wyskokT > 0) e.wyskokT -= dt; if (e.blokT > 0) e.blokT -= dt; if (e.oslT > 0) { e.oslT -= dt; if (e.oslT <= 0) e.oslona = 0; }
  if (S.krysztal) { e.vx = 0; e.face = 1; return true; }
  if (S.odbicie) { e.vx = 0; e.face = Math.sign(p.x - e.x) || e.face; if (e.t > (S.odbicie.czas || 9)) { e.dead = true; burst(e.x, e.y - e.h / 2, 24, '#7fe0ff', 260, .5, 4); } return true; }
  if (specjalWrogaS(e, dt, S, d, p)) return true;
  if (specjalWroga3(e, dt, S, d, p)) return true;
  if (specjalWroga7(e, dt, S, d, p)) return true;
  if (specjalWrogaMur(e, dt, S, d, p)) return true;
  if (specjalWroga6(e, dt, S, d, p)) return true;
  if (specjalWroga4(e, dt, S, d, p)) return true;
  if (specjalWrogaProb(e, dt, S, d, p)) return true;   // moby prób (Ludzie, Rozdział 7); osobna nazwa, bo Krasnoludy 7 mają własną funkcję specjalWroga7
  if (specjalWroga8(e, dt, S, d, p)) return true;
  if (specjalWroga10(e, dt, S, d, p)) return true;
  if (specjalWroga11(e, dt, S, d, p)) return true;
  if (specjalWrogaK(e, dt, S, d, p)) return true;
  if (specjalWrogaT(e, dt, S, d, p)) return true;
  if (specjalWroga9(e, dt, S, d, p)) return true;
  if (S.nietykalny) { e.vx = 0; e.state = 'czar'; e.t = .1; e.oslona = 1; e.oslMax = 1; e.oslT = 99; return true; }
  if (S.kopanie) { const K = S.kopanie;
    if (e.state === 'kopie') { e.vx = 0; e.zakop = Math.min(1, e.t / .45); if (Math.random() < .6) burst(e.x, GROUND, 2, '#6b5a44', 160, .5, 3, 500); if (e.t >= .45) { e.state = 'pod'; e.t = 0; } return true; }
    if (e.state === 'pod') { const dx = p.x - e.x; e.face = Math.sign(dx) || e.face; e.vx = e.face * (K.predkosc || 230); e.x += e.vx * dt; if (G.arena && e.in) e.x = clamp(e.x, G.arena[0] + 15, G.arena[1] - 15); if (Math.random() < dt * 25) G.parts.push({ x: e.x + rnd(-20, 20), y: GROUND - 6, vx: rnd(-40, 40), vy: rnd(-160, -60), life: .5, max: .5, col: '#5a4a38', size: rnd(3, 6), grav: 700 });
      if (Math.abs(dx) < 18 || e.t > (K.maxCzas || 3.2)) { e.state = 'wybuch'; e.t = 0; e.vx = 0; e.wx = clamp(p.x, G.arena ? G.arena[0] + 20 : -1e9, G.arena ? G.arena[1] - 20 : 1e9); graj(d.snd.kopanie, 'boom'); } return true; }
    if (e.state === 'wybuch') { e.vx = 0; e.x = e.wx; if (e.t >= (K.ostrzezenie || .6)) { e.pod = false; e.zakop = 0; e.state = 'rec'; e.t = 0; e.wyskokT = .5; e.vy = -(K.podrzut || 650); shake(8); burst(e.x, GROUND, 26, '#7a6650', 320, .7, 5, 600); G.fx.push({ k: 'ring', x: e.x, y: GROUND - 4, r: 8, R: 90, t: 0, d: .3, col: '190,160,120', flat: 1 }); graj(d.snd.atak, 'boom');
        if (Math.abs(p.x - e.x) < (K.zasieg || 60) && p.y > GROUND - 90 && !p.dead) { if (ranRedan(K.obrazenia || d.dmg, e.x, { nieblok: 1 })) { p.vy = Math.min(p.vy, -520); } } e.kopT = (K.co || 6) * rnd(.8, 1.2); } return true; }
    if (e.state === 'move' && (!e.arena || e.in)) { e.kopT = (e.kopT == null ? rnd(.8, 1.8) : e.kopT) - dt; if (e.kopT <= 0 && Math.abs(p.x - e.x) > (K.odleglosc || 170)) { e.state = 'kopie'; e.t = 0; e.pod = true; graj(d.snd.kopanie, 'boom'); return true; } } }
  if (S.oslona && e.state === 'move' && (!e.arena || e.in)) { const O = S.oslona; e.osT = (e.osT == null ? rnd(1, 2.5) : e.osT) - dt;
    if (e.osT <= 0) { const cel = G.enemies.filter(q => q !== e && !q.dead && !q.pod && !(q.def.spec || {}).krysztal && !(q.def.spec || {}).nietykalny && !(q.oslona > 0) && Math.abs(q.x - e.x) < (O.zasieg || 650)).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      if (cel) { e.state = 'czar'; e.t = 0; e.cel = cel; e.vx = 0; e.face = Math.sign(cel.x - e.x) || e.face; } else e.osT = 1; } }
  if (e.state === 'czar') { const O = S.oslona; e.vx = 0; if (Math.random() < .5) G.parts.push({ x: e.x + e.face * 20, y: e.y - e.h * .8, vx: rnd(-30, 30), vy: rnd(-60, -20), life: .5, max: .5, col: '#ffb347', size: 3, grav: 0 });
    if (e.t >= (O.zamach || .7) && !e.rzucil) { e.rzucil = 1; const q = e.cel; if (q && !q.dead && !q.pod) { q.oslona = O.wytrzymalosc || 120; q.oslMax = q.oslona; q.oslT = O.czas || 8; graj(d.snd.oslona, 'shield'); for (let i = 0; i < 16; i++) G.parts.push({ x: e.x + (q.x - e.x) * i / 16, y: e.y - e.h * .7 - Math.sin(i / 16 * Math.PI) * 60, vx: 0, vy: -20, life: .5, max: .5, col: '#ffcf70', size: 4, grav: 0 }); text(q.x, q.y - q.h - 14, 'Kamienna osłona', '#ffb347', 14); } }
    if (e.t >= (O.zamach || .7) + .35) { e.state = 'move'; e.rzucil = 0; e.osT = (O.co || 7) * rnd(.85, 1.2); e.cd = Math.max(e.cd, 1); } return true; }
  if (S.zlodziej && e.podnosiT > 0) { e.podnosiT -= dt; e.vx = 0; if (e.podnosiT <= 0) e.uciekaT = S.zlodziej.ucieczka || 1.4; return true; }
  if (S.zlodziej && e.uciekaT > 0 && e.state === 'move') { e.uciekaT -= dt; e.face = -(Math.sign(p.x - e.x) || 1); e.vx = e.face * (S.zlodziej.predkosc || 240) * .85; e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; if (G.arena && e.in) e.x = clamp(e.x, G.arena[0] + 15, G.arena[1] - 15); return true; }
  if (S.zlodziej) e.kradnie = 0;
  if (S.zlodziej && e.state === 'move' && (!e.arena || e.in)) { const Z = S.zlodziej, kula = G.drops.filter(k => !k.got && k.t > .35 && Math.abs(k.x - e.x) < (Z.zasieg || 700)).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
    if (kula) { e.face = Math.sign(kula.x - e.x) || e.face; e.vx = e.face * (Z.predkosc || 240); e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; if (G.arena && e.in) e.x = clamp(e.x, G.arena[0] + 15, G.arena[1] - 15); e.kradnie = 1; if (Math.abs(kula.x - e.x) < 30) { kula.got = 1; e.lup = (e.lup || 0) + 1; e.kradnie = 0; e.podnosiT = .4; e.vx = 0; text(e.x, e.y - e.h - 14, 'Ukradł kulę!', '#ff7a6a', 15); burst(kula.x, kula.y, 14, '#ff6a50', 180, .5, 3); graj(d.snd.kradziez, 'heal'); } animujWroga(e, dt); return true; } }
  return false;
}
function poSmierciWroga(e) { if (G.efV && e.def.rig === 'spetany') { const P = POSTACIE.spetany; dodV({ n: 'rozwiew', src: P.folder + '/wolny1.png', x: e.x, y: e.y - 70, h: 495 * P.skalaObrazkow * e.def.sc, f: e.face, d: 1.25, un: 130, sxr: .1 }); rozpryskV(e.x, GROUND, 110, .55); } if (G.efV && (e.def.rig === 'wichrzyk' || e.def.rig === 'chmurnik')) { const W = e.def.rig === 'wichrzyk', P = POSTACIE[e.def.rig]; dodV({ n: 'rozwiew', src: P.folder + (W ? '/stoi2.png' : '/rozwiany1.png'), x: e.x, y: e.y - (W ? 56 : 42), h: (W ? 372 : 237) * P.skalaObrazkow * e.def.sc, f: e.face, d: .7 }); dymV(e.x, e.y, .7, 0, 'dymw'); } const S = e.def.spec || {}; smiercWrogaS(e); runaWroga(e, S); poSmierci10(e, S); poSmierciT(e, S);
  if (S.kotwica) { burst(e.x, GROUND - 60, 40, '#c89bff', 360, .7, 5); kolosPeka(); }
  if (S.odbicie) { rozpryskV(e.x, GROUND + 10, 210, .6); burst(e.x, e.y - e.h / 2, 12, '#7fe0ff', 360, .7, 4); shake(6); graj(DZWIEKI_OGOLNE.blok, 'splash'); if (Math.abs(G.p.x - e.x) < (S.odbicie.zasieg || 130) && !G.p.dead) ranRedan(S.odbicie.obrazenia || 22, e.x); text(e.x, e.y - e.h - 10, 'Odbicie!', '#7fe0ff', 16); }
  if (S.lot && S.lot.kaluza) { G.kaluze = G.kaluze || []; G.kaluze.push({ x: e.x, t: 0, czas: S.lot.kaluza.czas || 7, szer: S.lot.kaluza.szerokosc || 55, spowolnienie: S.lot.kaluza.spowolnienie || .55, rig: e.def.rig }); }
  for (let i = 0; i < (e.lup || 0); i++) G.drops.push({ x: e.x, y: e.y - 40, vy: -300, vx: rnd(-90, 90), t: 0 });
  if (e.lup) text(e.x, e.y - e.h - 20, 'Odzyskane kule!', '#7dff4a', 15);
  if (S.rozpad) { const R = S.rozpad; for (let i = 0; i < (R.ile || 2); i++) { const n = spawnEnemy(R.wrog, e.x + (i % 2 ? 30 : -30), e.arena); if (n) { n.in = true; n.vy = -420; n.vx = (i % 2 ? 1 : -1) * 260; n.state = 'stun'; n.t = 0; n.stun = .3; } } burst(e.x, e.y - e.h / 2, 30, '#8a7258', 300, .8, 5); shake(6); }
  if (S.krysztal) { burst(e.x, e.y - e.h / 2, 36, '#ffb347', 340, .8, 4); burst(e.x, e.y - e.h / 2, 16, '#fff0c0', 240, .5, 2); shake(6); graj(DZWIEKI_OGOLNE.blok, 'shield'); if (!G.enemies.some(k => k !== e && !k.dead && (k.def.spec || {}).krysztal)) { dlaBossow(b => { b.krysztalyZbite = G.t; }); tytul('Kryształy zniszczone', 'Prorok jest odsłonięty!', 1.6); } }
}
// rysuje klatkę postaci dopasowaną do zadanej wysokości (efekty: kopiec, osłona, stalaktyt)
function rysujDoWys(c, rig, klatka, i, x, y, wys, face = 1, alfa = 1) { const P = POSTACIE[rig]; if (!P || !P.klatki || !P.klatki[klatka]) return false; const k = P.klatki[klatka], im = obraz(P.folder + '/' + k[((i % k.length) + k.length) % k.length]); if (!im || !im.naturalHeight) return false;
  const sk = wys / im.naturalHeight, w = im.naturalWidth * sk; c.save(); c.globalAlpha *= alfa; c.translate(x, y); if (face < 0 && P.patrzy !== 'lewo') c.scale(-1, 1); c.drawImage(im, -w / 2, -wys, w, wys); c.restore(); return true; }
function rysujKrysztal(c, e) { const h = e.h, x = e.x, y = e.y, pul = .5 + .5 * Math.sin(G.t * 4 + e.x);
  glow(c, x, y - h * .5, h * .9, `rgba(255,170,60,${.25 + .15 * pul})`);
  if (maKlatki(e.def.rig)) { const kl = e.hp < e.max * .55 ? 'pekniety' : 'stoi', rys = () => rysujKlatke(c, e.def.rig, kl, x, y + 4, 1, e.def.sc); rys(); if (e.flash > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .6; rys(); c.restore(); } }
  else { c.save(); c.translate(x, y); const pk = [[0, -h], [h * .22, -h * .55], [h * .14, 0], [-h * .14, 0], [-h * .22, -h * .55]];
  c.beginPath(); pk.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); const g = c.createLinearGradient(-h * .2, -h, h * .2, 0); g.addColorStop(0, '#ffe7a8'); g.addColorStop(.5, '#e89a32'); g.addColorStop(1, '#8a4a12'); c.fillStyle = g; c.fill(); c.strokeStyle = '#4a2a0a'; c.lineWidth = 2.5; c.stroke();
  c.strokeStyle = 'rgba(255,250,220,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -h); c.lineTo(-h * .05, -h * .3); c.stroke();
  [[-h * .3, -h * .3, .55], [h * .3, -h * .25, .5]].forEach(([a, b, k]) => { c.beginPath(); c.moveTo(a, 0); c.lineTo(a * 1.4, b); c.lineTo(a * .6, 0); c.closePath(); c.fillStyle = '#c9802a'; c.fill(); c.stroke(); });
  if (e.flash > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .6; c.beginPath(); pk.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.fillStyle = '#fff'; c.fill(); } c.restore(); }
  // promień osłony do bossa
  dlaBossow(b => { if (b.stan !== 'walka' && b.stan !== 'intro') return; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,180,70,${.35 + .3 * pul})`; c.lineWidth = 3 + 2 * pul; c.setLineDash([10, 8]); c.lineDashOffset = -G.t * 60; c.beginPath(); c.moveTo(x, y - h * .8); c.quadraticCurveTo((x + b.x) / 2, y - h - 60, b.x, b.y - b.h * .55); c.stroke(); c.restore(); });
}
function rysujKopiec(c, e) { const pod = e.state === 'pod' || e.state === 'wybuch', k = e.state === 'kopie' ? e.zakop || 0 : 1, x = e.state === 'wybuch' ? e.wx : e.x;
  if (e.state === 'wybuch') { const K = (e.def.spec || {}).kopanie || {}, z = clamp(e.t / (K.ostrzezenie || .6), 0, 1), pul = .5 + .5 * Math.sin(G.t * 24); c.strokeStyle = `rgba(255,120,60,${.45 + .45 * pul})`; c.lineWidth = 3; c.beginPath(); c.ellipse(x, GROUND - 2, 30 + z * 34, 8 + z * 6, 0, 0, 7); c.stroke();
    c.strokeStyle = `rgba(255,${150 + 60 * pul},70,.9)`; c.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI * 2 + 0.3; c.beginPath(); c.moveTo(x, GROUND - 2); c.lineTo(x + Math.cos(a) * (14 + z * 40), GROUND - 2 + Math.sin(a) * (4 + z * 8)); c.stroke(); } }
  const R = e.def.rig, PK = POSTACIE[R] && POSTACIE[R].klatki;
  if (PK && PK.kopiec && (pod || k > .3)) { const wyb = e.state === 'wybuch' && PK.kopiec_wybuch, wys = (wyb ? 60 : 40 + Math.sin(G.t * 14) * 3) * Math.min(1, Math.max(k, .3)); rysujDoWys(c, R, wyb ? 'kopiec_wybuch' : 'kopiec', Math.floor(G.t * 7), x, GROUND + 6, wys, e.face); return; }
  if (pod || k > .3) { const wz = (20 + Math.sin(G.t * 14) * 2) * Math.min(1, k) * (e.state === 'wybuch' ? 1.35 : 1); glow(c, x, GROUND - 4, 60, 'rgba(255,170,80,.18)'); c.beginPath(); c.ellipse(x, GROUND + 2, 40, wz, 0, Math.PI, 0); c.fillStyle = '#8a6e4e'; c.fill(); c.strokeStyle = '#2a1e14'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#b59472'; c.beginPath(); c.ellipse(x - 8, GROUND - wz * .35, 20, wz * .45, 0, Math.PI, 0); c.fill();
    for (let i = 0; i < 4; i++) { c.fillStyle = '#3e3022'; c.beginPath(); c.arc(x - 22 + i * 15 + Math.sin(G.t * 9 + i) * 2, GROUND - wz * .4 - (i % 2) * 4, 3.5, 0, 7); c.fill(); } }
}

// ===== Rozdział 10: Marsz na Valdor — Nadina (grywalna), wybór drużyny, bitwa w tle, ostrzał dział, żołnierze Koraga, Generał, ratunek =====
const FXN = n => 'assets/postacie/nadina2/efekty/' + n;
// rysuje klatkę dopasowaną do szerokości (z dowolnej postaci/rekwizytu)
function szerRig(c, rig, kl, i, x, y, szer, alfa = 1, face = 1) { const P = POSTACIE[rig], k = P && P.klatki && P.klatki[kl]; if (!k) return; const lista = [].concat(k), im = obraz(P.folder + '/' + lista[((i % lista.length) + lista.length) % lista.length]); if (!im || !im.naturalWidth) return; rysujDoWys(c, rig, kl, i, x, y, szer * im.naturalHeight / im.naturalWidth, face, alfa); }
// obrazek wyśrodkowany i obrócony (kula armatnia, sieć w locie)
function obrazObrot(c, src, x, y, szer, rot, alfa = 1) { const im = obraz(src); if (!im || !im.naturalWidth) return; const h = szer * im.naturalHeight / im.naturalWidth; c.save(); c.globalAlpha *= alfa; c.translate(x, y); c.rotate(rot); c.drawImage(im, -szer / 2, -h / 2, szer, h); c.restore(); }
function init10() { Object.assign(G, { efN: [], kaluzeN: [], mglyN: [], lodyN: [], paraN: [], faleN: [], sieci: [], pieczecie: [], kule10: [], leje: [], lezace: G.lezace || [] }); init11(); }

// --- Chłód i zamrożenie (zaklęcia Nadiny) ---
function odpornyNaLod(e) { const S = (e.def && e.def.spec) || {}; return !!(S.sztandar || S.nietykalny || S.kotwica || S.krysztal || S.odbicie); }
function dodajChlod(e, n) { if (!e || e.dead || !(n > 0) || odpornyNaLod(e) || e.zamrozT > 0) return;
  e.chlod = Math.min(3, (e.chlod || 0) + n); e.chlodT = 4.5;
  for (let i = 0; i < 6; i++) G.parts.push({ x: e.x + rnd(-18, 18), y: e.y - rnd(10, e.h), vx: rnd(-30, 30), vy: rnd(-40, 10), life: .5, max: .5, col: Math.random() < .5 ? '#cfefff' : '#8fd4ff', size: 3, grav: 0 });
  if (e.chlod >= 3) zamroz(e, 2 + (MOD().zamrozCzas || 0)); }
function zamroz(e, czas) { if (!e || e.dead || odpornyNaLod(e)) return; e.chlod = 0; e.chlodT = 0;
  if (e.isBoss) { e.mrozT = czas * .8; text(e.x, e.y - e.h - 26, 'Skuty mrozem!', '#bfefff', 16); burst(e.x, e.y - e.h * .5, 24, '#cfefff', 220, .5, 3); return; }
  e.zamrozT = czas; e.vx = 0; if (e.state !== 'skokP') { e.state = 'move'; e.t = 0; } text(e.x, e.y - e.h - 16, 'Zamrożony!', '#bfefff', 15); burst(e.x, e.y - e.h * .5, 18, '#cfefff', 200, .5, 3);
  if (MOD().rosa && HB.zasob && HB.zasob.regenKaluza) dodajZasob(MOD().rosa); }
function roztrzaskaj(e, dmg) { e.zamrozT = 0; if (G.efV) dodV({ n: 'rozwiew', src: FXN('blok_peka.png'), x: e.x, y: e.y - e.h * .55, h: e.h * 1.5, f: 1, d: .5, un: 6, ro: .35, sxr: 0 }); shake(5); graj((HB.dzwieki && HB.dzwieki.roztrzaskanie) || DZWIEKI_OGOLNE.blok, 'shield'); text(e.x, e.y - e.h - 32, 'Roztrzaskany!', '#e8fbff', 17);
  const m = MOD(); if (m.odlamki) for (const q of targets()) if (q !== e && !q.isBoss && Math.abs(q.x - e.x) < 140) { trafWroga(q, Math.round(dmg * m.odlamki), Math.sign(q.x - e.x) || 1, { kb: 160 }); dodajChlod(q, 1); } }
function wKaluzy(x) { return (G.kaluzeN || []).some(k => Math.abs(x - k.x) < k.szer * .5); }
function wMgle(x) { return (G.mglyN || []).find(m => Math.abs(x - m.x) < m.r); }
function wParze(x) { return (G.paraN || []).some(m => Math.abs(x - m.x) < m.r); }
// spowolnienie wroga: Chłód, lecząca mgła; przyspieszenie: bęben dobosza
function spowWroga(e) { let k = 1; if (e.spowH > G.t) k *= e.spowHm || .75; if (e.chlodT > 0 && e.chlod) k *= 1 - .15 * e.chlod; const mg = wMgle(e.x); if (mg) k *= mg.spow || .5; if (e.doping > 0) k *= e.dopingMn || 1.35; return k; }
// klęczenie (scena ratunku): która klatka u którego bohatera
const KLECZY = { nadina: ['kleczy', 0], redan_klatki: ['przysiad', 0], matrox: ['kleczy', 0] };

// --- wybór w dialogu (np. kto idzie do zamku) i kim grasz ---
const IMIE = id => (BOHATEROWIE[id] || {}).imie || id || '';
function trzeciBohater() { return ['redan', 'matrox', 'nadina'].find(id => id !== M.bohater && id !== M.towarzysz) || 'redan'; }
function pokazWybor(pytanie, opcje, cb) { G.stan = 'wybor'; G.wybor = { pytanie, opcje, sel: 0, cb, t: 0, rects: [] }; G.dlg = null; }
function wyborDruzyny(Wb, dalej) {
  pokazWybor(Wb.pytanie || 'Wybierz', Wb.opcje.map(o => ({ tekst: o.tekst, opis: o.opis || '' })), k => { const O = Wb.opcje[k]; M._wybor = O.klucz; if (window.WYBORY) window.WYBORY.set(Wb.id || M.id, O.klucz);
    const D = O.druzyna || [M.bohater], poGraczu = gk => { const g = D[gk], t = D.find(x => x !== g) || null; ustawBohatera(g, t); if (O.dialog && O.dialog.length) scena(O.dialog, dalej); else dalej(); };
    if (D.length > 1) pokazWybor(Wb.pytanieGracz || 'Kim grasz?', D.map(id => { const B = BOHATEROWIE[id] || {}, L = window.ROZWOJ_API ? ROZWOJ_API.poziom(id).poziom : 1; return { tekst: B.imie, opis: (B.klasa || '') + ' · poziom ' + L + (D.length > 1 ? ' · drugi bohater idzie jako towarzysz' : '') }; }), poGraczu);
    else poGraczu(0); }); }
function ustawBohatera(g, t) { M.bohater = g; M.towarzysz = t; HB = BOHATEROWIE[g] || BOHATEROWIE.redan; HB.dzwieki = HB.dzwieki || {}; const x = G.p.x, y = G.p.y, face = G.p.face;
  wczytajMody(); spawnRedan(x); G.p.y = y; G.p.face = face; G.p.iframes = 0; wszyscyTowarzysze12(); ustawDruzyne(); stworzTowarzysza(); stworzTowarzysza2(); stworzNadine(); if (window.DZW && DZW.wczytaj) DZW.wczytaj(plikiDzwiekow()); }
// towarzysz, który walczy jak sojuszniczka (Nadina): zamiast zwykłego towarzysza dostaje pole sojuszniczka
function ustawDruzyne() { if (M._sojOryg === undefined) M._sojOryg = M.sojuszniczka || null; const T = M.towarzysz && BOHATEROWIE[M.towarzysz];
  if (T && T.sojuszniczka && M.towarzysz !== M.bohater) { const L = window.ROZWOJ_API ? ROZWOJ_API.poziom(M.towarzyszPoziomGracza ? M.bohater : M.towarzysz).poziom : 1, mn = 1 + .03 * (L - 1), S = T.sojuszniczka;
    M.sojuszniczka = Object.assign({}, S, { bohater: M.towarzysz, obrazenia: Math.round(S.obrazenia * mn), fala: Object.assign({}, S.fala, { obrazenia: Math.round(((S.fala || {}).obrazenia || 26) * mn) }) }); M._towSoj = M.towarzysz; }
  else { M.sojuszniczka = M._sojOryg; M._towSoj = null; } }
function filtrLinii(l) { const o = [l[2], l[3]].find(x => x && typeof x === 'object'); if (!o) return true;
  if (o.gdy && !(Array.isArray(o.gdy) ? o.gdy.includes(M._wybor) : o.gdy === M._wybor)) return false;
  if (o.gracz && !(Array.isArray(o.gracz) ? o.gracz.includes(M.bohater) : o.gracz === M.bohater)) return false;
  if (o.bezGracza && (Array.isArray(o.bezGracza) ? o.bezGracza.includes(M.bohater) : o.bezGracza === M.bohater)) return false;
  if (o.zTow && !(Array.isArray(o.zTow) ? o.zTow.includes(M.towarzysz) : o.zTow === M.towarzysz)) return false;
  return true; }
function rysujWybor(c) { const Wb = G.wybor; if (!Wb) return; const a = Math.min(1, Wb.t * 4); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, W, H);
  const n = Wb.opcje.length, bw = 640, bh = 62, gap = 14, y0 = H / 2 - (n * (bh + gap)) / 2 + 20;
  c.textAlign = 'center'; c.font = '700 22px Cinzel,serif'; c.fillStyle = '#000'; c.fillText(Wb.pytanie, W / 2 + 2, y0 - 28); c.fillStyle = '#f3dd92'; c.fillText(Wb.pytanie, W / 2, y0 - 30);
  Wb.rects = []; Wb.opcje.forEach((o, i) => { const x = W / 2 - bw / 2, y = y0 + i * (bh + gap), on = i === Wb.sel, pul = .5 + .5 * Math.sin(G.t * 5); Wb.rects.push({ x, y, w: bw, h: bh });
    c.fillStyle = on ? 'rgba(52,36,14,.96)' : 'rgba(16,10,6,.9)'; c.strokeStyle = on ? `rgba(255,${200 + 30 * pul},110,1)` : '#7a5a28'; c.lineWidth = on ? 3 : 2; c.beginPath(); rr(c, x, y, bw, bh, 9); c.fill(); c.stroke();
    c.font = '700 17px "Alegreya Sans"'; c.fillStyle = on ? '#ffe9a8' : '#e8dcc0'; c.fillText((on ? '▸ ' : '') + o.tekst, W / 2, y + (o.opis ? 27 : 37));
    if (o.opis) { c.font = '500 13px "Alegreya Sans"'; c.fillStyle = '#bba98a'; c.fillText(o.opis, W / 2, y + 48); } });
  c.font = '600 13px "Alegreya Sans"'; c.fillStyle = `rgba(243,221,146,${.55 + .45 * Math.sin(G.t * 4)})`; c.fillText('← → wybierz · ' + nazwaKl('jump') + ' / Enter — zatwierdź · albo kliknij', W / 2, y0 + n * (bh + gap) + 18);
  c.textAlign = 'left'; c.globalAlpha = 1; }
function aktualizujWybor(dt) { const Wb = G.wybor; if (!Wb) { G.stan = 'gra'; return; } Wb.t += dt; const n = Wb.opcje.length;
  if (tap('left')) Wb.sel = (Wb.sel + n - 1) % n; if (tap('right') || tap('down')) Wb.sel = (Wb.sel + 1) % n;
  let wyb = null; if (Wb.klik) { const k = Wb.klik; Wb.klik = null; Wb.rects.forEach((r, i) => { if (k.x >= r.x && k.x <= r.x + r.w && k.y >= r.y && k.y <= r.y + r.h) wyb = i; }); }
  if (wyb == null && Wb.t > .35 && tap('dalej')) wyb = Wb.sel;
  if (wyb != null) { graj(DZWIEKI_OGOLNE.dalejDialog, null); const cb = Wb.cb; G.wybor = null; G.stan = 'gra'; cb(wyb); } }

// --- bitwa w tle: walczące oddziały trzech koron i wroga (pole bitwaWTle w pliku misji) ---
function rysujBitwe(c) { const B = M.bitwaWTle; if (!B || G.tloSceny || !POSTACIE.oddzialy) return;
  const nasi = B.nasi || ['valdor'], wrogowie = B.wrogowie || ['wrog'];
  for (let r = (B.rzedy || 1) - 1; r >= 0; r--) { const gest = (B.gestosc || 150) * (1 - r * .2), off = G.camX * (B.paralaksa || .55) * (1 - r * .25), sk = (B.skala || .33) * (1 - r * .22), y0 = (B.y || 420) - r * 18, i0 = Math.floor(off / gest) - 1, n = Math.ceil(W / gest) + 3;
    c.save(); c.globalAlpha = (B.alfa || .85) * (1 - r * .3);
    for (let i = i0; i < i0 + n; i++) { const h = j => hash(i * 3.1 + r * 101 + j), x = i * gest - off + h(1) * 50, y = y0 + h(4) * 8, sp = 2 + h(9) * 2.5;
      const ty = nasi[Math.floor(h(2) * nasi.length)], tw = wrogowie[Math.floor(h(5) * wrogowie.length)], okres = 3 + h(11) * 3, ph = (G.t + h(13) * 9) % okres, pada = h(17) > .5 && ph > okres * .6, fr = Math.floor(G.t * sp + h(0) * 4) % 2;
      rysujKlatke(c, 'oddzialy', ty, x - 30 * sk * 3, y, 1, sk, { i: fr });
      rysujKlatke(c, 'oddzialy', pada ? 'pada' : tw, x + 30 * sk * 3, y, 1, sk, { i: pada ? (ph > okres * .8 ? 1 : 0) : 1 - fr }); }
    c.restore(); }
  if (B.dym !== false) { for (let i = 0; i < 4; i++) { const x = ((i * 290 - G.camX * .4) % (W + 300) + W + 300) % (W + 300) - 150, y = (B.y || 420) - 80 - (i % 2) * 40; glow(c, x, y, 90, 'rgba(40,30,30,.22)'); } } }

// --- aktualizacja: zaklęcia Nadiny, sieci, pieczęcie, ostrzał dział ---
function aktualizuj10(dt, p) {
  for (const k of G.kaluzeN) k.t += dt; G.kaluzeN = G.kaluzeN.filter(k => k.t < k.czas);
  for (const m of G.mglyN) { m.t += dt; if (Math.abs(p.x - m.x) < m.r && !p.dead && G.stan === 'gra') { m.acc += m.leczy * dt; if (m.acc >= 4) { heal(m.acc); m.acc = 0; } }
    if (Math.random() < dt * 12) G.parts.push({ x: m.x + rnd(-m.r, m.r), y: GROUND - rnd(0, 70), vx: rnd(-10, 10), vy: rnd(-30, -10), life: 1, max: 1, col: Math.random() < .5 ? 'rgba(190,240,255,.8)' : 'rgba(140,220,230,.7)', size: rnd(3, 6), grav: 0 }); }
  G.mglyN = G.mglyN.filter(m => m.t < m.czas);
  for (const l of G.lodyN) { l.t += dt; if (MOD().zmarzlinaSlad) for (const e of G.enemies) if (!e.dead && !e.pod && e.x > l.x1 - 10 && e.x < l.x2 + 10 && e.y >= GROUND - 5 && !(e.zmT > G.t)) { e.zmT = G.t + 4; zamroz(e, 1.5 + (MOD().zamrozCzas || 0)); } }
  G.lodyN = G.lodyN.filter(l => l.t < l.czas);
  for (const m of G.paraN) m.t += dt; G.paraN = G.paraN.filter(m => m.t < m.czas);
  for (const f of G.faleN) f.t += dt; G.faleN = G.faleN.filter(f => f.t < f.d);
  for (const f of G.efN) f.t += dt; G.efN = G.efN.filter(f => f.t < f.d);
  // sieci w locie
  for (const n of G.sieci) { n.t += dt; n.x += n.vx * dt; if (n.hit || p.dead || G.stan !== 'gra') continue; if (Math.abs(n.x - p.x) < 42 && n.y > p.y - p.h - 20 && n.y < p.y + 10) { n.hit = 1;
      if (p.akcja && p.akcja.typ === 'tarcza' && Math.sign(n.x - p.x) === p.face) { text(p.x, p.y - 130, 'Blok!', '#cfe8ff', 16); graj(HB.dzwieki.blok, 'shield'); }
      else if ((p.akcja && ['slizg', 'cien', 'szarza'].includes(p.akcja.typ)) || p.niew > 0 || p.siec || G.t < (p.siecOdp || 0)) { }
      else { p.siec = { ciosy: n.S.ciosy || 4, t: n.S.czas || 3.5 }; p.akcja = null; ranRedan(n.S.obrazenia || 10, n.x, { nieblok: 1, noKb: 1 }); text(p.x, p.y - p.h - 34, 'Sieć! Tnij: ' + nazwaKl('Q'), '#e8d8a8', 16); } } }
  G.sieci = G.sieci.filter(n => !n.hit && n.t < 1.2);
  // pieczęcie ciszy
  for (const s of G.pieczecie) { s.t += dt; if (!s.gas && (s.t >= s.czas || !s.wl || s.wl.dead)) { s.gas = 1; s.gT = 0; } if (s.gas) s.gT += dt; else if (Math.random() < dt * 10) G.parts.push({ x: s.x + rnd(-s.r, s.r), y: GROUND - rnd(0, 20), vx: 0, vy: rnd(-70, -30), life: .6, max: .6, col: Math.random() < .5 ? '#c89bff' : '#e8c8ff', size: 3, grav: 0 }); }
  G.pieczecie = G.pieczecie.filter(s => !s.gas || s.gT < .7);
  // ostrzał dział z murów (pole ostrzal w pliku misji)
  const O = M.ostrzal; if (O && G.stan === 'gra' && !G.bossStart && !p.dead) { G.ostrzalT = (G.ostrzalT == null ? (O.pierwszy || 3) : G.ostrzalT) - dt * (G.arena ? 1 : (O.pozaFaza != null ? O.pozaFaza : .6));
    if (G.ostrzalT <= 0) { G.ostrzalT = (O.co || 4.5) * rnd(.8, 1.2); let x = p.x + p.vx * .4 + rnd(-(O.rozrzut || 140), O.rozrzut || 140); if (G.arena) x = clamp(x, G.arena[0] + 40, G.arena[1] - 40);
      G.kule10.push({ x, t: 0, war: O.ostrzezenie || 1.4, R: O.promien || 85, dmg: O.obrazenia || 34, wr: O.wrogom != null ? O.wrogom : .5 }); } }
  for (const k of G.kule10) { k.t += dt; if (!k.wyb && k.t >= k.war) { k.wyb = 1; shake(10); graj(DZWIEKI_OGOLNE.wybuch || null, 'boom'); G.fx.push({ k: 'wybuch', x: k.x, y: GROUND, R: k.R * 1.05, t: 0, d: .8 }); G.leje.push({ x: k.x, szer: k.R * 2.1, t: 0, czas: 7 }); burst(k.x, GROUND - 10, 24, '#7a6650', 320, .7, 4, 500);
      if (Math.abs(p.x - k.x) < k.R && p.y > GROUND - k.R * 1.5 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 });
      for (const e of targets()) if (!e.isBoss && !(e.def.spec || {}).sztandar && Math.abs(e.x - k.x) < k.R) trafWroga(e, Math.round(k.dmg * k.wr), Math.sign(e.x - k.x) || 1, { kb: 300 }); } }
  G.kule10 = G.kule10.filter(k => k.t < k.war + .05); for (const l of G.leje) l.t += dt; G.leje = G.leje.filter(l => l.t < l.czas);
}
function rysuj10Ziemia(c) {
  for (const l of G.leje) obrS(c, EFV('krater1'), l.x, GROUND + 18, l.szer * .351, { alfa: clamp((l.czas - l.t) / 1.5, 0, .95) });
  for (const l of G.lezace) szerRig(c, 'rekwizyty', l.klatka, 0, l.x, GROUND + 10, l.szer, 1, l.face || 1);
  for (const k of G.kaluzeN) szerRig(c, 'nadina_fx', 'kaluza', 0, k.x, GROUND + 10, k.szer, clamp(Math.min(k.t / .3, (k.czas - k.t) / 1), 0, .9));
  for (const l of G.lodyN) szerRig(c, 'nadina_fx', 'lod', 0, (l.x1 + l.x2) / 2, GROUND + 15, Math.max(120, l.x2 - l.x1 + 70), clamp(Math.min(l.t / .2, (l.czas - l.t) / .8), 0, .95));
  for (const s of G.pieczecie) { const a = s.gas ? clamp(1 - s.gT / .7, 0, 1) : Math.min(1, s.t / .3); const pS = .78 + .22 * Math.sin(G.t * 5); glow(c, s.x, GROUND - 8, s.r * 1.2, `rgba(190,110,255,${.24 * a * pS})`); rysujDoSzer(c, 'runa', s.x, GROUND + 30, s.r * 2.3 * (.3 + .7 * easeOut(clamp(s.t / .35, 0, 1))), a * pS); }
  for (const k of G.kule10) { const z = clamp(k.t / k.war, 0, 1), pul = .5 + .5 * Math.sin(G.t * (10 + 22 * z)); glow(c, k.x, GROUND - 4, k.R, `rgba(255,70,30,${.16 + .2 * z * pul})`); c.fillStyle = `rgba(255,60,30,${.1 + .16 * z * pul})`; c.strokeStyle = `rgba(255,110,60,${.45 + .5 * pul})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(k.x, GROUND + 4, k.R, k.R * .2, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(k.x, GROUND + 4, k.R * (1 - z), k.R * .2 * (1 - z), 0, 0, 7); c.stroke(); }
}
function rysuj10Gora(c) {
  for (const k of G.kule10) if (k.t > k.war - .45) { const z = clamp((k.t - (k.war - .45)) / .45, 0, 1), sx = k.x + 300, sy = -80, x = lerp(sx, k.x, z), y = lerp(sy, GROUND - 24, z); obrazObrot(c, 'assets/postacie/rekwizyty/dzialo_kula.png', x, y, 92, Math.atan2(GROUND - 24 - sy, k.x - sx), 1); }
  for (const f of G.faleN) { const k = f.t / f.d, x = f.x + f.dir * f.zs * easeOut(Math.min(1, k)) * .75, a = clamp((1 - k) * 1.8, 0, 1); rysujDoWys(c, 'nadina_fx', 'tsunami', Math.min(3, Math.floor(k * 4.4)), x, GROUND + 12, f.ts ? 265 : 142, f.dir, a); }
  for (const m of G.mglyN) { const a = clamp(Math.min(m.t / .4, (m.czas - m.t) / .6), 0, 1) * .55; c.save(); for (let i = -1; i <= 1; i++) rysujDoWys(c, 'nadina_fx', 'mgla', 0, m.x + i * m.r * .5 + Math.sin(G.t * 1.5 + i) * 8, GROUND + 14, m.r * (i ? .66 : .86) * (1 + .05 * Math.sin(G.t * 2.2 + i * 2)), i < 0 ? -1 : 1, a); c.restore(); }
  for (const m of G.paraN) { const a = clamp(Math.min(m.t / .3, (m.czas - m.t) / .5), 0, 1) * .8; rysujDoWys(c, 'nadina_fx', 'para', 0, m.x, GROUND + 10, m.r * 1.6, 1, a); }
  for (const f of G.efN) { const P = f.rek ? 'rekwizyty' : 'nadina_fx', ile = Math.max(1, ileKlatek(P, f.klatka)), i = Math.min(ile - 1, Math.floor(f.t / f.d * ile)); rysujDoWys(c, P, f.klatka, i, f.x, f.y, f.wys, f.face || 1, clamp((f.d - f.t) / (f.d * .35), 0, 1)); }
  for (const n of G.sieci) obrazObrot(c, 'assets/postacie/rekwizyty/siec_lot.png', n.x, n.y, 120, 0, 1);
  const p = G.p; if (!G.ukryjBohatera && !p.dead) {
    if (p.siec) rysujDoWys(c, 'rekwizyty', 'siec_kokon', 0, p.x, p.y + 8, p.h * 1.12, 1, .9);
    if (p.skorupa > 0) { c.save(); const wz = wzrost(HB.postac, HB.skala || 1, .5); c.translate(p.x, p.y + 12); c.scale(.82, 1); glow(c, 0, -wz * .6, wz * .8, 'rgba(130,210,255,.25)'); rysujDoWys(c, 'nadina_fx', 'skorupa', 0, 0, 0, wz * 1.38, 1, .88); c.restore(); }   // kopuła rozciągnięta w górę, żeby obejmowała głowę
    if (p.cisza && G.stan === 'gra') { const pul = .5 + .5 * Math.sin(G.t * 8); glow(c, p.x, p.y - p.h - 18, 22, `rgba(200,120,255,${.4 + .3 * pul})`); c.font = '700 13px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = '#e8c8ff'; c.fillText('Cisza', p.x, p.y - p.h - 14); c.textAlign = 'left'; } }
}

// --- żołnierze Koraga: dobosz, sieciarz, pieczętnik, psiarz i ogary, sztandar ---
function klatka10(e, R) { const KS = klatkaWrogaS(e, R); if (KS) return KS; const KM = klatkaMur(e, R); if (KM) return KM; const K7 = klatka7(e, R); if (K7) return K7; const K6 = klatka6(e, R); if (K6) return K6; const K4 = klatka4(e, R); if (K4) return K4; const K3 = klatka3(e, R); if (K3) return K3; const KT = klatkaT(e, R); if (KT) return KT; const K11 = klatka11w(e, R); if (K11) return K11; const ma = n => ileKlatek(R, n) > 0, S = e.def.spec || {};
  if (S.ogar) { if (e.state === 'skokP' && ma('skok')) return ['skok', 0]; if (e.ucieka10 && ma('ucieka')) return ['ucieka', Math.floor(e.walk * .8)]; }
  if (S.beben) { if (e.state === 'bebni') return ['bebni', Math.floor(e.t * 5)]; if (e.state === 'uciekaB' || e.ucieka10) return ['ucieka', Math.floor(e.walk * 1.1)]; }
  if (S.siec) { if (e.state === 'siecZ') return ['siecZamach', 0]; if (e.state === 'siecR') return ['siecRzut', 0]; }
  if (S.pieczec && e.state === 'pieczecK') return ['pieczec', 0];
  if (S.psy) { if (e.state === 'gwizd') return ['gwizd', 0]; if (e.state === 'wypuszcza') return ['wypuszcza', 0]; }
  return null; }
function specjalWroga10(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx), wArenie = !e.arena || e.in, [AL, AR] = granicaAreny();
  if (S.sztandar) { e.vx = 0; e.state = 'move'; return true; }
  // Ogar: ucieka (pan nie żyje) albo skacze na bohatera na gwizd
  if (S.ogar) { if (e.ucieka10) { e.face = e.x < (AL + AR) / 2 ? -1 : 1; e.vx = e.face * 330; e.x += e.vx * dt; e.walk += dt * 12; e.state = 'move'; e.y = GROUND; if (e.x < AL - 140 || e.x > AR + 140 || e.t > 4) e.dead = true; return true; }
    if (e.state === 'skokP') { const Sk = S.ogar.skok || {}; if (!e.wyskoczyl) { e.wyskoczyl = 1; e.face = Math.sign(dx) || e.face; e.vy = -560; e.vx = e.face * Math.min(Sk.predkosc || 600, adx * 1.5 + 120); graj(d.snd.atak, 'swing'); }
      e.x += e.vx * dt; e.vy += 1800 * dt; e.y += e.vy * dt; if (!e.trafil && !p.dead && rectHit(box(e), box(p))) { e.trafil = 1; ranRedan(Sk.obrazenia || 24, e.x); }
      if (e.y >= GROUND && e.t > .15) { e.y = GROUND; e.vy = 0; e.vx = 0; e.state = 'rec'; e.t = 0; e.wyskoczyl = 0; e.trafil = 0; } if (G.arena && e.in) e.x = clamp(e.x, AL + 15, AR - 15); return true; } }
  // Dobosz: stoi z tyłu i bębni (wzmacnia sojuszników), ucieka, gdy bohater podejdzie
  if (S.beben) { const Bb = S.beben; e.uciekCd = (e.uciekCd || 0) - dt;
    if (e.state === 'uciekaB') { e.face = -(Math.sign(dx) || 1); e.vx = e.face * (Bb.predkoscUcieczki || 260); e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; if (G.arena && e.in) e.x = clamp(e.x, AL + 15, AR - 15);
      const kraw = G.arena && e.in && (e.x <= AL + 22 || e.x >= AR - 22); if (e.t > (Bb.ucieczka || 1.6) || kraw) { e.state = 'move'; e.t = 0; e.uciekCd = kraw ? 3.5 : 1.2; } return true; }
    if (wArenie && !p.dead) {
      if ((e.state === 'move' || e.state === 'bebni') && adx < 150 && e.uciekCd <= 0) { e.state = 'uciekaB'; e.t = 0; text(e.x, e.y - e.h - 12, 'Ucieka!', '#ffcf8a', 13); return true; }
      if (e.state === 'move' && adx > 170) { const cel = clamp(p.x - Math.sign(dx || 1) * (Bb.dystans || 330), AL + 40, AR - 40), dd = cel - e.x; if (Math.abs(dd) > 34) { e.face = Math.sign(dd); e.vx = e.face * d.spd; e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; return true; } e.state = 'bebni'; e.t = 0; e.vx = 0; return true; }
      if (e.state === 'bebni') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (adx > (Bb.dystans || 330) + 240) { e.state = 'move'; e.t = 0; return true; }
        e.bT = (e.bT || 0) - dt; if (e.bT <= 0) { e.bT = .42; tone(78, .09, 'triangle', .05); } for (const q of G.enemies) if (q !== e && !q.dead && Math.abs(q.x - e.x) < (Bb.zasieg || 380)) { q.doping = .3; q.dopingMn = Bb.przyspieszenie || 1.35; }
        if (Math.random() < dt * 5) G.parts.push({ x: e.x + rnd(-30, 30), y: e.y - e.h - rnd(0, 20), vx: rnd(-20, 20), vy: -45, life: .7, max: .7, col: '#ffcf8a', size: 4, grav: 0 }); return true; } } }
  // Sieciarz: rzuca sieć — bohater nie może się ruszać, dopóki jej nie przetnie
  if (S.siec) { const Sc = S.siec; e.siecT = (e.siecT == null ? rnd(1.2, 2.5) : e.siecT) - dt;
    if (e.state === 'siecZ') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= .55) { e.state = 'siecR'; e.t = 0; G.sieci.push({ x: e.x + e.face * 50, y: e.y - 78, vx: e.face * (Sc.predkosc || 620), t: 0, S: Sc }); graj(d.snd.atak, 'swing'); } return true; }
    if (e.state === 'siecR') { e.vx = 0; if (e.t >= .4) { e.state = 'move'; e.cd = Math.max(e.cd, .6); } return true; }
    if (e.state === 'move' && wArenie && e.siecT <= 0 && adx > (Sc.minZasieg || 130) && adx < (Sc.zasieg || 440) && !p.siec && !p.dead && Math.abs(p.y - e.y) < 160) { e.state = 'siecZ'; e.t = 0; e.vx = 0; e.siecT = Sc.co || 6.5; return true; } }
  // Pieczętnik: kładzie pieczęć ciszy pod bohaterem
  if (S.pieczec) { const Pc = S.pieczec; e.piecT = (e.piecT == null ? rnd(1.5, 3) : e.piecT) - dt;
    if (e.state === 'pieczecK') { e.vx = 0; if (Math.random() < .5) G.parts.push({ x: e.x + e.face * 20, y: GROUND - rnd(0, 20), vx: rnd(-30, 30), vy: rnd(-80, -30), life: .5, max: .5, col: '#c89bff', size: 3, grav: 0 });
      if (e.t >= .8 && !e.polozyl) { e.polozyl = 1; const x = clamp(p.x + rnd(-30, 30), AL + 60, AR - 60); G.pieczecie.push({ x, r: Pc.promien || 115, t: 0, czas: Pc.czas || 6, wl: e }); shake(4); arkanV(e.x + e.face * 26, .4); arkanV(x, .75); graj(d.snd.atak, 'shield'); text(x, GROUND - 130, 'Pieczęć ciszy!', '#d6a8ff', 16); }
      if (e.t >= 1.1) { e.state = 'move'; e.polozyl = 0; e.piecT = Pc.co || 9; } return true; }
    if (e.state === 'move' && wArenie && e.piecT <= 0 && adx < (Pc.zasieg || 520) && !p.dead && !G.pieczecie.some(s => s.wl === e && !s.gas)) { e.state = 'pieczecK'; e.t = 0; e.vx = 0; return true; } }
  // Psiarz: spuszcza ogary, gwizdem każe im skoczyć
  if (S.psy) { const Ps = S.psy; e.psy = (e.psy || []).filter(q => !q.dead);
    if (e.state === 'wypuszcza') { e.vx = 0; if (e.t >= .5 && !e.wypuscil) { e.wypuscil = 1; for (let i = 0; i < (Ps.ile || 2); i++) { const q = spawnEnemy(Ps.wrog || 'ogar', e.x + e.face * (30 + i * 34), e.arena); if (q) { q.in = true; q.pan = e; q.state = 'stun'; q.t = 0; q.stun = .2; e.psy.push(q); } } graj(d.snd.atak, 'roar'); text(e.x, e.y - e.h - 14, 'Bierz go!', '#ffcf8a', 15); }
      if (e.t >= .8) { e.state = 'move'; e.wypuscil = 0; e.gwT = Ps.gwizd || 7; } return true; }
    if (e.state === 'gwizd') { e.vx = 0; if (e.t >= .45 && !e.zagwizdal) { e.zagwizdal = 1; tone(1900, .22, 'sine', .06); tone(2400, .16, 'sine', .05, 0, .12); for (const q of e.psy) if (!q.dead && q.state !== 'skokP' && !(q.zamrozT > 0)) { q.state = 'skokP'; q.t = 0; } text(e.x, e.y - e.h - 14, 'Gwizd!', '#ffcf8a', 14); }
      if (e.t >= .75) { e.state = 'move'; e.zagwizdal = 0; e.gwT = Ps.gwizd || 7; } return true; }
    if (e.state === 'move' && wArenie && !e.psyWypuszczone && !p.dead) { e.psyWypuszczone = 1; e.state = 'wypuszcza'; e.t = 0; e.vx = 0; return true; }
    e.gwT = (e.gwT == null ? 3 : e.gwT) - dt; if (e.state === 'move' && wArenie && e.gwT <= 0 && e.psy.length && !p.dead) { e.state = 'gwizd'; e.t = 0; e.vx = 0; return true; } }
  return false; }
function poSmierci10(e, S) {
  if (S.psy) (e.psy || []).forEach(q => { if (!q.dead) { q.ucieka10 = 1; q.t = 0; q.state = 'move'; text(q.x, q.y - q.h - 10, 'Skomle!', '#ddd', 12); } });
  if (S.sztandar) { const b = e.wlasciciel; burst(e.x, GROUND - 160, 40, '#c89bff', 320, .7, 4); shake(8); graj(DZWIEKI_OGOLNE.blok, 'shield');
    if (b && b.stan === 'walka' && b.faza === 1) { b.sztandar = null; b.act = { n: 'wyrywa', t: 0 }; b.poza = null; b.niesieT = 0; text(e.x, GROUND - 270, 'Sztandar zachwiany!', '#e8c8ff', 20); } } }
function rysujWroga10(c, e) {
  if (e.zamrozT > 0) { c.save(); rysujDoWys(c, 'nadina_fx', 'blok', 0, e.x, e.y + 10, (e.h || 90) * 1.3, 1, 1); c.restore(); }
  else if (e.chlod > 0 && e.chlodT > 0) for (let i = 0; i < e.chlod; i++) { const x = e.x - (e.chlod - 1) * 8 + i * 16, y = e.y - e.h - 24; glow(c, x, y, 10, 'rgba(160,230,255,.6)'); c.fillStyle = '#e8fbff'; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); }
  if (e.doping > 0 && Math.random() < .12) G.parts.push({ x: e.x + rnd(-14, 14), y: e.y - e.h + rnd(-6, 10), vx: 0, vy: -50, life: .5, max: .5, col: '#ffb84a', size: 3, grav: 0 });
  if (e.state === 'pieczecK') glow(c, e.x + e.face * 20, GROUND - 10, 50, 'rgba(200,120,255,.4)'); }
function rysujSztandar(c, e) { const S = e.def.spec.sztandar || {}, pul = .5 + .5 * Math.sin(G.t * 3);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, e.x, e.y - 170, 150 + 20 * pul, `rgba(180,110,255,${.12 + .06 * pul})`); c.strokeStyle = `rgba(190,120,255,${.25 + .2 * pul})`; c.lineWidth = 2; c.setLineDash([8, 8]); c.lineDashOffset = -G.t * 30; c.beginPath(); c.ellipse(e.x, GROUND, S.zasieg || 300, 18, 0, 0, 7); c.stroke(); c.restore();
  if (e.flash > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, e.x, e.y - 180, 60, 'rgba(255,255,255,.5)'); c.restore(); }
  const y = e.y - e.h - 18; c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(e.x - 36, y, 72, 8); c.fillStyle = '#b67cff'; c.fillRect(e.x - 35, y + 1, 70 * Math.max(0, e.hp / e.max), 6);
  c.font = '700 11px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('Sztandar', e.x + 1, y - 3); c.fillStyle = '#e8c8ff'; c.fillText('Sztandar', e.x, y - 4); c.textAlign = 'left'; }

// --- Generał Koraga: obrona "Bez odwrotu" po jego śmierci i ratunek (boss.potem, boss.ratunek w pliku misji) ---
function startObronyPotem() { M.boss.obrona = M.boss.potem; G.obrPotem = true; G.enemies.forEach(e => { e.dead = true; }); startObrony(); }
function limitObrony(O, R) { return O.limitKoniec ? Math.round(lerp(O.limit || 6, O.limitKoniec, clamp(R.t / R.czas, 0, 1))) : (O.limit || 6); }
function startRatunku() { const R = M.boss.ratunek || {}, Po = M.boss.potem || {}, p = G.p; G.stan = 'ratunek'; G.rat = { t: 0, etap: 'otoczeni', R }; p.akcja = null; p.vx = 0; p.siec = null; p.cisza = false; p.skorupa = 0; p.kbT = 0; p.iframes = 99;
  G.projs = []; G.fale = []; G.pieczecie = []; G.sieci = []; G.kule10 = []; G.dq = []; G.dlg = null; G.slowmo = 0;
  dajPD(Po.doswiadczenie || 0, p.x, p.y - p.h); [...new Set(Po.wrogowie || [])].forEach(odblokuj);
  const zyw = G.enemies.filter(e => !e.dead); zyw.forEach(e => { e.zamrozT = 0; e.chlod = 0; e.state = 'move'; e.vx = 0; e.vy = 0; e.y = GROUND; e.doping = 0; });
  const L = zyw.filter(e => e.x < p.x).sort((a, b) => b.x - a.x), Pr = zyw.filter(e => e.x >= p.x).sort((a, b) => a.x - b.x), pula = Po.wrogowie || ['nadzorca'];
  while (L.length < 3) { const e = spawnEnemy(pula[L.length % pula.length], G.camX - 60 - L.length * 50, false); if (!e) break; e.in = true; L.push(e); }
  while (Pr.length < 4) { const e = spawnEnemy(pula[(Pr.length + 1) % pula.length], G.camX + W + 60 + Pr.length * 50, false); if (!e) break; e.in = true; Pr.push(e); }
  L.forEach((e, k) => { e.ratCel = p.x - 125 - k * 58; }); Pr.forEach((e, k) => { e.ratCel = p.x + 125 + k * 58; });
  tytul(R.tytul || 'Otoczeni', R.podtytul || '', 2.4); if (R.muzyka && window.DZW) window.DZW.muzyka(R.muzyka); }
function zacznijSzarze() { const R = G.rat.R, p = G.p; tytul(R.rogTytul || 'Róg Valdoru!', R.rogPodtytul || '', 2.6); shake(14); G.fx.push({ k: 'flash', t: 0, d: .5, col: '255,230,170' }); graj(R.dzwiekRogu || DZWIEKI_OGOLNE.startFazy, 'roar');
  (R.krolowie || []).filter(k => !k.gdy || k.gdy === M._wybor).forEach((k, i) => G.npc.push({ postac: k.postac, x: G.camX - 90 - i * 120, y: GROUND, face: 1, anim: {}, walk: 0, vx: 0, v: 340, cel: p.x + (k.cel != null ? k.cel : -150 - i * 90), krol: 1, sk: k.skala, cios: k.cios }));
  (R.zolnierze || []).forEach((z, i) => G.npc.push({ postac: z, x: G.camX - 200 - i * 80, y: GROUND, face: 1, anim: {}, walk: 0, vx: 0, v: 300, cel: p.x - 420 - (i % 3) * 70 + Math.floor(i / 3) * 30, krol: 1 })); }
function aktualizujRatunek(dt) { const Rt = G.rat, p = G.p; Rt.t += dt; const t = Rt.t;
  p.kleczy = Rt.etap === 'otoczeni' || Rt.etap === 'dialog' || (Rt.etap === 'rog' && t < 1.8); p.vx = 0; if (!p.onGround) { p.vy += 2100 * dt; fizyka(p, dt); }
  if (G.tow) { G.tow.kleczy = p.kleczy; G.tow.akcja = null; G.tow.stan = 'stoi'; G.tow.face = Math.sign(p.x - G.tow.x) || 1; } if (G.nad) { G.nad.stan = p.kleczy ? 'kleczy' : 'stoi'; }
  for (const e of G.enemies) { if (e.dead) continue; e.t += dt; e.t2 += dt;
    if (e.ucieka10) { e.face = 1; e.vx = 320; e.x += e.vx * dt; e.walk += dt * 11; e.state = 'move'; if (e.x > G.camX + W + 140) e.dead = true; continue; }
    if (e.ratCel != null) { const d = e.ratCel - e.x; e.vx = Math.abs(d) > 6 ? Math.sign(d) * 130 : 0; e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; e.face = Math.sign(p.x - e.x) || 1; e.state = 'move'; }
    else e.vx = 0; if (!e.def.wolf) animujWroga(e, dt); }
  if (Rt.etap === 'otoczeni' && t > 1.3) { Rt.etap = 'dialog'; scena(Rt.R.dialog || [], () => { G.stan = 'ratunek'; Rt.etap = 'rog'; Rt.t = 0; zacznijSzarze(); }); return; }
  if (Rt.etap === 'rog') {
    if (t > .9 && !Rt.ucieczka) { Rt.ucieczka = 1; for (const e of G.enemies) if (!e.dead) { e.ratCel = null; if (e.x < p.x) e.ratPada = 1; else e.ucieka10 = 1; } }
    for (const e of G.enemies) if (!e.dead && e.ratPada) { const kr = G.npc.find(n => n.krol && Math.abs(n.x - e.x) < 75); if (kr || t > 4.5) { if (kr) { kr.klatka = kr.cios || 'cios'; kr.razT = G.t; kr.ciosT = G.t; } e.dead = true; burst(e.x, e.y - e.h / 2, 18, '#c33', 240, .6, 3); graj(e.def.snd.smierc, 'hit'); if (e.def.klatki && ileKlatek(e.def.rig, 'smierc')) G.trupy.push({ rig: e.def.rig, x: e.x, y: e.def.rig === 'meduza' ? GROUND + 6 : e.y, face: e.face, sc: e.def.sc, t: 0 }); } }
    for (const n of G.npc) if (n.ciosT != null && G.t - n.ciosT > .45) { n.klatka = null; n.ciosT = null; }
    if (t > 7 || (t > 3.6 && !G.enemies.some(e => !e.dead))) { Rt.etap = 'po'; G.enemies = []; zakonczRatunek(); } } }
function zakonczRatunek() { const sc = M.scenaKoniec || {}, p = G.p; p.kleczy = false; p.iframes = 0; if (G.tow) G.tow.kleczy = false; if (G.nad) G.nad.stan = 'stoi';
  G.npc.forEach(n => { n.cel = undefined; n.vx = 0; n.klatka = null; n.face = Math.sign(p.x - n.x) || 1; });
  const koniec = () => { G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); };
  const dalej = sc.sceny && sc.sceny.length ? () => scenyKolejno(Object.assign(sc.sceny.slice(), { baza: G.p.x, poKoncu: koniec }), 0) : koniec;
  scena(sc.dialog || [], dalej); }
function rysujHUDRatunku(c) { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, W, 40); c.fillRect(0, H - 40, W, 40); c.font = '600 11px "Alegreya Sans"'; c.fillStyle = '#aaa'; c.textAlign = 'right'; c.fillText(nazwaKl('pomin') + ' — pomiń', W - 14, H - 16); c.textAlign = 'left';
  if (G.tytul) { const T = G.tytul, a = Math.min(1, T.t * 2.5, (T.d - T.t) * 2); c.globalAlpha = Math.max(0, a); c.textAlign = 'center'; c.font = '900 42px "Cinzel Decorative",Cinzel,serif'; c.fillStyle = '#000'; c.fillText(T.a, W / 2 + 2, 152); c.fillStyle = '#f3dd92'; c.fillText(T.a, W / 2, 150); if (T.b) { c.font = '700 18px Cinzel,serif'; c.fillStyle = '#ffd0c8'; c.fillText(T.b, W / 2, 180); } c.textAlign = 'left'; c.globalAlpha = 1; } }

/* ---------- boss (dane z dane/bossowie.js) ---------- */
function fazaBossa(b) { const F = BOSS().fazy; return F[b.faza - 1] || F[0]; }

/* ===================== ROZDZIAŁ 11: zamek Valdoru — elita Koraga i Korag ===================== */
// Czarny Gwardzista (pancerz + mur tarcz), Łowca magów (piętno: przyciąga i kradnie zasób),
// Korag: runa odwetu, iluzje, łańcuchy arkanów, szczeliny w zasłonie, spętane żywiołaki (tarcza),
// zmiana bohatera w trakcie walki (faza z polem bohater), ucieczka bossa (ucieka: true), zwężanie areny.
const KFX = 'korag_fx';
/* ===================== ROZDZIAŁ 12: Kraina Arkaniczna — Korag Nasycony ===================== */
// klatki12: klatki Koraga Nasyconego (5 żywiołów); nowe ataki: kula12 (kula pięciu żywiołów — chroni tylko półka),
// zejscie (lewitujący Korag opada na ziemię i jest odsłonięty). Drugi towarzysz: G.tow2 (pole misji wszyscyTowarzysze).
const MFX = 'moc_fx';
const ZIEMIA12 = ['filary', 'stalaktyty', 'glaz', 'szczeliny'], WODA12 = ['przyplyw', 'banki', 'wir', 'odbicia'], OGIEN12 = ['slupy', 'kule', 'lawa'], WIATR12 = ['pioruny', 'wiatr', 'tornada', 'odwet'];
function klatka12(b) { const a = b.act, n = a && a.n, pz = b.poza, F = fazaBossa(b);
  if (b.stan === 'pokonany') return ['kleczy', 0];
  if (b.stan === 'intro') return Math.abs(b.vx) > 5 ? [Math.floor(b.walk * 1.1) % 2 ? 'chod' : 'stoi', 0] : ['stoi', 0];
  if (n === 'kula12' || n === 'iluzje') return ['kula', 0];
  if (n === 'taran') return [pz === 'zamach' ? 'ziemia' : 'chod', 0];
  if (n && ZIEMIA12.includes(n)) return ['ziemia', 0];
  if (n && WODA12.includes(n)) return ['woda', 0];
  if (n && OGIEN12.includes(n)) return ['ogien', 0];
  if (n && WIATR12.includes(n)) return ['wiatr', 0];
  if (pz === 'zamach') return ['ogien', 0];
  if (pz === 'ciecie') return ['woda', 0];
  if (pz === 'uderzenie') return ['ziemia', 0];
  if (pz === 'szarza') return ['chod', 0];
  if (F.lot && !(b.naZiemi > 0)) return ['wiatr', 0];
  if (b.oszolom > 0) return ['kleczy', 0];
  if (Math.abs(b.vx) > 10) return [Math.floor(b.walk * 1.1) % 2 ? 'chod' : 'stoi', 0];
  return ['stoi', 0]; }
function pick12(b, p) { const B = BOSS(), F = fazaBossa(b), A = B.ataki, adx = Math.abs(p.x - b.x), o = [], wPowietrzu = F.lot && !(b.naZiemi > 0);
  F.ataki.forEach(a => { if (!AI[a]) return; const cdA = (A[a] || {}).odnowienie, gotowy = !cdA || G.t - ((b.cd12 || {})[a] || -99) > cdA;
    if (!gotowy || (a === b.last && a !== 'ciecie')) return;
    if (a === 'ciecie') { if (!wPowietrzu && adx < 260) o.push(a, a); }
    else if (a === 'podejscie') { if (adx > 260 && !wPowietrzu) o.push(a); }
    else if (a === 'szarza' || a === 'taran') { if (!wPowietrzu && adx > 160) o.push(a, a); }
    else if (a === 'zejscie') { if (F.lot && !(b.naZiemi > 0)) o.push(a, a); }
    else if (a === 'wiatr') { if (!G.wiatr) o.push(a); }
    else if (a === 'filary') { if (!(G.filary || []).filter(f => !f.peka).length) o.push(a, a); }
    else if (a === 'lancuchy') { if (!G.lancuchy11.length) o.push(a); }
    else if (a === 'szczeliny') { if (!G.szczeliny11.length) o.push(a); }
    else o.push(a, a, a); });
  if (b.naZiemi > 0 && adx < 260) o.push('ciecie', 'ciecie');
  const n = o.length ? o[Math.floor(Math.random() * o.length)] : (wPowietrzu ? 'pioruny' : 'podejscie'); b.cd12 = b.cd12 || {}; b.cd12[n] = G.t; return n; }
const AI12 = {
  // kula pięciu żywiołów: długie ładowanie, potem fala po całej ziemi — bezpiecznie tylko na półce (albo w powietrzu)
  kula12(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; const z = A.zamach || 2.4;
    if (!a.tel) { a.tel = 1; text(b.x, b.y - b.h - 70, 'Kula pięciu żywiołów! Wskocz na półkę!', '#ffe0a0', 19); graj(A.dzwiek, 'roar'); G.kula12 = { t: 0, z }; shake(4); }
    if (G.kula12) { G.kula12.t = a.t; G.kula12.x = b.x; G.kula12.y = b.y - b.h - 60; }
    if (!a.done && a.t >= z) { a.done = 1; G.kula12 = null; shake(22); G.fx.push({ k: 'flash', t: 0, d: .5, col: '255,230,200' }); G.fx.push({ k: 'ring', x: b.x, y: GROUND - 4, r: 10, R: 1100, t: 0, d: .7, col: '230,180,255', flat: 1 });
      ['#c38bff', '#7fd4ff', '#ff9a3a', '#e8f4ff', '#a07a50'].forEach(col => burst(b.x, GROUND - 30, 18, col, 520, .8, 5, 200)); graj(A.dzwiekWybuchu || A.dzwiek, 'boom');
      if (!p.dead && p.y > GROUND - 40) ranRedan(A.obrazenia || 55, b.x, { nieblok: 1 }); else if (!p.dead) text(p.x, p.y - p.h - 30, 'Uniknięte!', '#bfefff', 17); }
    return a.t > z + .7; },
  // zejście: lewitujący Korag opada na ziemię na kilka sekund — wtedy można go bić z ziemi
  zejscie(b, a, dt, p, A) { b.vx = 0; if (!a.go) { a.go = 1; b.naZiemi = A.czas || 4.5; text(b.x, b.y - b.h - 40, 'Korag opada — atakuj!', '#ffd34a', 18); } return a.t > .5; }
};
/* ===================== HARLAN — czarodziej ognia (Kampania Krasnoludów) =====================
   Typy umiejętności: 'ognisty' (pocisk ognia; trzymaj klawisz), 'sciana' (ściana ognia przed bohaterem),
   'wybuch' (fala ognia wokół bohatera), 'meteory' (deszcz meteorów przed bohaterem), 'plomien' (krótki teleport w płomieniach).
   Żar: każdy czar dokłada u.zar; pełny Żar = Przegrzanie (czary silniejsze, bez kosztu Many), potem Wypalenie (chwila bez czarów).
   Podpalenie: wróg płonie (obrażenia co 0,5 s). */
const FXH = n => 'assets/postacie/harlan_fx/' + n;
const ZAR = () => HB.zar || null;
function dodajZar(n) { const Z = ZAR(), p = G.p; if (!Z || !n || p.przeg > 0 || p.wyp > 0) return; p.zar = Math.min(100, (p.zar || 0) + n); p.zarT = 0;
  if (p.zar >= 100) { const m = MOD(); p.przeg = (Z.przegrzanie || 4) * (m.gniewOgnia ? 2 : 1); p.zar = 100; tytul('Przegrzanie!', '', 1); graj(Z.dzwiek, 'charge'); shake(6); burst(p.x, p.y - 70, 34, '#ffb040', 300, .7, 4, -150);
    if (m.pioro) dodajZasob(10 * m.pioro); } }
function podpal(e, dps, czas) { if (!e || e.dead || (e.def && (e.def.spec || {}).nietykalny)) return; e.plonT = Math.max(e.plonT || 0, czas || 3); e.plonDps = Math.max(e.plonDps || 0, dps); }
function uzyjH(u, p, f, akc) {
  switch (u.typ) {
    case 'ognisty': akc(.34, { rzucil: false }); graj(u.dzwiek, 'swing'); return true;
    case 'sciana': akc(.5, { st: false }); graj(u.dzwiek, 'charge'); return true;
    case 'wybuch': akc(.55, { wyb: false }); graj(u.dzwiek, 'charge'); return true;
    case 'meteory': akc(1.1, { n: 0, nt: .25 }); graj(u.dzwiek, 'charge'); return true;
    case 'plomien': akc(.42, { tp: false, x0: p.x }); p.iframes = Math.max(p.iframes, .5); graj(u.dzwiek, 'dash'); return true;
  } return false; }
function mnH(p) { return p.przeg > 0 ? 1.35 : 1; }
function aktH(a, p, f, u) { const m = MOD();
  if (a.typ === 'ognisty' && !a.rzucil && a.t >= .14) { a.rzucil = true; proj('p', 'ognistyH', p.x + f * 6, p.y - 72, f * (u.predkosc || 760), 0, u.obrazenia * mnH(p) * (1 + (m.goracaKrew || 0)), { r: 12, u, obraz: FXH('pocisk.png'), sc: .3, life: 1.3, przebija: !!m.przebicie }); }
  if (a.typ === 'sciana' && !a.st && a.t >= .25) { a.st = true; const x = p.x + f * (u.odleglosc || 130); G.scianyH.push({ x, t: 0, czas: (u.czas || 4) + (m.dym || 0), tick: 0, dmg: u.obrazenia * mnH(p), szer: u.szerokosc || 70, u }); shake(4); burst(x, GROUND - 20, 20, '#ff9a3a', 260, .6, 4, -200); }
  if (a.typ === 'wybuch' && !a.wyb && a.t >= .25) { a.wyb = true; const R = u.promien || 170, dmg = u.obrazenia * mnH(p); shake(9); G.fx.push({ k: 'ring', x: p.x, y: p.y - 4, r: 10, R, t: 0, d: .45, col: '255,160,60', flat: 1 }); G.efH.push({ obraz: 'wybuch.png', x: p.x, y: p.y + 20, wys: R * 1.3, t: 0, d: .45 }); let ile = 0;
    for (const e of targets()) if (Math.abs(e.x - p.x) < R + (e.w || 40) * .5 && Math.abs(e.y - p.y) < 200) { ile++; trafWroga(e, dmg, Math.sign(e.x - p.x) || 1, { u, kb: u.odrzut || 380 }); podpal(e, dmg * .2, 2.5); if (m.popiolWOczach) { e.spowH = G.t + 2; e.spowHm = 1 - .25 * m.popiolWOczach; } }
    if (m.ognisko && ile) heal(Math.round(p.max * .04 * m.ognisko * Math.min(ile, 4))); }
  if (a.typ === 'meteory') { a.nt -= 1 / 60; if (a.nt <= 0 && a.n < (u.ile || 6)) { a.n++; a.nt = .15; const x = p.x + f * rnd(70, u.zasieg || 520); G.meteoryH.push({ x, y: -60, tx: x, t: 0, d: .55, dmg: u.obrazenia * mnH(p), r: u.promien || 75, u, x0: x - f * 220 }); } }
  if (a.typ === 'plomien' && !a.tp && a.t >= .18) { a.tp = true; const dyst = u.dystans || 240, lo = G.arena ? G.arena[0] + 30 : G.camX + 30, hi = G.arena ? G.arena[1] - 30 : G.camX + W - 30;
    const x1 = clamp(p.x + f * dyst, lo, hi); G.efH.push({ obraz: 'teleport.png', x: p.x, y: p.y + 10, wys: 170, t: 0, d: .45 }); if (m.slad) trafStrefa({ x: p.x - 60, y: p.y - 120, w: 120, h: 120 }, 20 * m.slad, f, { u, kb: 120 }, new Set());
    p.x = x1; p.vx = 0; G.efH.push({ obraz: 'teleport.png', x: p.x, y: p.y + 10, wys: 170, t: 0, d: .45 }); burst(p.x, p.y - 60, 20, '#ffb040', 220, .5, 4, -120);
    trafStrefa({ x: p.x - 70, y: p.y - 130, w: 140, h: 130 }, u.obrazenia * mnH(p) + 20 * (m.slad || 0), f, { u, kb: 200 }, a.hit); }
}
function klatkaH(a, k) { if (!a) return null;
  if (a.typ === 'ognisty') return ['pocisk', k < .4 ? 0 : 1];
  if (a.typ === 'sciana') return ['sciana', k < .45 ? 0 : 1];
  if (a.typ === 'wybuch') return ['wybuch', k < .4 ? 0 : 1];
  if (a.typ === 'meteory') return ['meteor', Math.floor(a.t * 6) % 2];
  if (a.typ === 'plomien') return ['teleport', a.t < .18 ? 0 : 1];
  return null; }
function aktualizujH(dt) { const p = G.p, m = MOD(); G.scianyH = G.scianyH || []; G.meteoryH = G.meteoryH || []; G.efH = G.efH || []; G.ognieH = G.ognieH || [];
  if (ZAR() && p) { p.zarT = (p.zarT || 0) + dt;
    if (p.przeg > 0) { p.przeg -= dt; if (Math.random() < dt * 14) G.parts.push({ x: p.x + rnd(-20, 20), y: p.y - rnd(20, 110), vx: 0, vy: -90, life: .5, max: .5, col: '#ffae3a', size: 3, grav: 0 });
      if (p.przeg <= 0) { p.przeg = 0; p.zar = 30 * (m.odrodzonyZar || 0); if (!m.gniewOgnia) { p.wyp = ZAR().wypalenie || 1.5; text(p.x, p.y - p.h - 30, 'Wypalony!', '#c8b8a8', 16); } } }
    else if (p.wyp > 0) { p.wyp -= dt; if (Math.random() < dt * 8) G.parts.push({ x: p.x + rnd(-15, 15), y: p.y - rnd(40, 100), vx: 0, vy: -40, life: .8, max: .8, col: '#777', size: 4, grav: 0 }); }
    else if (p.zarT > 1.5 && p.zar > 0) p.zar = Math.max(0, p.zar - (ZAR().spadek || 8) * dt); }
  for (const s of G.scianyH) { s.t += dt; s.tick -= dt; if (s.tick <= 0 && s.t < s.czas) { s.tick = .5; for (const e of targets()) if (Math.abs(e.x - s.x) < s.szer + (e.w || 40) * .3 && Math.abs(e.y - GROUND) < 160) { trafWroga(e, s.dmg * .5, Math.sign(e.x - s.x) || 1, { u: s.u, kb: 60 }); podpal(e, s.dmg * .2, 2); } } }
  G.scianyH = G.scianyH.filter(s => s.t < s.czas);
  for (const q of G.meteoryH) { q.t += dt; if (!q.wyb && q.t >= q.d) { q.wyb = true; shake(5); G.efH.push({ obraz: 'wybuch.png', x: q.x, y: GROUND + 20, wys: q.r * 1.5, t: 0, d: .4 }); graj(q.u.dzwiekTrafienia, 'boom');
      for (const e of targets()) if (Math.abs(e.x - q.x) < q.r + (e.w || 40) * .5 && Math.abs(e.y - GROUND) < 220) { trafWroga(e, q.dmg, Math.sign(e.x - q.x) || 1, { u: q.u, kb: 160 }); podpal(e, q.dmg * .15, 3); }
      if (m.wypalonaZiemia) G.ognieH.push({ x: q.x, t: 0, czas: 4, szer: 50, tick: 0, dmg: q.dmg * .15, u: q.u }); } }
  G.meteoryH = G.meteoryH.filter(q => q.t < q.d + .2);
  for (const o of G.ognieH) { o.t += dt; o.tick -= dt; if (o.tick <= 0) { o.tick = .5; for (const e of targets()) if (Math.abs(e.x - o.x) < o.szer && Math.abs(e.y - GROUND) < 120) trafWroga(e, o.dmg, 0, { u: o.u, kb: 0 }); } }
  G.ognieH = G.ognieH.filter(o => o.t < o.czas);
  for (const f of G.efH) f.t += dt; G.efH = G.efH.filter(f => f.t < f.d);
  for (const e of targets()) if (e.plonT > 0) { e.plonT -= dt; e.plonTick = (e.plonTick || 0) - dt; if (Math.random() < dt * 12) G.parts.push({ x: e.x + rnd(-15, 15), y: e.y - rnd(20, e.h), vx: 0, vy: -70, life: .45, max: .45, col: Math.random() < .5 ? '#ff8a2a' : '#ffd060', size: 3, grav: 0 });
    if (e.plonTick <= 0) { e.plonTick = .5; if (m.pozar) for (const q of targets()) if (q !== e && !(q.plonT > 0) && Math.abs(q.x - e.x) < 90 * m.pozar) podpal(q, (e.plonDps || 6) * .6, 2); const d = Math.max(1, Math.round((e.plonDps || 6) * .5)); e.hp -= d; if (OPT('liczby', true)) text(e.x + rnd(-8, 8), e.y - e.h - 4, d, '#ffa040', 13);
      if (e.isBoss) bossFaza(e); if (e.hp <= 0) { if (e.isBoss) e.hp = 1; else { if (m.spopielenie) { burst(e.x, e.y - 40, 22, '#aaa', 220, .6, 4); for (const q of targets()) if (q !== e && Math.abs(q.x - e.x) < 120) trafWroga(q, 25 * m.spopielenie, Math.sign(q.x - e.x) || 1, { kb: 120 }); } zabij(e); } } } }
}
function trafH(e, dmg, o, m) { if (o.u && o.u.typ === 'ognisty' && m.iskra) podpal(e, dmg * .3 * m.iskra, 3); }
function ranH(dmg) { const p = G.p, m = MOD(); if (p.przeg > 0 && m.plomiennaTarcza) dmg = Math.round(dmg * (1 - .15 * m.plomiennaTarcza)); return dmg; }
function smiercH() { const p = G.p, m = MOD(); if (!m.feniks || p.feniksUzyty) return false; p.feniksUzyty = true; p.hp = Math.round(p.max * .4); p.dead = false; p.iframes = 2.5;
  tytul('Odrodzony z ognia!', '', 1.5); shake(12); G.efH.push({ obraz: 'wybuch.png', x: p.x, y: p.y + 20, wys: 300, t: 0, d: .6 }); for (const e of targets()) if (Math.abs(e.x - p.x) < 200) { trafWroga(e, 60, Math.sign(e.x - p.x) || 1, { kb: 400 }); podpal(e, 12, 3); } return true; }
function rysujHZiemia(c) {
  for (const s of (G.scianyH || [])) { const a = Math.min(1, s.t / .2, (s.czas - s.t) / .4), wz = 150 + 10 * Math.sin(G.t * 12 + s.x); c.save(); c.globalAlpha = a; glow(c, s.x, GROUND - 60, 120, 'rgba(255,140,40,.35)'); rysujObrazH(c, 'sciana.png', s.x, GROUND + 8, wz); c.restore(); }
  for (const o of (G.ognieH || [])) { c.save(); c.globalAlpha = Math.min(1, (o.czas - o.t) / .5) * .9; rysujObrazH(c, 'sciana.png', o.x, GROUND + 6, 55 + 6 * Math.sin(G.t * 14 + o.x)); c.restore(); }
  for (const e of targets()) if (e.plonT > 0 && !e.dead) { c.save(); c.globalAlpha = .8; rysujObrazH(c, 'teleport.png', e.x, e.y + 6, Math.min(90, e.h * .5) * (1 + .1 * Math.sin(G.t * 16))); c.restore(); }
  const p = G.p; if (p && p.przeg > 0 && !p.dead && !G.ukryjBohatera) glow(c, p.x, p.y - 60, 90, 'rgba(255,150,40,' + (.3 + .15 * Math.sin(G.t * 10)) + ')'); }
function rysujHGora(c) {
  for (const q of (G.meteoryH || [])) { if (q.wyb) continue; const k = q.t / q.d, x = q.x0 + (q.x - q.x0) * k, y = -40 + (GROUND - 30 + 40) * k; c.save(); c.translate(x, y); const im = obraz(FXH('meteor.png')); if (im && im.naturalWidth) { const s = 90 / im.naturalHeight; c.drawImage(im, -im.naturalWidth * s * .7, -im.naturalHeight * s * .8, im.naturalWidth * s, im.naturalHeight * s); } c.restore();
    c.fillStyle = 'rgba(255,120,40,' + (.15 + .3 * k) + ')'; c.beginPath(); c.ellipse(q.x, GROUND - 2, q.r * k, 8, 0, 0, 7); c.fill(); }
  for (const f of (G.efH || [])) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - f.t / f.d; rysujObrazH(c, f.obraz, f.x, f.y, f.wys * (.8 + .4 * f.t / f.d)); c.restore(); } }
function rysujObrazH(c, n, x, y, wys) { const im = obraz(FXH(n)); if (!im || !im.naturalWidth) return; const s = wys / im.naturalHeight; c.drawImage(im, x - im.naturalWidth * s / 2, y - im.naturalHeight * s, im.naturalWidth * s, im.naturalHeight * s); }
function hudH(c, Zs) { const p = G.p, Z = ZAR(); if (!Z) return; const y = Zs ? 74 : 60, col = p.przeg > 0 ? '#ffcf40' : p.wyp > 0 ? '#777' : '#ff7a2a';
  bar(c, 76, y, 172, 7, (p.przeg > 0 ? p.przeg / ((Z.przegrzanie || 4) * (MOD().gniewOgnia ? 2 : 1)) : (p.zar || 0) / 100), col); c.font = '700 8px "Alegreya Sans"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(p.przeg > 0 ? 'PRZEGRZANIE' : p.wyp > 0 ? 'Wypalony' : 'Żar ' + Math.floor(p.zar || 0), 162, y + 6.5); c.textAlign = 'left'; }
/* ===================== KAMPANIA KRASNOLUDÓW 1: Arcanon — komnaty Malgoroxa =====================
   Wrogowie: specjalne.wysysa (Pożeracz many: wiązką wysysa Manę), pancerz.odbijaPociski (Odbijacz: pociski z przodu wracają do bohatera),
   specjalne.runa (Echo: po śmierci zostawia runę, która wybucha). Boss Twór Arkaniczny (klatkiTwor): atak 'promienT' — promień przez całą arenę,
   dolny (stań na półce) albo górny (zostań na ziemi); w polu ataku 'podwojny' = oba promienie pod rząd. */
function specjalWrogaK(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx);
  if (S.wysysa) { const W = S.wysysa;
    if (e.state === 'wysysa') { e.vx = 0; e.face = Math.sign(dx) || e.face; e.tick = (e.tick || 0) - dt;
      if (e.tick <= 0) { e.tick = .25; if (ZAS() && p.zas > 0) { const ile = Math.min(p.zas, (W.many || 14) * .25); p.zas -= ile; e.wyssane = (e.wyssane || 0) + ile; } if ((e.tickD = (e.tickD || 0) + 1) % 4 === 0) ranRedan(W.obrazenia || 6, e.x, { noKb: 1, nieblok: 1 }); }
      if (e.t > (W.czas || 2.2) || adx > (W.zasieg || 300) + 80 || p.dead) { e.state = 'move'; e.t = 0; e.cd = W.odnowienie || 3.5; if (e.wyssane > 5) text(e.x, e.y - e.h - 20, '-' + Math.round(e.wyssane) + ' Many', '#c38bff', 14); e.wyssane = 0; }
      return true; }
    if (e.state === 'move' && adx < (W.zasieg || 300) && e.cd <= 0 && Math.abs(p.y - e.y) < 200) { e.state = 'wysysa'; e.t = 0; e.tick = .25; e.tickD = 0; graj(W.dzwiek, 'zap'); return true; } }
  return false; }
// Echo: runa po śmierci (wybucha po chwili)
function runaWroga(e, S) { if (!S.runa) return; G.runyK = G.runyK || []; G.runyK.push({ x: e.x, t: 0, d: S.runa.czas || 1.3, r: S.runa.promien || 85, dmg: S.runa.obrazenia || 20 }); }
function aktualizujK(dt) { const p = G.p; if (G.boss && G.boss.stan === 'pokonany') G.promT = null;
  for (const r of (G.runyK || [])) { r.t += dt; if (!r.wyb && r.t >= r.d) { r.wyb = 1; shake(5); burst(r.x, GROUND - 20, 26, '#c38bff', 280, .6, 4, -120); G.fx.push({ k: 'ring', x: r.x, y: GROUND - 4, r: 10, R: r.r, t: 0, d: .4, col: '200,140,255', flat: 1 }); if (Math.abs(p.x - r.x) < r.r && p.y > GROUND - 100) ranRedan(r.dmg, r.x); } }
  G.runyK = (G.runyK || []).filter(r => r.t < r.d + .1);
  const P = G.promT; if (P) { P.t += dt; const L = G.arena ? G.arena[0] : G.camX, R = G.arena ? G.arena[1] : G.camX + W;
    if (!P.pal && P.t >= P.z) { P.pal = 1; shake(10); graj(P.dzwiek, 'zap');
      const naZiemi = p.y > GROUND - 40, tr = P.tryb === 'dolny' ? naZiemi : (!naZiemi);
      if (!p.dead && tr) ranRedan(P.dmg, p.x + 1, { nieblok: 1 }); else if (!p.dead) text(p.x, p.y - p.h - 30, 'Uniknięte!', '#e0c8ff', 16);
      for (const e of G.enemies) if (!e.dead && !e.isBoss && (P.tryb === 'dolny' ? e.y > GROUND - 40 : e.y <= GROUND - 40)) trafWroga(e, P.dmg, 1, { kb: 0 }); }
    if (P.t >= P.z + .55) G.promT = P.nast ? Object.assign(P.nast, { t: 0 }) : null; } }
function pasPromienia(tryb) { return tryb === 'dolny' ? [GROUND - 62, GROUND + 4] : [GROUND - 250, GROUND - 70]; }
function rysujKZiemia(c) {
  for (const r of (G.runyK || [])) { const k = r.t / r.d, mig = .5 + .5 * Math.sin(G.t * (8 + 20 * k)); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, r.x, GROUND - 6, r.r, `rgba(190,120,255,${.15 + .35 * k * mig})`);
    c.strokeStyle = `rgba(220,170,255,${.4 + .5 * mig})`; c.lineWidth = 2; c.beginPath(); c.ellipse(r.x, GROUND - 2, r.r * .8, 10, 0, 0, 7); c.stroke(); c.restore(); }
  for (const e of G.enemies) if (!e.dead && e.state === 'wysysa') { const p = G.p; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(200,140,255,${.6 + .3 * Math.sin(G.t * 30)})`; c.lineWidth = 4 + 2 * Math.sin(G.t * 20);
    c.beginPath(); c.moveTo(e.x + e.face * 30, e.y - e.h * .55); c.quadraticCurveTo((e.x + p.x) / 2, (e.y + p.y) / 2 - 90, p.x, p.y - p.h * .55); c.stroke(); c.restore(); } }
function rysujKGora(c) { const P = G.promT; if (!P) return; const [y1, y2] = pasPromienia(P.tryb), L = G.arena ? G.arena[0] : G.camX, R = G.arena ? G.arena[1] : G.camX + W;
  if (P.t < P.z) { const k = P.t / P.z, mig = .5 + .5 * Math.sin(G.t * (6 + 18 * k)); c.fillStyle = `rgba(200,120,255,${.1 + .22 * k * mig})`; c.fillRect(L, y1, R - L, y2 - y1); c.strokeStyle = `rgba(230,190,255,${.5 + .4 * mig})`; c.lineWidth = 2; c.strokeRect(L + 2, y1, R - L - 4, y2 - y1);
    c.font = '700 18px Cinzel,serif'; c.textAlign = 'center'; c.fillStyle = '#f0dcff'; c.fillText(P.tryb === 'dolny' ? 'Promień dolny — na półkę!' : 'Promień górny — zostań na ziemi!', (L + R) / 2, y1 - 10); c.textAlign = 'left'; return; }
  const im = obraz('assets/postacie/twor_fx/promien.png'); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - Math.max(0, (P.t - P.z - .35) / .2);
  if (im && im.naturalWidth) { const h = y2 - y1 + 30, s = h / im.naturalHeight, w = im.naturalWidth * s; for (let x = L; x < R; x += w - 4) c.drawImage(im, x, y1 - 15, w, h); }
  else { c.fillStyle = 'rgba(220,170,255,.8)'; c.fillRect(L, y1, R - L, y2 - y1); } c.restore(); }
function klatkaTwor(b) { const n = b.act && b.act.n;
  if (b.stan === 'pokonany') return ['smierc', 0];
  if (n === 'promienT') return ['promien', 0];
  if (n === 'salwa') return ['kule', Math.floor(b.act.t * 6) % 2];
  if (b.flash > 0) return ['trafiony', 0];
  return ['stoi', Math.floor(G.t * 3) % 2]; }
const AIK = {
  promienT(b, a, dt, p, A) { b.vx = 0; if (!a.go) { a.go = 1; b.promN = (b.promN || 0) + 1; const tryb = b.promN % 2 ? 'dolny' : 'gorny', z = A.zamach || 1.4, dmg = A.obrazenia || 40;
      G.promT = { tryb, t: 0, z, dmg, dzwiek: A.dzwiek }; if (A.podwojny) { b.promN++; G.promT.nast = { tryb: tryb === 'dolny' ? 'gorny' : 'dolny', z: z * .85, dmg, dzwiek: A.dzwiek }; }
      graj(A.dzwiekLadowania || A.dzwiek, 'charge'); }
    return !G.promT || a.t > 4; }
};
function initK() { initT(); G.runyK = []; G.promT = null; if (!AI.promienT) Object.assign(AI, AIK); }
/* ===================== KAMPANIA KRASNOLUDÓW 2: Terytorium trolli (puszcza Katuras) =====================
   specjalne.troll { regen, po, nasycony } — trolle same się leczą (regen = część zdrowia na sekundę, po = ile sekund od ciosu);
     podpalony troll się nie leczy. nasycony = troll napojony arkanami (fioletowa poświata, szybsza regeneracja).
   specjalne.odskok { zasieg, co, predkosc, wysokosc } — łowca odskakuje w tył, gdy bohater podejdzie
   specjalne.pet { wrog } — łowca chowa swojego rysia w krzakach przed bohaterem; gdy łowca padnie, ryś wpada w szał
   specjalne.zasadzka { zasieg, skok } — ryś czai się w krzaku (nie da się go trafić) i skacze, gdy bohater podejdzie
   specjalne.wlocznia { zasieg, min (najmniejsza odległość doskoku, domyślnie 50), zamach, predkosc, unik, unikPocisk, unikCo } — doskok z pchnięciem włócznią, potem unik w bok;
     czasem uskakuje przed pociskiem
   specjalne.szaman { totem, totemCo, co, czas, obrazenia, zasieg } — wbija totem leczący trolle i kłuje laleczkę voodoo
     (bohater traci zdrowie, dopóki szaman nie oberwie albo nie zapłonie)
   specjalne.totemT { leczy, promien, czas } — totem leczy trolle wokół (podpalonych nie), sam rozpada się po czasie
   boss.obrona.porwanie { dialog } — po czasie obrony zamiast wygranej: trolle otaczają bohaterów, scena porwania.
     Linie dialogu: { sieci: true } (sieci spadają na Nadinę), { odepchnij: true }, { niewidzialnosc: true },
     { wloka: true } (trolle wloką Nadinę), { rozglad: true } (trolle szukają niewidzialnego bohatera i odchodzą)
   M.kulaPrzewodnia — Kula przewodnia leci przed bohaterem przez całą misję. */
function fizT(e, dt) { e.vy += 2000 * dt; e.y += e.vy * dt; if (e.y >= GROUND) { e.y = GROUND; e.vy = 0; } const [L, R] = granicaAreny(); if (G.arena && e.in) e.x = clamp(e.x, L + 15, R - 15); }
function unikT(e, dir) { e.state = 'unikW'; e.t = 0; e.vx = dir * 430; e.vy = -280; e.inv = .4; burst(e.x, GROUND - 4, 8, '#6b5a44', 160, .4, 3, 500); }
function specjalWrogaT(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx), wArenie = !e.arena || e.in;
  if (S.totemT) { const T = S.totemT; e.vx = 0; e.face = 1; e.state = 'move'; e.tl = (e.tl || 0) + dt; e.tick = (e.tick == null ? .5 : e.tick) - dt;
    if (e.tick <= 0) { e.tick = .5; for (const q of G.enemies) if (q !== e && !q.dead && (q.def.spec || {}).troll && !(q.plonT > 0) && Math.abs(q.x - e.x) < (T.promien || 280) && q.hp < q.max) { q.hp = Math.min(q.max, q.hp + q.max * (T.leczy || .025)); q._hp = q.hp;
      for (let i = 0; i < 3; i++) G.parts.push({ x: q.x + rnd(-15, 15), y: q.y - rnd(20, q.h), vx: 0, vy: rnd(-60, -30), life: .6, max: .6, col: '#8cf07a', size: 3, grav: 0 }); } }
    if (e.tl > (T.czas || 14)) { e.dead = true; G.trupy.push({ rig: d.rig, x: e.x, y: e.y, face: 1, sc: d.sc, t: 0 }); burst(e.x, e.y - 60, 16, '#8a6a44', 200, .6, 4); }
    return true; }
  if (S.zasadzka) { const Z = S.zasadzka;
    if (e.state === 'czai') { e.vx = 0; e.pod = true; e.face = Math.sign(dx) || e.face; e.y = GROUND;
      if ((!p.dead && adx < (Z.zasieg || 240) && p.y > GROUND - 120 && G.stan === 'gra') || e.t > (Z.max || 16)) { e.pod = false; e.czai = 0; e.state = 'skokP'; e.t = 0; e.wyskoczyl = 0; e.trafil = 0;
        for (let i = 0; i < 22; i++) G.parts.push({ x: e.x + rnd(-40, 40), y: GROUND - rnd(10, 70), vx: rnd(-160, 160), vy: rnd(-260, -60), life: .7, max: .7, col: Math.random() < .5 ? '#3f5a2a' : '#6b8a3a', size: rnd(3, 5), grav: 600 });
        text(e.x, GROUND - 120, 'Zasadzka!', '#ffcf8a', 15); graj(d.snd.atak, 'roar'); }
      return true; }
    e.skT = (e.skT == null ? rnd(2, 3.5) : e.skT) - dt;
    if (e.state === 'move' && wArenie && e.skT <= 0 && adx > 140 && adx < 420 && !p.dead) { e.state = 'skokP'; e.t = 0; e.wyskoczyl = 0; e.trafil = 0; e.skT = (Z.skok || 4) * rnd(.8, 1.2); return true; } }
  if (S.pet && !e.petDone && wArenie && adx < 900 && !p.dead && G.stan === 'gra') { e.petDone = 1; const kier = Math.sign(dx) || 1, [L, R] = granicaAreny();
    const kx = clamp(e.x + kier * rnd(200, 300), L + 60, R - 60); if (Math.abs(kx - p.x) > 200) { const q = spawnEnemy(S.pet.wrog || 'rys', kx, e.arena); if (q) { q.in = true; q.state = 'czai'; q.czai = 1; q.pod = true; q.pan = e; e.pety = [q]; } } }
  if (S.odskok) { const O = S.odskok; e.odsCd = (e.odsCd == null ? 1 : e.odsCd) - dt;
    if (e.state === 'odskokT') { e.x += e.vx * dt; fizT(e, dt); if (e.t > .15 && e.y >= GROUND) { e.state = 'move'; e.t = 0; e.vx = 0; e.cd = Math.min(e.cd, .35); } return true; }
    if (e.state === 'move' && wArenie && adx < (O.zasieg || 170) && e.odsCd <= 0 && !p.dead) { e.state = 'odskokT'; e.t = 0; e.face = Math.sign(dx) || e.face; e.vx = -e.face * (O.predkosc || 430); e.vy = -(O.wysokosc || 540); e.odsCd = O.co || 3.5; graj(null, 'jump'); return true; } }
  if (S.wlocznia) { const Wl = S.wlocznia; e.cd = 99; e.wcd = (e.wcd == null ? rnd(.4, 1) : e.wcd) - dt; e.unikCd = (e.unikCd || 0) - dt;
    if (e.state === 'zamachW') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= (Wl.zamach || .45)) { e.state = 'pchniecieW'; e.t = 0; e.traf = 0; e.vx = e.face * (Wl.predkosc || 760); graj(d.snd.atak, 'swing'); } return true; }
    if (e.state === 'pchniecieW') { e.vx *= Math.pow(.06, dt); e.x += e.vx * dt; fizT(e, dt);
      const hb = { x: e.face > 0 ? e.x : e.x - 190, y: e.y - 115, w: 190, h: 80 }; if (!e.traf && !p.dead && rectHit(hb, box(p))) { e.traf = 1; ranRedan(d.dmg, e.x); }
      if (e.t >= .34) { e.wcd = (d.cd || 1.6) * rnd(.9, 1.3); if (Math.random() < (Wl.unik || .4)) unikT(e, -e.face); else { e.state = 'rec'; e.t = 0; } } return true; }
    if (e.state === 'unikW') { e.x += e.vx * dt; e.vx *= Math.pow(.15, dt); fizT(e, dt); e.inv = e.t < .3 ? .05 : 0; if (e.t >= .38 && e.y >= GROUND) { e.state = 'move'; e.t = 0; e.vx = 0; e.inv = 0; } return true; }
    if (e.state === 'move' && wArenie && !p.dead) {
      if (e.unikCd <= 0) { const q = G.projs.find(q => q.from === 'p' && Math.abs(q.x - e.x) < 170 && Math.abs(q.y - (e.y - e.h * .5)) < 90 && Math.sign(e.x - q.x) === Math.sign(q.vx));
        if (q) { e.unikCd = q && Math.random() < (Wl.unikPocisk || .35) ? (Wl.unikCo || 3) : .7; if (e.unikCd > 1) { unikT(e, Math.sign(q.vx) || 1); text(e.x, e.y - e.h - 12, 'Unik!', '#ddd', 12); return true; } } }
      if (adx < (Wl.zasieg || 270) && adx > (Wl.min != null ? Wl.min : 50) && e.wcd <= 0 && Math.abs(p.y - e.y) < 130) { e.state = 'zamachW'; e.t = 0; e.vx = 0; e.face = Math.sign(dx) || e.face; return true; } } }
  if (S.szaman) { const Sz = S.szaman; e.totT = (e.totT == null ? rnd(1.5, 3) : e.totT) - dt; e.lalT = (e.lalT == null ? rnd(3, 5) : e.lalT) - dt;
    if (e.state === 'totemS') { e.vx = 0; if (e.t >= .55 && !e.zrobil) { e.zrobil = 1; const [L, R] = granicaAreny(), q = spawnEnemy(Sz.totem || 'totem_troll', clamp(e.x + e.face * 70, L + 40, R - 40), e.arena);
        if (q) { q.in = true; q.face = 1; e.totem = q; burst(q.x, GROUND - 10, 20, '#8a6a44', 240, .6, 4, 500); burst(q.x, GROUND - 80, 14, '#8cf07a', 200, .6, 3); shake(4); text(q.x, GROUND - 200, 'Totem!', '#8cf07a', 14); graj(Sz.dzwiekTotemu, 'boom'); } }
      if (e.t >= .95) { e.state = 'move'; e.t = 0; e.zrobil = 0; } return true; }
    if (e.state === 'czarS') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= .45) { e.state = 'laleczkaS'; e.t = 0; e.lHp = e.hp; G.laleczka = { e, t: 0, czas: Sz.czas || 3.5, tick: .5, dmg: Sz.obrazenia || 6 }; text(p.x, p.y - p.h - 34, 'Laleczka voodoo! Bij szamana!', '#c8ff8a', 15); graj(Sz.dzwiek, 'zap'); } return true; }
    if (e.state === 'laleczkaS') { e.vx = 0; e.face = Math.sign(dx) || e.face; const L = G.laleczka;
      if (!L || L.e !== e || e.hp < e.lHp - .5 || e.plonT > 0 || p.dead) { if (L && L.e === e) { G.laleczka = null; text(e.x, e.y - e.h - 16, 'Przerwane!', '#ffd27a', 14); } e.state = 'stun'; e.t = 0; e.stun = .3; e.lalT = Sz.co || 9; return true; }
      if (e.t >= L.czas) { G.laleczka = null; e.state = 'move'; e.t = 0; e.lalT = Sz.co || 9; } return true; }
    if (e.state === 'move' && wArenie && !p.dead) {
      if (e.totT <= 0 && !(e.totem && !e.totem.dead) && G.enemies.some(q => q !== e && !q.dead && (q.def.spec || {}).troll && Math.abs(q.x - e.x) < 420)) { e.state = 'totemS'; e.t = 0; e.vx = 0; e.totT = Sz.totemCo || 11; return true; }
      if (e.lalT <= 0 && adx < (Sz.zasieg || 560) && !G.laleczka) { e.state = 'czarS'; e.t = 0; e.vx = 0; return true; } } }
  return false; }
function klatkaT(e, R) { const S = e.def.spec || {};
  if (S.odskok && e.state === 'odskokT') return ['odskok', 0];
  if (S.wlocznia) { if (e.state === 'zamachW') return ['zamach', 0]; if (e.state === 'pchniecieW') return ['atak', 0]; if (e.state === 'unikW') return ['unik', 0]; }
  if (S.szaman) { if (e.state === 'totemS') return [e.t < .4 ? 'czar' : 'totem', 0]; if (e.state === 'czarS') return ['czar', 0]; if (e.state === 'laleczkaS') return ['laleczka', 0]; }
  return null; }
function poSmierciT(e, S) {
  if (S.pet) (e.pety || []).forEach(q => { if (q.dead) return; q.doping = 99; q.dopingMn = 1.4; q.szalT = 1; if (q.czai) { q.czai = 0; q.pod = false; q.state = 'skokP'; q.t = 0; q.wyskoczyl = 0; q.trafil = 0; } text(q.x, q.y - q.h - 12, 'Szał!', '#ff8a6a', 14); });
  if (S.szaman && G.laleczka && G.laleczka.e === e) G.laleczka = null;
  if (S.troll || S.pochodnia) odblokuj(e.type); }
function initT() { init3(); init4(); init5(); init6(); init7(); initMur(); initRk(); initZu(); initCH(); initGL(); initS(); initV(); G.kulaOff = 0; G.laleczka = null; G.porw = null; G.kulaP = null; G.regInfo = 0; }
function aktualizujT(dt) { const p = G.p;
  for (const e of G.enemies) { if (e.dead) continue; const S0 = e.def.spec || {}; if (S0.wlocznia && e.inv > 0 && e.state !== 'unikW') e.inv = 0; if (S0.zasadzka && e.pod && !e.czai) e.pod = false; const T = S0.troll; if (!T) continue;
    if (e._hp != null && e.hp < e._hp - .01) e.ostTraf = G.t;
    if (e.plonT > 0) { if (e.hp < e.max && !G.regInfo && G.stan === 'gra') { G.regInfo = 1; text(e.x, e.y - e.h - 30, 'Ogień tamuje regenerację!', '#ffb36a', 15); } }
    else if (G.t - (e.ostTraf || -9) > (T.po || 1.6) && e.hp < e.max && !e.pod && G.stan === 'gra') { const ile = e.max * (T.regen || .04) * dt; e.hp = Math.min(e.max, e.hp + ile); e.regAcc = (e.regAcc || 0) + ile;
      if (e.regAcc >= 10) { text(e.x, e.y - e.h - 14, '+' + Math.round(e.regAcc), '#8fe88a', 12); e.regAcc = 0; }
      if (Math.random() < dt * 6) G.parts.push({ x: e.x + rnd(-14, 14), y: e.y - rnd(20, e.h), vx: 0, vy: rnd(-50, -25), life: .5, max: .5, col: T.nasycony ? '#c89bff' : '#8fe88a', size: 3, grav: 0 }); }
    e._hp = e.hp; }
  const L = G.laleczka; if (L) { if (L.e.dead || G.stan !== 'gra') { if (L.e.dead) G.laleczka = null; } else { L.t += dt; L.tick -= dt; if (L.tick <= 0 && !p.dead) { L.tick = .5; ranRedan(L.dmg, L.e.x, { nieblok: 1, noKb: 1 }); } } }
  if (M.kulaPrzewodnia && !G.kulaOff) { const K = G.kulaP || (G.kulaP = { x: p.x + 120, y: GROUND - 150 }), tx = G.porw && G.porw.kulaX != null ? G.porw.kulaX : p.x + (p.face || 1) * 110, ty = (G.podlogaSceny || GROUND) - 165 + Math.sin(G.t * 2.2) * 10;
    K.x += (tx - K.x) * Math.min(1, dt * 2.2); K.y += (ty - K.y) * Math.min(1, dt * 3); if (Math.random() < dt * 8) G.parts.push({ x: K.x + rnd(-10, 10), y: K.y + rnd(-10, 10), vx: rnd(-15, 15), vy: rnd(-30, -5), life: .6, max: .6, col: Math.random() < .5 ? '#d6a8ff' : '#8a4aff', size: 2.5, grav: 0 }); }
  if (G.porw) aktualizujPorwanie(dt); }
function rysujTZiemia(c) {
  for (const e of G.enemies) { if (e.dead) continue; const S = e.def.spec || {};
    if (S.troll && S.troll.nasycony && !e.czai) { const pul = .5 + .5 * Math.sin(G.t * 5 + e.x); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, e.x, e.y - e.h * .5, e.h * .75, `rgba(170,90,255,${.14 + .1 * pul})`); c.restore(); }
    if (S.totemT) { const T = S.totemT, pul = .5 + .5 * Math.sin(G.t * 4); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(140,240,122,${.25 + .25 * pul})`; c.lineWidth = 2; c.beginPath(); c.ellipse(e.x, GROUND - 2, T.promien || 280, 14, 0, 0, 7); c.stroke(); glow(c, e.x, GROUND - 90, 70, `rgba(140,240,122,${.12 + .1 * pul})`); c.restore(); }
    if (e.czai) { rysujDoWys(c, 'trolle_fx', 'krzak', 0, e.x, GROUND + 8, 92, 1, 1); if (Math.sin(G.t * 1.7 + e.x) > -.6) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,220,90,.9)'; const ex = e.x + e.face * 8; c.beginPath(); c.arc(ex - 7, GROUND - 46, 2.6, 0, 7); c.arc(ex + 7, GROUND - 46, 2.6, 0, 7); c.fill(); c.restore(); } } } }
function rysujTGora(c) { const p = G.p, L = G.laleczka;
  if (L && !L.e.dead) { const im = obraz('assets/postacie/trolle_fx/laleczka.png'), lx = p.x, ly = p.y - p.h - 55 + Math.sin(G.t * 9) * 3; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(160,240,120,${.35 + .25 * Math.sin(G.t * 20)})`; c.setLineDash([6, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(L.e.x + L.e.face * 30, L.e.y - L.e.h * .6); c.quadraticCurveTo((L.e.x + lx) / 2, Math.min(L.e.y, p.y) - 220, lx, ly); c.stroke(); c.setLineDash([]); glow(c, lx, ly, 34, 'rgba(160,240,120,.3)'); c.restore();
    if (im && im.naturalWidth) { const h = 42, w = im.naturalWidth * h / im.naturalHeight; c.save(); c.translate(lx, ly); c.rotate(Math.sin(G.t * 12) * .12); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); } }
  const K = G.kulaP; if (M.kulaPrzewodnia && !G.kulaOff && K && !G.tloSceny) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, K.x, K.y, 46, `rgba(190,120,255,${.35 + .1 * Math.sin(G.t * 6)})`); c.restore(); rysujDoWys(c, 'twor_fx', 'prowadzi', 0, K.x, K.y + 26, 52, 1, 1); }
  rysujTNad(c); const P = G.porw; if (P && P.siec) { const N = G.nad, S = P.siec; if (S.t < .55 && N) { const k = S.t / .55, y = lerp(GROUND - 420, N.y - 70, k * k); rysujDoWys(c, 'rekwizyty', 'siec_lot', 0, N.x, y + 40, 90, 1, 1); } } }
function rysujTNad(c) { const P = G.porw, N = G.nad; if (!P || !P.siec || !N || N.ukryta || P.siec.t < .55) return; rysujDoWys(c, 'rekwizyty', 'siec_kokon', 0, N.x, N.y + 8, 108 * 1.12, 1, .92); }
// ---- porwanie (koniec obrony z polem porwanie) ----
function startPorwania() { const O = M.boss.obrona, P = O.porwanie || {}, p = G.p; G.porw = { t: 0, kulaX: null }; p.akcja = null; p.vx = 0; p.iframes = 99; p.siec = null; G.projs = []; G.fale = []; G.laleczka = null; G.dq = []; G.dlg = null; G.slowmo = 0; G.scianyH = []; G.meteoryH = []; G.ognieH = []; G.efH = [];
  if (G.arena) p.x = clamp(p.x, G.arena[0] + 330, G.arena[1] - 300); p.face = 1;
  const zyw = G.enemies.filter(e => !e.dead && !(e.def.spec || {}).totemT); G.enemies.filter(e => !e.dead && (e.def.spec || {}).totemT).forEach(e => { e.dead = true; });
  zyw.forEach(e => { e.zamrozT = 0; e.chlod = 0; e.czai = 0; e.pod = false; e.inv = 0; e.state = 'move'; e.vx = 0; e.vy = 0; e.y = GROUND; e.plonT = 0; e.flash = 0; e.doping = 0; });
  const pula = P.wrogowie || O.wrogowie || ['troll_wojownik'], Lw = zyw.filter(e => e.x < p.x).sort((a, b) => b.x - a.x), Pr = zyw.filter(e => e.x >= p.x).sort((a, b) => a.x - b.x);
  while (Lw.length < 3) { const e = spawnEnemy(pula[Lw.length % pula.length], G.camX - 60 - Lw.length * 50, false); if (!e) break; e.in = true; Lw.push(e); }
  while (Pr.length < 4) { const e = spawnEnemy(pula[(Pr.length + 1) % pula.length], G.camX + W + 60 + Pr.length * 50, false); if (!e) break; e.in = true; Pr.push(e); }
  Lw.forEach((e, k) => { if (k < 3) e.porwCel = p.x - 215 - k * 88; else { e.porwCel = G.camX - 400; e.porwOdejdz = 1; } }); Pr.forEach((e, k) => { if (k < 3) e.porwCel = p.x + 150 + k * 88; else { e.porwCel = G.camX + W + 400; e.porwOdejdz = 1; } });
  if (G.nad) { G.nad.x = p.x - 95; G.nad.face = 1; G.nad.stan = 'stoi'; }
  dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); [...new Set(O.wrogowie || [])].forEach(odblokuj);
  tytul(P.tytul || 'Otoczeni', P.podtytul || '', 2.2);
  scena(P.dialog || [], koniecPorwania); }
function koniecPorwania() { const sc = M.scenaKoniec || {}, koniec = () => { G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); };
  if (sc.sceny && sc.sceny.length) scenyKolejno(Object.assign(sc.sceny.slice(), { baza: G.p.x, poKoncu: koniec }), 0); else koniec(); }
function aktualizujPorwanie(dt) { const P = G.porw, p = G.p, N = G.nad; P.t += dt;
  if (P.siec) P.siec.t += dt; if (P.odep) { P.odep.t += dt; if (P.odep.t < .3) p.x += 260 * dt; }
  if (P.wloka) { const Wk = P.wloka; Wk.t += dt; if (N && Wk.t > 1.1) { N.x += 150 * dt; N.face = -1; } (Wk.ciagna || []).forEach((e, i) => { e.porwCel = (N ? N.x : p.x) + (i ? 46 : -46) + (Wk.t > 1.1 ? 30 : 0); }); }
  if (P.rozglad) { P.rozglad.t += dt; for (const e of G.enemies) if (!e.dead && !(P.wloka && (P.wloka.ciagna || []).includes(e))) { if (P.rozglad.t > 2.2) e.porwCel = e.x + (e.x < p.x ? -1 : 1) * 400; else if (Math.random() < dt * 1.2) e.face = -e.face; } }
  for (const e of G.enemies) { if (e.dead || e.porwCel == null) continue; e.t += dt; e.t2 += dt; e.flash = 0; e.plonT = 0; const d = e.porwCel - e.x;
    if (Math.abs(d) > 8) { const v = Math.min(Math.abs(d) * 3, e.def.spd * 1.1 || 140); e.vx = Math.sign(d) * v; e.x += e.vx * dt; e.walk += dt * v / (e.def.wolf ? 22 : 30); if (!(P.rozglad && P.rozglad.t < 2.2)) e.face = Math.sign(d); }
    else { e.vx = 0; if (!P.rozglad && !P.wloka) e.face = Math.sign(p.x - e.x) || e.face; }
    if (!e.def.wolf) animujWroga(e, dt); if (e.x < G.camX - 250 || e.x > G.camX + W + 250) { if (P.rozglad || P.wloka || e.porwOdejdz) e.dead = true; } }
  if (N && P.wloka && N.x > G.camX + W + 120) N.ukryta = 1; }
function porwanieFx(o) { const P = G.porw; if (!P) return; const p = G.p, N = G.nad;
  if (o.sieci && N) { P.siec = { t: 0 }; setTimeout(() => { if (!G || !G.nad) return; G.nad.stan = 'kleczy'; shake(6); burst(G.nad.x, GROUND - 50, 18, '#c8b48a', 220, .5, 4); }, 550); }
  if (o.odepchnij) { P.odep = { t: 0 }; burst(p.x, p.y - 60, 16, '#9fe8ff', 220, .5, 3); }
  if (o.niewidzialnosc) { p.niew = 9999; G.fx.push({ k: 'flash', t: 0, d: .4, col: '170,220,255' }); burst(p.x, p.y - 60, 40, '#bfefff', 300, .8, 4); if (N) { N.stan = 'kleczy'; for (let i = 0; i < 24; i++) G.parts.push({ x: N.x + rnd(-10, 10), y: N.y - rnd(40, 90), vx: (p.x - N.x) * rnd(1, 2), vy: rnd(-40, 40), life: .6, max: .6, col: '#bfefff', size: 3, grav: 0 }); } }
  if (o.wloka) { const zyw = G.enemies.filter(e => !e.dead && !e.def.wolf && (e.def.spec || {}).troll).sort((a, b) => Math.abs(a.x - (N ? N.x : p.x)) - Math.abs(b.x - (N ? N.x : p.x))); P.wloka = { t: 0, ciagna: zyw.slice(0, 2) }; }
  if (o.rozglad) P.rozglad = { t: 0 }; }
/* ===================== KAMPANIA KRASNOLUDÓW 3: Krąg szamanów =====================
   M.skradanka { powrot, alarm } (pole etapu) — bohater jest niewidzialny; trolle patrolują i go nie widzą.
     Atak z ukrycia zadaje podwójne obrażenia i odsłania bohatera; po `powrot` s bez walki znów znika.
   specjalne.pochodnia { promien, co } — Tropiciel: światło pochodni odsłania niewidzialnego bohatera i podnosi alarm (róg)
   M.tlo.noc — przyciemnienie tła (noc), 0–1
   Boss z polem klatkiNO (Nadina opętana): kapituluje = przy jakiej części zdrowia walka się kończy (np. 0.1);
     atak 'mglaNO' { leczy, czas } — lecząca mgła (nie leczy, gdy boss płonie)
   Linie dialogu: { wysysa: ['troll_szaman'], do: 'makako' } — fioletowe smugi mocy od szamanów do Makako (szamani padają)
                  { przelew: ['makako', 'nadina'] } — promień mocy od pierwszej postaci do drugiej
                  { zamien: ['nadina', 'nadina_opetana'] } — pierwsza postać znika, w jej miejscu pojawia się druga */
function nocTlo(c) { const n = M.tlo && M.tlo.noc; if (!n) return; c.fillStyle = `rgba(8,12,34,${n})`; c.fillRect(-20, -20, W + 40, H + 40); }
function specjalWroga3(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx);
  if (S.pochodnia) { const Pc = S.pochodnia, ukryty = p.niew > 0;
    if (e.state === 'alarmT') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t > 1.1) { e.state = 'move'; e.t = 0; e.cd = Math.min(e.cd, .4); } return true; }
    if (e.state === 'rozgladaT') { e.vx = 0; if (e.t > 1.3) { e.state = 'move'; e.t = 0; e.rozT = (Pc.co || 5) * rnd(.8, 1.3); } }
    const R = (Pc.promien || 170) * (e.state === 'rozgladaT' ? 1.35 : 1);
    if (ukryty && !p.dead && adx < R && (dx * e.face > -50 || e.state === 'rozgladaT') && Math.abs(p.y - e.y) < 170 && G.stan === 'gra') { p.niew = 0; e.state = 'alarmT'; e.t = 0; e.vx = 0; e.face = Math.sign(dx) || e.face; if (G.skr) G.skr.cisza = -(M.skradanka.alarm || 5);
      text(e.x, e.y - e.h - 24, 'Alarm!', '#ffb04a', 18); text(p.x, p.y - p.h - 30, 'Widzą cię!', '#ff8a6a', 15); graj(Pc.dzwiek, 'roar'); shake(4); return true; }
    if (e.state === 'rozgladaT') return true;
    if (ukryty && e.state === 'move') { e.rozT = (e.rozT == null ? rnd(2, 4) : e.rozT) - dt; if (e.rozT <= 0) { e.state = 'rozgladaT'; e.t = 0; e.vx = 0; return true; } } }
  // patrol: póki bohater jest niewidzialny, trolle chodzą tam i z powrotem wokół swojego miejsca
  if (M.skradanka && p.niew > 0 && e.state === 'move' && !e.isBoss && !S.totemT && !e.czai) { e.dom = e.dom == null ? e.x : e.dom; e.pdir = e.pdir || (Math.random() < .5 ? -1 : 1); e.postT = (e.postT || 0) - dt;
    if (e.postT > -1.6 && e.postT < 0) { e.vx = 0; } else { if (e.postT <= -1.6) e.postT = rnd(2.5, 5); e.vx = e.pdir * Math.max(55, d.spd * .32); if (Math.abs(e.x + e.vx * dt - e.dom) > (S.patrol || 150)) { e.pdir = -Math.sign(e.x - e.dom) || -e.pdir; e.vx = e.pdir * Math.abs(e.vx); } }
    e.x += e.vx * dt; if (Math.abs(e.vx) > 5) { e.face = Math.sign(e.vx); e.walk += dt * Math.abs(e.vx) / (d.wolf ? 22 : 30); } if (!d.wolf) animujWroga(e, dt); return true; }
  return false; }
function klatka3(e, R) { const S = e.def.spec || {}; if (S.pochodnia) { if (e.state === 'alarmT') return ['alarm', 0]; if (e.state === 'rozgladaT') return ['rozglada', 0]; } return null; }
function aktualizuj3(dt) { const p = G.p, Sk = M.skradanka;
  if (Sk && G.stan === 'gra' && !p.dead) { const R = G.skr || (G.skr = { cisza: 99, bylUkryty: false, hp: p.hp });
    if (p.niew > 0) { p.niew = 99; R.bylUkryty = true; }
    else { if (R.bylUkryty) { R.bylUkryty = false; if (R.cisza > 0) R.cisza = 0; }
      const walka = p.hp < R.hp - .5 || (p.akcja && p.akcja.t < .1) || G.enemies.some(e => !e.dead && Math.abs(e.x - p.x) < 380 && ['wind', 'strike', 'zamachW', 'pchniecieW', 'alarmT', 'skokP'].includes(e.state));
      if (walka) R.cisza = Math.min(R.cisza, 0); R.cisza += dt;
      if (R.cisza >= (Sk.powrot || 4)) { p.niew = 99; R.bylUkryty = true; burst(p.x, p.y - 60, 26, '#bfefff', 220, .6, 3); text(p.x, p.y - p.h - 30, 'Znów niewidzialny', '#bfefff', 15); } }
    R.hp = p.hp; }
  if (!Sk && G.skr) G.skr = null;
  const b = G.boss, B = b && BOSS(); if (b && B && B.kapituluje && b.stan === 'walka' && b.hp <= b.max * B.kapituluje) { b.hp = Math.ceil(b.max * B.kapituluje); G.mglaNO = null; bossPokonany(b); }
  if (b && B && B.klatkiNO && b.stan === 'pokonany') { b.y += (GROUND - b.y) * Math.min(1, dt * 4); }
  const Mg = G.mglaNO; if (Mg && b) { Mg.t += dt; Mg.tick -= dt; if (Mg.tick <= 0) { Mg.tick = .5; if (!(b.plonT > 0)) { const ile = Math.round(b.max * (Mg.leczy || .012)); b.hp = Math.min(b.max, b.hp + ile); text(b.x, b.y - b.h - 20, '+' + ile, '#9fe8ff', 13); } else if (!Mg.info) { Mg.info = 1; text(b.x, b.y - b.h - 34, 'Ogień rozwiewa mgłę!', '#ffb36a', 15); } } if (Mg.t > Mg.czas || b.stan !== 'walka') G.mglaNO = null; }
  for (const s of (G.smugi3 || [])) s.t += dt; G.smugi3 = (G.smugi3 || []).filter(s => s.t < s.d); }
function rysuj3Ziemia(c) { const p = G.p;
  for (const e of G.enemies) if (!e.dead && (e.def.spec || {}).pochodnia) { const R = (e.def.spec.pochodnia.promien || 170) * (e.state === 'rozgladaT' ? 1.35 : 1), fl = .85 + .15 * Math.sin(G.t * 13 + e.x);
    c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(e.x + e.face * 30, e.y - 110, 10, e.x + e.face * 30, e.y - 90, R * 1.1); g.addColorStop(0, `rgba(255,170,60,${.32 * fl})`); g.addColorStop(.6, `rgba(255,120,30,${.12 * fl})`); g.addColorStop(1, 'rgba(255,100,20,0)'); c.fillStyle = g; c.beginPath(); c.arc(e.x + e.face * 30, e.y - 90, R * 1.1, 0, 7); c.fill();
    c.strokeStyle = `rgba(255,190,90,${.35 * fl})`; c.setLineDash([8, 8]); c.lineWidth = 2; c.beginPath(); c.ellipse(e.x, GROUND - 2, R, 12, 0, 0, 7); c.stroke(); c.setLineDash([]); c.restore(); }
  const Mg = G.mglaNO, b = G.boss; if (Mg && b) { const a = clamp(Math.min(Mg.t / .4, (Mg.czas - Mg.t) / .5), 0, 1); c.save(); c.globalAlpha = .5 * a; glow(c, b.x, b.y - b.h * .4, 150, b.plonT > 0 ? 'rgba(255,160,90,.35)' : 'rgba(150,220,255,.45)'); c.restore(); } }
function rysuj3Gora(c) {
  const PO = G.promOstrz; if (PO && G.t - PO.t < .06 && !G.promien) { const xa = Math.min(PO.x0, PO.x1), xb = Math.max(PO.x0, PO.x1), mig = .5 + .5 * Math.sin(G.t * (10 + 25 * PO.k));
    c.save(); c.fillStyle = `rgba(255,190,80,${.08 + .22 * PO.k * mig})`; c.fillRect(xa, PO.y - 45, xb - xa, 80); c.strokeStyle = `rgba(255,210,120,${.4 + .5 * mig})`; c.lineWidth = 2; c.setLineDash([12, 8]); c.strokeRect(xa, PO.y - 45, xb - xa, 80); c.setLineDash([]);
    c.font = '700 17px Cinzel,serif'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('Promień przy ziemi — skacz!', (xa + xb) / 2 + 1, PO.y - 56); c.fillStyle = '#ffe2a0'; c.fillText('Promień przy ziemi — skacz!', (xa + xb) / 2, PO.y - 57); c.textAlign = 'left'; c.restore(); }
  for (const s of (G.smugi3 || [])) { const A = s.A || G.npc.find(n => n.postac === s.z && !n.ukryty), Bn = G.npc.find(n => n.postac === s.do && !n.ukryty) || G.npc.find(n => n.postac === s.do); if (!A || !Bn) continue; const k = s.t / s.d, a = Math.sin(Math.min(1, k) * Math.PI);
    const x1 = A.x, y1 = A.y - 80, x2 = Bn.x, y2 = Bn.y - 100; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(200,130,255,${.75 * a})`; c.lineWidth = s.gruby ? 9 + 3 * Math.sin(G.t * 30) : 4 + 2 * Math.sin(G.t * 25 + x1); c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 90 - 20 * Math.sin(G.t * 4 + x1), x2, y2); c.stroke(); glow(c, x2, y2, s.gruby ? 70 : 40, `rgba(200,130,255,${.35 * a})`); c.restore();
    if (Math.random() < .5) { const u = Math.random(); G.parts.push({ x: lerp(x1, x2, u), y: lerp(y1, y2, u) - Math.sin(u * Math.PI) * 90, vx: rnd(-20, 20), vy: rnd(-20, 20), life: .5, max: .5, col: '#d6a8ff', size: 3, grav: 0 }); } } }
function linia3(o) {
  if (o.wysysa) { G.smugi3 = G.smugi3 || []; for (const n of G.npc) if (o.wysysa.includes(n.postac) && !n.ukryty) { G.smugi3.push({ z: n.postac, do: o.do, t: 0, d: 2.4, zn: n }); } const zr = G.npc.filter(n => o.wysysa.includes(n.postac) && !n.ukryty);
    zr.forEach((n, i) => { G.smugi3[G.smugi3.length - zr.length + i].A = n; setTimeout(() => { if (!G) return; n.klatka = 'smierc'; n.razT = G.t; burst(n.x, n.y - 60, 16, '#c89bff', 200, .5, 3); }, 1500 + i * 250); }); }
  if (o.przelew) { G.smugi3 = G.smugi3 || []; G.smugi3.push({ z: o.przelew[0], do: o.przelew[1], t: 0, d: 2.6, gruby: 1 }); shake(6); G.fx.push({ k: 'flash', t: 0, d: .35, col: '200,140,255' }); }
  if (o.przemien) { const [a, bN] = o.przemien; for (const n of G.npc) if (n.postac === a && !n.ukryty) { n.postac = bN; n.klatka = 'wstaje'; burst(n.x, n.y - 40, 26, '#7dffa0', 260, .7, 4); } shake(8); }
  if (o.zamien) { const [a, bN] = o.zamien, A = G.npc.find(n => n.postac === a && !n.ukryty), Bn = G.npc.find(n => n.postac === bN); if (A && Bn) { A.ukryty = true; Bn.ukryty = false; Bn.x = A.x; burst(A.x, A.y - 70, 40, '#c89bff', 300, .8, 4); shake(8); } } }
function klatkaNO(b) { const n = b.act && b.act.n;
  if (b.stan === 'pokonany') return ['kleczy', 0];
  if (n === 'salwa' || n === 'banki') return ['czar', 0];
  if (n === 'fala' || n === 'przyplyw') return ['fala', 0];
  if (n === 'runa' || n === 'mglaNO') return ['wiezienie', 0];
  if (n === 'promien' || n === 'wir') return ['promien', 0];
  if (b.flash > 0) return ['trafiona', 0];
  return ['lewituje', Math.floor(G.t * 3) % 2]; }
const AI3 = {
  mglaNO(b, a, dt, p, A) { b.vx = 0; if (!a.go) { a.go = 1; G.mglaNO = { t: 0, czas: A.czas || 4, tick: .3, leczy: A.leczy || .012 }; text(b.x, b.y - b.h - 30, 'Lecząca mgła! Podpal ją!', '#9fe8ff', 15); graj(A.dzwiek, 'splash'); } return a.t > .9; }
};
function init3() { G.skr = null; G.mglaNO = null; G.smugi3 = []; if (!AI.mglaNO) Object.assign(AI, AI3); }
/* ===================== KAMPANIA KRASNOLUDÓW 4: Miedziany Oręż i lodowe trolle =====================
   specjalne.szal { prog, mn } — gdy zdrowie spadnie poniżej `prog`, wróg ryczy i wpada w szał (wszystko szybciej o `mn`)
   specjalne.lod { czas, szer, spowolnienie } — (miotacz, pocisk 'bomba') bryła lodu zostawia na ziemi śliską plamę lodu
   specjalne.kopanie.snieg — kopiec śniegu zamiast ziemi (klatka 'kopiec' w postacie.js)
   Boss klatkiVO (Volatox): ataki 'lawina' { zamach, predkosc, obrazenia, wysokosc } — lawina przez całą arenę (ratunek: skalna półka),
     'sople' { ile, co, ostrzezenie, obrazenia, promien } — sople spadające z nieba, 'kolceL' { ile, co, ostrzezenie, obrazenia } —
     rząd lodowych kolców wyrastających od bossa w stronę bohatera
   obrona.sojusznikStoi: true — sojusznik w obronie nie chodzi (bije wrogów, którzy podejdą)
   Linie dialogu: { kulaDo: 'mag' } — Kula przewodnia odlatuje do tej postaci i znika, { strzal: ['mag', 'drakiks'] } — pocisk
     arkanów od pierwszej postaci do drugiej, druga pada na kolano */
function dodajLod(x, L) { G.lodyP = G.lodyP || []; if (G.lodyP.length > 12) G.lodyP.shift(); G.lodyP.push({ x, t: 0, czas: L.czas || 6, szer: L.szer || 70, spow: L.spowolnienie || .5 }); }
function specjalWroga4(e, dt, S, d, p) {
  if (S.szal && !e.szalDone && e.hp < e.max * (S.szal.prog || .4) && G.stan === 'gra') { e.szalDone = 1; e.state = 'szalT'; e.t = 0; e.vx = 0; graj(d.snd.szal || d.snd.atak, 'roar'); text(e.x, e.y - e.h - 20, 'Szał!', '#ff8a6a', 16); shake(4); }
  if (e.state === 'szalT') { e.vx = 0; if (e.t > .9) { e.state = 'move'; e.t = 0; e.doping = 99; e.dopingMn = (S.szal || {}).mn || 1.4; } return true; }
  return false; }
function klatka4(e, R) { if (e.state === 'szalT') return ['szal', 0]; return null; }
function klatkaVO(b) { const a = b.act, n = a && a.n;
  if (b.stan === 'pokonany') return [BOSS().klatkaPokonany || 'ladowanie', 0];
  if (n === 'toporRk') return a.go ? ['pusty', 0] : ['zamach', 0];
  if (n === 'salwa' || n === 'mglaNO' || n === 'falaUm') return ['zamach', 0];
  if (n === 'uderzenie') return a.done ? ['ladowanie', 0] : ['zamach', 0];
  if (n === 'wskRk') return a.t > ((BOSS().wskrzeszenie || {}).czas || 8) - .9 ? ['wstaje', 0] : ['smierc', 0];
  if (n === 'szarza') return b.poza === 'zamach' ? ['zamach', 0] : ['bieg', Math.floor(G.t * 10) % 2];
  if (n === 'ciecie') return b.poza === 'zamach' ? ['zamach', 0] : ['ciecie', 0];
  if (n === 'skok') return a.etap === 'zamach' ? ['zamach', 0] : a.etap === 'lot' ? ['skok', 0] : ['ladowanie', 0];
  if (n === 'lawina' || n === 'sople' || n === 'przywolanie') return ['ryk', 0];
  if (n === 'kolceL') return a.t < (a.z || .5) ? ['zamach', 0] : ['ladowanie', 0];
  if (n === 'podejscie' || Math.abs(b.vx) > 20) return ['bieg', Math.floor(G.t * 8) % 2];
  if (b.flash > 0) return ['trafiony', 0];
  return ['stoi', Math.floor(G.t * 2.5) % 2]; }
const AI4 = {
  lawina(b, a, dt, p, A) { b.vx = 0; if (!a.go) { a.go = 1; const [L, R] = granicaAreny(), dir = Math.random() < .5 ? 1 : -1; G.lawina4 = { t: 0, war: A.zamach || 1.7, dir, x: dir > 0 ? L - 120 : R + 120, v: A.predkosc || 760, dmg: A.obrazenia || 30, h: A.wysokosc || 70, L, R, hit: 0 };
      text(b.x, b.y - b.h - 30, 'Lawina! Na skałę!', '#e8f6ff', 18); graj(A.dzwiek, 'roar'); shake(6); } return a.t > (A.zamach || 1.7) + .3; },
  sople(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .6; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    const n = A.ile || 5, co = A.co || .2; a.k = a.k || 0; const [L, R] = granicaAreny();
    while (a.k < n && a.t - z >= a.k * co) { const x = a.k === 0 ? p.x : a.k % 2 ? p.x + (p.vx || 0) * .5 + rnd(-60, 60) : rnd(L + 40, R - 40); a.k++; G.sople4 = G.sople4 || []; G.sople4.push({ x: clamp(x, L + 30, R - 30), t: 0, war: A.ostrzezenie || .9, dmg: A.obrazenia || 22, r: A.promien || 40 }); }
    if (a.k === 1 && !a.dz) { a.dz = 1; graj(A.dzwiek, 'boom'); } return a.t > z + n * co + .3; },
  kolceL(b, a, dt, p, A) { const z = a.z = A.zamach || .55; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.go) { a.go = 1; const [L, R] = granicaAreny(), n = A.ile || 6; G.kolce4 = G.kolce4 || []; for (let i = 0; i < n; i++) { const x = b.x + b.face * (80 + i * (A.odstep || 85)); if (x < L + 20 || x > R - 20) break; G.kolce4.push({ x, t: -i * (A.co || .11), war: A.ostrzezenie || .45, dmg: A.obrazenia || 22, hit: 0 }); } shake(6); graj(A.dzwiek, 'boom'); }
    return a.t > z + .9; }
};
function aktualizuj4(dt) { const p = G.p;
  for (const q of (G.lodyP || [])) q.t += dt; if (G.lodyP) G.lodyP = G.lodyP.filter(q => q.t < q.czas);
  const Lw = G.lawina4; if (Lw) { Lw.t += dt; if (Math.random() < dt * 30) G.parts.push({ x: rnd(Lw.L, Lw.R), y: rnd(0, 120), vx: Lw.dir * rnd(20, 60), vy: rnd(80, 200), life: 1, max: 1, col: '#eef6ff', size: rnd(2, 4), grav: 200 });
    if (Lw.t > Lw.war) { Lw.x += Lw.dir * Lw.v * dt; if (Math.random() < dt * 40) G.parts.push({ x: Lw.x - Lw.dir * rnd(0, 120), y: GROUND - rnd(0, 160), vx: Lw.dir * rnd(100, 300), vy: rnd(-200, -40), life: .7, max: .7, col: '#f2f8ff', size: rnd(3, 6), grav: 500 });
      if (!Lw.hit && !p.dead && Math.abs(p.x - Lw.x) < 90 && p.y > GROUND - Lw.h) { Lw.hit = 1; ranRedan(Lw.dmg, Lw.x - Lw.dir * 100, { nieblok: 1 }); }
      if ((Lw.dir > 0 && Lw.x > Lw.R + 260) || (Lw.dir < 0 && Lw.x < Lw.L - 260)) G.lawina4 = null; } }
  for (const k of (G.sople4 || [])) { k.t += dt; if (k.t >= k.war + .2 && !k.upadl) { k.upadl = 1; shake(4); burst(k.x, GROUND - 10, 18, '#cfeaff', 260, .5, 4, 600); if (Math.abs(p.x - k.x) < k.r && p.y > GROUND - 140 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 }); } }
  if (G.sople4) G.sople4 = G.sople4.filter(k => k.t < k.war + .9);
  for (const k of (G.kolce4 || [])) { k.t += dt; if (k.t >= k.war && !k.hit) { k.hit = 1; burst(k.x, GROUND - 6, 10, '#cfeaff', 220, .4, 3, 500); if (Math.abs(p.x - k.x) < 45 && p.y > GROUND - 70 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 }); } }
  if (G.kolce4) G.kolce4 = G.kolce4.filter(k => k.t < k.war + .8);
  const b = G.boss; if (!b || b.stan !== 'walka') { G.lawina4 = null; G.sople4 = []; G.kolce4 = []; }
  const K = G.kulaP, Kd = G.kulaDo; if (Kd && K) { const n = G.npc.find(q => q.postac === Kd.postac); if (n) { K.x += (n.x + n.face * 30 - K.x) * Math.min(1, dt * 2.5); K.y += (n.y - 150 - K.y) * Math.min(1, dt * 2.5); Kd.t += dt; if (Kd.t > 1.6 && !Kd.done) { Kd.done = 1; G.kulaOff = 1; G.kulaP = null; burst(n.x + n.face * 30, n.y - 150, 30, '#d6a8ff', 240, .6, 4); } } } }
function rysuj4Ziemia(c) {
  for (const q of (G.lodyP || [])) { const a = clamp(Math.min(q.t / .3, (q.czas - q.t) / .8), 0, 1); rysujDoWys(c, 'lod_fx', 'plama', 0, q.x, GROUND + 8, q.szer * 1.6 * 60 / 231, 1, a * .9); }
  for (const k of (G.kolce4 || [])) { if (k.t < 0) continue; if (k.t < k.war) { const z = k.t / k.war, pul = .5 + .5 * Math.sin(G.t * 26); c.strokeStyle = `rgba(190,235,255,${(.3 + .5 * pul) * z})`; c.lineWidth = 2; c.beginPath(); c.ellipse(k.x, GROUND - 2, 30 + 12 * z, 7, 0, 0, 7); c.stroke(); }
    else { const s = clamp((k.t - k.war) / .1, 0, 1), a = clamp(1 - (k.t - k.war - .45) / .35, 0, 1); rysujDoWys(c, 'lod_fx', 'kolce', 0, k.x, GROUND + 6, 70 * s, 1, a); } }
  for (const k of (G.sople4 || [])) if (!k.upadl) { const z = clamp(k.t / k.war, 0, 1); c.fillStyle = `rgba(0,10,30,${.15 + .3 * z})`; c.beginPath(); c.ellipse(k.x, GROUND - 2, k.r * (.4 + .6 * z), 7, 0, 0, 7); c.fill(); c.strokeStyle = `rgba(190,235,255,${.3 + .4 * z})`; c.lineWidth = 2; c.stroke(); } }
function rysuj4Gora(c) {
  for (const k of (G.sople4 || [])) { const sp = clamp((k.t - k.war) / .2, 0, 1), y = k.upadl ? GROUND + 6 : lerp(-40, GROUND + 6, sp * sp), a = k.upadl ? clamp(1 - (k.t - k.war - .2) / .6, 0, 1) : 1; if (k.t > k.war * .5) rysujDoWys(c, 'lod_fx', 'sopel', 0, k.x, y, 90, 1, a); }
  const Lw = G.lawina4; if (Lw) { if (Lw.t < Lw.war) { const k = Lw.t / Lw.war, mig = .5 + .5 * Math.sin(G.t * (8 + 20 * k)); c.save(); c.fillStyle = `rgba(220,240,255,${.06 + .14 * k * mig})`; c.fillRect(Lw.L, GROUND - Lw.h, Lw.R - Lw.L, Lw.h + 6);
      c.font = '700 18px Cinzel,serif'; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText('Lawina ' + (Lw.dir > 0 ? 'z lewej' : 'z prawej') + ' — wskocz na skałę!', (Lw.L + Lw.R) / 2 + 1, GROUND - Lw.h - 49); c.fillStyle = '#e8f6ff'; c.fillText('Lawina ' + (Lw.dir > 0 ? 'z lewej' : 'z prawej') + ' — wskocz na skałę!', (Lw.L + Lw.R) / 2, GROUND - Lw.h - 50); c.textAlign = 'left'; c.restore(); }
    else { const im = obraz('assets/postacie/lod_fx/lawina.png'); if (im && im.naturalWidth) { const h = 230, w = im.naturalWidth * h / im.naturalHeight; c.save(); c.translate(Lw.x, GROUND + 10); c.scale(Lw.dir, 1); c.drawImage(im, -w * .75, -h, w, h); c.fillStyle = 'rgba(240,248,255,.85)'; c.fillRect(-w * .75 - 600, -h * .45, 600, h * .45); c.restore(); } } }
  const St = G.strzal4; if (St) { St.t += 1 / 60; const A = G.npc.find(n => n.postac === St.z), B = G.npc.find(n => n.postac === St.do); if (A && B) { if (St.ogien) { const k = St.t / .4, x = lerp(A.x + A.face * 40, B.x, k), y = lerp(A.y - 90, B.y - 110, k); if (k < 2.2) { rysujDoWys(c, 'harlan_fx', 'pocisk', 0, x, y + 16, 32, A.face, 1); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 36, 'rgba(255,150,60,.7)'); c.restore(); } if (k >= 1 && !St.traf) { St.traf = 1; burst(B.x, B.y - 110, 24, '#7dffa0', 260, .6, 4); } if (St.t > 1.2) G.strzal4 = null; return; } const k = clamp(St.t / .35, 0, 1), x = lerp(A.x + A.face * 40, B.x, k), y = lerp(A.y - 120, B.y - 90, k); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 40, 'rgba(200,130,255,.8)'); c.restore();
      if (k >= 1 && !St.traf) { St.traf = 1; B.klatka = 'kleczy'; burst(B.x, B.y - 90, 30, '#c89bff', 300, .6, 4); shake(8); G.fx.push({ k: 'flash', t: 0, d: .3, col: '200,140,255' }); } } if (St.t > 1) G.strzal4 = null; } }
function linia4(o) { if (o.kulaDo && G.kulaP) G.kulaDo = { postac: o.kulaDo, t: 0 }; if (o.strzal) G.strzal4 = { z: o.strzal[0], do: o.strzal[1], t: 0, ogien: o.strzal[2] === 'ogien' }; }
function init4() { G.lodyP = []; G.lawina4 = null; G.sople4 = []; G.kolce4 = []; G.kulaDo = null; G.strzal4 = null; if (!AI.lawina) Object.assign(AI, AI4); }
/* ===================== KAMPANIA KRASNOLUDÓW 5: Ukryta rzeczywistość Malgoroxa =====================
   Boss klatkiMG (Malgorox, klatki z assets/postacie/mag). Ataki:
     'tarcza5' { czas, obrazenia, predkosc } — arkaniczna tarcza łapie pociski bohatera i po chwili odsyła je fioletowe
     'szachownica' { zamach, szer, ostrzezenie, obrazenia, druga } — podłoga dzieli się na runiczne pola, część wybucha
        (wzory po kolei: szachownica, pasy, fala od środka); druga: true = zaraz potem odwrotny wzór
     'laska' { zapowiedz, zywioly: [...], ziemia: {...}, woda: {...}, ogien: {...}, wiatr: {...}, arkana: {...} } — kolor kryształu
        zapowiada żywioł; potem atak: ziemia = stalaktyty, woda = fala (przeskocz), ogien = słupy ognia + kradzież ognia bohatera
        (jego ściany i płonąca ziemia robią się fioletowe i ranią jego), wiatr = wichura, arkana = promień (półka / ziemia)
     'kula5' { zamach, ile, co, obrazenia, predkosc } — kilka fioletowych kul w bohatera
     'marionetki' { ile, wrog, czas, odsloniecie, kulaCo, obrazeniaKuli } — Malgorox unosi się i spuszcza Zniewolonych na niciach;
        dopóki żyją, jest nietykalny; potem spada i jest odsłonięty (+50% obrażeń)
     teleport (atak 'odskok'): sam, gdy bohater trafi go 3 razy pod rząd albo stoi przy nim (fazy 1–2), z kpiną
   Linie dialogu: { etykiety: [{ id, tekst, x, y, kx, ky, r }] } — nazwy na planszy w tle sceny (x, y, kx, ky, r = części obrazka),
     { pokaz: ['swiatlosc', ...] } albo { pokaz: 'wszystkie' } — podświetla miejsca na planszy */
const KOLORY5 = { ziemia: '#c08a4a', woda: '#4aa8ff', ogien: '#ff6a2a', wiatr: '#eaf6ff', arkana: '#c070ff' };
const NAZWY5 = { ziemia: 'Ziemia', woda: 'Woda', ogien: 'Ogień', wiatr: 'Wiatr', arkana: 'Arkana' };
const AI5MAP = { ziemia: 'stalaktyty', woda: 'fala', ogien: 'slupy', wiatr: 'wiatr', arkana: 'promienT' };
const KPINY5 = ['Za wolno, chłopcze!', 'Tutaj!', 'Ojciec nie nauczył cię celować?', 'Pudło!', 'Spróbuj jeszcze raz.'];
function init5() { G.celNici = null; G.pola5 = []; G.zlap5 = []; G.ogien5 = []; G.etyk5 = null; G.wzor5 = 0; if (!AI.tarcza5) Object.assign(AI, AI5); }
function jestMG() { return !!(G.boss && BOSS() && BOSS().klatkiMG); }
function teleport5(b) { if (!b || b.stan !== 'walka' || (b.act && ['odskok', 'marionetki', 'laska'].includes(b.act.n)) || b.oszolom > 0 || b.faza >= 3) return;
  b.act = { n: 'odskok', t: 0 }; b.hit5 = []; b.blisko5 = 0; b.tarcza5 = false; text(b.x, b.y - b.h - 30, KPINY5[Math.floor(Math.random() * KPINY5.length)], '#e0b0ff', 16); }
function trafWroga5(e, dmg, dir, o) { if (!e.isBoss || !jestMG()) return false;
  if (e.tarcza5) { if (!(e.tTxt5 > G.t)) { e.tTxt5 = G.t + 1; text(e.x, e.y - e.h - 22, 'Tarcza arkanów! Przestań strzelać!', '#e0b0ff', 15); } burst(e.x + e.face * 50, e.y - e.h * .55, 8, '#d6a8ff', 160, .4, 3); return true; }
  if (e.act && e.act.n === 'marionetki' && G.enemies.some(q => !q.dead && q.nic5)) { if (!(e.tTxt5 > G.t)) { e.tTxt5 = G.t + 1.4; text(e.x, e.y - e.h - 22, 'Nici go chronią — uwolnij Zniewolonych!', '#e0b0ff', 15); } return true; }
  if (e.odsl5 > 0) return dmg * 1.5;
  if (!(o && o.u && ['ognisty', 'plomien', 'wybuch'].includes(o.u.typ))) return false;
  e.hit5 = (e.hit5 || []).filter(t => G.t - t < 1.6); e.hit5.push(G.t); if (e.hit5.length >= 3) { const r = dmg; setTimeout(() => teleport5(e), 0); return r; }
  return false; }
function kradniOgien5(A) { let n = 0; const dmg = (A && A.obrazeniaOgnia) || 10;
  for (const s of (G.scianyH || [])) { G.ogien5.push({ x: s.x, t: 0, czas: Math.max(2.5, s.czas - s.t), szer: s.szer || 70, dmg, tick: 0, h: 'sciana' }); n++; }
  for (const o of (G.ognieH || [])) { G.ogien5.push({ x: o.x, t: 0, czas: Math.max(2, o.czas - o.t), szer: o.szer || 50, dmg: dmg * .7, tick: 0 }); n++; }
  G.scianyH = []; G.ognieH = []; if (n) { text(G.boss.x, G.boss.y - G.boss.h - 56, 'Ogień? Ja też go znam, chłopcze.', '#ff9ae8', 16); G.fx.push({ k: 'flash', t: 0, d: .3, col: '200,120,255' }); } }
function klatkaMG(b) { const a = b.act, n = a && a.n;
  if (b.stan === 'pokonany') return ['smiech', 0];
  if (b.odsl5 > 0 || b.oszolom > 0) return ['trafiony', 0];
  if (n === 'odskok') return ['teleport', 0];
  if (n === 'tarcza5') return ['tarcza', 0];
  if (n === 'szachownica') return ['laska', 0];
  if (n === 'laska') return a.sa ? ['czar', 0] : ['laska', 0];
  if (n === 'kula5') return ['czar', 0];
  if (n === 'marionetki') return ['nici', 0];
  if (b.flash > 0) return ['trafiony', 0];
  if (b.faza >= 3) return ['nici', 0];
  if (b.smiech5 > 0) return ['smiech', 0];
  return ['stoi', 0]; }
const AI5 = {
  tarcza5(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; const cz = A.czas || 3;
    if (!a.go) { a.go = 1; b.tarcza5 = true; text(b.x, b.y - b.h - 30, 'Tarcza arkanów!', '#e0b0ff', 17); graj(A.dzwiek, 'shield'); }
    if (a.t < cz) return false;
    if (b.tarcza5) { b.tarcza5 = false; const z = G.zlap5.splice(0);
      if (z.length) { text(b.x, b.y - b.h - 30, 'Oddaję!', '#e0b0ff', 16); graj(A.dzwiekOdbicia || A.dzwiek, 'zap'); }
      else { z.push({ x: b.x + b.face * 60, y: b.y - b.h * .55 }); }
      z.forEach((q, i) => { const ang = Math.atan2(p.y - 60 - q.y, p.x - q.x) + (i - (z.length - 1) / 2) * .08, v = A.predkosc || 560; proj('e', 'kula5', q.x, q.y, Math.cos(ang) * v, Math.sin(ang) * v, A.obrazenia || 20, { r: 14, life: 3, obraz: 'assets/postacie/malgorox_fx/kula.png', sc: .22 }); }); }
    return a.t > cz + .35; },
  szachownica(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .6; if (a.t < z) return false;
    if (!a.go) { a.go = 1; const [L, R] = granicaAreny(), sz = A.szer || 120, n = Math.max(4, Math.floor((R - L) / sz)), w = (R - L) / n, wz = G.wzor5++ % 3, war = A.ostrzezenie || 1.1, dmg = A.obrazenia || 24;
      const ip = clamp(Math.floor((p.x - L) / w), 0, n - 1), sr = Math.floor(n / 2), par = Math.random() < .5 ? 0 : 1, off = Math.floor(rnd(0, 5));
      const dodaj = (fn, start) => { for (let i = 0; i < n; i++) { const d = fn(i); if (d == null) continue; G.pola5.push({ x0: L + i * w, x1: L + (i + 1) * w, t: -(start + d), war, dmg, hit: 0 }); } };
      if (wz === 0) { dodaj(i => (i + par) % 2 === 0 ? 0 : null, 0); if (A.druga) dodaj(i => (i + par) % 2 === 1 ? 0 : null, war + .35); text(b.x, b.y - b.h - 30, 'Szachownica!', '#e0b0ff', 17); }
      else if (wz === 1) { dodaj(i => (i + off) % 5 < 3 ? 0 : null, 0); if (A.druga) dodaj(i => (i + off) % 5 >= 3 ? 0 : null, war + .35); text(b.x, b.y - b.h - 30, 'Pasy!', '#e0b0ff', 17); }
      else { dodaj(i => Math.abs(i - sr) * .32, 0); text(b.x, b.y - b.h - 30, 'Fala od środka — biegnij za nią!', '#e0b0ff', 17); }
      if (ip < 0) a.x = 0; graj(A.dzwiek, 'charge'); }
    return a.t > z + .6; },
  laska(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; const zap = A.zapowiedz || 1;
    if (!a.el) { const lista = A.zywioly || ['ziemia', 'woda', 'ogien', 'wiatr', 'arkana'], mozl = lista.filter(x => x !== b.ostEl5); a.el = mozl[Math.floor(Math.random() * mozl.length)] || lista[0]; b.ostEl5 = a.el;
      text(b.x, b.y - b.h - 34, 'Laska: ' + NAZWY5[a.el], KOLORY5[a.el], 18); graj(A.dzwiek, 'charge'); }
    if (a.t < zap) return false;
    if (!a.sa) { a.sa = { n: AI5MAP[a.el], t: 0 }; if (a.el === 'ogien') kradniOgien5(A.ogien); burst(b.x + b.face * 40, b.y - b.h * 1.05, 24, KOLORY5[a.el], 260, .5, 4); }
    a.sa.t += dt; return AI[a.sa.n](b, a.sa, dt, p, A[a.el] || {}) || a.t > zap + 6; },
  kula5(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; const z = A.zamach || .5, n = A.ile || 3, co = A.co || .25; if (a.t < z) return false; a.k = a.k || 0;
    while (a.k < n && a.t - z >= a.k * co) { a.k++; const sx = b.x + b.face * 70, sy = b.y - b.h * .6, ang = Math.atan2(p.y - 60 - sy, p.x - sx) + rnd(-.12, .12), v = A.predkosc || 520;
      proj('e', 'kula5', sx, sy, Math.cos(ang) * v, Math.sin(ang) * v, A.obrazenia || 16, { r: 13, life: 3, obraz: 'assets/postacie/malgorox_fx/kula.png', sc: .2 }); graj(A.dzwiek, 'zap'); }
    return a.t > z + n * co + .3; },
  marionetki(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face;
    if (!a.go) { a.go = 1; const [L, R] = granicaAreny(), n = A.ile || 3; a.lista = [];
      for (let i = 0; i < n; i++) { const x = n === 1 ? (p.x < (L + R) / 2 ? R - 120 : L + 120) : L + 100 + (R - L - 200) * i / (n - 1); spawnEnemy(A.wrog || 'zniewolony', x, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.nic5 = 1; e.przywolany = 1; e.in = true; e.zjazd5 = 1; a.lista.push(e); burst(x, GROUND - 120, 18, '#c89bff', 220, .5, 3); } }
      text(b.x, b.y - b.h - 40, 'Tańczcie, moje marionetki!', '#e0b0ff', 18); graj(A.dzwiek, 'roar'); }
    a.kT = (a.kT == null ? (A.kulaCo || 3) : a.kT) - dt;
    if (a.kT <= 0) { a.kT = A.kulaCo || 3; const sx = b.x, sy = b.y - b.h * .6, ang = Math.atan2(p.y - 60 - sy, p.x - sx), v = 460; proj('e', 'kula5', sx, sy, Math.cos(ang) * v, Math.sin(ang) * v, A.obrazeniaKuli || 14, { r: 13, life: 3, obraz: 'assets/postacie/malgorox_fx/kula.png', sc: .2 }); }
    const zyja = a.lista.some(e => !e.dead);
    if (!zyja || a.t > (A.czas || 30)) { b.odsl5 = A.odsloniecie || 4.5; b.oszolom = b.odsl5; tytul('Malgorox spada!', 'Bij, póki jest odsłonięty!', 1.6); shake(10); graj(DZWIEKI_OGOLNE.startFazy, 'phase'); return true; }
    return false; }
};
function aktualizuj5(dt) { const p = G.p, b = G.boss, mg = jestMG();
  for (const q of G.pola5 || []) { q.t += dt; if (q.t >= q.war && !q.hit) { q.hit = 1; const cx = (q.x0 + q.x1) / 2; burst(cx, GROUND - 20, 14, '#c070ff', 260, .5, 4, 300); if (!p.dead && p.x > q.x0 && p.x < q.x1 && p.y > GROUND - 60) ranRedan(q.dmg, cx, { nieblok: 1 }); } }
  if (G.pola5) G.pola5 = G.pola5.filter(q => q.t < q.war + .6);
  for (const f of G.ogien5 || []) { f.t += dt; f.tick -= dt; if (f.tick <= 0 && Math.abs(p.x - f.x) < f.szer * .6 && p.y > GROUND - 60 && !p.dead) { f.tick = .5; ranRedan(f.dmg, f.x, { nieblok: 1, noKb: 1 }); } }
  if (G.ogien5) G.ogien5 = G.ogien5.filter(f => f.t < f.czas);
  for (const e of G.enemies) if (e.nic5 && e.dead && !e.uw5) { e.uw5 = 1; text(e.x, e.y - 120, 'Uwolniony', '#d6c8ff', 14); }
  if (!mg) return;
  if (b.stan !== 'walka') { G.pola5 = []; G.zlap5 = []; G.ogien5 = []; b.tarcza5 = false; b.odsl5 = 0; }
  if (b.stan === 'pokonany') { b.y += (GROUND - b.y) * Math.min(1, dt * 4); if (!b.npc5) { b.npc5 = 1; burst(b.x, b.y - b.h * .5, 30, '#c89bff', 260, .6, 4); G.npc.push({ postac: 'mag', klatka: 'stoi', x: b.x, y: GROUND, face: Math.sign(p.x - b.x) || -1, anim: {}, walk: 0, vx: 0, mg5: 1 }); } b.alpha = 0; return; }
  if (b.stan !== 'walka') return;
  if (b.odsl5 > 0) b.odsl5 -= dt; if (b.smiech5 > 0) b.smiech5 -= dt;
  const cel = b.faza >= 3 && !(b.odsl5 > 0) ? GROUND - (BOSS().wysokoscLotu || 170) + Math.sin(G.t * 2.2) * 8 : GROUND; b.y += (cel - b.y) * Math.min(1, dt * 3);
  if (b.tarcza5) { const sx = b.x + b.face * 60, sy = b.y - b.h * .55;
    for (const q of G.projs) if (q.from === 'p' && q.life > 0 && Math.abs(q.x - sx) < 80 && Math.abs(q.y - sy) < 120) { q.life = 0; G.zlap5.push({ x: sx + rnd(-20, 20), y: sy + rnd(-50, 40), t: 0 }); burst(sx, q.y, 10, '#d6a8ff', 200, .4, 3); } }
  for (const z of G.zlap5) z.t += dt;
  if (b.faza < 3 && !p.dead && Math.abs(p.x - b.x) < 110 && Math.abs(p.y - b.y) < 120) { b.blisko5 = (b.blisko5 || 0) + dt; if (b.blisko5 > .7) teleport5(b); } else b.blisko5 = 0; }
// po walce: Harlan na środku areny, Malgorox po prawej (zanim scena ustawi resztę postaci)
function poWalce5() { const p = G.p, [L, R] = G.arena || [G.camX, G.camX + W], sr = (L + R) / 2; p.x = sr - 40; p.face = 1; p.vx = 0; p.y = GROUND; p.akcja = null;
  const n = G.npc.find(q => q.mg5); if (n) { n.x = sr + 230; n.face = -1; burst(n.x, GROUND - 100, 30, '#c89bff', 260, .6, 4); } }
function pick5(b, p) { const F = fazaBossa(b), A = BOSS().ataki, cd = b.cd5 = b.cd5 || {};
  if (F.ataki.includes('marionetki') && !(G.t < (cd.marionetki || 0))) { cd.marionetki = G.t + ((A.marionetki || {}).odnowienie || 6); return 'marionetki'; }
  const o = F.ataki.filter(n => AI[n] && n !== 'marionetki' && !(G.t < (cd[n] || 0)) && (n !== b.last || F.ataki.length < 2));
  const n = o.length ? o[Math.floor(Math.random() * o.length)] : 'kula5'; cd[n] = G.t + ((A[n] || {}).odnowienie || 0); return n; }
function rysuj5Ziemia(c) {
  for (const q of G.pola5 || []) { if (q.t < 0) continue; const cx = (q.x0 + q.x1) / 2, w = q.x1 - q.x0 - 6, h = w * 174 / 337;
    if (q.t < q.war) { const k = q.t / q.war, pul = .5 + .5 * Math.sin(G.t * (10 + 18 * k)); rysujDoWys(c, 'malgorox_fx', 'pole', 0, cx, GROUND + h * .55, h, 1, .55); rysujDoWys(c, 'malgorox_fx', 'pole_on', 0, cx, GROUND + h * .55, h * 283 / 174, 1, .35 + .6 * k * pul); }
    else { const a = clamp(1 - (q.t - q.war) / .6, 0, 1); rysujDoWys(c, 'malgorox_fx', 'wybuch', 0, cx, GROUND + h * .55, h * 392 / 174, 1, a); } }
  for (const f of G.ogien5 || []) { const a = clamp(Math.min(f.t / .2, (f.czas - f.t) / .6), 0, 1); c.save(); c.filter = 'hue-rotate(245deg) saturate(1.4)'; c.globalAlpha = a * .95; rysujObrazH(c, 'sciana.png', f.x, GROUND + 6, (f.h ? 110 : 55) + 6 * Math.sin(G.t * 14 + f.x)); c.restore(); } }
function rysuj5Gora(c) { const b = G.boss;
  if (!jestMG() || b.stan !== 'walka') return;
  for (const z of G.zlap5) { const x = z.x + Math.sin(G.t * 6 + z.y) * 4, y = z.y + Math.cos(G.t * 5 + z.x) * 4; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 30, 'rgba(200,120,255,.6)'); c.restore(); rysujDoWys(c, 'malgorox_fx', 'kula', 0, x, y + 20, 40, b.face, .9); }
  const a = b.act; if (a && a.n === 'laska' && !a.sa && a.el) { const k = clamp(a.t / ((BOSS().ataki.laska || {}).zapowiedz || 1), 0, 1), x = b.x + b.face * 28, y = b.y - b.h * 1.02; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 30 + 50 * k, hexA(KOLORY5[a.el], .45 + .3 * Math.sin(G.t * 20))); c.restore(); }
  G.celNici = a && a.n === 'marionetki' ? { x: b.x, y: b.y - b.h * .5 } : null; }
// nici marionetek: przedłużenie nici z klatki w górę (albo do dłoni Malgoroxa, gdy G.celNici)
function rysujNici5(c, lista, x, yTop, w, odwr) { const cel = G.celNici && G.boss && G.boss.stan === 'walka' ? G.celNici : null;
  c.save(); c.lineCap = 'round';
  for (const [fx, sk] of lista) { const px = x + (odwr ? -1 : 1) * (-w / 2 + fx * w), dx = (odwr ? -1 : 1) * sk;
    for (const [lw, col] of [[4, 'rgba(170,110,255,.28)'], [1.6, 'rgba(232,214,255,.9)']]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(px, yTop + 1);
      if (cel) c.quadraticCurveTo(px + dx * 120, yTop - 140, cel.x, cel.y); else c.lineTo(px + dx * 700, yTop - 700); c.stroke(); } }
  c.restore(); }
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${clamp(a, 0, 1)})`; }
function linia5(o) { if (o.etykiety) G.etyk5 = { lista: o.etykiety, pokaz: new Set(), t: 0, tlo: G.tloSceny };
  if (o.pokaz && G.etyk5) { if (o.pokaz === 'wszystkie') G.etyk5.lista.forEach(e => G.etyk5.pokaz.add(e.id)); else { G.etyk5.pokaz = new Set([].concat(o.pokaz)); } G.etyk5.t = 0; } }
function etykiety5(c, x0, y0, w, h) { const E = G.etyk5; if (!E || E.tlo !== G.tloSceny) return; E.t += 1 / 60;
  for (const e of E.lista) { const on = E.pokaz.has(e.id);
    if (on && e.kx != null) { const kx = x0 + e.kx * w, ky = y0 + e.ky * h, r = e.r * w, pul = .5 + .5 * Math.sin(G.t * 4); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, kx, ky, r * 1.35, `rgba(255,235,190,${.18 + .12 * pul})`); c.restore(); c.save(); c.shadowColor = '#ffd27a'; c.shadowBlur = 14; c.strokeStyle = `rgba(255,214,110,${.75 + .25 * pul})`; c.lineWidth = 4; c.beginPath(); c.arc(kx, ky, r * 1.04, 0, 7); c.stroke(); c.restore(); }
    if (!e.tekst) continue;
    const fs = Math.round(w * (e.mala ? .0135 : .0145)); c.save(); c.font = `700 ${fs}px Cinzel, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = on ? 1 : (E.pokaz.size ? .5 : .92);
    const tx = x0 + e.x * w, ty = y0 + e.y * h;
    if (e.mala) { const tw = c.measureText(e.tekst).width + fs * 1.1, th = fs * 1.55; c.fillStyle = on ? 'rgba(70,32,6,.92)' : 'rgba(30,20,12,.82)'; c.beginPath(); rr(c, tx - tw / 2, ty - th / 2, tw, th, th / 2); c.fill(); c.strokeStyle = on ? '#ffd27a' : 'rgba(216,176,74,.7)'; c.lineWidth = 1.2; c.stroke(); c.fillStyle = on ? '#ffe2a0' : '#f1e6cf'; }
    else c.fillStyle = on ? '#5a1e00' : '#3b2a18';
    c.fillText(e.tekst, tx, ty + (e.mala ? fs * .06 : 0)); c.restore(); } }
/* ===================== KAMPANIA KRASNOLUDÓW 6: Puszcza Katurska (skradanka bez walki) =====================
   Etap z polem cicho: { ... } — bohater i towarzyszka są niewidzialni, działa tylko Shift (bez śladu ognia), złapanie = porażka.
   straznicy: [{ wrog, x, zakres, ... }] — wrogowie z specjalne.straznik (nie walczą, tylko patrolują):
     straznik: 'latarnia' { szybkosc, zasieg, postojCo, postoj } — stożek światła z latarni; co jakiś czas staje i patrzy za siebie
     straznik: 'oko' { co, zapowiedz, czas, promien } — szaman co jakiś czas otwiera oko duchów: krąg na ziemi widzi niewidzialnych
     straznik: 'duch' { wys, szybkosc, promien } — duch lata na wysokości półek i widzi wszystko wokół siebie
   platformy6: [{ x, wysokosc, szerokosc, wyglad }] — półki w etapie (x liczony od początku mapy)
   towarzyszkaCicho: 'nadina' — postać, która idzie za bohaterem (przezroczysta) */
function init6() { G.zlap6 = null; G.nad6 = null; G.spoz6 = null; }
function spawnStraznikow6() { [...new Set(M.straznicy.map(S => S.wrog))].forEach(odblokuj); for (const S of M.straznicy) { spawnEnemy(S.wrog, S.x, false); const e = G.enemies[G.enemies.length - 1]; if (!e) continue;
    const Z = Object.assign({}, (e.def.spec || {}).straznikOpcje || {}, S); e.str6 = Z; e.x0 = S.x; e.inv = 9999; e.in = false; e.face = S.patrzy || (Math.random() < .5 ? 1 : -1); e.st6 = 'idzie'; e.t6 = 0; e.post6 = rnd(3, 6); e.cykl6 = rnd(0, 2);
    if (Z.typ === 'duch') e.y = GROUND - (Z.wys || 110); } }
function zlapany6(e, powod) { if (G.zlap6 || window.NIEWIDZ6) return; const p = G.p; G.zlap6 = { t: 0, e, rog: 0 }; e.st6 = 'alarm'; e.t6 = 0; e.face = Math.sign(p.x - e.x) || e.face;
  p.niew = 0; p.vx = 0; p.akcja = null; shake(8); G.fx.push({ k: 'flash', t: 0, d: .35, col: '190,255,200' }); text(e.x, e.y - (e.h || 150) - 30, powod || 'Intruzi!', '#c8ffcf', 22); graj(DZWIEKI_OGOLNE.porazka, null); }
function swiatloLatarni6(e) { const Z = e.str6, dir = e.st6 === 'rozglada' && e.t6 > .35 && e.t6 < (Z.postoj || 2.2) - .35 ? -e.face : e.face; return { lx: e.x + e.face * 34, ly: e.y - 96, dir, len: Z.zasieg || 240 }; }
function specjalWroga6(e, dt, S, d, p) { if (!e.str6) return false; const Z = e.str6; e.vx = 0; e.t6 += dt;
  if (G.zlap6) { if (e === G.zlap6.e) e.face = Math.sign(p.x - e.x) || e.face; return true; }
  const zakres = Z.zakres || 0, L = e.x0 - zakres, R = e.x0 + zakres, pc = { x: p.x, y: p.y - 50 };
  if (Z.typ === 'latarnia') {
    if (e.st6 === 'idzie') { if (zakres > 0) { e.x += e.face * (Z.szybkosc || 55) * dt; e.walk += dt * 2.2; if ((e.face > 0 && e.x >= R) || (e.face < 0 && e.x <= L)) { e.x = clamp(e.x, L, R); e.st6 = 'rozglada'; e.t6 = 0; e.zawroc6 = 1; } }
      e.post6 -= dt; if (e.post6 <= 0) { e.st6 = 'rozglada'; e.t6 = 0; e.zawroc6 = 0; e.post6 = Z.postojCo || rnd(4.5, 7.5); } }
    else if (e.st6 === 'rozglada' && e.t6 >= (Z.postoj || 2.2)) { e.st6 = 'idzie'; e.t6 = 0; if (e.zawroc6 || zakres <= 0) e.face = -e.face; }
    const s = swiatloLatarni6(e), dx = (pc.x - s.lx) * s.dir; if (!p.dead && dx > -10 && dx < s.len) { const cy = s.ly + Math.max(0, dx) * .15, hh = 26 + Math.max(0, dx) * .12; if (Math.abs(pc.y - cy) < hh) zlapany6(e, 'Intruzi! W świetle!'); } }
  else if (Z.typ === 'oko') { const co = Z.co || 4.5, zap = Z.zapowiedz || 1.2, cz = Z.czas || 1.8, T = (e.t6 + e.cykl6) % (co + zap + cz);
    if (zakres > 0 && T < co) { e.x += e.face * 28 * dt; e.walk += dt * 1.2; if ((e.face > 0 && e.x >= R) || (e.face < 0 && e.x <= L)) { e.x = clamp(e.x, L, R); e.face = -e.face; } }
    e.st6 = T < co ? (zakres > 0 ? 'idzie' : 'stoi') : T < co + zap ? 'zapowiedz' : 'oko'; e.k6 = T < co ? 0 : T < co + zap ? (T - co) / zap : 1;
    if (e.st6 === 'zapowiedz' && !e.zap6) { e.zap6 = 1; text(e.x, e.y - 170, 'Oko duchów!', '#c8ffcf', 16); } if (e.st6 !== 'zapowiedz') e.zap6 = 0;
    if (e.st6 === 'oko' && !p.dead && Math.abs(p.x - e.x) < (Z.promien || 190) && p.y > GROUND - 60) zlapany6(e, 'Oko duchów cię widzi!'); }
  else if (Z.typ === 'duch') { const wy = GROUND - (Z.wys || 110); e.y = wy + Math.sin(G.t * 2 + e.x0) * 6; if (zakres > 0) { e.x += e.face * (Z.szybkosc || 70) * dt; if ((e.face > 0 && e.x >= R) || (e.face < 0 && e.x <= L)) { e.x = clamp(e.x, L, R); e.face = -e.face; } } e.walk += dt * 2;
    const cx = e.x, cy = e.y - 60; if (!p.dead && Math.hypot(pc.x - cx, pc.y - cy) < (Z.promien || 90)) zlapany6(e, 'Duch cię wyczuł!'); }
  return true; }
function klatka6(e, R) { if (!e.str6) return null; const Z = e.str6, st = e.st6;
  if (Z.typ === 'latarnia') { if (st === 'alarm') return e.t6 < .9 ? ['alarm', 0] : e.t6 < 1.8 ? ['rog', 0] : ['lapie', 0]; if (st === 'rozglada') return ['rozglada', 0]; if (Z.zakres > 0) return ['chod', Math.floor(e.walk) % 2]; return ['stoi', 0]; }
  if (Z.typ === 'oko') { if (st === 'alarm') return ['oko', 0]; if (st === 'zapowiedz') return ['czar', 0]; if (st === 'oko') return ['oko', 0]; if (st === 'idzie') return [Math.floor(e.walk) % 2 ? 'chod' : 'stoi', 0]; return ['stoi', 0]; }
  if (Z.typ === 'duch') { if (st === 'alarm') return ['krzyk', 0]; return ['duch', Math.floor(e.walk) % 2]; }
  return null; }
function aktualizuj6(dt) { const p = G.p; if (!M || !M.cicho) { G.nad6 = null; return; }
  if (G.stan === 'gra' && M.straznicy && !G.enemies.some(e => e.str6)) spawnStraznikow6();
  if (M.platformy6 && !G.bossStart && !(G.platformy || []).length) G.platformy = M.platformy6.map(q => ({ x: q.x, y: GROUND - (q.wysokosc || 85), w: q.szerokosc || 170, wyglad: q.wyglad || 'galaz' }));
  if (!G.zlap6 && !p.dead) p.niew = 99; G.ognieH = [];
  if (M.towarzyszkaCicho) { const N = G.nad6 = G.nad6 || { x: p.x - 80, face: 1, walk: 0, vx: 0 }; const cel = p.x - p.face * 78, d = cel - N.x;
    if (Math.abs(d) > 420) N.x = cel; const v = clamp(d * 4, -300, 300); N.vx = Math.abs(d) > 8 ? v : 0; N.x += N.vx * dt; N.walk += Math.abs(N.vx) * dt / 40; N.face = Math.abs(N.vx) > 15 ? Math.sign(N.vx) : p.face; }
  if (G.zlap6) { const Z = G.zlap6; Z.t += dt; p.vx = 0; p.akcja = null;
    if (Z.t > .9 && !Z.rog) { Z.rog = 1; graj('assets/dzwieki/ogolne/start-fazy.ogg', 'roar'); text(Z.e.x, Z.e.y - 200, 'Hataxi! Do mnie!', '#c8ffcf', 18); }
    if (Z.t > 1.8 && !Z.sieci) { Z.sieci = 1; burst(p.x, p.y - 60, 30, '#b9a67a', 260, .6, 4); text(p.x, p.y - 170, 'Złapani!', '#ffd34a', 22); shake(10); }
    if (Z.t > 2.8 && G.stan === 'gra') { G.stan = 'smierc'; G.smierci++; pokazPanel('uprowadzeni'); } } }
function rysuj6Ziemia(c) { if (!M || !M.cicho) return;
  for (const e of G.enemies) { if (!e.str6 || e.dead) continue; const Z = e.str6;
    if (Z.typ === 'latarnia') { const s = swiatloLatarni6(e), len = s.len; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(s.lx, 0, s.lx + s.dir * len, 0); g.addColorStop(0, 'rgba(190,255,200,.38)'); g.addColorStop(1, 'rgba(190,255,200,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(s.lx, s.ly - 8); c.lineTo(s.lx + s.dir * len, s.ly + len * .15 - (26 + len * .12)); c.lineTo(s.lx + s.dir * len, s.ly + len * .15 + (26 + len * .12)); c.lineTo(s.lx, s.ly + 8); c.closePath(); c.fill(); glow(c, s.lx, s.ly, 34, 'rgba(190,255,200,.45)'); c.restore(); }
    else if (Z.typ === 'oko' && (e.st6 === 'zapowiedz' || e.st6 === 'oko' || e.st6 === 'alarm')) { const r = Z.promien || 190, k = e.st6 === 'zapowiedz' ? e.k6 : 1, wys = r * 207 / 389 * 2 / 2;
      if (e.st6 === 'zapowiedz') { c.save(); c.strokeStyle = `rgba(190,255,200,${.35 + .4 * Math.sin(G.t * 16) ** 2})`; c.lineWidth = 3; c.setLineDash([12, 10]); c.beginPath(); c.ellipse(e.x, GROUND + 4, r, 18, 0, 0, 7); c.stroke(); c.restore(); }
      rysujDoWys(c, 'hataxi_duch', 'kolo', 0, e.x, GROUND + 26, (2 * r) * 207 / 389, 1, e.st6 === 'zapowiedz' ? .25 * k : .85 + .15 * Math.sin(G.t * 9)); }
    else if (Z.typ === 'duch') { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, e.x, e.y - 60, (Z.promien || 90) * 1.1, 'rgba(170,255,210,.16)'); c.restore(); } }
  const N = G.nad6; if (N && M.towarzyszkaCicho && G.stan !== 'scena') { c.save(); c.globalAlpha = (G.zlap6 ? .95 : .38 + .08 * Math.sin(G.t * 3)); const bieg = Math.abs(N.vx) > 20; rysujKlatke(c, M.towarzyszkaCicho === 'inny' ? (M.bohater === 'nadina' ? 'harlan' : 'nadina') : M.towarzyszkaCicho, bieg ? 'bieg' : 'stoi', N.x, GROUND, N.face, 1, { i: bieg ? Math.floor(N.walk) : 0 }); c.restore(); } }
/* ===================== KAMPANIA KRASNOLUDÓW 7: Trzy plemiona (barykada, ucieczka, lawina) =====================
   Wróg z specjalne.trup { wstaje, razy } — żywy trup: po „śmierci” leży i po `wstaje` s podnosi się z połową zdrowia (najwyżej `razy` razy).
     Trafiony, gdy leży (albo zabity płonący/zamrożony), ginie na dobre.
   boss.oblezenie { czas, barykadaX, wytrzymalosc, obrazeniaBarykady, wrogowie, co, coKoniec, limit, limitKoniec, dialog, dialogi, rakali,
                    ucieczka: { wrogowie, cel, dialog }, doswiadczenie } — obrona barykady, potem ucieczka do bramy i lawina.
   Misja: skalujDoBohatera (wrogowie mocniejsi, gdy bohater ma wyższy poziom niż misja), pdTez (ten bohater też dostaje PD), bezTowarzysza. */
function init7() { G.ob7 = null; G.law7 = null; }
function trupWstanie7(e) { const S = (e.def.spec || {}).trup; if (!S || e.isBoss) return false; if ((e.wst7 || 0) >= (S.razy || 2) || e.plonT > 0 || e.zamrozT > 0) { if (e.wst7 != null || e.plonT > 0 || e.zamrozT > 0) text(e.x, e.y - e.h - 20, e.plonT > 0 ? 'Spłonął!' : e.zamrozT > 0 ? 'Roztrzaskany!' : 'Spoczywa', '#c8ffcf', 15); return false; }
  e.wst7 = (e.wst7 || 0) + 1; e.state = 'lezy7'; e.lezy7 = S.wstaje || 4; e.t = 0; e.hp = 1; e.vx = 0; text(e.x, e.y - e.h - 20, 'Zaraz wstanie!', '#c8ffcf', 15); burst(e.x, e.y - 30, 14, '#9ad8a8', 160, .5, 3); return true; }
function trafWroga7(e, dmg, dir, o) { if (e.state !== 'lezy7') return false; if (o && o.u) { e.lezy7 = 0; e.dobity7 = 1; e.wst7 = 99; e.hp = 0; text(e.x, e.y - 40, M.bohater === 'nadina' ? 'Roztrzaskany!' : M.bohater === 'harlan' ? 'Spłonął!' : 'Spoczywa', '#c8ffcf', 16); burst(e.x, e.y - 20, 22, M.bohater === 'nadina' ? '#bfefff' : '#ff9a3a', 240, .5, 4); zabij(e); } return true; }
function specjalWroga7(e, dt, S, d, p) {
  if (e.state === 'lezy7') { e.vx = 0; e.lezy7 -= dt; if (e.lezy7 <= 0 && !e.dobity7) { e.state = 'move'; e.t = 0; e.hp = e.pelneM ? e.max : Math.max(1, Math.round(e.max * ((S.trup || {}).zdrowie || .5))); e.pelneM = 0; text(e.x, e.y - e.h - 20, 'Wstał!', '#c8ffcf', 15); burst(e.x, e.y - 60, 18, '#7dffa0', 200, .5, 3); } return true; }
  const O = G.ob7; if (!O || O.faza !== 'obrona' || !e.ob7) return false;
  const bx = O.bx, przy = e.x - bx < 75, gracz = Math.abs(p.x - e.x) < 150 && Math.abs(p.y - e.y) < 120 && !p.dead;
  if (przy && !gracz && O.hp > 0) { e.vx = 0; e.face = -1; e.bij7 = (e.bij7 || 0) - dt; if (e.bij7 <= 0) { e.bij7 = 1.3; e.cios7 = .35; O.hp -= (O.obr || 8); O.blysk = .2; burst(bx + 40, GROUND - 60, 8, '#c8a070', 180, .4, 3); graj(d.snd.atak, 'hit'); } if (e.cios7 > 0) e.cios7 -= dt; return true; }
  if (!gracz && e.x > bx + 70) { e.face = -1; e.vx = -(d.speed || 100); e.walk += dt * 2; e.x += e.vx * dt; return true; }
  return false; }
function klatka7(e, R) { if (e.state === 'lezy7') { const S = (e.def.spec || {}).trup || {}, w = S.wstaje || 4; return e.lezy7 > w - .35 ? ['kleczy', 0] : e.lezy7 < .6 && !e.dobity7 ? ['wstaje', 0] : ['lezy', 0]; }
  if (e.cios7 > 0) return [ileKlatek(R, 'atak') ? 'atak' : 'zamach', 0]; return null; }
function start7() { const O = M.boss.oblezenie, bx0 = M.boss.x; G.bossStart = true; G.arena = [bx0 - W / 2 + 10, bx0 + W / 2 - 10];
  G.ob7 = { O, t: 0, faza: 'obrona', bx: G.arena[0] + (O.barykadaX || 170), hp: O.wytrzymalosc || 400, max: O.wytrzymalosc || 400, obr: O.obrazeniaBarykady || 8, spawnT: 1, mowil: {}, blysk: 0 };
  [...new Set(O.wrogowie || [])].forEach(odblokuj);
  tytul(O.tytul || 'Barykada', O.podtytul || 'Utrzymaj tylne wyjście', 2.4); if (M.muzykaBoss && window.DZW) window.DZW.muzyka(M.muzykaBoss); mow(O.dialog); }
function aktualizuj7(dt) { const O7 = G.ob7, p = G.p; if (!O7) { G.law7 = null; return; } const O = O7.O; if (O7.blysk > 0) O7.blysk -= dt;
  if (G.law7) { const L = G.law7; L.t += dt; if (L.t > .5 && !L.zab) { L.zab = 1; G.enemies.forEach(e => { if (!e.dead && e.x > O7.cel + 60) { e.dead = true; } }); G.npc = G.npc.filter(n => !n.rak7); shake(22); G.fx.push({ k: 'flash', t: 0, d: .8, col: '235,245,255' }); }
    if (L.t > 3 && !L.kon && G.stan === 'gra') { L.kon = 1; dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); const sk = M.scenaKoniec || {}, wygraj = () => { G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); }, dalej = () => sk.sceny && sk.sceny.length ? scenyKolejno(Object.assign(sk.sceny.slice(), { baza: p.x, poKoncu: wygraj }), 0) : wygraj(); if (sk.dialog && sk.dialog.length) scena(sk.dialog, dalej); else dalej(); } return; }
  if (G.stan !== 'gra') return; O7.t += dt;
  if (O7.faza === 'obrona') { const k = clamp(O7.t / O.czas, 0, 1), co = (O.co || 3) + ((O.coKoniec || 1.5) - (O.co || 3)) * k, lim = Math.round((O.limit || 3) + ((O.limitKoniec || 6) - (O.limit || 3)) * k);
    for (const t in (O.dialogi || {})) if (O7.t >= +t && !O7.mowil[t]) { O7.mowil[t] = 1; mow(O.dialogi[t]); }
    if (O.rakali && O7.t >= O.rakali.t && !O7.rak) { O7.rak = 1; G.npc.push({ postac: 'rakali', klatka: 'ryk', x: G.arena[1] - 70, y: GROUND, face: -1, anim: {}, walk: 0, vx: 0, rak7: 1 }); burst(G.arena[1] - 70, GROUND - 100, 24, '#bfefff', 240, .6, 4); mow(O.rakali.dialog); }
    if (O7.rak && O.rakali && O7.t >= O.rakali.t + (O.rakali.czas || 12)) { const n = G.npc.find(q => q.rak7); if (n) { burst(n.x, GROUND - 100, 24, '#bfefff', 240, .6, 4); G.npc = G.npc.filter(q => !q.rak7); } }
    O7.spawnT -= dt; const zyje = G.enemies.filter(e => !e.dead && e.ob7).length;
    if (O7.spawnT <= 0 && zyje < lim) { O7.spawnT = co; const typ = O.wrogowie[Math.floor(Math.random() * O.wrogowie.length)]; spawnEnemy(typ, G.arena[1] + 30, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.ob7 = 1; e.in = true; e.face = -1; } }
    if (O7.hp <= 0) { O7.faza = 'padla'; G.stan = 'smierc'; G.smierci++; pokazPanel('barykada'); return; }
    if (O7.t >= O.czas) { const U = O.ucieczka || {}; O7.faza = 'ucieczka'; O7.hp = 0; O7.cel = G.arena[0] - (U.cel || 320); G.arena = [O7.cel - 80, G.arena[1]]; shake(14); burst(O7.bx, GROUND - 60, 40, '#c8a070', 320, .8, 5); graj(DZWIEKI_OGOLNE.startFazy, 'phase'); tytul('Barykada pęka!', 'Uciekaj do bramy!', 2.2); mow(U.dialog);
      G.npc = G.npc.filter(q => !q.rak7); (U.wrogowie || []).forEach((w, i) => { spawnEnemy(w, G.arena[1] + 30 + i * 50, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.in = true; e.face = -1; } }); } }
  else if (O7.faza === 'ucieczka') { if (!p.dead && p.x <= O7.cel + 30) { O7.faza = 'lawina'; G.law7 = { t: 0 }; p.vx = 0; graj('assets/dzwieki/korag/szczelina.ogg', 'boom'); tytul('Lawina!', '', 2); } } }
function rysuj7Ziemia(c) { const O7 = G.ob7; if (!O7) return; const k = O7.hp / O7.max, kl = O7.faza !== 'obrona' ? 'rozbita' : k > .6 ? 'cala' : k > .28 ? 'uszkodzona' : 'rozbita';
  if (O7.blysk > 0) { c.save(); c.globalAlpha = .9; } rysujDoWys(c, 'barykada', kl, 0, O7.bx, GROUND + 10, 112, 1, 1); if (O7.blysk > 0) c.restore();
  if (O7.faza === 'obrona') { const w = 110, x = O7.bx - w / 2, y = GROUND - 140; c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(x - 2, y - 2, w + 4, 10); c.fillStyle = k > .5 ? '#d8b04a' : k > .25 ? '#e07a30' : '#d83a2a'; c.fillRect(x, y, w * clamp(k, 0, 1), 6); c.font = '700 11px Cinzel, serif'; c.textAlign = 'center'; c.fillStyle = '#f1e6cf'; c.fillText('Barykada', O7.bx, y - 6);
    const zostalo = Math.max(0, O7.O.czas - O7.t); c.font = '700 15px Cinzel, serif'; c.fillStyle = '#ffd34a'; c.fillText('Utrzymaj barykadę: ' + Math.ceil(zostalo) + ' s', G.camX + W / 2, 150); c.textAlign = 'left'; }
  if (O7.faza === 'ucieczka') { const x = O7.cel, a = .6 + .4 * Math.sin(G.t * 8); c.save(); c.globalAlpha = a; c.fillStyle = '#ffd34a'; c.beginPath(); c.moveTo(x - 18, GROUND - 150); c.lineTo(x + 18, GROUND - 150); c.lineTo(x, GROUND - 120); c.closePath(); c.fill(); c.font = '700 14px Cinzel, serif'; c.textAlign = 'center'; c.fillText('Brama', x, GROUND - 160); c.restore(); c.textAlign = 'left'; }
  if (G.law7) { const L = G.law7, x0 = O7.cel + 80, prog = clamp(L.t / .9, 0, 1); c.save(); for (let i = 0; i < 6; i++) { const xx = x0 + i * 170, yy = -200 + (GROUND - 40 + 200) * clamp(prog * 1.2 - i * .05, 0, 1); rysujDoWys(c, 'lod_fx', 'lawina', 0, xx, yy + 60, 220, -1, clamp(1.3 - Math.max(0, L.t - 2.2), 0, 1)); } for (let i = 0; i < 26; i++) { const k = (i * 53) % 100 / 100, px = x0 + 40 + i * 48, a = clamp(Math.min((L.t - .4) * 2, (2.8 - L.t) * 1.2), 0, .8); if (a > 0) { c.globalAlpha = a; glow(c, px, GROUND - 30 - k * 40, 70 + k * 40, 'rgba(240,246,252,.55)'); } } c.restore(); } }
/* ===================== KAMPANIA KRASNOLUDÓW 7: Mur Barny'ego (obrona miasta, polegli wstają, kamienne mury) =====================
   boss.mur { czas, wrogowie, wrogowieBrama, co, coKoniec, limit, limitKoniec, barny: { x (od środka areny), wys }, tytul, podtytul,
              obroncy: { ile, zdrowie, obrazenia, odnowienie, posilki: [{ t, ile }] }, brama: { t, tTrudny, wrogowie, dialog },
              dialog, dialogi: { sekunda: [linie] }, doswiadczenie, murDialog }
   Wróg z specjalne.wskrzesza { zasieg, czas, co } — szaman podnosi poległych: krasnolud wstaje jako `trup_krasnoluda`,
     troll jako `zywy_trup` (spalony albo zamrożony troll nie zostawia ciała). Po czasie `czas` rośnie kamienny mur i misja się kończy. */
function initMur() { G.mur = null; }
function startMur() { const O = M.boss.mur, bx0 = M.boss.x; G.bossStart = true; G.arena = [bx0 - W / 2 + 10, bx0 + W / 2 - 10];
  const Ob = O.obroncy || {}, n = Ob.ile ?? 5, obr = [];
  for (let i = 0; i < n; i++) obr.push(nowyObroncaMur(G.arena[0] + 300 + i * ((W - 520) / Math.max(1, n - 1)) + rnd(-20, 20), Ob));
  for (const S of (O.sojusznicy || [])) { const o = nowyObroncaMur(G.arena[0] + (S.x || .5) * (G.arena[1] - G.arena[0]), Ob); Object.assign(o, { postac: S.postac, imie: S.imie, ciosKl: S.cios || 'cios', wys: S.wys || 100, hp: S.zdrowie || 500, max: S.zdrowie || 500, dmg: S.obrazenia, odn: S.odnowienie }); obr.push(o); }
  G.mur = { O, t: 0, faza: 'obrona', spawnT: 1.5, mowil: {}, obr, ciala: [], posilki: {}, brama: 0, tBramy: (M.trudny && O.brama && O.brama.tTrudny) || (O.brama || {}).t || 1e9, wsk: 0 };
  [...new Set([].concat(O.wrogowie || [], O.wrogowieBrama || [], ['trup_krasnoluda', 'zywy_trup']))].forEach(odblokuj);
  for (let i = 0; i < (O.cialaStart || 0); i++) G.mur.ciala.push({ x: G.arena[0] + 120 + Math.random() * (G.arena[1] - G.arena[0] - 300), typ: 'trup_krasnoluda', rig: 'obronca', t: 9, face: Math.random() < .5 ? 1 : -1 });
  tytul(O.tytul || 'Obrona', O.podtytul || '', 2.4); if (M.muzykaBoss && window.DZW) window.DZW.muzyka(M.muzykaBoss); mow(O.dialog); }
// magowie Arcanonu na murach w tle (koniec: 'armia') — pozycje liczone od kamery, różne wysokości i pozy
function magowieMur(R, n) { if (!R.mag || R.mag.n !== n) { R.mag = { n, l: [] }; for (let i = 0; i < n; i++) R.mag.l.push({ dx: 150 + i * (560 / Math.max(1, n - 1)) + ((i * 37) % 23) - 11, dy: 205 + ((i * 53) % 4) * 9, kl: i % 3 === 1 ? 'stoi' : 'wskazuje', h: 58 + ((i * 29) % 3) * 5, d: .15 + i * .12 }); }
  return R.mag.l.map(m => ({ x: G.camX + m.dx, y: GROUND - m.dy, kl: m.kl, h: m.h, d: m.d })); }
function nowyObroncaMur(x, Ob) { return { x, dom: x, hp: Ob.zdrowie || 160, max: Ob.zdrowie || 160, face: 1, cd: rnd(0, 1), cios: 0, walk: 0, blysk: 0 }; }
function cialoMur(e) { const R = G.mur || G.pole8; if (!R || R.faza !== 'obrona' || !(e.murB || R === G.pole8) || e.isBoss) return; const S = e.def.spec || {};
  if (S.trup || S.wskrzesza || e.plonT > 0 || e.zamrozT > 0 || !S.troll) return; if (R.ciala.length < 14) R.ciala.push({ x: e.x, typ: 'zywy_trup', rig: 'zywy_trup', t: 0 }); }
function specjalWrogaMur(e, dt, S, d, p) { const R = G.mur || G.pole8; if (!R || R.faza !== 'obrona' || !(e.murB || R === G.pole8)) return false;
  if (S.wskrzesza) { const W8 = S.wskrzesza; if (e.czarM > 0) { e.vx = 0; e.czarM -= dt; const C = e.celM; if (!C || !R.ciala.includes(C)) { e.czarM = 0; return false; } e.face = Math.sign(C.x - e.x) || e.face;
      if (e.czarM <= 0) { R.ciala = R.ciala.filter(q => q !== C); wstanMur(C); e.cdM = (W8.co || 5) * (M.trudny ? .7 : 1); } return true; }
    e.cdM = (e.cdM == null ? 1.5 : e.cdM) - dt;
    if (e.cdM <= 0) { const C = R.ciala.filter(q => !q.cel && Math.abs(q.x - e.x) < (W8.zasieg || 520)).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; if (C) { C.cel = e; e.celM = C; e.czarM = (W8.czas || 2.2) * (M.trudny ? .8 : 1); graj('assets/dzwieki/korag/pietno.ogg', 'czar'); text(e.x, e.y - e.h - 20, 'Wstań!', '#7dffa0', 15); return true; } } return false; }
  if (e.state === 'lezy7') return false; const gracz = Math.abs(p.x - e.x) < 160 && !p.dead;
  if (gracz || d.ranged) return false; const o = R.obr.find(q => q.hp > 0 && Math.abs(q.x - e.x) < 62);
  if (!o) return false; e.vx = 0; e.face = Math.sign(o.x - e.x) || e.face; e.bijM = (e.bijM || rnd(.2, .8)) - dt;
  if (e.bijM <= 0) { e.bijM = 1.4; e.cios7 = .35; o.hp -= Math.round((d.dmg || d.obrazenia || 14) * .8); o.blysk = .15; graj(d.snd.atak, 'hit'); burst(o.x, GROUND - 60, 6, '#d84a3a', 150, .35, 3); } if (e.cios7 > 0) e.cios7 -= dt; return true; }
function wstanMur(C) { spawnEnemy(C.typ, C.x, false); const e = G.enemies[G.enemies.length - 1]; if (!e) return; e.in = true; e.murB = 1; e.state = 'lezy7'; e.lezy7 = 1.1; e.wst7 = 1; e.hp = 1; e.pelneM = 1; e.face = -1;
  burst(C.x, GROUND - 30, 22, '#7dffa0', 220, .6, 4); G.fx.push({ k: 'ring', x: C.x, y: GROUND - 4, r: 8, R: 90, t: 0, d: .5, col: '120,255,160', flat: 1 }); text(C.x, GROUND - 120, C.typ === 'trup_krasnoluda' ? 'Obrońca powstał!' : 'Troll powstał!', '#7dffa0', 15); }
function klatkaMur(e, R) { if (e.czarM > 0) return ['czar', 0]; return null; }
function aktualizujMur(dt) { const R = G.mur, p = G.p; if (!R) return; const O = R.O;
  if (R.faza === 'armia') { R.tm += dt; R.cios = (R.cios || 0) - dt; const zywi = G.enemies.filter(e => !e.dead);
    R.bolty = R.bolty || []; const mg = magowieMur(R, (O.armia || {}).ile || 7);
    if (R.tm > 1.2 && R.cios <= 0) { const wolni = zywi.filter(e => !e.celArmii); if (wolni.length) { R.cios = .16; const e = wolni[Math.floor(Math.random() * wolni.length)], m = mg[Math.floor(Math.random() * mg.length)]; e.celArmii = 1; e.vx = 0; R.bolty.push({ e, x0: m.x + 26, y0: m.y - m.h * .85, x1: e.x, t: 0, d: .45 + Math.random() * .2 }); } }
    for (const q of R.bolty) { q.t += dt; if (q.e && !q.e.dead) q.x1 = q.e.x; if (q.t >= q.d && !q.bum) { q.bum = 1; const e = q.e; if (e && !e.dead) { e.dead = true; burst(e.x, e.y - e.h / 2, 26, '#c48aff', 340, .8, 5); } G.fx.push({ k: 'ring', x: q.x1, y: GROUND - 4, r: 10, R: 110, t: 0, d: .5, col: '200,140,255', flat: 1 }); R.slupy = (R.slupy || []).concat([{ x: q.x1, t: 0 }]); shake(5); graj('assets/dzwieki/korag/zywioly.ogg', 'boom'); } }
    R.bolty = R.bolty.filter(q => !q.bum); (R.slupy || []).forEach(q => q.t += dt); R.slupy = (R.slupy || []).filter(q => q.t < .6); R.ciala = [];
    if (R.tm > 1.6 && !R.ost) { R.ost = 1; mow(O.murDialog); }
    if (R.tm > 5 && !zywi.length && !R.kon && G.stan === 'gra') { R.kon = 1; dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); if (M.etapy && (M.etapIdx || 0) < M.etapy.length - 1) { przejscie(() => { G.mur = null; zacznijEtap((M.etapIdx || 0) + 1); }, 1.2); return; } const sk = M.scenaKoniec || {}, wygraj = () => { G.mur = null; G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); }; if (sk.dialog && sk.dialog.length) scena(sk.dialog, wygraj); else wygraj(); }
    return; }
  if (R.faza === 'mur') { R.tm += dt; if (R.tm > .7 && !R.zab) { R.zab = 1; G.enemies.forEach(e => { if (!e.dead) { e.dead = true; burst(e.x, e.y - 40, 18, '#b89a70', 260, .6, 4); } }); R.ciala = []; shake(26); G.fx.push({ k: 'flash', t: 0, d: .7, col: '255,220,150' }); }
    if (R.tm > 1.6 && !R.ost) { R.ost = 1; mow(O.murDialog); }
    if (R.tm > 4.2 && !R.kon && G.stan === 'gra') { R.kon = 1; dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); const sk = M.scenaKoniec || {}, wygraj = () => { G.mur = null; G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); }, dalej = () => sk.sceny && sk.sceny.length ? scenyKolejno(Object.assign(sk.sceny.slice(), { baza: p.x, poKoncu: wygraj }), 0) : wygraj(); if (sk.dialog && sk.dialog.length) scena(sk.dialog, dalej); else dalej(); } return; }
  if (G.stan !== 'gra') return; R.t += dt;
  if (O.fale) { for (const t in (O.dialogi || {})) if (R.t >= +t && !R.mowil[t]) { R.mowil[t] = 1; mow(O.dialogi[t]); }
    if (!R.faleStart) { R.faleStart = 1; R.fala = 0; R.przerwa = 0; const [L, Rr] = G.arena; for (let i = 0; i < (O.wstajaNaStart || 0); i++) wstanMur({ x: L + 160 + i * ((Rr - L - 320) / Math.max(1, (O.wstajaNaStart || 1) - 1)), typ: 'trup_krasnoluda' }); }
    const zywi = G.enemies.some(e => !e.dead); if (zywi) R.przerwa = 0; else if (R.fala < O.fale.length) { R.przerwa += dt; if (R.przerwa > 1.4) { const lista = O.fale[R.fala++]; R.przerwa = 0; tytul(R.fala === O.fale.length ? (O.dobijTytul || 'Ostatnia fala!') : 'Fala ' + R.fala, '', 1.6);
        lista.forEach((w, i) => { const zL = i % 2 === 1; spawnEnemy(w, zL ? G.arena[0] - 30 - i * 20 : G.arena[1] + 30 + i * 20, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.in = true; e.murB = 1; e.face = zL ? 1 : -1; } }); } }
    else if (!R.kon) { R.przerwa += dt; if (R.przerwa > 1) { R.kon = 1; dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); mow(O.murDialog); przejscie(() => { G.mur = null; zacznijEtap((M.etapIdx || 0) + 1); }, 2.2); } }
    for (const C of R.ciala) { C.t += dt; if (C.cel && (C.cel.dead || !(C.cel.czarM > 0))) C.cel = null; } return; }
  const k = clamp(R.t / O.czas, 0, 1), co = ((O.co || 3) + ((O.coKoniec || 1.5) - (O.co || 3)) * k) * (R.brama ? .7 : 1), lim = Math.round((O.limit || 4) + ((O.limitKoniec || 8) - (O.limit || 4)) * k) + (R.brama ? 2 : 0);
  for (const t in (O.dialogi || {})) if (R.t >= +t && !R.mowil[t]) { R.mowil[t] = 1; mow(O.dialogi[t]); }
  const Ob = O.obroncy || {}; (Ob.posilki || []).forEach((P, i) => { if (R.t >= P.t && !R.posilki[i]) { R.posilki[i] = 1; for (let j = 0; j < (P.ile || 2); j++) { const o = nowyObroncaMur(G.arena[0] - 40 - j * 50, Ob); o.dom = G.arena[0] + 320 + rnd(0, W - 560); R.obr.push(o); } text(G.arena[0] + 160, GROUND - 160, 'Posiłki!', '#ffd34a', 18); } });
  if (!R.brama && R.t >= R.tBramy) { R.brama = 1; const B = O.brama || {}; shake(18); graj('assets/dzwieki/korag/szczelina.ogg', 'boom'); burst(G.arena[1] - 40, GROUND - 120, 50, '#ff9a3a', 360, .9, 5); tytul('Brama pęka!', 'Trzymajcie się!', 2.2); mow(B.dialog);
    (B.wrogowie || []).forEach((w, i) => { spawnEnemy(w, G.arena[1] + 30 + i * 45, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.in = true; e.murB = 1; e.face = -1; } }); }
  R.spawnT -= dt; const zyje = G.enemies.filter(e => !e.dead && e.murB).length;
  if (R.spawnT <= 0 && zyje < lim && !R.dobij) { R.spawnT = co; const lista = R.brama && O.wrogowieBrama ? O.wrogowieBrama : O.wrogowie, typ = lista[Math.floor(Math.random() * lista.length)], zLewej = (R.brama || O.obieStrony) && Math.random() < (O.obieStrony ? .4 : .3);
    spawnEnemy(typ, zLewej ? G.arena[0] - 30 : G.arena[1] + 30, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.in = true; e.murB = 1; e.face = zLewej ? 1 : -1; } }
  // obrońcy
  for (const o of R.obr) { if (o.imie && o.hp <= 0) { if (!o.pada) { o.pada = 7; text(o.x, GROUND - 140, o.imie + ' ranny!', '#ff9a7a', 16); } o.pada -= dt; if (o.pada <= 0) { o.pada = 0; o.hp = Math.round(o.max * .5); o.okrzyk = 1; text(o.x, GROUND - 140, o.imie + ' wstaje!', '#ffd34a', 16); } continue; }
    if (o.hp <= 0) continue; if (o.blysk > 0) o.blysk -= dt; if (o.cios > 0) o.cios -= dt; o.cd -= dt;
    let cel = null, best = 1e9; for (const e of G.enemies) { if (e.dead || !e.in || e.state === 'lezy7' || e.zakopany || e.ukryty) continue; const dd = Math.abs(e.x - o.x); if (dd < best && Math.abs(e.y - GROUND) < 60) { best = dd; cel = e; } }
    if (o.okrzyk > 0) o.okrzyk -= dt; if (cel && best < 70) { o.ruch = false; o.face = Math.sign(cel.x - o.x) || o.face; if (o.cd <= 0) { o.cd = o.odn || Ob.odnowienie || 1.2; o.cios = .45; o.cel = cel; } if (o.cios > 0 && o.cios - dt <= .22 && o.cios > .22 && o.cel && !o.cel.dead) { trafWroga(o.cel, o.dmg || Ob.obrazenia || 12, o.face, {}); if (o.imie) { burst(o.x + o.face * 46, GROUND - 6, 10, '#a08868', 200, .45, 3); shake(3); } } }
    else { const cx = cel && best < 620 ? cel.x : o.dom, dx = cx - o.x; o.ruch = Math.abs(dx) > 40; if (o.ruch) { o.face = Math.sign(dx); o.x += o.face * 95 * dt; o.walk += dt * 6; } }
    o.x = clamp(o.x, G.arena[0] - 60, G.arena[1] - 20); }
  for (const o of R.obr) if (o.hp <= 0 && !o.padl && !o.imie) { o.padl = 1; burst(o.x, GROUND - 50, 16, '#c84a3a', 200, .5, 3); text(o.x, GROUND - 130, 'Obrońca padł!', '#ff9a7a', 15); R.ciala.push({ x: o.x, typ: 'trup_krasnoluda', rig: ((POSTACIE[(O.obroncy || {}).postac] || {}).klatki || {}).lezy ? O.obroncy.postac : 'trup_krasnoluda', t: 0, face: o.face }); }
  R.obr = R.obr.filter(o => o.hp > 0 || o.padl || o.imie);
  for (const C of R.ciala) { C.t += dt; if (C.cel && (C.cel.dead || !(C.cel.czarM > 0))) C.cel = null; }
  if (R.t >= O.czas && O.koniec === 'etap') { if (!R.dobij) { R.dobij = 1; tytul(O.dobijTytul || 'Ostatnia fala!', '', 2); } if (!G.enemies.some(e => !e.dead) && !R.kon) { R.kon = 1; dajPD(O.doswiadczenie || 0, p.x, p.y - p.h); mow(O.murDialog); przejscie(() => { G.mur = null; zacznijEtap((M.etapIdx || 0) + 1); }, 2.2); } return; }
  if (R.t >= O.czas) { R.faza = O.koniec === 'armia' ? 'armia' : 'mur'; R.tm = 0; p.vx = 0; graj('assets/dzwieki/korag/szczelina.ogg', 'boom'); graj(DZWIEKI_OGOLNE.startFazy, 'phase'); tytul(O.murTytul || (O.koniec === 'armia' ? 'Armia Arcanonu!' : 'Kamienny mur!'), '', 2.4); } }
function rysujMurZiemia(c) { const R = G.mur; if (!R || G.tloSceny || R.kon) return; const O = R.O, B = O.barny || {}, bx = (G.arena[0] + G.arena[1]) / 2 + (B.x || 0), k = clamp(R.t / O.czas, 0, 1);
  // mury rosnące z ziemi (za postaciami)
  if (R.faza === 'mur') { const pr = clamp(R.tm / 1.1, 0, 1), H = 330; c.save(); c.beginPath(); c.rect(G.arena[0] - 200, -600, G.arena[1] - G.arena[0] + 400, GROUND + 14 + 600); c.clip();
    for (let i = 0, x = G.arena[0] - 60; x < G.arena[1] + 160; i++, x += 150) { const pp = clamp(pr * 1.4 - ((i * 37) % 7) * .06, 0, 1), dr = R.tm < 1.4 ? Math.sin(G.t * 60 + i) * 3 : 0; rysujDoWys(c, 'mur_fx', 'mur', i % 4, x + dr, GROUND + 14 + (1 - pp) * H, H, i % 2 ? 1 : -1, 1); }
    c.restore(); if (R.tm < 2.2) for (let i = 0; i < 3; i++) burst(G.arena[0] + Math.random() * (G.arena[1] - G.arena[0]), GROUND - 10, 1, '#b89a70', 160, .5, 3); }
  // ciała
  for (const C of R.ciala) { const zyw = C.rig === 'obronca', a = zyw ? 1 : clamp(C.t / .4, 0, 1) * .9, kl = zyw && C.t < .5 ? 'kleczy' : 'lezy'; rysujDoWys(c, C.rig, kl, 0, C.x, GROUND + 6, zyw ? (kl === 'kleczy' ? 84 : 60) : C.rig === 'trup_krasnoluda' ? 52 : 46, C.face || 1, a); if (C.cel) { const e = C.cel, ex = e.x + e.face * 20, ey = e.y - e.h * .7; c.save(); c.globalAlpha = .55 + .3 * Math.sin(G.t * 20); c.strokeStyle = '#7dffa0'; c.lineWidth = 4; c.beginPath(); c.moveTo(ex, ey); c.quadraticCurveTo((ex + C.x) / 2, ey - 70, C.x, GROUND - 20); c.stroke(); c.restore(); glow(c, C.x, GROUND - 20, 50, 'rgba(120,255,160,.35)'); } }
  // Barny
  if (R.faza === 'armia') { const n = (O.armia || {}).ile || 7, mg = magowieMur(R, n);
    for (const m of mg) { const a = clamp((R.tm - m.d) / .6, 0, 1); if (a <= 0) continue; glow(c, m.x + 22, m.y - m.h * .8, 26, `rgba(200,150,255,${.5 * a})`); c.save(); c.filter = 'brightness(.72) saturate(.8)'; rysujDoWys(c, 'corvin', m.kl, 0, m.x, m.y, m.h, 1, a * .95); c.restore(); }
    const ca = clamp(R.tm / .5, 0, 1); rysujDoWys(c, 'corvin', R.tm % 2 < 1.4 ? 'wskazuje' : 'stoi', 0, G.camX + 70, GROUND + 4, 112, 1, ca);
    for (const q of (R.bolty || [])) { const k = clamp(q.t / q.d, 0, 1), x = lerp(q.x0, q.x1, k), y = lerp(q.y0, GROUND - 40, k) - Math.sin(k * Math.PI) * 60; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 22, 'rgba(210,160,255,.9)'); c.restore(); }
    for (const q of (R.slupy || [])) { const a = 1 - q.t / .6; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = 'rgba(200,140,255,.85)'; c.fillRect(q.x - 16 * a, -40, 32 * a, GROUND + 40); c.restore(); glow(c, q.x, GROUND - 20, 80, `rgba(220,170,255,${.5 * a})`); } }
  if (O.barny) { const by = GROUND - (B.wys || 150) + Math.sin(G.t * 1.6) * 8, kl = R.faza === 'mur' ? 'czar' : 'medytuje', ik = R.faza === 'mur' ? 0 : Math.floor(G.t * 4) % 4;
  glow(c, bx, by - 55, 70 + 90 * (R.faza === 'mur' ? 1 : k), `rgba(255,190,80,${.18 + .35 * (R.faza === 'mur' ? 1 : k)})`);
  for (let i = 0; i < 5; i++) { const a = G.t * (.8 + i * .13) + i * 1.3, r = 70 + i * 9; c.fillStyle = 'rgba(120,110,95,.85)'; c.fillRect(bx + Math.cos(a) * r - 4, by - 50 + Math.sin(a) * r * .35 - 4 - k * 20, 8, 7); }
  rysujDoWys(c, 'barny', kl, ik, bx, by, R.faza === 'mur' ? 118 : 96, 1, 1); }
  // obrońcy
  for (const o of R.obr) { if (o.hp <= 0 && !o.imie) continue; const P = o.postac || (O.obroncy || {}).postac || 'zolnierz_nerudia', K = (POSTACIE[P] || {}).klatki || {};
    let st = o.cios > 0 ? (K.zamach && o.cios > .22 ? 'zamach' : (K.cios ? 'cios' : (o.ciosKl || 'cios'))) : o.ruch ? 'chod' : 'stoi';
    if (o.hp <= 0) st = K.kleczy ? 'kleczy' : 'stoi'; else if (o.blysk > 0 && (K.trafiony || K.blok)) st = K.blok ? 'blok' : 'trafiony'; else if (o.okrzyk > 0 && K.okrzyk) st = 'okrzyk';
    rysujDoWys(c, P, st, st === 'chod' ? Math.floor(o.walk) : 0, o.x, GROUND + 4, o.wys || (POSTACIE[P] || {}).wysokosc || 100, o.face, o.hp <= 0 && !K.kleczy ? .45 : 1); if (o.imie) { c.font = '700 12px Cinzel, serif'; c.textAlign = 'center'; c.fillStyle = '#ffd38a'; c.fillText(o.imie, o.x, GROUND - 140); c.textAlign = 'left'; }
    const w = 44, yb = o.imie ? GROUND - 134 : GROUND - 118; c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(o.x - w / 2 - 1, yb, w + 2, 6); c.fillStyle = o.imie ? '#ffc84a' : '#6fd06a'; c.fillRect(o.x - w / 2, yb + 1, w * clamp(o.hp / o.max, 0, 1), 4); }
  // pasek zaklęcia
  if (R.faza === 'obrona' && !O.fale) { const w = 320, x = G.camX + W / 2 - w / 2, y = 128, nO = R.obr.filter(o => o.hp > 0 && !o.imie).length; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x - 3, y - 3, w + 6, 14); c.fillStyle = '#e8a84a'; c.fillRect(x, y, w * k, 8);
    c.font = '700 14px Cinzel, serif'; c.textAlign = 'center'; c.fillStyle = '#ffd38a'; c.fillText((O.pasek || 'Zaklęcie Barny\'ego') + ' · ' + Math.ceil(Math.max(0, O.czas - R.t)) + ' s', G.camX + W / 2, y - 8);
    c.font = '700 12px Cinzel, serif'; c.fillStyle = '#cfe8c8'; c.fillText('Obrońcy: ' + nO, G.camX + W / 2, y + 28); c.textAlign = 'left'; } }
/* ===================== KAMPANIA KRASNOLUDÓW 8: Ra'kali (topór-bumerang, wskrzeszenie przez Zulina, aura voodoo, odwrót) =====================
   Atak toporRk { zamach, predkosc, zasieg, wys, obrazenia, razy } — rzuca lodowym toporem, który wraca jak bumerang (przeskocz go dwa razy).
   Boss: wskrzeszenie { czas, zdrowie, faza, odKogo } — gdy padnie, Zulin go podnosi (dialogi: M.boss.dialogWskrzeszenie, dialogPoWskrzeszeniu);
         auraVoodoo { promien, obrazenia, co, leczy } — w fazie po wskrzeszeniu wysysa zdrowie bohatera, który stoi blisko;
         klatkaPokonany — klatka ciała po walce. M.boss.dialogWyznanie — przy 50% zdrowia w pierwszej fazie.
   M.boss.odwrot { dialog, wrogowie, cel, tytul, podtytul, dialogKoniec } — po walce nadchodzi fala, trzeba wycofać się w lewo (strzałka). */
function initRk() { G.toporRk = null; G.odwrotRk = null; G.pole8 = M.polegliWstaja ? { faza: 'obrona', ciala: [], obr: [], O: {} } : null; if (!AI.toporRk) Object.assign(AI, AIRk); }
const AIRk = {
  toporRk(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .5; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.go) { a.go = 1; G.toporRk = { x: b.x + b.face * 60, y: GROUND - (A.wys || 62), dir: b.face, v: A.predkosc || 640, dist: A.zasieg || 560, prz: 0, faza: 'leci', t: 0, dmg: A.obrazenia || 22, razy: A.razy || 1, hit: 0 }; graj(A.dzwiek, 'swing'); text(b.x, b.y - b.h - 20, 'Topór!', '#cfeaff', 16); }
    return !G.toporRk || a.t > 7; },
  // falaUm { ile, typy, zamach } — podnosi wszystkie ciała na polu i do tego `ile` nowych umarłych spod ziemi
  falaUm(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; if (a.t < (A.zamach || .8)) { if (Math.random() < dt * 30) G.parts.push({ x: b.x + rnd(-40, 40), y: b.y - rnd(40, 140), vx: 0, vy: -60, life: .6, max: .6, col: '#7dffa0', size: 3, grav: 0 }); return false; }
    if (!a.go) { a.go = 1; const [L, R] = granicaAreny(), typy = A.typy || ['zywy_trup']; shake(8); text(b.x, b.y - b.h - 30, A.napis || 'Wstańcie, umarli!', '#7dffa0', 18); graj(A.dzwiek, 'roar');
      let wolne = (A.max || 7) - G.enemies.filter(e => !e.dead && !e.isBoss).length; const P8 = G.pole8; if (P8) { while (wolne > 0 && P8.ciala.length) { wstanMur(P8.ciala.shift()); wolne--; } }
      for (let i = 0; i < Math.min(A.ile || 3, wolne); i++) { let x = rnd(L + 60, R - 60); if (Math.abs(x - p.x) < 120) x += (x < p.x ? -1 : 1) * 160; wstanMur({ x: clamp(x, L + 40, R - 40), typ: typy[i % typy.length] }); } }
    return a.t > (A.zamach || .8) + .6; },
  wskRk(b, a, dt, p) { const W = BOSS().wskrzeszenie || {}, cz = W.czas || 8; b.vx = 0; b.y = GROUND;
    if (a.t > cz * .5 && Math.random() < dt * 30) G.parts.push({ x: b.x + rnd(-50, 50), y: GROUND - rnd(0, 60), vx: rnd(-20, 20), vy: rnd(-120, -40), life: .8, max: .8, col: Math.random() < .5 ? '#7dffa0' : '#2fbf6a', size: 3, grav: 0 });
    if (a.t >= cz) { b.hp = Math.round(b.max * (W.zdrowie || .6)); b.inv = 1.2; b.faza = W.faza || 2; const F = fazaBossa(b); shake(16); G.fx.push({ k: 'flash', t: 0, d: .5, col: '120,255,160' }); burst(b.x, b.y - 80, 60, '#7dffa0', 380, 1, 5, 0);
      tytul('FAZA ' + ['I', 'II', 'III', 'IV', 'V'][b.faza - 1], F.nazwa || '', 1.8); graj(BOSS().dzwieki && BOSS().dzwieki.ryk, 'roar');
      for (const n of G.npc) if (n.zulRk) { burst(n.x, n.y - 100, 40, '#7dffa0', 300, .9, 5); } G.npc = G.npc.filter(n => !n.zulRk); mow(M.boss.dialogPoWskrzeszeniu); return true; }
    return false; }
};
function wskrzesRk(e) { const W = BOSS().wskrzeszenie; if (!W || e.wskUzyte) return false; e.wskUzyte = 1; e.hp = 1; e.inv = 99; e.act = { n: 'wskRk', t: 0 }; e.vx = 0; e.y = GROUND; e.oszolom = 0; G.toporRk = null; G.projs = [];
  G.enemies.forEach(q => { if (!q.dead && !q.isBoss) { q.dead = true; burst(q.x, q.y - q.h / 2, 10, '#7dffa0', 200, .6, 3); } });
  const sr = G.arena ? (G.arena[0] + G.arena[1]) / 2 : e.x, zx = e.x > sr ? e.x - 170 : e.x + 170;
  G.npc.push({ postac: 'zulin', klatka: 'stoi', x: zx, y: GROUND - 40, face: Math.sign(e.x - zx) || 1, anim: {}, walk: 0, vx: 0, zulRk: 1 }); burst(zx, GROUND - 140, 40, '#7dffa0', 300, .8, 5);
  shake(12); tytul(W.tytul || 'Ra\'kali pada...', W.podtytul || '', 1.8); mow(M.boss.dialogWskrzeszenie); return true; }
function startOdwrotRk(b) { const O = M.boss.odwrot || {};
  scena(O.dialog, () => { G.stan = 'gra'; const A0 = G.arena || [G.p.x - W / 2, G.p.x + W / 2], cel = A0[0] - (O.cel || 320); G.odwrotRk = { cel, t: 0 }; G.arena = null;
    (O.wrogowie || []).forEach((w, i) => { spawnEnemy(w, A0[1] + 30 + i * 55, false); const e = G.enemies[G.enemies.length - 1]; if (e) { e.in = true; e.face = -1; } });
    shake(10); graj(DZWIEKI_OGOLNE.startFazy, 'phase'); tytul(O.tytul || 'Kolejna fala!', O.podtytul || 'Wycofaj się do Miedzianego Oręża!', 2.4); mow(O.dialogFali); }); }
function aktualizujRk(dt) { const p = G.p, b = G.boss;
  const T = G.toporRk; if (T && G.stan === 'gra') { T.t += dt; const B = b && !b.dead ? b : null;
    if (T.faza === 'leci') { T.x += T.dir * T.v * dt; T.prz += T.v * dt; const [L, R] = G.arena || [-1e9, 1e9]; if (T.prz >= T.dist || T.x < L + 10 || T.x > R - 10) { T.faza = 'wraca'; T.hit = 0; } }
    else { const tx = B ? B.x : T.x, d = tx - T.x; T.x += Math.sign(d) * Math.min(Math.abs(d), T.v * 1.05 * dt); if (Math.abs(d) < 30) { T.razy--; if (T.razy > 0 && B) { T.faza = 'leci'; T.prz = 0; T.hit = 0; T.dir = Math.sign(p.x - B.x) || 1; B.face = T.dir; } else G.toporRk = null; } }
    if (Math.random() < dt * 40) G.parts.push({ x: T.x + rnd(-20, 20), y: T.y + rnd(-25, 25), vx: 0, vy: rnd(-20, 20), life: .35, max: .35, col: '#cfeaff', size: 2.5, grav: 0 });
    if (!T.hit && !p.dead && Math.abs(p.x - T.x) < 48 && p.y > T.y - 20 && p.y - (p.h || 100) < T.y + 30) { T.hit = 1; ranRedan(T.dmg, T.x, { nieblok: 1 }); } }
  if (b && b.stan === 'walka' && BOSS().auraVoodoo && b.faza >= 2 && G.stan === 'gra') { const A = BOSS().auraVoodoo; b.auraRk = (b.auraRk || 0) - dt;
    if (Math.abs(p.x - b.x) < (A.promien || 150) && !p.dead && b.auraRk <= 0) { b.auraRk = A.co || 1; ranRedan(A.obrazenia || 7, b.x, { nieblok: 1, bezOdrzutu: 1 }); const l = Math.round((A.obrazenia || 7) * (A.leczy || 3)); b.hp = Math.min(b.max, b.hp + l); text(b.x, b.y - b.h - 10, '+' + l, '#7dffa0', 14); } }
  if (b && b.stan === 'walka' && M.boss.dialogWyznanie && b.faza === 1 && !b.wyznal && b.hp / b.max < .5) { b.wyznal = 1; mow(M.boss.dialogWyznanie); if (M.bohater === 'harlan' && !(p.przeg > 0)) { p.zar = 99; text(p.x, p.y - p.h - 30, 'Gniew!', '#ff8a3a', 20); } }
  const O = G.odwrotRk; if (O && G.stan === 'gra') { O.t += dt; if (!p.dead && p.x <= O.cel + 30 && !O.kon) { O.kon = 1; G.enemies.forEach(e => { if (!e.dead) e.dead = true; }); const OD = M.boss.odwrot || {}, wygraj = () => { G.odwrotRk = null; G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); }; if (OD.dialogKoniec && OD.dialogKoniec.length) scena(OD.dialogKoniec, wygraj); else wygraj(); } } }
function rysujRkZiemia(c) { const b = G.boss; const P8 = G.pole8; if (P8 && !G.tloSceny) for (const C of P8.ciala) { C.t = (C.t || 0) + 1 / 60; rysujDoWys(c, C.rig, 'lezy', 0, C.x, GROUND + 6, C.rig === 'trup_krasnoluda' ? 52 : 46, 1, clamp(C.t / .4, 0, 1) * .9); if (C.cel) { const e = C.cel; if (e.dead || !(e.czarM > 0)) { C.cel = null; continue; } const ex = e.x + e.face * 20, ey = e.y - e.h * .7; c.save(); c.globalAlpha = .55 + .3 * Math.sin(G.t * 20); c.strokeStyle = '#7dffa0'; c.lineWidth = 4; c.beginPath(); c.moveTo(ex, ey); c.quadraticCurveTo((ex + C.x) / 2, ey - 70, C.x, GROUND - 20); c.stroke(); c.restore(); } }
  if (b && b.act && b.act.n === 'wskRk') { const W = BOSS().wskrzeszenie || {}, k = b.act.t / (W.czas || 8), Z = G.npc.find(n => n.zulRk); if (Z && k > .45) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .5 + .3 * Math.sin(G.t * 18); c.strokeStyle = '#7dffa0'; c.lineWidth = 6; c.beginPath(); c.moveTo(Z.x + Z.face * 30, Z.y - 120); c.quadraticCurveTo((Z.x + b.x) / 2, Z.y - 200, b.x, GROUND - 30); c.stroke(); c.restore(); glow(c, b.x, GROUND - 30, 90 * k, 'rgba(120,255,160,.4)'); } }
  if (b && b.stan === 'walka' && BOSS().auraVoodoo && b.faza >= 2) { const A = BOSS().auraVoodoo, r = A.promien || 150; c.save(); c.globalAlpha = .18 + .08 * Math.sin(G.t * 4); c.fillStyle = '#5fe08a'; c.beginPath(); c.ellipse(b.x, GROUND + 4, r, r * .22, 0, 0, 7); c.fill(); c.restore(); }
  const O = G.odwrotRk; if (O) { const x = O.cel, a = .6 + .4 * Math.sin(G.t * 8); c.save(); c.globalAlpha = a; c.fillStyle = '#ffd34a'; c.beginPath(); c.moveTo(x - 18, GROUND - 150); c.lineTo(x + 18, GROUND - 150); c.lineTo(x, GROUND - 120); c.closePath(); c.fill(); c.font = '700 14px Cinzel, serif'; c.textAlign = 'center'; c.fillText((M.boss.odwrot || {}).napis || 'Miedziany Oręż', x, GROUND - 160); c.restore(); c.textAlign = 'left'; } }
function rysujRkGora(c) { const T = G.toporRk; if (!T) return; rysujDoWys(c, 'rakali', 'topor', Math.floor(T.t * 14) % 4, T.x, T.y + 55, 110, T.dir, 1); }
/* ===================== KAMPANIA KRASNOLUDÓW 10: Kopuła voodoo (zniewolony Durgan, Zulin z kopiami) =====================
   boss.mur: koniec 'etap' — po czasie nowe fale przestają przychodzić, a gdy wszyscy padną, zaczyna się następny etap;
             zniewolony { postac, x } — postać klęczy na skraju areny, oplatana nićmi voodoo; cialaStart — ile ciał obrońców leży na polu.
   Boss z polem zulin { co: [s faza I, II, III], kopieOd, salwa { ile, obrazenia }, promien { obrazenia, ostrzezenie }, nekro { ile, obrazenia, czas, promien } }
     — co kilka sekund pojawia się Zulin (od fazy kopieOd z dwiema kopiami: z góry, z lewej i z prawej) i rzuca salwę czaszek,
       zielony promień (dolny pali ziemię, górny pali półki) albo kręgi nekromancji. Zulina nie da się zranić.
   oczy: '#7dffa0' — świecące oczy bossa (zniewolenie). */
function initZu() { G.zul = null; G.kregi = []; }
function zulPozycje() { const [L, R] = granicaAreny(), c = (L + R) / 2; return [{ x: c, y: GROUND - 300, f: 1 }, { x: L + 70, y: GROUND - 185, f: 1 }, { x: R - 70, y: GROUND - 185, f: -1 }]; }
function aktualizujZu(dt) { const b = G.boss, B = b && BOSS(), p = G.p;
  G.kregi = (G.kregi || []).filter(k => (k.t += dt) < k.ost + k.czas);
  for (const k of G.kregi) if (k.t > k.ost && !p.dead && p.onGround && Math.abs(p.x - k.x) < k.r) { k.tick = (k.tick || 0) - dt; if (k.tick <= 0) { k.tick = .6; ranRedan(k.dmg, k.x, { nieblok: 1, bezOdrzutu: 1 }); } }
  if (!b || !B || !B.zulin || b.stan !== 'walka' || G.stan !== 'gra') { if (G.zul && b && b.stan !== 'walka') G.zul = null; return; }
  const Z = B.zulin, fz = b.faza || 1; G.zul = G.zul || { cd: (Z.co || [9])[0] * .6, akt: null };
  const S = G.zul; if (!S.akt) { S.cd -= dt; if (S.cd <= 0) { const kop = fz >= (Z.kopieOd || 2) || M.trudny, rodz = fz >= 3 ? ['salwa', 'promien', 'nekro'] : fz >= 2 ? ['salwa', 'promien', 'promien2'] : ['salwa', 'promien'];
      const pos = zulPozycje(), real = Math.floor(Math.random() * 3), fig = kop ? pos.map((q, i) => Object.assign({}, q, { real: i === real })) : [Object.assign({}, pos[Math.random() < .5 ? 1 : 2], { real: true })];
      S.akt = { n: rodz[Math.floor(Math.random() * rodz.length)], t: 0, fig, k: 0 }; if (S.akt.n === 'promien2' && M.trudny) S.akt.n = 'promien2';
      graj('assets/dzwieki/korag/iluzje.ogg', 'czar'); if (!S.mowil) { S.mowil = 1; mow(M.boss.dialogZulin); } } return; }
  const A = S.akt; A.t += dt; const pr = Z.promien || {}, sw = Z.salwa || {}, nk = Z.nekro || {};
  if (A.n === 'salwa') { const n = sw.ile || 3; for (const f of A.fig) { f.kl = A.t < .6 ? 'zbiera' : 'rzut'; f.k = f.k || 0; while (A.t > .6 && f.k < n && A.t - .6 >= f.k * .22) { f.k++; const sx = f.x + f.f * 40, sy = f.y - 60, ang = Math.atan2(p.y - 60 - sy, p.x - sx) + rnd(-.1, .1), v = 470; proj('e', 'noz', sx, sy, Math.cos(ang) * v, Math.sin(ang) * v, sw.obrazenia || 16, { r: 10, obraz: 'assets/postacie/rekwizyty/pocisk_voodoo.png', sc: .8 }); graj('assets/dzwieki/korag/pietno.ogg', 'zap'); } }
    if (A.t > .6 + n * .22 + .5) S.akt = null; }
  else if (A.n === 'promien' || A.n === 'promien2') { const ost = pr.ostrzezenie || 1.0, dl = .45, kolejka = A.n === 'promien2' ? 2 : 1;
    if (!A.pasy) { const pierwszy = p.onGround ? 'dol' : 'gora'; A.pasy = kolejka === 2 ? [pierwszy, pierwszy === 'dol' ? 'gora' : 'dol'] : [pierwszy]; }
    const idx = Math.min(A.pasy.length - 1, Math.floor(A.t / (ost + dl))), lt = A.t - idx * (ost + dl); A.pas = A.pasy[idx]; A.lt = lt; A.ost = ost;
    for (const f of A.fig) f.kl = lt < ost ? 'zbiera' : 'promien';
    if (lt >= ost && lt < ost + dl && !A['h' + idx]) { const [y0, y1] = A.pas === 'dol' ? [GROUND - 75, GROUND + 5] : [GROUND - 250, GROUND - 82], py = p.y - (p.h || 100) * .4; if (!p.dead && py > y0 && py < y1) { A['h' + idx] = 1; ranRedan(pr.obrazenia || 30, p.x - 1, { nieblok: 1 }); } if (!A['s' + idx]) { A['s' + idx] = 1; shake(8); graj('assets/dzwieki/korag/kula.ogg', 'boom'); } }
    if (A.t > A.pasy.length * (ost + dl) + .3) S.akt = null; }
  else if (A.n === 'nekro') { for (const f of A.fig) f.kl = 'nekro'; if (!A.go && A.t > .5) { A.go = 1; const [L, R] = granicaAreny(); for (let i = 0; i < (nk.ile || 3); i++) { const x = clamp(i === 0 ? p.x : p.x + rnd(-320, 320), L + 50, R - 50); G.kregi.push({ x, r: nk.promien || 75, t: 0, ost: .9, czas: nk.czas || 4, dmg: nk.obrazenia || 9 }); } graj('assets/dzwieki/korag/zywioly.ogg', 'czar'); }
    if (A.t > 1.6) S.akt = null; }
  if (!S.akt) S.cd = ((Z.co || [9, 7, 6])[Math.min(fz, (Z.co || [9]).length) - 1] || 7) * (M.trudny ? .8 : 1); }
function rysujZuZiemia(c) { for (const k of (G.kregi || [])) { const ak = k.t > k.ost, a = ak ? .35 + .15 * Math.sin(G.t * 10) : .25 + .25 * Math.sin(G.t * 20); c.save(); c.globalAlpha = a; c.fillStyle = ak ? '#3fd07a' : '#9dffb8'; c.beginPath(); c.ellipse(k.x, GROUND + 4, k.r, k.r * .25, 0, 0, 7); c.fill(); c.globalAlpha = a * 1.6; c.strokeStyle = '#c8ffd8'; c.lineWidth = 2; c.stroke(); c.restore(); if (ak && Math.random() < .3) G.parts.push({ x: k.x + rnd(-k.r, k.r), y: GROUND, vx: 0, vy: rnd(-90, -40), life: .6, max: .6, col: '#7dffa0', size: 3, grav: 0 }); }
  const R = G.mur; if (R && !G.tloSceny && !R.kon) { const Zn = R.O.zniewolony; if (Zn) { const x = G.arena[0] + (Zn.x || .9) * (G.arena[1] - G.arena[0]), k = R.O.fale ? clamp((R.fala || 0) / R.O.fale.length, 0, 1) : clamp(R.t / R.O.czas, 0, 1);
      c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(120,255,160,${.35 + .4 * k})`; c.lineWidth = 2; for (let i = 0; i < 3 + Math.round(k * 4); i++) { c.beginPath(); c.moveTo(x - 20 + i * 8, GROUND - 70); c.quadraticCurveTo(x + Math.sin(G.t * 2 + i) * 40, GROUND - 220, x + (i - 3) * 30, -20); c.stroke(); } c.restore();
      glow(c, x, GROUND - 60, 60 + 40 * k, `rgba(120,255,160,${.2 + .3 * k})`); rysujDoWys(c, Zn.postac || 'durgan', 'kleczy', 0, x, GROUND + 4, 88, -1, 1); } } }
function rysujZuGora(c) { const b = G.boss, B = b && BOSS();
  if (b && B && B.oczy && !b.dead && b.stan !== 'pokonany') { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, b.x + b.face * 12, b.y - b.h * .8, 14, 'rgba(140,255,170,.9)'); c.restore(); }
  const S = G.zul; if (!S || !S.akt) return; const A = S.akt, [L, R] = granicaAreny();
  if (A.pas) { const [y0, y1] = A.pas === 'dol' ? [GROUND - 75, GROUND + 5] : [GROUND - 250, GROUND - 82]; if (A.lt < A.ost) { c.save(); c.globalAlpha = .18 + .18 * Math.sin(G.t * 22); c.fillStyle = '#7dffa0'; c.fillRect(L, y0, R - L, y1 - y0); c.restore(); }
    else if (A.lt < A.ost + .45) { const a = 1 - (A.lt - A.ost) / .45; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .8 * a; c.fillStyle = '#9dffb8'; c.fillRect(L, (y0 + y1) / 2 - (y1 - y0) * .35, R - L, (y1 - y0) * .7); c.globalAlpha = a; c.fillStyle = '#ffffff'; c.fillRect(L, (y0 + y1) / 2 - 4, R - L, 8); c.restore(); } }
  for (const f of A.fig) { const a = clamp(A.t / .4, 0, 1) * (f.real ? 1 : .7); glow(c, f.x, f.y - 90, 70, `rgba(120,255,160,${.25 * a})`); rysujDoWys(c, 'zulin', f.kl || 'zbiera', 0, f.x, f.y, 150, f.f, a); } }
/* ===================== KAMPANIA KRASNOLUDÓW 11: Turniej Trzech Koron (championi: Redan, Matrox, Nadina, Harlan) =====================
   Boss z klatkiMapa { akty: { atak: [klatka przed zamachem, klatka po] }, poza: { poza: klatka }, pokonany, wypalenie } — klatki z bohatera.
   Ataki championów: postawa (Redan: blok z przodu, zajdź od tyłu), wirCH (Redan: wir ostrzy, przyciąga), nozeCH (Matrox: noże),
     truciznaCH (Matrox: cięcie z trucizną), znikCH (Matrox: znika, trzy cienie, tylko jeden prawdziwy), wybuchCH (Harlan: wybuch żaru wokół),
     przegrzanie (Harlan, pole bossa przegrzanie { co, czas, wypalenie }) — po kilku atakach seria pocisków, potem wypalenie (+50% obrażeń).
   M.boss.turniej: 'polfinal' (gracz wybiera rywala) / 'final' (losowo z pozostałych). Przy 10% zdrowia gracza walka jest przegrana
   (dialog z TURNIEJ.dialogi, potem okno „Przegrana walka”). Dialogi par: TURNIEJ.dialogi['gracz>rywal'] = { start, wygrana, przegrana }. */
const CH_IMIONA = { harlan: 'Harlan', nadina: 'Nadina', redan: 'Redan', matrox: 'Matrox' };
function initCH() { G.cienieCH = null; G.truCH = 0; if (!AI.postawa) Object.assign(AI, AICH); }
const AICH = {
  postawa(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; if (!a.go) { a.go = 1; text(b.x, b.y - b.h - 20, 'Postawa obronna!', '#cfd8ff', 15); graj(A.dzwiek, 'shield'); } return a.t > (A.czas || 2.4); },
  wirCH(b, a, dt, p, A) { b.vx = Math.sign(p.x - b.x) * (A.predkosc || 130); if (p.onGround && !p.dead && Math.abs(p.x - b.x) < 260) p.ciag = (p.ciag || 0) + Math.sign(b.x - p.x) * (A.sila || 120);
    a.tick = (a.tick || 0) - dt; if (a.tick <= 0) { a.tick = .3; graj(A.dzwiek, 'swing'); if (Math.abs(p.x - b.x) < (A.zasieg || 115) && Math.abs(p.y - b.y) < 120) ranRedan(A.obrazenia || 9, b.x, { bezOdrzutu: 1 }); }
    if (Math.random() < dt * 30) G.parts.push({ x: b.x + rnd(-80, 80), y: b.y - rnd(20, 120), vx: rnd(-200, 200), vy: rnd(-40, 40), life: .3, max: .3, col: '#e6ebef', size: 2.5, grav: 0 });
    if (a.t > (A.czas || 1.8)) { b.vx = 0; return true; } return false; },
  nozeCH(b, a, dt, p, A) { const z = A.zamach || .4; b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; if (a.t < z) return false; const n = A.ile || 4, co = A.co || .12; a.k = a.k || 0;
    while (a.k < n && a.t - z >= a.k * co) { a.k++; const sx = b.x + b.face * 40, sy = b.y - b.h * .6, ang = Math.atan2(p.y - 60 - sy, p.x - sx) + (a.k - n / 2) * .07, v = A.predkosc || 640, PP = POSTACIE[BOSS().postac] || {}; proj('e', 'noz', sx, sy, Math.cos(ang) * v, Math.sin(ang) * v, A.obrazenia || 12, { r: 8, obraz: PP.pocisk ? PP.folder + '/' + PP.pocisk : '', sc: PP.pociskSk || .55 }); graj(A.dzwiek, 'rzut'); }
    return a.t > z + n * co + .2; },
  truciznaCH(b, a, dt, p, A) { const z = A.zamach || .4; if (a.t < z) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.go) { a.go = 1; b.vx = b.face * 420; graj(A.dzwiek, 'swing'); } b.vx *= Math.pow(.02, dt);
    if (!a.hit && rectHit({ x: b.face > 0 ? b.x : b.x - 140, y: b.y - 150, w: 140, h: 150 }, box(p))) { a.hit = 1; if (ranRedan(A.obrazenia || 16, b.x)) { G.truCH = A.czasTrucizny || 4; G.truDmg = A.trucizna || 3; text(p.x, p.y - p.h - 20, 'Zatruty!', '#7dff4a', 16); } }
    return a.t > z + .5; },
  znikCH(b, a, dt, p, A) { const [L, R] = granicaAreny(); b.vx = 0;
    if (!a.etap) { a.etap = 1; b.inv = 9; graj(A.dzwiek, 'czar'); dymV(b.x, b.y, 1.1); }
    if (a.etap === 1) { b.alpha = clamp(1 - a.t / .35, 0, 1); if (a.t > .4) { a.etap = 2; a.t0 = a.t; const xs = [p.x - 230, p.x + 230, p.x + (p.face || 1) * -150].map(x => clamp(x, L + 40, R - 40)), real = Math.floor(Math.random() * 3); G.cienieCH = xs.map((x, i) => ({ x, x0: x, real: i === real, face: Math.sign(p.x - x) || 1, t: 0 })); } return false; }
    if (a.etap === 2) { const C = G.cienieCH || [], lt = a.t - a.t0; for (const c of C) { c.t = lt; if (lt > (A.czekaj || .9)) { const d = p.x - c.x; c.x += Math.sign(d) * Math.min(Math.abs(d), 760 * dt); } }
      if (lt > (A.czekaj || .9) + .3) { const R0 = C.find(c => c.real); for (const c of C) { if (c.real) { b.x = c.x; b.face = c.face; b.alpha = 1; b.inv = 0; if (Math.abs(p.x - c.x) < 90 && Math.abs(p.y - b.y) < 140) ranRedan(A.obrazenia || 24, c.x); } else dymV(c.x, GROUND, .8); } G.cienieCH = null; a.etap = 3; a.t0 = a.t; shake(5); } return false; }
    return a.t - a.t0 > .35; },
  wybuchCH(b, a, dt, p, A) { const z = A.zamach || .7; b.vx = 0; if (a.t < z) { a.ost = 1; return false; } a.ost = 0;
    if (!a.go) { a.go = 1; shake(10); graj(A.dzwiek, 'boom'); burst(b.x, b.y - 60, 50, '#ff9a3a', 380, .7, 5); G.fx.push({ k: 'ring', x: b.x, y: GROUND - 4, r: 10, R: A.promien || 170, t: 0, d: .4, col: '255,160,70', flat: 1 }); if (Math.abs(p.x - b.x) < (A.promien || 170) && Math.abs(p.y - b.y) < 160) ranRedan(A.obrazenia || 26, b.x); }
    return a.t > z + .4; },
  przegrzanieCH(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; const P = BOSS().przegrzanie || {}; a.k = a.k || 0;
    while (a.t > .3 && a.k < (P.ile || 8) && a.t - .3 >= a.k * (P.odstep || .32)) { a.k++; const sx = b.x + b.face * 40, sy = b.y - b.h * .62, ang = Math.atan2(p.y - 60 - sy, p.x - sx) + rnd(-.1, .1); proj('e', 'noz', sx, sy, Math.cos(ang) * 600, Math.sin(ang) * 600, P.obrazenia || 14, { r: 10, obraz: 'assets/postacie/rekwizyty2/kula_ognia.png', sc: .32 }); graj('assets/dzwieki/harlan/q-pocisk-1.ogg', 'zap'); }
    if (a.k >= (P.ile || 8) && a.t > .3 + (P.ile || 8) * (P.odstep || .32) + .2) { b.wypalCH = P.wypalenie || 2.4; text(b.x, b.y - b.h - 20, 'Wypalenie!', '#bbbbbb', 18); return true; } return false; }
};
function trafWrogaCH(e, dmg, dir) { if (!e.isBoss) return; const a = e.act; if (a && a.n === 'postawa' && dir === -e.face) { text(e.x, e.y - e.h - 10, 'Blok!', '#cfd8ff', 14); burst(e.x + e.face * 30, e.y - 80, 8, '#e6ebef', 200, .3, 3); return Math.max(1, Math.round(dmg * .15)); }
  if (e.wypalCH > 0) return Math.round(dmg * 1.5); }
function klatkaMapa(b) { const Mp = BOSS().klatkiMapa, a = b.act, n = a && a.n, A = (BOSS().ataki || {})[n] || {}, R = BOSS().postac, ile = k => ileKlatek(R, k);
  if (b.stan === 'pokonany') return [Mp.pokonany || 'stoi', 0];
  if (b.wypalCH > 0 && !a) return [Mp.wypalenie || 'stoi', 0];
  if (n === 'przegrzanieCH') return [Mp.przegrzanie || 'czar', 0];
  if (a && b.poza && Mp.poza && Mp.poza[b.poza]) return [Mp.poza[b.poza], 0];
  if (n && Mp.akty && Mp.akty[n]) { const m = Mp.akty[n], po = a.go || a.done || a.k > 0 || a.etap || a.t >= (A.zamach || .5), k = po ? m[1] : m[0]; return [k, Math.min(Math.max(0, ile(k) - 1), Math.floor(Math.max(0, a.t - (A.zamach || 0)) / .1))]; }
  if (Math.abs(b.vx) > 20 || (n === 'podejscie')) return [Mp.chod || 'chod', Math.floor(b.t2 * 8) % Math.max(1, ile(Mp.chod || 'chod'))];
  return [Mp.stoi || 'stoi', Math.floor(b.t2 * 2) % Math.max(1, ile(Mp.stoi || 'stoi'))]; }
function wyborTurnieju() { const ja = M.bohater, B = M.boss, inni = ['harlan', 'nadina', 'redan', 'matrox'].filter(k => k !== ja);
  const ustaw = rywal => { M._rywal = rywal; B.id = 'champion_' + rywal; const D = (window.TURNIEJ && TURNIEJ.dialogi[ja + '>' + rywal]) || {}; B.dialogStart = D.start; M._dlgCH = D;
    if (B.turniej === 'polfinal') { M._polfinal = rywal; const reszta = inni.filter(k => k !== rywal), fin = reszta[Math.floor(Math.random() * reszta.length)], E = M.etapy && M.etapy[(M.etapIdx || 0) + 1];
      M.scenaKoniec = { dialog: D.wygrana || [] }; if (E) { E._finalista = fin; E.scenaStart = { sceny: [Object.assign({}, (TURNIEJ.scenaFinalu || {}), { dialog: (TURNIEJ.zapowiedzFinalu || []).map(l => [l[0], l[1].replace('{gracz}', CH_IMIONA[ja]).replace('{rywal}', CH_IMIONA[fin]).replace('{pokonany}', CH_IMIONA[rywal]), l[2] || {}]),
        postacie: [{ postac: CH_POSTAC(ja), ekranX: 300, patrzy: 1, anim: 'stoi' }, { postac: CH_POSTAC(fin), ekranX: 660, patrzy: -1, anim: 'stoi' }] })] }; } }
    else { const sk = M.scenaKoniec || {}; M.scenaKoniec = Object.assign({}, sk, { sceny: [{ tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true, postacie: [{ postac: CH_POSTAC(ja), ekranX: 330, patrzy: 1, anim: 'stoi' }, { postac: CH_POSTAC(rywal), ekranX: 620, patrzy: -1, anim: 'stoi' }], dialog: D.wygrana || [] }].concat((sk.sceny || []).map(sc => Object.assign({}, sc, { postacie: (sc.postacie || []).map(n => n.postac === '@gracz' ? Object.assign({}, n, { postac: CH_POSTAC(ja) }) : n) }))) }); }
    startBoss(); };
  if (B.turniej === 'final') { const fin = M._finalista || inni.filter(k => k !== M._polfinal)[0]; G.stan = 'gra'; return ustaw(fin); }
  pokazWybor('Półfinał · Z kim walczysz?', inni.map(k => ({ tekst: CH_IMIONA[k], opis: (TURNIEJ.opisy || {})[k] || '' })), i => { G.stan = 'gra'; ustaw(inni[i]); }); }
// postacie w scenach: '@gracz' = kim grasz, '@inny1'..'@inny3' = pozostała trójka z turnieju (kolejność: harlan, nadina, redan, matrox)
function zastepczaCH(n) { if (n && n.postac === 'redan') return Object.assign({}, n, { postac: 'redan_klatki' }); if (!n || typeof n.postac !== 'string' || n.postac[0] !== '@' || n.postac === '@tow') return n; const ja = M.bohater, inni = ['harlan', 'nadina', 'redan', 'matrox'].filter(k => k !== ja);
  if (n.postac === '@gracz') return Object.assign({}, n, { postac: CH_POSTAC(ja) }); const m = n.postac.match(/^@inny(\d)$/); return m && inni[+m[1] - 1] ? Object.assign({}, n, { postac: CH_POSTAC(inni[+m[1] - 1]) }) : n; }
function CH_POSTAC(k) { return k === 'redan' ? 'redan_klatki' : k; }
function aktualizujCH(dt) { const p = G.p, b = G.boss;
  if (G.truCH > 0 && G.stan === 'gra' && !p.dead) { G.truCH -= dt; G.truTick = (G.truTick || 0) - dt; if (G.truTick <= 0) { G.truTick = .5; p.hp = Math.max(1, p.hp - (G.truDmg || 3)); text(p.x, p.y - p.h, '-' + (G.truDmg || 3), '#7dff4a', 12); } }
  if (b && b.wypalCH > 0) { b.wypalCH -= dt; if (Math.random() < dt * 20) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(40, 120), vx: 0, vy: -50, life: .8, max: .8, col: '#555', size: 5, grav: 0 }); if (b.act && b.wypalCH > 0) { b.act = null; } }
  const P = b && BOSS().przegrzanie; if (P && b.stan === 'walka' && G.stan === 'gra') { if (b.act && b.act !== b.ostAktCH) { b.ostAktCH = b.act; if (b.act.n !== 'przegrzanieCH' && b.act.n !== 'podejscie') b.zarCH = (b.zarCH || 0) + 1; }
    if (!b.act && !(b.wypalCH > 0) && (b.zarCH || 0) >= (P.co || 5)) { b.zarCH = 0; b.act = { n: 'przegrzanieCH', t: 0 }; tytul('Przegrzanie!', '', 1.2); } }
  if (M.boss && M.boss.turniej && b && b.stan === 'walka' && G.stan === 'gra' && !p.dead && p.hp <= p.max * .1 && !G.przegranaCH) { G.przegranaCH = 1; p.hp = Math.max(1, Math.ceil(p.max * .1)); G.projs = []; G.cienieCH = null; b.act = null; b.vx = 0;
    const D = M._dlgCH || {}; scena(D.przegrana && D.przegrana.length ? D.przegrana : [['Herold', 'Walka zakończona! Zwycięża ' + CH_IMIONA[M._rywal] + '!']], () => { G.stan = 'smierc'; G.smierci = (G.smierci || 0) + 1; graj(DZWIEKI_OGOLNE.porazka, null); pokazPanel('przegrana'); }); } }
function rysujCHGora(c) { const b = G.boss;
  if (b && b.act && b.act.n === 'wybuchCH' && b.act.ost) { const r = (BOSS().ataki.wybuchCH || {}).promien || 170, a = .2 + .2 * Math.sin(G.t * 20); c.save(); c.globalAlpha = a; c.fillStyle = '#ff8a3a'; c.beginPath(); c.ellipse(b.x, GROUND + 4, r, r * .25, 0, 0, 7); c.fill(); c.restore(); }
  if (b && BOSS().przegrzanie && b.stan === 'walka') { const z = clamp((b.zarCH || 0) / ((BOSS().przegrzanie || {}).co || 5), 0, 1); if (b.act && b.act.n === 'przegrzanieCH') glow(c, b.x, b.y - 70, 110, 'rgba(255,140,40,.45)'); else if (z > 0) glow(c, b.x, b.y - 70, 40 + 50 * z, `rgba(255,150,60,${.12 + .2 * z})`); }
  for (const s of (G.cienieCH || [])) { c.save(); c.globalAlpha = .75; rysujKlatke(c, 'matrox', 'cien', s.x, GROUND, s.face, BOSS().skala || .56, { i: s.t > .9 ? 2 : 1 }); c.restore(); glow(c, s.x, GROUND - 60, 50, 'rgba(20,20,28,.35)'); } }
/* ==================== Rozdział 12: Golem Trzech Koron (klatkiGL) ====================
   Boss z polem klatkiGL: true. Ataki (pole ataki w bossowie.js):
   blokGL    — podnosi tarczę: ciosy z przodu są parowane; po kilku sparowanych ciosach (progKontry) albo na końcu — kontra tarczą.
   szarzaGL  — bardzo szybka szarża; trafiony bohater jest ogłuszony, a golem od razu dobija (piescGL). Chybienie = uderzenie w mur i ogłuszenie golema.
   piescGL   — oburęczne uderzenie pięściami z bliska.
   kamienGL  — wyrywa głaz i rzuca łukiem w bohatera (cień pokazuje miejsce upadku); głaz pęka na odłamki.
   kolceGL   — kamienne kolce spadają z nieba (jak stalaktyty: cień ostrzega).
   promienGL — ognisty promień z rdzenia, który powoli podąża za bohaterem i zostawia płonącą ziemię. Pod samym golemem promień nie sięga.
              W III fazie po promieniu rdzeń się przegrzewa: golem stoi w parze i dostaje więcej obrażeń.
   Pole deszczGL { co, ile } w fazie — kolce spadają same co kilka sekund. */
const AIGL = {
  blokGL(b, a, dt, p, A) { b.vx = 0; a.parry = a.parry || 0;
    if (!a.kontra) { const cel = Math.sign(p.x - b.x) || b.face; a.obrT = (a.obrT || 0) + dt; if (cel !== b.face && a.obrT > (A.obrot || .45)) { b.face = cel; a.obrT = 0; } else if (cel === b.face) a.obrT = 0;
      if (!a.go) { a.go = 1; graj(A.dzwiek, 'shield'); text(b.x, b.y - b.h - 16, 'Tarcza!', '#cfd8ff', 16); }
      if (a.parry >= (A.progKontry || 3) || a.t > (A.czas || 2.2)) { a.kontra = 1; a.t0 = a.t; b.face = Math.sign(p.x - b.x) || b.face; } return false; }
    const k = a.t - a.t0, z = A.zamachKontry || .25; if (k < z) return false;
    if (!a.pchn) { a.pchn = 1; b.vx = b.face * (A.doskok || 420); graj(A.dzwiekKontry || A.dzwiek, 'shield'); shake(8); burst(b.x + b.face * 80, b.y - 100, 14, '#e6d2a0', 260, .4, 4); }
    b.vx *= Math.pow(.02, dt);
    if (!a.hit && rectHit({ x: b.face > 0 ? b.x : b.x - (A.zasieg || 170), y: b.y - 200, w: A.zasieg || 170, h: 200 }, box(p))) { a.hit = 1; if (ranRedan(A.obrazenia || 26, b.x)) { p.vx = b.face * 520; p.vy = -260; ogluszRedana(A.ogluszenie || .6); } }
    return k > z + .5; },
  szarzaGL(b, a, dt, p, A) { const z = a.licz ? (A.zamachKolejny || .35) : (A.zamach || .6), [L, R] = granicaAreny(); a.licz = a.licz || 0;
    if (!a.go) { b.vx = 0; if (a.t < z * .7) b.face = Math.sign(p.x - b.x) || 1; G.szarzaGL = { x: b.x, dir: b.face, t: a.t / z }; b.x += Math.sin(a.t * 70) * .8;
      if (!a.ost) { a.ost = 1; text(b.x, b.y - b.h - 20, 'Szarża!', '#ffcf70', 19); graj(A.dzwiekZamach, 'roar'); }
      if (a.t < z) return false; a.go = 1; G.szarzaGL = null; graj(A.dzwiek, 'charge'); }
    b.vx = b.face * (A.predkosc || 1250); if (Math.random() < .8) burst(b.x - b.face * 50, GROUND - 6, 3, '#b49a72', 200, .4, 4, 500); if (b.faza >= 2 && Math.random() < .5) G.ogienGL.push({ x: b.x - b.face * 40, t: 0, czas: 1.4, w: 46 });
    if (!a.hit && Math.abs(p.x - b.x) < b.w * .5 + 36 && p.y > GROUND - 150 && !p.dead && !(p.inv > 0)) { a.hit = 1;
      if (ranRedan(A.obrazenia || 30, b.x)) { ogluszRedana(A.ogluszenie || 1.3); p.vx = b.face * 260; p.vy = -200; shake(12); b.vx = 0; b.nastGL = 'piescGL'; text(p.x, p.y - p.h - 30, 'Ogłuszony!', '#ffd34a', 18); return true; } }
    const kr = b.face > 0 ? b.x >= R - 60 : b.x <= L + 60;
    if (kr) { b.vx = 0; shake(16); graj(A.dzwiekMur, 'boom'); burst(b.x + b.face * 70, GROUND - 120, 40, '#a08a6a', 380, .8, 5, 500); burst(b.x + b.face * 70, GROUND - 120, 14, '#ffb347', 260, .5, 3);
      if (a.licz + 1 < (A.razy || 1) + (b.faza >= 3 ? A.razyWFazie3 || 0 : 0) && !a.hit) { a.licz++; a.go = 0; a.ost = 0; a.t = 0; b.face = -b.face; return false; }
      b.oszolom = A.oszolomMur || 2.2; text(b.x, b.y - b.h - 26, 'Uderzył w mur!', '#ffd34a', 20); [-1, 1].forEach(d => { G.stalaktyty = G.stalaktyty || []; G.stalaktyty.push({ x: clamp(b.x - b.face * 140 + d * 110, L + 30, R - 30), t: 0, war: .7, dmg: 16, r: 40, sk: .8 }); }); return true; }
    return a.t > z + 3; },
  piescGL(b, a, dt, p, A) { const z = A.zamach || .55; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'boom'); shake(14); const zs = A.zasieg || 210, sx = b.x + b.face * zs * .55; burst(sx, GROUND, 30, '#bfb4a4', 340, .7, 5, 600); G.fx.push({ k: 'ring', x: sx, y: GROUND - 4, r: 10, R: zs * .9, t: 0, d: .35, col: '255,190,110', flat: 1 });
      if (rectHit({ x: b.face > 0 ? b.x : b.x - zs, y: b.y - 220, w: zs, h: 220 }, box(p))) { if (ranRedan(A.obrazenia || 32, b.x, { nieblok: p.ogl > 0 ? 1 : 0 })) { p.vx = b.face * 480; p.vy = -420; } }
      if (b.faza >= 2) for (let i = 0; i < 5; i++) G.ogienGL.push({ x: sx + (i - 2) * 40, t: 0, czas: 2, w: 44 }); }
    return a.t > z + .55; },
  kamienGL(b, a, dt, p, A) { const z = A.zamach || .85, n = (A.ile || 1) + (b.faza >= 3 ? A.dodatkoweWFazie3 || 0 : 0); b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; a.trzyma = 1; return false; }
    a.k = a.k || 0; while (a.k < n && a.t - z >= a.k * .45) { const [L, R] = granicaAreny(), cel = clamp(p.x + (a.k ? (p.vx || 0) * .7 + rnd(-60, 60) : 0), L + 40, R - 40), T = A.lot || .95, sx = b.x + b.face * 20, sy = b.y - b.h * 1.05;
      a.k++; a.trzyma = a.k < n; G.kamienieGL.push({ x: sx, y: sy, vx: (cel - sx) / T, vy: (GROUND - 20 - sy - .5 * 1500 * T * T) / T, cel, t: 0, T, dmg: A.obrazenia || 28, rot: 0, duzy: 1 }); graj(A.dzwiek, 'throw'); }
    return a.t > z + n * .45 + .3; },
  kolceGL(b, a, dt, p, A) { const r = AI.stalaktyty(b, a, dt, p, A); b.poza = null; return r; },
  promienGL(b, a, dt, p, A) { const z = A.zamach || 1, cz = (A.czas || 3) * (b.faza >= 3 ? (A.dluzejWFazie3 || 1.35) : 1); b.vx = 0;
    const sx = b.x + b.face * (A.odX || 26), sy = b.y - b.h * (A.odY || .62);
    if (a.t < z) { if (a.t < z * .6) b.face = Math.sign(p.x - b.x) || 1; if (a.tx == null || a.t < z * .6) a.tx = b.x + b.face * 260; G.promienGL = { sx, sy, tx: a.tx, t: a.t / z, lad: 1 }; if (!a.ost) { a.ost = 1; graj(A.dzwiekLad, 'czar'); } return false; }
    if (!a.go) { a.go = 1; graj(A.dzwiek, 'boom'); shake(8); a.tick = 0; }
    const min = b.x + b.face * (A.martwaStrefa || 120), mx = Math.max(A.sledzenie || 300, 0), cel = b.face > 0 ? Math.max(min, p.x) : Math.min(min, p.x);
    a.tx += clamp(cel - a.tx, -mx * dt, mx * dt); a.tx = b.face > 0 ? Math.max(min, a.tx) : Math.min(min, a.tx); { const [L, R] = granicaAreny(); a.tx = clamp(a.tx, L + 10, R - 10); }
    G.promienGL = { sx, sy, tx: a.tx, t: a.t - z, lad: 0 };
    if (Math.random() < dt * 14) G.ogienGL.push({ x: a.tx + rnd(-14, 14), t: 0, czas: A.ogienCzas || 2.2, w: 50 });
    a.tick -= dt; if (a.tick <= 0 && !p.dead) { const PB = box(p); let traf = false; for (let i = 0; i <= 24 && !traf; i++) { const u = i / 24, x = lerp(sx, a.tx, u), y = lerp(sy, GROUND, u); if (x > PB.x - 16 && x < PB.x + PB.w + 16 && y > PB.y - 10 && y < PB.y + PB.h + 10) traf = true; }
      if (traf) { a.tick = .25; ranRedan(A.obrazenia || 11, b.x, { nieblok: 1, bezOdrzutu: 1 }); } }
    if (a.t > z + cz) { G.promienGL = null; if (b.faza >= 3 && A.przegrzanie) { b.oszolom = A.przegrzanie; b.rdzenGL = A.przegrzanie + .4; text(b.x, b.y - b.h - 24, 'Rdzeń się przegrzał!', '#ffb36a', 20); graj(A.dzwiekPara, 'wiatr'); } return true; }
    return false; }
};
function initGL() { G.promienGL = null; G.szarzaGL = null; G.kamienieGL = []; G.ogienGL = []; G.deszczGL = 0; if (!AI.blokGL) Object.assign(AI, AIGL); }
function pickGL(b, p) { if (b.nastGL) { const n = b.nastGL; b.nastGL = null; return n; }
  const F = fazaBossa(b), adx = Math.abs(p.x - b.x), o = [], A = BOSS().ataki; b.cdGL = b.cdGL || {};
  F.ataki.forEach(n => { if (!AI[n]) return; const od = (A[n] || {}).odnowienie || 0; if (od && G.t - (b.cdGL[n] == null ? -99 : b.cdGL[n]) < od) return;
    if (n === 'piescGL') { if (adx < 230) o.push(n, n, n); } else if (n === 'blokGL') o.push(n, adx < 300 ? n : 'podejscie');
    else if (n === 'szarzaGL') o.push(n, adx > 260 ? n : 'blokGL'); else if (n === 'kamienGL') { if (!G.kamienieGL.length) o.push(n, adx > 300 ? n : 'podejscie'); }
    else if (n === 'kolceGL') { if (!(G.stalaktyty || []).length) o.push(n); } else if (n === 'promienGL') o.push(n, adx > 280 ? n : 'piescGL');
    else if (n === 'podejscie') { if (adx > 240) o.push(n); } else o.push(n); });
  if (!o.length) o.push('podejscie'); let n, k = 0; do n = o[Math.floor(Math.random() * o.length)]; while (n === b.last && o.length > 1 && k++ < 8);
  b.cdGL[n] = G.t; return n; }
function trafWrogaGL(e, dmg, dir) { if (!e.isBoss || !BOSS().klatkiGL) return; const a = e.act;
  if (a && a.n === 'blokGL' && !a.kontra && dir === -e.face) { a.parry = (a.parry || 0) + 1; text(e.x + e.face * 60, e.y - e.h * .7, 'Sparowane!', '#cfd8ff', 15); burst(e.x + e.face * 70, e.y - e.h * .55, 10, '#ffe6a8', 240, .3, 3); graj((BOSS().ataki.blokGL || {}).dzwiek, 'shield'); e.inv = .08; return 0; }
  if (e.rdzenGL > 0) return Math.round(dmg * 1.5); if (e.oszolom > 0) return Math.round(dmg * 1.25); }
function klatkaGL(b) { const a = b.act, n = a && a.n, R = BOSS().postac, ile = k => Math.max(1, ileKlatek(R, k)), A = (BOSS().ataki || {})[n] || {};
  if (b.stan === 'pokonany') return ['smierc', 0];
  if (n === 'przemiana') return ['ryk', 0];
  if (!a && b.oszolom > 0) return ['oszolom', 0];
  if (n === 'blokGL') return [a.kontra && a.t - a.t0 > (A.zamachKontry || .25) ? 'kontra' : 'blok', 0];
  if (n === 'szarzaGL') return [a.go ? 'szarza' : 'zamach', 0];
  if (n === 'piescGL') return [a.t < (A.zamach || .55) ? 'podnosi' : 'piesc', 0];
  if (n === 'kamienGL') return [a.trzyma && a.t < (A.zamach || .85) ? 'podnosi' : 'rzut', 0];
  if (n === 'kolceGL') return ['kolce', 0];
  if (n === 'promienGL') return ['promien', 0];
  if (Math.abs(b.vx) > 20) return ['chod', Math.floor(b.t2 * 4) % ile('chod')];
  return ['stoi', Math.floor(b.t2 * 1.6) % ile('stoi')]; }
function aktualizujGL(dt) { const b = G.boss, p = G.p;
  for (const k of G.kamienieGL) { k.t += dt; k.x += k.vx * dt; k.vy += 1500 * dt; k.y += k.vy * dt; k.rot += dt * (k.duzy ? 5 : 12) * Math.sign(k.vx || 1);
    if (!k.duzy) { if (!k.hit && !p.dead && Math.abs(p.x - k.x) < 26 && k.y > p.y - p.h && k.y < p.y + 6) { k.hit = 1; ranRedan(k.dmg, k.x - k.vx); } if (k.y >= GROUND - 8) { k.koniec = 1; burst(k.x, GROUND - 4, 6, '#8a7258', 140, .4, 3, 500); } continue; }
    if (k.y >= GROUND - 20 && k.vy > 0) { k.koniec = 1; shake(10); ZAST.boom && ZAST.boom(); burst(k.x, GROUND - 20, 26, '#8a7258', 320, .7, 5, 600); G.fx.push({ k: 'ring', x: k.x, y: GROUND - 4, r: 10, R: 90, t: 0, d: .3, col: '220,190,140', flat: 1 });
      if (Math.abs(p.x - k.x) < 70 && p.y > GROUND - 130 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 });
      for (let i = 0; i < 4; i++) { const d = i < 2 ? -1 : 1; G.kamienieGL.push({ x: k.x, y: GROUND - 30, vx: d * rnd(220, 420), vy: rnd(-560, -380), t: 0, dmg: Math.round(k.dmg * .4), rot: 0 }); } } }
  G.kamienieGL = G.kamienieGL.filter(k => !k.koniec && k.t < 4);
  for (const f of G.ogienGL) { f.t += dt; if (Math.random() < dt * 6) G.parts.push({ x: f.x + rnd(-f.w / 2, f.w / 2), y: GROUND - 4, vx: rnd(-10, 10), vy: rnd(-90, -40), life: .5, max: .5, col: Math.random() < .5 ? '#ff8a2a' : '#ffd35a', size: rnd(2, 4), grav: 0 }); }
  G.ogienGL = G.ogienGL.filter(f => f.t < f.czas); if (G.ogienGL.length > 90) G.ogienGL.splice(0, G.ogienGL.length - 90);
  if (G.ogienGL.length && !p.dead && p.onGround && G.stan === 'gra') { G.ogienTick = (G.ogienTick || 0) - dt; if (G.ogienTick <= 0 && G.ogienGL.some(f => Math.abs(f.x - p.x) < f.w / 2 + 10 && f.t > .15)) { G.ogienTick = .45; ranRedan(BOSS && G.boss && BOSS().klatkiGL ? ((BOSS().ataki.promienGL || {}).obrazeniaOgnia || 5) : 5, p.x, { nieblok: 1, bezOdrzutu: 1 }); } }
  if (!b || !BOSS().klatkiGL) return; if (b.rdzenGL > 0) { b.rdzenGL -= dt; if (Math.random() < dt * 30) G.parts.push({ x: b.x + rnd(-40, 40), y: b.y - b.h * rnd(.4, .8), vx: rnd(-40, 40), vy: rnd(-160, -80), life: .9, max: .9, col: Math.random() < .5 ? '#e8e8e8' : '#bdbdbd', size: rnd(4, 8), grav: -40 }); }
  if (b.stan !== 'walka' || G.stan !== 'gra') return; const F = fazaBossa(b);
  if (F.zar && Math.random() < dt * 22) G.parts.push({ x: b.x + rnd(-b.w * .5, b.w * .5), y: b.y - rnd(20, b.h), vx: rnd(-20, 20), vy: rnd(-90, -40), life: .7, max: .7, col: Math.random() < .5 ? '#ff7a2a' : '#ffcf5a', size: rnd(2, 5), grav: 0 });
  const D = F.deszczGL; if (D && !p.dead) { G.deszczGL += dt; if (G.deszczGL > (D.co || 7)) { G.deszczGL = 0; const [L, R] = granicaAreny(); G.stalaktyty = G.stalaktyty || []; for (let i = 0; i < (D.ile || 3); i++) G.stalaktyty.push({ x: clamp(i === 0 ? p.x : rnd(L + 40, R - 40), L + 30, R - 30), t: -i * .25, war: D.ostrzezenie || 1, dmg: D.obrazenia || 18, r: 40, sk: rnd(.8, 1.1) }); } } }
function rysujGLZiemia(c) { const b = G.boss;
  for (const f of (G.ogienGL || [])) { const a = clamp(Math.min(f.t / .15, (f.czas - f.t) / .5), 0, 1); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, f.x, GROUND - 6, f.w * .8, `rgba(255,120,30,${.35 * a})`); c.globalAlpha = .8 * a; c.fillStyle = '#ff9a3a'; c.fillRect(f.x - f.w / 2, GROUND - 3, f.w, 5); c.restore(); }
  for (const k of (G.kamienieGL || [])) if (k.duzy) { const z = clamp(k.t / k.T, 0, 1); c.fillStyle = `rgba(0,0,0,${.15 + .35 * z})`; c.beginPath(); c.ellipse(k.cel, GROUND - 2, 30 + 30 * z, 6 + 3 * z, 0, 0, 7); c.fill(); c.strokeStyle = `rgba(255,160,70,${.5 * z})`; c.lineWidth = 2; c.stroke(); }
  const S = G.szarzaGL; if (S && b && b.act && b.act.n === 'szarzaGL') { const [L, R] = granicaAreny(), x1 = S.dir > 0 ? R : L, mig = .5 + .5 * Math.sin(G.t * 30); c.save(); c.globalAlpha = (.18 + .3 * mig) * clamp(S.t * 1.4, 0, 1); c.fillStyle = '#ff6a3a'; c.fillRect(Math.min(S.x, x1), GROUND - 10, Math.abs(x1 - S.x), 14); c.restore(); } }
function rysujGLGora(c) { const b = G.boss, P = G.promienGL;
  if (b && b.act && b.act.n === 'kamienGL' && b.act.trzyma && b.stan === 'walka') { const A = BOSS().ataki.kamienGL || {}, k = clamp(b.act.t / (A.zamach || .85), 0, 1), y = b.y - b.h * lerp(.75, 1.05, k); c.save(); c.translate(b.x + b.face * 20, y); rysujDoWys(c, 'rekwizyty', 'glaz', 0, 0, 30, 70, 1, 1); c.restore(); }
  for (const k of (G.kamienieGL || [])) { c.save(); c.translate(k.x, k.y); c.rotate(k.rot); rysujDoWys(c, 'rekwizyty', 'glaz', 0, 0, k.duzy ? 30 : 8, k.duzy ? 70 : 22, 1, 1); c.restore(); }
  if (P && b) { c.save(); c.globalCompositeOperation = 'lighter';
    if (P.lad) { const r = 10 + 40 * P.t; glow(c, P.sx, P.sy, r * 2, `rgba(255,140,40,${.4 + .4 * P.t})`); glow(c, P.sx, P.sy, r, 'rgba(255,240,180,.9)'); c.globalAlpha = .25 * P.t; c.strokeStyle = '#ff7a3a'; c.setLineDash([10, 10]); c.lineWidth = 2; c.beginPath(); c.moveTo(P.sx, P.sy); c.lineTo(P.tx, GROUND); c.stroke(); c.setLineDash([]); }
    else { const fl = .85 + .15 * Math.sin(G.t * 40), ang = Math.atan2(GROUND - P.sy, P.tx - P.sx), len = Math.hypot(P.tx - P.sx, GROUND - P.sy);
      c.save(); c.translate(P.sx, P.sy); c.rotate(ang); [[30, 'rgba(255,90,20,.35)'], [18, 'rgba(255,150,40,.7)'], [8, 'rgba(255,240,190,.95)']].forEach(([w, col]) => { c.fillStyle = col; c.fillRect(0, -w * fl / 2, len, w * fl); }); c.restore(); }
    c.restore(); if (!P.lad) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, P.sx, P.sy, 60, 'rgba(255,200,90,.8)'); glow(c, P.tx, GROUND - 6, 90, 'rgba(255,120,30,.7)'); c.restore(); if (Math.random() < .7) G.parts.push({ x: P.tx + rnd(-16, 16), y: GROUND - 6, vx: rnd(-160, 160), vy: rnd(-320, -120), life: .5, max: .5, col: Math.random() < .5 ? '#ffd35a' : '#ff7a2a', size: rnd(2, 4), grav: 700 }); } }
  if (b && BOSS().klatkiGL && b.stan === 'walka' && fazaBossa(b).zar) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, b.x + b.face * 20, b.y - b.h * .6, 70 + 10 * Math.sin(G.t * 6), 'rgba(255,110,30,.35)'); c.restore(); } }
function faza12(b, F) { if (!BOSS().klatki12) return; G.drops.push({ x: b.x, y: Math.min(b.y, GROUND) - 60, vy: -320, vx: rnd(-80, 80), t: 0 }); G.kula12 = null; G.filary = []; G.lawy = []; G.wiatr = null; G.przyplyw = null; b.naZiemi = 0; b.cd12 = {}; }
// linia dialogu { rozplyw: ['mag'] } — postać rozpływa się w fioletowym dymie
function rozplyw12(o) { if (o.obroc) for (const n of G.npc) if (o.obroc.includes(n.postac)) n.face = -n.face; if (!o.rozplyw) return; for (const n of G.npc) if (o.rozplyw.includes(n.postac) && !n.ukryty) { n.ukryty = true; burst(n.x, n.y - 100, 46, '#b07cff', 300, .9, 5); G.fx.push({ k: 'ring', x: n.x, y: n.y - 4, r: 10, R: 220, t: 0, d: .6, col: '190,130,255', flat: 1 }); } }
function init12() { G.kula12 = null; if (!AI.kula12) Object.assign(AI, AI12); }
// --- drugi towarzysz ---
function zTow2(fn) { if (!G.tow2) return; const t1 = G.tow; G.tow = G.tow2; try { fn(); } finally { G.tow2 = G.tow; G.tow = t1; } }
function stworzTowarzysza2() { G.tow2 = null; const id = M.towarzysz2; if (!id || !BOHATEROWIE[id] || id === M.bohater || id === M._towSoj || (G.tow && G.tow.id === id)) return;
  const t1 = G.tow, zap = M.towarzysz; M.towarzysz = id; stworzTowarzysza(); G.tow2 = G.tow; if (G.tow2) G.tow2.x -= 70; G.tow = t1; M.towarzysz = zap; }
function wszyscyTowarzysze12() { if (!M.wszyscyTowarzysze) return; const inni = (M.grywalni || []).filter(x => x !== M.bohater && BOHATEROWIE[x]); const soj = inni.find(x => BOHATEROWIE[x].sojuszniczka);
  M.towarzysz = soj || inni[0] || null; M.towarzysz2 = inni.find(x => x !== M.towarzysz) || null; }
// --- rysowanie ---
function rysuj12Ziemia(c) { const b = G.boss;
  if (b && BOSS().klatki12 && b.stan !== 'pokonany' && b.alpha > .1) { const wz = b.h * 1.15; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .45 + .15 * Math.sin(G.t * 4); c.translate(b.x, b.y - b.h * .45); c.scale(1 + .05 * Math.sin(G.t * 3), 1); rysujDoWys(c, MFX, 'aura', 0, 0, wz * .5, wz, 1, 1); c.restore(); }
  if (G.kula12) { const k = Math.min(1, G.kula12.t / G.kula12.z), mig = .5 + .5 * Math.sin(G.t * (10 + 20 * k)); const [L, R] = G.arena || [G.camX, G.camX + W];
    c.fillStyle = `rgba(255,${Math.round(120 + 80 * mig)},80,${.12 + .25 * k * mig})`; c.fillRect(L, GROUND - 26, R - L, 30);
    for (const pl of G.platformy) { c.strokeStyle = `rgba(190,255,220,${.4 + .5 * mig})`; c.lineWidth = 3; c.strokeRect(pl.x + 4, pl.y - 4, pl.w - 8, 6); } }
  // promień zakapturzonego maga jest już w klatce 'laduje' (mag stoi tak, żeby trafiał Koraga)
}
function rysuj12Gora(c) { if (G.kula12) { const K = G.kula12, k = Math.min(1, K.t / K.z), r = 50 + 110 * k; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, K.x, K.y, r * 1.4, 'rgba(255,220,180,.35)'); c.translate(K.x, K.y + r / 2); c.rotate(G.t * 2); rysujDoWys(c, MFX, 'kula', 0, 0, r / 2, r, 1, .95); c.restore(); } }
function init11() { Object.assign(G, { lancuchy11: [], szczeliny11: [], pietno11: null, ciag11: null, arena0: null, scianaT: 0 }); if (!AI.odwet) Object.assign(AI, AI11); init12(); initK(); }
// wróg: klatki rysowane zamiast domyślnych
function klatka11w(e, R) { const S = e.def.spec || {}, ma = n => ileKlatek(R, n) > 0;
  if (S.skuty && e.state === 'uwolniony') return ['smierc', 0];
  if (S.pietno) { if (e.state === 'pietnoZ' && ma('pietno')) return ['pietno', 0]; }
  return null; }
function specjalWroga11(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx);
  // iluzja Koraga: stoi i znika po czasie (albo gdy prawdziwy Korag oberwie)
  if (S.iluzja) { const b = G.boss; e.vx = 0; e.face = Math.sign(dx) || 1; e.state = 'move'; if (!b || b.stan !== 'walka' || e.t > (S.iluzja.czas || 7)) { e.dead = true; burst(e.x, e.y - 80, 20, '#b07cff', 220, .5, 4); } return true; }
  // spętany żywiołak: przykuty łańcuchem do Koraga, zasila jego tarczę; po uwolnieniu biegnie i uderza w Koraga
  if (S.skuty) { const Sk = S.skuty, b = G.boss; e.vx = 0;
    if (e.uwalnia != null) { e.uwalnia += dt;
      if (e.uwalnia < .8) { e.state = 'zrywa'; return true; }
      e.state = 'uwolniony'; if (!b || b.stan !== 'walka') { e.dead = true; return true; }
      const d2 = b.x - e.x; e.face = Math.sign(d2) || 1; e.x += e.face * 460 * dt; e.walk += dt * 8;
      if (Math.random() < dt * 30) G.parts.push({ x: e.x + rnd(-20, 20), y: e.y - rnd(20, 100), vx: -e.face * 60, vy: rnd(-40, 10), life: .5, max: .5, col: '#8fd4ff', size: 3, grav: 0 });
      if (Math.abs(d2) < 70) { e.dead = true; burst(b.x, b.y - 90, 40, '#7fd4ff', 360, .7, 5); shake(12); text(b.x, b.y - b.h - 46, 'Żywiołak uderza!', '#7fd4ff', 18); trafWroga(b, Sk.cios || 150, e.face, { przez11: 1 }); b.oszolom = Math.max(b.oszolom || 0, Sk.ogluszenie || 1.2); b.act = null; } return true; }
    e.state = 'move'; if (e.zamrozT > 0) return true;
    e.face = Math.sign(dx) || e.face; e.strzT = (e.strzT == null ? rnd(1.5, 3) : e.strzT) - dt;
    if (e.strzT <= 0 && !p.dead && b && b.stan === 'walka') { e.strzT = Sk.co || 3.2; proj('e', 'woda11', e.x + e.face * 40, e.y - 75, e.face * (Sk.predkosc || 430), 0, Sk.obrazenia || 14, { r: 12, life: 3, obraz: 'assets/postacie/rekwizyty/banka.png', sc: .3 }); graj(d.snd.atak, 'splash'); }
    return true; }
  // Czarny Gwardzista: dwóch obok siebie = mur tarcz (pełny blok z przodu i spycha bohatera)
  if (S.gwardia) { e.mur = G.enemies.some(q => q !== e && !q.dead && (q.def.spec || {}).gwardia && Math.abs(q.x - e.x) < (S.gwardia.mur || 150));
    e.pchT = (e.pchT || 0) - dt;
    if (e.mur && adx < 80 && !p.dead && Math.abs(p.y - e.y) < 60 && e.pchT <= 0 && e.state !== 'stun' && !(e.zamrozT > 0)) { e.pchT = 1.3; p.kbT = .3; p.vx = Math.sign(dx || 1) * 520; ranRedan(S.gwardia.pchniecie || 10, e.x, { noKb: 1 }); text(e.x, e.y - e.h - 20, 'Mur tarcz!', '#d6a8ff', 15); burst(e.x + e.face * 30, e.y - 60, 10, '#d6a8ff', 200, .4, 3); }
    return false; }
  // Łowca magów: piętno nad bohaterem; po 3 s przyciąga łańcuchem i kradnie zasób
  if (S.pietno) { const Pn = S.pietno; e.pT = (e.pT == null ? rnd(1.5, 3) : e.pT) - dt;
    if (e.state === 'pietnoZ') { e.vx = 0; e.face = Math.sign(dx) || e.face;
      if (e.t >= .5 && !e.rzucil) { e.rzucil = 1; G.pietno11 = { e, t: 0, czas: Pn.czas || 3 }; text(p.x, p.y - p.h - 46, 'Piętno! Uciekaj albo zabij Łowcę!', '#e0b0ff', 15); graj(Pn.dzwiek || d.snd.atak, 'swing'); }
      if (e.t >= .8) { e.state = 'move'; e.rzucil = 0; e.pT = Pn.co || 8; } return true; }
    if (e.state === 'przyciaga') { e.vx = 0; e.face = Math.sign(dx) || e.face; if (e.t >= .7) { e.state = 'move'; e.t = 0; } return true; }
    if (e.state === 'move' && (!e.arena || e.in) && e.pT <= 0 && adx < (Pn.zasieg || 520) && adx > 120 && !G.pietno11 && !p.dead) { e.state = 'pietnoZ'; e.t = 0; e.vx = 0; return true; } }
  return false; }
// trafienie: true = obsłużone, liczba = nowe obrażenia, false = dalej normalnie
function trafWroga11(e, dmg, dir, o) { const S = (e.def && e.def.spec) || {};
  if (S.iluzja) { e.dead = true; const R = S.iluzja.promien || 140; burst(e.x, e.y - 90, 34, '#c38bff', 320, .6, 4); shake(8); G.fx.push({ k: 'ring', x: e.x, y: GROUND - 4, r: 10, R, t: 0, d: .4, col: '200,140,255', flat: 1 }); text(e.x, e.y - e.h - 30, 'Iluzja!', '#e0b0ff', 18); if (Math.abs(G.p.x - e.x) < R) ranRedan(S.iluzja.obrazenia || 22, e.x, { nieblok: 1 }); graj(DZWIEKI_OGOLNE.blok, 'boom'); return true; }
  if (S.skuty) { if (e.uwalnia != null) return true;
    if (e.zamrozT > 0 && o.u) { e.zamrozT = 0; e.uwalnia = 0; e.state = 'zrywa'; e.t = 0; text(e.x, e.y - e.h - 30, 'Łańcuch pęka!', '#bfefff', 17); burst(e.x, e.y - 70, 26, '#bfefff', 280, .6, 4); if (G.efV) dodV({ n: 'rozwiew', src: FXN('blok_peka.png'), x: e.x, y: e.y - e.h * .55, h: e.h * 1.5, f: 1, d: .5, un: 6, ro: .35, sxr: 0 }); shake(6); graj((HB.dzwieki && HB.dzwieki.roztrzaskanie) || DZWIEKI_OGOLNE.blok, 'shield'); dajPD(S.skuty.pd || 40, e.x, e.y - e.h); return true; }
    if (o.u && o.u.chlod) dodajChlod(e, o.u.chlod); if (o.chlod) dodajChlod(e, o.chlod);
    e.flash = .06; if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 1.6; text(e.x, e.y - e.h - 24, 'Zamroź go i rozbij łańcuch!', '#bfefff', 14); } return true; }
  if (e.isBoss && BOSS().klatki11) {
    if (e.odwet && o.u) { const R = BOSS().ataki.odwet || {}; ranRedan(Math.min(R.maks || 40, Math.round(dmg * (R.odbicie || .8))), e.x, { nieblok: 1 }); if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + .7; text(e.x, e.y - e.h - 40, 'Odwet!', '#e0b0ff', 18); } burst(e.x - e.face * 10, e.y - e.h * .55, 12, '#c38bff', 240, .4, 3); e.inv = .2; return true; }
    const il = G.enemies.filter(k => !k.dead && (k.def.spec || {}).iluzja); if (il.length) { il.forEach(k => { k.dead = true; burst(k.x, k.y - 80, 22, '#b07cff', 240, .5, 4); }); text(e.x, e.y - e.h - 40, 'Prawdziwy!', '#e8d0ff', 19); if (e.act && e.act.n === 'iluzje') { e.act = null; e.oszolom = .9; } }
    if (!o.przez11 && G.enemies.some(k => !k.dead && (k.def.spec || {}).skuty && k.uwalnia == null)) { if (!(e.oslTxt > G.t)) { e.oslTxt = G.t + 2.2; text(e.x, e.y - e.h - 44, 'Żywiołaki go osłaniają — uwolnij je!', '#9fdcff', 15); } burst(e.x, e.y - e.h * .5, 6, '#7fd4ff', 160, .3, 2); return Math.max(1, Math.round(dmg * (1 - (BOSS().tarczaZywiolakow || .85)))); } }
  return false; }
// --- Korag: wybór ataku i klatki ---
function pick11(b, p) { const B = BOSS(), F = fazaBossa(b), adx = Math.abs(p.x - b.x), o = [], A = B.ataki;
  if (F.wiaz && b.wiazFaza !== b.faza) { b.wiazFaza = b.faza; return 'wiazanie'; }
  F.ataki.forEach(a => { if (!AI[a]) return;
    if (a === 'ciecie') { if (adx < 260) o.push(a, a, a, a, a); }
    else if (a === 'podejscie') { if (adx > 210) o.push(a, a, a); }
    else if (a === 'odwet') { if (b.last !== 'odwet' && G.t - (b.runaT || -99) > ((A.odwet || {}).odnowienie || 9)) o.push(a, a); }
    else if (a === 'iluzje') { if (b.last !== 'iluzje' && G.t - (b.ilT || -99) > ((A.iluzje || {}).odnowienie || 11)) o.push(a, a, a); }
    else if (a === 'lancuchy') { if (b.last !== 'lancuchy' && !G.lancuchy11.length) o.push(a, a); }
    else if (a === 'szczeliny') { if (b.last !== 'szczeliny' && !G.szczeliny11.length) o.push(a, a); }
    else o.push(a); });
  const n = o.length ? o[Math.floor(Math.random() * o.length)] : 'podejscie'; if (n === 'odwet') b.runaT = G.t; if (n === 'iluzje') b.ilT = G.t; return n; }
function klatka11(b) { const a = b.act, n = a && a.n, pz = b.poza, A = BOSS().ataki || {};
  if (b.stan === 'pokonany') return BOSS().ucieka ? ['znika', 0] : ['kleczy', 0];
  if (b.stan === 'intro') return Math.abs(b.vx) > 5 ? ['chod', Math.floor(b.walk * 1.1)] : ['stoi', 0];
  if (b.oszolom > 0) return ['trafiony', 0];
  if (n === 'odwet') return [a.t < ((A.odwet || {}).zamach || .6) ? 'czar' : 'runa', 0];
  if (n === 'iluzje') return [a.etap === 'znika' ? 'znika' : a.etap === 'stoi' ? (a.strzal ? 'czar' : 'stoi') : 'iluzje', 0];
  if (n === 'lancuchy' || n === 'wiazanie') return ['czar', 0];
  if (n === 'szczeliny') return ['rozdziera', 0];
  if (pz === 'zamach') return ['zamach', 0];
  if (pz === 'ciecie' || pz === 'szarza' || pz === 'uderzenie') return [pz, 0];
  if (Math.abs(b.vx) > 10) return ['chod', Math.floor(b.walk * 1.1)];
  return ['stoi', 0]; }
const AI11 = {
  // runa odwetu: każdy cios wraca do bohatera — trzeba przestać bić
  odwet(b, a, dt, p, A) { const z = A.zamach || .6, czas = A.czas || 2.6; b.vx = 0; b.face = Math.sign(p.x - b.x) || 1;
    if (!a.tel) { a.tel = 1; text(b.x, b.y - b.h - 56, 'Runa odwetu! Przestań atakować!', '#e0b0ff', 18); graj(A.dzwiek || DZWIEKI_OGOLNE.blok, 'shield'); }
    b.odwet = a.t >= z && a.t < z + czas; if (a.t >= z + czas) b.odwet = false; return a.t > z + czas + .25; },
  // iluzje: znika, pojawia się w jednym z trzech miejsc razem z dwiema kopiami; wszystkie strzelają arkanami
  iluzje(b, a, dt, p, A) { b.vx = 0; const [L, R] = G.arena;
    if (!a.etap) a.etap = 'czar';
    if (a.etap === 'czar') { b.face = Math.sign(p.x - b.x) || 1; if (a.t >= (A.zamach || .8)) { a.etap = 'znika'; a.t0 = a.t; burst(b.x, b.y - 90, 30, '#b07cff', 260, .6, 4); graj(A.dzwiek, 'wiatr'); } return false; }
    if (a.etap === 'znika') { b.alpha = Math.max(.15, 1 - (a.t - a.t0) * 3);
      if (a.t - a.t0 > .35) { const sl = [.2, .5, .8].map(f => L + f * (R - L)).filter(x => Math.abs(x - p.x) > 150); while (sl.length < 3) sl.push(L + rnd(.15, .85) * (R - L)); sl.sort(() => Math.random() - .5);
        b.x = sl[0]; b.alpha = 1; for (let i = 1; i < 3; i++) { const e = spawnEnemy(A.wrog || 'iluzja', sl[i], false); if (e) { e.in = true; e.face = Math.sign(p.x - e.x) || 1; } }
        a.etap = 'stoi'; a.t0 = a.t; a.strzaly = 0; text((L + R) / 2, GROUND - 230, 'Który jest prawdziwy?', '#e0b0ff', 18); } return false; }
    if (a.etap === 'stoi') { b.face = Math.sign(p.x - b.x) || 1; const tt = a.t - a.t0, zyw = G.enemies.filter(k => !k.dead && (k.def.spec || {}).iluzja);
      a.strzal = tt % 2 > 1.55; if (tt > 1.8 + a.strzaly * 2 && a.strzaly < 2) { a.strzaly++; [b].concat(zyw).forEach(q => { const f = Math.sign(p.x - q.x) || 1; proj('e', 'arkan11', q.x + f * 40, q.y - 95, f * (A.predkosc || 520), 0, A.obrazenia || 18, { r: 12, life: 3, obraz: 'assets/postacie/rekwizyty2/pocisk_arkan.png', sc: .5 }); }); graj(A.dzwiek, 'swing'); }
      if (tt > (A.czas || 6) || !zyw.length) { zyw.forEach(k => { k.dead = true; burst(k.x, k.y - 80, 18, '#b07cff', 200, .5, 4); }); return true; } return false; }
    return true; },
  // łańcuchy arkanów: suną po arenie nisko (przeskocz) albo wysoko (nie skacz)
  lancuchy(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; const z = A.zamach || .7;
    if (!a.done && a.t >= z) { a.done = 1; const n = A.ile || 2; let dir = Math.random() < .5 ? 1 : -1;
      for (let i = 0; i < n; i++) { const gorny = b.faza >= 2 && A.gorne !== false && i % 2 === 1; G.lancuchy11.push({ x: dir > 0 ? G.arena[0] - 80 : G.arena[1] + 80, dir, v: A.predkosc || 430, opozn: .9 + i * (A.odstep || 1.2), dmg: A.obrazenia || 22, gorny, t: 0 }); dir = -dir; }
      text(b.x, b.y - b.h - 56, 'Łańcuchy arkanów!', '#e0b0ff', 18); graj(A.dzwiek, 'shield'); } return a.t > z + .6; },
  // szczeliny w zasłonie: pękają pod bohaterem i co chwilę wybuchają
  szczeliny(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; const z = A.zamach || .8;
    if (!a.done && a.t >= z) { a.done = 1; const [L, R] = G.arena, xs = [clamp(p.x, L + 60, R - 60)];
      for (let k = 0; xs.length < (A.ile || 3) && k < 40; k++) { const x = L + rnd(.1, .9) * (R - L); if (xs.every(q => Math.abs(q - x) > 160)) xs.push(x); }
      xs.forEach(x => G.szczeliny11.push({ x, t: 0, ost: A.ostrzezenie || 1.1, czas: A.czas || 6, co: A.co || 2, dmg: A.obrazenia || 28, nast: 0, wyb: 0 })); shake(8); graj(A.dzwiek, 'boom'); text(b.x, b.y - b.h - 56, 'Zasłona pęka!', '#e0b0ff', 18); } return a.t > z + .5; },
  // wiązanie: Korag przykuwa żywiołaki wody — dopóki są spętane, chronią go
  wiazanie(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .9;
    if (!a.done && a.t >= z) { a.done = 1; const F = fazaBossa(b), n = F.wiaz || 2, [L, R] = G.arena;
      for (let i = 0; i < n; i++) { const f = n === 1 ? .5 : i / (n - 1), x = L + 90 + f * (R - L - 180); const e = spawnEnemy(A.wrog || 'skuty', Math.abs(x - b.x) < 120 ? x + 140 : x, false); if (e) { e.in = true; e.state = 'move'; } }
      text(b.x, b.y - b.h - 56, 'Korag wiąże żywiołaki!', '#9fdcff', 18); shake(10); graj(A.dzwiek, 'roar'); G.fx.push({ k: 'flash', t: 0, d: .35, col: '190,130,255' }); } return a.t > z + .6; }
};
// --- zmiana bohatera w fazie, ucieczka, zwężanie areny ---
function faza11(b, F) {
  if (F.zwezenie) { G.arena0 = G.arena0 || G.arena.slice(); G.arena = [G.arena0[0] + F.zwezenie, G.arena0[1] - F.zwezenie]; text(G.p.x, GROUND - 220, 'Zasłona się zaciska!', '#e0b0ff', 18); shake(10); }
  if (F.bohater && F.bohater !== M.bohater) { const kto = F.bohater, stary = M.bohater; M._kp11 = { boss: M.boss.id, bohater: kto, hp: b.hp, faza: b.faza };
    b.act = null; b.vx = 0; b.odwet = false; b.poza = null; G.lancuchy11 = []; G.projs = []; G.enemies.forEach(e => { if (!e.dead && (e.def.spec || {}).iluzja) e.dead = true; });
    const dalej = () => { const px = G.p.x; ustawBohatera(kto, null); 
      G.p.x = clamp(px, G.arena[0] + 60, G.arena[1] - 60); if (Math.abs(G.p.x - b.x) < 220) G.p.x = clamp(b.x - Math.sign(b.x - G.p.x || 1) * 260, G.arena[0] + 60, G.arena[1] - 60);
      G.p.face = Math.sign(b.x - G.p.x) || 1; G.p.iframes = 1.5; b.inv = 1; b.gap = 1.4; tytul(IMIE(kto), F.nazwa || '', 2); };
    if (F.dialogZmiany && F.dialogZmiany.length) scena(F.dialogZmiany, dalej); else dalej(); }
}
function przywrocBohatera11() { if (!G.bossStart || !M.bohaterBossa) return; const h = M._kp11 && M._kp11.boss === M.boss.id ? M._kp11.bohater : M.bohaterBossa;
  if (h && h !== M.bohater) { M.bohater = h; M.towarzysz = null; M.towarzysz2 = null; HB = BOHATEROWIE[h] || HB; HB.dzwieki = HB.dzwieki || {}; wczytajMody(); ustawDruzyne(); if (window.DZW && DZW.wczytaj) DZW.wczytaj(plikiDzwiekow()); } }
function checkpointBossa11() { const b = G.boss; if (b && M._kp11 && M._kp11.boss === M.boss.id) { b.hp = M._kp11.hp; b.faza = M._kp11.faza; } }
// --- aktualizacja ---
function aktualizuj11(dt, p) {
  const b = G.boss;
  if (b && b.odwet && (!b.act || b.act.n !== 'odwet')) b.odwet = false;
  if (b && b.stan === 'pokonany' && G.npc.some(n => n.kleczy11)) G.npc = G.npc.filter(n => !n.kleczy11);
  if (b && b.stan === 'pokonany' && G.arena0) { G.arena = G.arena0; G.arena0 = null; G.szczeliny11 = []; G.lancuchy11 = []; G.pietno11 = null; }
  if (b && b.znika11 != null) { b.znika11 += dt; b.alpha = Math.max(0, 1 - b.znika11 * .9); if (G.portal) b.x += (G.portal.x - b.x) * Math.min(1, dt * 2); if (Math.random() < .6) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(10, 160), vx: rnd(-40, 40), vy: rnd(-60, -10), life: .7, max: .7, col: Math.random() < .5 ? '#b07cff' : '#5a2a8a', size: 3, grav: 0 }); }
  if (G.stan !== 'gra') return;
  // piętno Łowcy
  const Pt = G.pietno11; if (Pt) { Pt.t += dt; const e = Pt.e, S = e.def.spec.pietno;
    if (e.dead || p.dead) { G.pietno11 = null; text(p.x, p.y - p.h - 40, 'Piętno gaśnie', '#e0b0ff', 14); }
    else if (Pt.t >= Pt.czas) { G.pietno11 = null;
      if (Math.abs(p.x - e.x) < (S.zasieg || 520) * 1.1) { e.state = 'przyciaga'; e.t = 0; G.ciag11 = { e, t: 0 }; p.kbT = .45; p.vx = Math.sign(e.x - p.x) * Math.min(760, Math.abs(e.x - p.x) * 1.7); ranRedan(S.obrazenia || 12, e.x, { nieblok: 1, noKb: 1 });
        if (ZAS() && p.zas > 0) { const ile = Math.min(p.zas, S.kradnie || 35); p.zas -= ile; text(p.x, p.y - p.h - 60, '-' + Math.round(ile) + ' ' + ZAS().nazwa, '#e0b0ff', 16); } graj(e.def.snd.atak, 'swing'); }
      else text(p.x, p.y - p.h - 40, 'Uciekłeś piętnu!', '#bfefff', 15); } }
  if (G.ciag11) { G.ciag11.t += dt; if (G.ciag11.t > .55 || G.ciag11.e.dead) G.ciag11 = null; }
  // łańcuchy arkanów
  for (const L of G.lancuchy11) { if (L.opozn > 0) { L.opozn -= dt; continue; } L.t += dt; L.x += L.dir * L.v * dt;
    if (!L.trafil && !p.dead && Math.abs(p.x - L.x) < 120) { const wPowietrzu = p.y < GROUND - 45; if (L.gorny ? p.y < GROUND - 70 : !wPowietrzu) { L.trafil = 1; ranRedan(L.dmg, L.x - L.dir * 50, { nieblok: 1 }); burst(p.x, L.gorny ? GROUND - 150 : GROUND - 20, 12, '#c38bff', 220, .4, 3); } } }
  G.lancuchy11 = G.lancuchy11.filter(L => L.opozn > 0 || (L.dir > 0 ? L.x < G.arena[1] + 140 : L.x > G.arena[0] - 140));
  // szczeliny
  for (const s of G.szczeliny11) { s.t += dt; if (s.wyb > 0) s.wyb -= dt;
    if (s.t >= s.ost && s.t >= s.nast) { s.nast = s.t + s.co; s.wyb = .45; shake(4); if (!p.dead && Math.abs(p.x - s.x) < 62 && p.y > GROUND - 170) ranRedan(s.dmg, s.x, { nieblok: 1 }); for (let i = 0; i < 10; i++) G.parts.push({ x: s.x + rnd(-25, 25), y: GROUND - rnd(0, 40), vx: rnd(-50, 50), vy: rnd(-260, -120), life: .6, max: .6, col: Math.random() < .5 ? '#c38bff' : '#ffffff', size: 3, grav: 0 }); } }
  G.szczeliny11 = G.szczeliny11.filter(s => s.t < s.ost + s.czas);
  // ściany zasłony (zwężona arena)
  if (G.arena0 && G.arena && b && b.stan === 'walka') { G.scianaT -= dt; if (G.scianaT <= 0 && (p.x < G.arena[0] + 40 || p.x > G.arena[1] - 40)) { G.scianaT = .6; ranRedan(8, p.x < G.arena[0] + 40 ? p.x - 40 : p.x + 40, { nieblok: 1 }); } }
}
// --- rysowanie ---
function rysujIluzje11(c, e) { const b = G.boss, K = b ? klatka11(b) : ['stoi', 0]; c.save(); c.globalAlpha = .82 + .12 * Math.sin(G.t * 3 + e.x); rysujKlatke(c, BOSS().postac, K[0], e.x, e.y, e.face, BOSS().skala || 1, { i: K[1] }); c.restore(); }
function lancuchMiedzy11(c, x1, y1, x2, y2, alfa) { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 10) return; const im = obraz('assets/postacie/korag_fx/lancuch.png'); if (!im || !im.naturalWidth) return; const h = 16, w = h * im.naturalWidth / im.naturalHeight, n = Math.max(1, Math.ceil(L / w));
  c.save(); c.globalAlpha *= alfa; c.translate(x1, y1); c.rotate(Math.atan2(dy, dx)); for (let i = 0; i < n; i++) c.drawImage(im, i * L / n, -h / 2, L / n + 1, h); c.restore(); }
function rysuj11Ziemia(c) { if (!G.szczeliny11) return;
  for (const s of G.szczeliny11) { const war = s.t < s.ost, a = Math.min(1, s.t * 3, (s.ost + s.czas - s.t) * 2); if (war) { const k = .5 + .5 * Math.sin(G.t * 18); c.strokeStyle = `rgba(200,140,255,${.3 + .5 * k})`; c.lineWidth = 3; c.beginPath(); c.ellipse(s.x, GROUND, 60, 12, 0, 0, 7); c.stroke(); }
    rysujDoWys(c, KFX, 'szczelina', 0, s.x, GROUND + 14, war ? 26 + 20 * (s.t / s.ost) : 46, 1, a * (war ? .7 : 1)); }
  if (G.arena0 && G.arena) [[G.arena0[0] - 200, G.arena[0]], [G.arena[1], G.arena0[1] + 200]].forEach(([x1, x2]) => { const g = c.createLinearGradient(x1, 0, x2, 0), lewa = x2 === G.arena[0]; g.addColorStop(lewa ? 0 : 1, 'rgba(40,10,70,.75)'); g.addColorStop(lewa ? 1 : 0, 'rgba(170,90,255,.35)'); c.fillStyle = g; c.fillRect(x1, GROUND - 420, x2 - x1, 440);
    const xe = lewa ? x2 : x1; c.strokeStyle = `rgba(220,170,255,${.5 + .3 * Math.sin(G.t * 9)})`; c.lineWidth = 3; c.beginPath(); for (let y = GROUND; y > GROUND - 420; y -= 20) c.lineTo(xe + Math.sin(y * .1 + G.t * 6) * 6, y); c.stroke(); }); }
function rysuj11Gora(c) { if (!G.lancuchy11) return; const p = G.p, b = G.boss;
  // runa odwetu przed Koragiem
  if (b && b.act && b.act.n === 'odwet' && b.stan === 'walka') { const A = BOSS().ataki.odwet || {}, z = A.zamach || .6, k = Math.min(1, b.act.t / z); c.save(); c.globalCompositeOperation = 'lighter'; rysujDoWys(c, KFX, 'runa_odwetu', 0, b.x + b.face * 55, b.y - 40, 150 * k, 1, b.odwet ? .85 + .15 * Math.sin(G.t * 12) : .4); c.restore(); }
  // łańcuchy żywiołaków do Koraga
  if (b) for (const e of G.enemies) if (!e.dead && (e.def.spec || {}).skuty && e.uwalnia == null) lancuchMiedzy11(c, e.x, e.y - 70, b.x, b.y - 90, .85);
  // łańcuch Łowcy przyciągający bohatera
  if (G.ciag11) { const e = G.ciag11.e; lancuchMiedzy11(c, e.x + e.face * 40, e.y - 85, p.x, p.y - 70, 1 - G.ciag11.t / .6); }
  // piętno nad głową
  if (G.pietno11) { const Pt = G.pietno11, k = Pt.t / Pt.czas, y = p.y - p.h - 50; c.save(); c.globalCompositeOperation = 'lighter'; rysujDoWys(c, KFX, 'pietno', 0, p.x, y + 20, 40 + 6 * Math.sin(G.t * 10), 1, .95); c.restore();
    c.strokeStyle = 'rgba(220,170,255,.9)'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, y, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - k)); c.stroke(); }
  // łańcuchy arkanów
  for (const L of G.lancuchy11) { const y = L.gorny ? GROUND - 128 : GROUND - 2;
    if (L.opozn > 0) { const xe = L.dir > 0 ? G.arena[0] + 20 : G.arena[1] - 20, k = .5 + .5 * Math.sin(G.t * 16); c.fillStyle = `rgba(210,150,255,${.4 + .5 * k})`; c.beginPath(); c.moveTo(xe, y - 16); c.lineTo(xe + L.dir * 34, y - 8); c.lineTo(xe, y); c.fill(); c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.fillText(L.gorny ? 'NIE SKACZ' : 'SKACZ', xe + L.dir * 40, y - 30); continue; }
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, L.x, y - 14, 60, 'rgba(190,120,255,.35)'); c.restore(); rysujDoWys(c, KFX, 'lancuch', 0, L.x - 62, y, 32, 1, 1); rysujDoWys(c, KFX, 'lancuch', 0, L.x + 62, y, 32, 1, 1); }
  // wybuchy szczelin
  for (const s of G.szczeliny11) if (s.wyb > 0) { c.save(); c.globalCompositeOperation = 'lighter'; rysujDoWys(c, KFX, 'impuls', 0, s.x, GROUND + 6, 150 * (1 - Math.abs(s.wyb - .22) * 1.2), 1, Math.min(1, s.wyb * 4)); c.restore(); }
}

function startBoss() {
  // etap bez bossa (boss.przejscie): krótka rozmowa i przejście do następnego etapu misji
  if (M.boss.przejscie) { G.bossStart = true; G.p.akcja = null; G.arena = null; const Pz = M.boss.przejscie, ost = !(M.etapy && (M.etapIdx || 0) < M.etapy.length - 1), sk = M.scenaKoniec || {}, wygraj = () => { G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); }, dalej = ost ? () => (G.enemies = G.enemies.filter(e => !e.str6), M.platformy6 && (G.platformy = []), sk.sceny && sk.sceny.length ? scenyKolejno(Object.assign(sk.sceny.slice(), { poKoncu: wygraj }), 0) : wygraj()) : () => przejscie(() => zacznijEtap((M.etapIdx || 0) + 1), 1.2); if (Pz.dialog && Pz.dialog.length) scena(Pz.dialog, dalej); else dalej(); return; }
  if (M.boss.obrona) return startObrony();
  if (M.boss.oblezenie) return start7();
  if (M.boss.mur) return startMur();
  if (M.boss.turniej && !M.boss._wybrano) { M.boss._wybrano = 1; return wyborTurnieju(); }
  const B = BOSS(), bx = M.boss.x; G.bossStart = true; G.arena = [bx - W / 2 + 10, bx + W / 2 - 10];
  G.platformy = (M.boss.platformy || []).map(p => ({ x: bx + p.x, y: GROUND - (p.wysokosc || 115), w: p.szerokosc || 170, wyglad: p.wyglad || '' }));
  const nowyB = (id, x) => { const BB = bossDef(id); return { isBoss: 1, bid: id, def: { heavy: 1 }, x, y: GROUND, vx: 0, w: BB.szerokoscCiala || 70, h: wzrost(BB.postac, BB.skala, .95), face: -1, faza: 1, stan: 'intro', t: 0, t2: 0, act: null, flash: 0, inv: 0, gap: 1 + G.bossy.length * .8, last: '', hp: BB.zdrowie, max: BB.zdrowie, anim: {}, walk: 0, maBron: true, alpha: 1 }; };
  G.bossy = []; G.bossy.push(nowyB(M.boss.id, bx + 230)); if (M.boss.drugi && BOSSOWIE[M.boss.drugi]) G.bossy.push(nowyB(M.boss.drugi, bx + 360)); if (G.bossy.length > 1 && M.boss.zdrowieWParze) G.bossy.forEach(q => { q.hp = q.max = Math.round(q.max * M.boss.zdrowieWParze); }); G.boss = G.bossy[0]; checkpointBossa11();
  G.klatka = null; if (B.klatka && POSTACIE.klatka) { const K = B.klatka; G.klatka = { x: G.arena[1] - (K.odKrawedzi || 95), sc: K.skala || .24, otwarta: false, t: 0, okrzykT: K.pierwszyOkrzyk || 6, krzyk: 0, w: { x: G.arena[1] - (K.odKrawedzi || 95), stan: 'siedzi', walk: 0, face: -1, cel: null } }; }
  G.fale = []; G.dzialo = null; if (B.dzialo && POSTACIE.dzialo) { const DD = B.dzialo; G.dzialo = { x: G.arena[1] - (DD.odKrawedzi || 120), sc: DD.skala || .42, stan: 'stoi', t: 0, lontX: DD.lontX || 0, lontY: DD.lontY || 100 }; }
  G.obserwator = M.boss.obserwator && POSTACIE[M.boss.obserwator.postac] ? Object.assign({ t: 0 }, M.boss.obserwator) : null;
  G.kolos = null; if (B.kolos && POSTACIE.kolos) { const C = B.kolos; G.kolos = { C, x: G.arena[1] - (C.odKrawedzi || 70), sc: C.skala || 1, stan: 'stoi', t: 0, lanc: 0, falaT: (C.fala || {}).pierwsza || 4, strT: (C.strumien || {}).pierwszy || 9, alpha: 1 }; }
  if (B.kotwice) { (B.kotwice.pozycje || [.15, .38, .6]).forEach(f => { const x = G.arena[0] + f * (G.arena[1] - G.arena[0]); spawnEnemy(B.kotwice.wrog || 'kotwica', x, false); }); if (G.kolos) G.kolos.lanc = (B.kotwice.pozycje || [1, 1, 1]).length; G.bossy[0].bariera = true; }
  tytul(G.bossy.length > 1 ? G.bossy.map(q => bossDef(q.bid).nazwa).join(' i ') : B.nazwa, G.bossy.length > 1 ? (M.boss.podtytulPary || '') : B.tytul || '', 3); mow(M.boss.dialogStart, .5); graj(B.dzwieki && B.dzwieki.ryk, 'roar'); shake(8);
  if (M.muzykaBoss && window.DZW) window.DZW.muzyka(M.muzykaBoss);
}
function bossFaza(b) { return zBossem(b, () => bossFaza0(b)); }
function bossFaza0(b) {
  const B = BOSS(), r = b.hp / b.max; let np = b.faza;
  B.fazy.forEach((f, i) => { if (r <= f.od && i + 1 > np) np = i + 1; });
  if (np > b.faza && b.hp > 0) { b.faza = np; const F = fazaBossa(b);
    if (B.sztandar) { G.enemies.forEach(k => { if (!k.dead && (k.def.spec || {}).sztandar) k.dead = true; }); b.sztandar = null; G.lezace.push({ klatka: 'sztandar_sciety', x: b.x + b.face * 70, szer: 210, face: b.face }); text(b.x, b.y - b.h - 70, 'Sztandar pęka!', '#e8c8ff', 20); } b.inv = 1.3; G.enemies.forEach(k => { if (!k.dead && (k.def.spec || {}).krysztal) { k.dead = true; burst(k.x, k.y - k.h / 2, 30, '#ffb347', 320, .7, 4); } }); b.oslabiony = 0; b.act = null; b.gap = 1; b.poza = null; b.maBron = true; G.projs = G.projs.filter(q => q.kind !== 'tasak');
    if (F.podpalaDzialo && G.dzialo && G.dzialo.stan === 'stoi') { b.act = { n: 'lont', t: 0 }; b.inv = 9; }
    if (F.animacja) { b.act = { n: 'przemiana', t: 0, klatki: F.animacja, czas: F.czasAnimacji || 1.6 }; G.promien = null; }
    mow((M.boss.dialogFazy || {})[np]); tytul('FAZA ' + ['I', 'II', 'III', 'IV', 'V'][np - 1], F.nazwa || B.nazwa, 1.8); graj(B.dzwieki && B.dzwieki.ryk, 'roar'); shake(14);
    G.fx.push({ k: 'flash', t: 0, d: .4, col: '255,80,60' }); burst(b.x, b.y - 80, 40, F.poswiata || '#ffd34a', 340, 1, 4, 0); faza11(b, F); faza12(b, F); }
}
function bossPokonany(b) {
  const zywi = (G.bossy || []).filter(q => q !== b && q.stan !== 'pokonany');
  if (!zywi.length && M.boss.potem) { const B = BOSS(); b.stan = 'pokonany'; b.t = 0; b.act = null; b.vx = 0; b.sztandar = null; G.projs = []; G.enemies.forEach(e => { if (!e.dead) { e.dead = true; burst(e.x, e.y - e.h / 2, 10, '#aaa', 200, .6, 3); } }); G.pieczecie = []; G.sieci = [];
    G.slowmo = .8; shake(12); graj(B.dzwieki && B.dzwieki.smierc, 'boom'); odblokuj(b.bid || M.boss.id); dajPD(B.doswiadczenie != null ? B.doswiadczenie : 150, b.x, b.y - b.h); G.p.akcja = null; tytul(B.nazwa + ' pada', '', 1.4);
    setTimeout(() => { if (!G || G.stan === 'smierc') return; graj(DZWIEKI_OGOLNE.startFazy, 'roar'); shake(16); G.fx.push({ k: 'flash', t: 0, d: .4, col: '255,200,120' }); text(b.x, b.y - b.h - 40, 'Róg!', '#ffd34a', 22); mow(M.boss.dialogRog); }, 900);
    setTimeout(() => { if (!G || G.stan === 'smierc' || G.obr) return; startObronyPotem(); }, 2700); return; }
  if (zywi.length) { const B = BOSS(); b.stan = 'pokonany'; b.cichy = 1; b.t = 0; b.act = null; b.vx = 0; b.inv = 99; shake(10); graj(B.dzwieki && B.dzwieki.smierc, 'boom'); dajPD(B.doswiadczenie != null ? B.doswiadczenie : 150, b.x, b.y - b.h); tytul(B.nazwa + ' pokonany', 'Jeszcze jeden!', 1.6); odblokuj(b.bid); return; }
  const B = BOSS(); b.stan = 'pokonany'; G.obserwator = null; b.t = 0; b.act = null; b.vx = 0; b.maBron = true; G.projs = []; G.enemies.forEach(e => { if (!e.dead) { e.dead = true; burst(e.x, e.y - e.h / 2, 10, '#aaa', 200, .6, 3); } });
  G.slowmo = 1.2; shake(16); graj(B.dzwieki && B.dzwieki.smierc, 'boom'); odblokuj(b.bid || M.boss.id); dajPD(B.doswiadczenie != null ? B.doswiadczenie : 150, b.x, b.y - b.h); G.p.akcja = null;
  if (M.boss.odwrot) { setTimeout(() => { if (G && G.stan !== 'smierc') startOdwrotRk(b); }, 1400); return; }
  setTimeout(() => { if (!G) return; scenaPoWalce(b.x); }, 1400);
}
// scena po wygranej walce (boss albo obrona): postacie z scenaKoniec, dialog, potem kolejne sceny i panel wygranej
function scenaPoWalce(xPatrz) { const BW = BOSS() || {};   // misja z samą obroną nie ma bossa
  const sc = M.scenaKoniec || {}; if (M.muzykaKoniec && window.DZW) window.DZW.muzyka(M.muzykaKoniec); if (BW.klatki11 && G.boss && G.arena) { const b = G.boss, sr = (G.arena[0] + G.arena[1]) / 2; b.x = sr + 170; b.face = -1; G.p.x = sr - 70; xPatrz = b.x; G.npc = G.npc.filter(n => !n.kleczy11); if (BW.klatki12) { let dx = -100; if (G.nad) { G.nad.x = G.p.x + dx; G.nad.face = 1; dx -= 95; } [G.tow, G.tow2].forEach(t => { if (t) { t.x = G.p.x + dx; t.face = 1; t.akcja = null; t.stan = 'stoi'; dx -= 95; } }); } } G.filary = []; G.glazy = []; G.promienGL = null; G.kamienieGL = []; G.ogienGL = []; G.szarzaGL = null; G.banki = []; G.przyplyw = null; G.kaluze = []; G.ognie = []; G.lawy = []; G.slupy = []; G.tornada = []; G.pioruny = []; G.wiatr = null; G.burza = null; G.smoly = []; G.rzuty9 = []; G.runy = []; G.klatkaR = null; G.enemies.forEach(e => { if ((e.def.spec || {}).odbicie || (e.def.spec || {}).kotwica) e.dead = true; });
    if (BW.klatkiMG) poWalce5();
    const stojacy = (sc.postacie || []).find(n => n.stoi && n.odKrawedzi != null); if (stojacy && G.arena) { G.p.x = Math.min(G.p.x, G.arena[1] - stojacy.odKrawedzi - 230); G.p.face = 1; }
    if (G.tow) { G.tow.akcja = null; G.tow.alpha = 1; G.tow.stan = 'stoi'; G.tow.x = G.p.x - G.p.face * 90; G.tow.face = G.p.face; }
    (sc.postacie || []).map(zamienPostac).filter(n => !(n.towarzysz && G.tow && G.tow.postac === n.postac)).forEach((n, i) => G.npc.push(n.stoi ? { postac: n.postac, klatka: n.anim, ukryty: !!n.ukryty, x: n.odKrawedzi != null && G.arena ? G.arena[1] - n.odKrawedzi : G.p.x + (n.x || 200), y: GROUND, face: n.patrzy || -1, anim: {}, walk: 0, vx: 0, sk: skalaBohSceny(n) } : { postac: n.postac, x: n.wchodzi ? G.arena[0] - 60 - i * 70 : G.p.x + (n.x || -150), y: GROUND, face: 1, anim: {}, walk: 0, vx: 0, cel: G.p.x - 150 - i * 90 }));
    G.przedmiot = sc.przedmiot ? { obraz: sc.przedmiot.obraz, skala: sc.przedmiot.skala || .12, on: 0, t: 0 } : null;
    if (sc.bezPlatform && G.platformy) { G.platformy.forEach(q => burst(q.x, q.y, 18, '#dfe8f0', 200, .6, 3)); G.platformy = []; }
    G.portal = sc.portal ? { x: sc.portal.odKrawedzi != null && G.arena ? G.arena[1] - sc.portal.odKrawedzi : G.p.x + (sc.portal.x || 200), t: 0, kolor: sc.portal.kolor } : null;
    G.p.face = Math.sign(xPatrz - G.p.x) || 1;
    const koniec = () => { if (M.etapy && (M.etapIdx || 0) < M.etapy.length - 1) { przejscie(() => zacznijEtap((M.etapIdx || 0) + 1), 1.2); return; } G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); };
    const dalej = sc.sceny && sc.sceny.length ? () => scenyKolejno(Object.assign(sc.sceny.slice(), { baza: G.p.x, poKoncu: koniec }), 0) : koniec;
    if (sc.dialog && sc.dialog.length) scena(sc.dialog, dalej); else dalej();
}
function strzalDziala() { const D = G.dzialo; if (!D) return; D.wystrzelil = 1; D.stan = 'strzal'; D.t = 0; const DZ = BOSS().dzialo || {}; graj(DZ.dzwiek, 'boom'); shake(26); G.fx.push({ k: 'flash', t: 0, d: .6, col: '255,230,190' });
  const mx = D.x - (DZ.wylotX || 120), my = GROUND - (DZ.wylotY || 150); burst(mx, my, 40, '#ff9a3a', 420, .7, 5, 100); for (let i = 0; i < 16; i++) G.parts.push({ x: mx + rnd(-30, 30), y: my + rnd(-30, 30), vx: rnd(-90, 20), vy: rnd(-70, -10), life: rnd(1.4, 2.6), max: 2.6, col: Math.random() < .5 ? '#3a3a3a' : '#5a5a5a', size: rnd(4, 8), grav: -30 });
  proj('e', 'kula', mx, my, -1500, -900, 0, { r: 8, g: 300, life: 3 }); }
/* ---------- obrona z sojusznikiem (zamiast bossa: boss.obrona w pliku misji) ---------- */
function startObrony() {
  const O = M.boss.obrona, bx = M.boss.x; G.bossStart = true; G.arena = [bx - W / 2 + 10, bx + W / 2 - 10]; G.platformy = [];
  G.obr = { t: 0, czas: O.czas || 90, spawnT: 1.5, koniec: false, mowil: {}, falaT: O.fala ? (O.fala.pierwsza || O.fala.co || 20) : 0 }; G.fale = [];
  G.oltarzT = 0; G.oltarzOn = !!O.oltarz;
  if (O.kaplan) { const ox = xOltarza(), e = spawnEnemy(O.kaplan.wrog || 'kaplan_oltarza', ox != null ? ox - (O.kaplan.przed || 95) : bx + 200, false); if (e) { e.in = true; e.face = 1; } }
  if (O.sojusznik && POSTACIE[O.sojusznik]) G.soj = { postac: O.sojusznik, x: bx + (O.sojusznikX || 80), dom: bx + (O.sojusznikX || 80), y: GROUND, face: 1, stan: 'stoi', t: 0, walk: 0, cd: 1, sk: POSTACIE[O.sojusznik].skala || .55 };
  tytul(O.tytul || 'Obrona', O.podtytul || 'Utrzymaj pozycję', 3); mow(O.dialog || M.boss.dialogStart, .5); graj(DZWIEKI_OGOLNE.startFazy, 'phase');
  if ((O.muzyka || M.muzykaBoss) && window.DZW) window.DZW.muzyka(O.muzyka || M.muzykaBoss);
}
function aktualizujObrone(dt) {
  const O = M.boss.obrona, R = G.obr, zyw = G.enemies.filter(e => !e.dead && !(e.def.spec || {}).nietykalny);
  // wrogowie trzymający dystans (np. kultysta) nie mogą uciec za krawędź areny, bo obrona czeka, aż wszyscy padną
  if (G.arena) for (const e of zyw) { if (e.x > G.arena[0] + 40 && e.x < G.arena[1] - 40) e.wObr = 1; else if (e.wObr) e.x = Math.max(G.arena[0] + 40, Math.min(e.x, G.arena[1] - 40)); }
  if (O.fala && !R.koniec) falaOltarza(O.fala, R, dt);
  if (G.soj) aktualizujSojusznika(G.soj, dt);
  if (R.koniec) { if (!zyw.length && !R.final) { R.final = 1; koniecObrony(); } return; }
  R.t += dt; for (const k in (O.dialogi || {})) if (R.t >= +k && !R.mowil[k]) { R.mowil[k] = 1; mow(O.dialogi[k]); }
  R.spawnT -= dt; const tempo = O.coKoniec ? lerp(O.co || 3.5, O.coKoniec, clamp(R.t / R.czas, 0, 1)) : (O.co || 3.5) * (1 - .35 * R.t / R.czas);
  if (R.spawnT <= 0 && zyw.length < limitObrony(O, R)) { R.spawnT = tempo; const pula = O.wrogowie || ['bandit'], n = R.t > R.czas * .5 ? 2 : 1;
    for (let i = 0; i < n; i++) { const typ = pula[Math.floor(Math.random() * pula.length)], ox = xOltarza();
      if (ox != null && Math.random() < (O.zOltarza || 0)) { const e = spawnEnemy(typ, ox + rnd(-150, -30), true); if (e) { e.in = true; e.vy = -380; e.state = 'stun'; e.t = 0; e.stun = .35; G.pekV.push({ x: e.x, R: 100, t: 0, d: .7, wyrwa: 1 }); burst(e.x, GROUND, 10, '#ffb347', 260, .6, 3, 500); shake(4); } continue; }
      const prawo = Math.random() < (O.zPrawej != null ? O.zPrawej : .75); spawnEnemy(typ, prawo ? G.arena[1] + 30 + i * 40 : G.arena[0] - 30 - i * 40, true); } }
  if (R.t >= R.czas && O.porwanie) { R.koniec = true; R.final = 1; startPorwania(); return; }
  if (R.t >= R.czas && O.bezDobijania) { R.koniec = true; R.final = 1; startRatunku(); return; }
  if (R.t >= R.czas) { R.koniec = true; tytul(O.koniecTytul || 'Barykada utrzymana', O.koniecPodtytul || 'Dobij ostatnich wrogów', 2.4); }
}
// x ołtarza (boss.obrona.oltarz) — stoi przy prawej krawędzi areny obrony
function xOltarza() { const O = M.boss && M.boss.obrona; return O && O.oltarz ? M.boss.x + W / 2 - 10 - (O.oltarz.odKrawedzi || 150) : null; }
// fala ołtarza: co jakiś czas ołtarz pulsuje i posyła po ziemi falę (przeskocz ją); słabsza, gdy przy ołtarzu nie ma żywiołaków
function falaOltarza(F, R, dt) { const ox = xOltarza(); if (ox == null) return; R.falaT -= dt;
  if (R.falaT < (F.ostrzezenie || 1.3) && !R.puls) { R.puls = 1; text(ox, GROUND - 260, 'Ołtarz pulsuje!', '#ffb347', 17); graj(F.dzwiekOstrzezenia, 'charge'); }
  if (R.falaT <= 0) { R.puls = 0; R.falaT = F.co || 20; const zyw = G.enemies.some(e => !e.dead && (F.wzmacniaja || ['zywiolak', 'odlamek']).includes(e.type) && Math.abs(e.x - ox) < (F.zasieg || 420)), dmg = zyw ? F.obrazenia || 26 : Math.round((F.obrazenia || 26) * (F.slabsza || .4));
    G.fale.push({ x: ox - 60, dir: -1, v: F.predkosc || 430, dmg, ogl: zyw ? F.ogluszenie || .8 : 0, t: 0, kolor: zyw ? '#ffb347' : '#9a8466', obrazV: 'falaz', skV: zyw ? 1 : .68 }); shake(zyw ? 10 : 4); graj(F.dzwiek, 'boom');
    G.fx.push({ k: 'ring', x: ox, y: GROUND - 4, r: 10, R: 160, t: 0, d: .5, col: '255,180,70', flat: 1 }); text(ox - 60, GROUND - 200, zyw ? 'Fala ołtarza — skacz!' : 'Słaba fala — brak żywiołaków', zyw ? '#ffcf70' : '#c9b89a', 16); } }
function rysujOltarz(c) { const O = M.boss && M.boss.obrona; if (!O || !O.oltarz) return; const x = xOltarza(), P = POSTACIE[O.oltarz.postac || 'oltarz']; if (!P || Math.abs(x - G.camX - W / 2) > W) return;
  const t = G.oltarzOn ? (G.oltarzT += 1 / 60) : 0, kl = !G.oltarzOn ? 'uspiony' : t < (O.oltarz.budzenie || 4) ? 'budzi' : 'aktywny', pul = .5 + .5 * Math.sin(G.t * 3);
  if (kl !== 'uspiony') glow(c, x, GROUND - 120, 240, `rgba(255,170,60,${(kl === 'aktywny' ? .3 : .15) + .1 * pul + (G.obr && G.obr.puls ? .25 : 0)})`);
  const puls = kl === 'aktywny' && G.obr && G.obr.puls, sk = O.oltarz.skala || P.skala || 1; rysujKlatke(c, O.oltarz.postac || 'oltarz', puls && P.klatki.puls ? 'puls' : kl, x, GROUND + 14, 1, sk);
  if (kl === 'aktywny') { const m = Math.min(1, (t - (O.oltarz.budzenie || 4)) / .8); obrS(c, EFV('slupz'), x, GROUND - 66 * sk, (puls ? 300 : 262) * m * (1 + .02 * Math.sin(G.t * 23)), { face: Math.floor(G.t * 9) % 2 ? 1 : -1, sx: puls ? 1.15 : .9, alfa: .8 + .15 * Math.sin(G.t * 17) }); } }   // słup światła z ołtarza (arkusz autora)
function koniecObrony() {
  const O = M.boss.obrona, p = G.p; G.p.akcja = null; [...new Set(O.wrogowie || [])].forEach(odblokuj); dajPD(O.doswiadczenie || 200, p.x, p.y - p.h); G.fale = [];
  const sc = M.scenaKoniec || {};
  if (!sc.film && !G.soj) { G.enemies.filter(e => !e.dead && (e.def.spec || {}).nietykalny).forEach(e => { e.dead = true; G.npc.push({ postac: e.def.rig, klatka: 'czar', x: e.x, y: GROUND, face: e.face, anim: {}, walk: 0, vx: 0, sk: e.def.sc }); });
    setTimeout(() => { if (!G) return; scenaPoWalce(xOltarza() != null ? xOltarza() : p.x + 200); }, 1200); return; }
  setTimeout(() => { if (!G) return; if (G.soj) { G.soj.stan = 'stoi'; G.soj.face = Math.sign(p.x - G.soj.x) || 1; } p.face = G.soj ? Math.sign(G.soj.x - p.x) || 1 : 1;
    const sc = M.scenaKoniec || {}; const dalej = () => sc.film ? startFilmu(sc.film) : (M.etapy && (M.etapIdx || 0) < M.etapy.length - 1) ? przejscie(() => zacznijEtap((M.etapIdx || 0) + 1), 1.2) : (G.stan = 'wygrana', graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'), pokazPanel('wygrana'));
    if (sc.dialog && sc.dialog.length) scena(sc.dialog, dalej); else dalej(); }, 1200);
}
// sojusznik walczy sam: podchodzi do najbliższego wroga i tnie; jest nieśmiertelny (wrogowie celują w bohatera)
function aktualizujSojusznika(s, dt) {
  const O = (M.boss && M.boss.obrona) || {}, P = POSTACIE[s.postac], ma = n => P.klatki[n]; s.t += dt; s.cd -= dt;
  if (s.stan === 'atak' || s.stan === 'pchniecie' || s.stan === 'tarcza') { const d = s.stan === 'tarcza' ? .55 : .7;
    if (!s.hit && s.t > d * .4) { s.hit = 1; const zs = s.stan === 'pchniecie' ? 120 : 95; G.enemies.forEach(e => { if (!e.dead && Math.abs(e.y - s.y) < 120 && (e.x - s.x) * s.face > -20 && Math.abs(e.x - s.x) < zs) trafWroga(e, (O.obrazeniaSojusznika || 22) * (s.stan === 'tarcza' ? .6 : 1), s.face, { kb: s.stan === 'tarcza' ? 380 : 220, stun: s.stan === 'tarcza' ? .5 : 0 }); }); }
    if (s.t > d) { s.stan = 'stoi'; s.t = 0; } return; }
  if (s.stan === 'trafiony') { if (s.t > .35) { s.stan = 'stoi'; s.t = 0; } return; }
  if (G.film) return;
  let cel = null, best = 1e9; for (const e of G.enemies) if (!e.dead && e.arena) { const d = Math.abs(e.x - s.x); if (d < best) { best = d; cel = e; } }
  const tx = cel ? cel.x - Math.sign(cel.x - s.x) * 70 : s.dom, dx = tx - s.x;
  if (cel) s.face = Math.sign(cel.x - s.x) || s.face;
  if (O.sojusznikStoi) { s.stan = 'stoi'; if (cel && best < 125 && s.cd <= 0) { s.face = Math.sign(cel.x - s.x) || s.face; s.stan = Math.random() < .5 ? 'pchniecie' : 'atak'; s.t = 0; s.hit = 0; s.cd = O.odnowienieSojusznika || 1.2; graj(DZWIEKI_OGOLNE.zamach || null, 'swing'); } if (G.arena) s.x = clamp(s.x, G.arena[0] + 30, G.arena[1] - 30); return; }
  if (Math.abs(dx) > 12 && !(cel && best < 85)) { s.x += Math.sign(dx) * 150 * dt; s.walk += dt * 150 / 34; s.stan = 'chod'; if (!cel) s.face = Math.sign(dx); }
  else { s.stan = 'stoi'; if (cel && best < 110 && s.cd <= 0) { const r = Math.random(); s.stan = r < .2 ? 'tarcza' : r < .45 ? 'pchniecie' : 'atak'; s.t = 0; s.hit = 0; s.cd = O.odnowienieSojusznika || 1.2; graj(DZWIEKI_OGOLNE.zamach || null, 'swing'); } }
  if (G.arena) s.x = clamp(s.x, G.arena[0] + 30, G.arena[1] - 30);
}
function rysujSojusznika(c, s) {
  const P = POSTACIE[s.postac], ile = n => [].concat(P.klatki[n] || []).length; let n = s.stan, i = 0;
  if (n === 'stoi') i = Math.floor(G.t * 2); else if (n === 'chod') i = Math.floor(s.walk * 1.2);
  else if (n === 'atak') i = s.t < .25 ? 0 : s.t < .45 ? 1 : 2; else if (n === 'pchniecie' || n === 'tarcza') i = s.t < .25 ? 0 : 1;
  else if (n === 'okrzyk') i = Math.floor(s.t * 3) % 2; else if (n === 'smierc') i = s.t < .5 ? 0 : s.t < .8 ? 1 : 2; else if (n === 'kleczy') { n = 'smierc'; i = 0; }
  if (!P.klatki[n]) n = 'stoi'; i = Math.min(i, ile(n) - 1);
  c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(s.x, GROUND + 3, 34, 7, 0, 0, 7); c.fill(); rysujKlatke(c, s.postac, n, s.x, s.y, s.face, s.sk, { i: Math.max(0, i) });
  if (s.flash > 0) { s.flash -= 1 / 60; }
}
// scena po obronie: bohater odchodzi, sojusznik zostaje i walczy do końca
function startFilmu(F) {
  const s = G.soj, p = G.p; G.stan = 'film'; G.enemies = []; G.projs = []; G.dq = []; G.dlg = null; G.arena = null;
  G.film = { t: 0, kamX: clamp((s ? s.x : p.x) - W / 2 + 60, 0, M.boss.x - W / 2 + 10), F, wrogowie: [], zrobione: {} }; p.akcja = null;
}
function aktualizujFilm(dt) {
  const R = G.film, F = R.F || {}, s = G.soj, p = G.p; R.t += dt; const t = R.t, raz = (k, fn) => { if (t >= k && !R.zrobione[k]) { R.zrobione[k] = 1; fn(); } };
  // bohater odchodzi w lewo
  if (p.x > R.kamX - 120) { p.vx = -210; p.face = -1; p.x += p.vx * dt; } else p.vx = 0; animujRedana(p, dt, G.t);
  const wrog = (typ, x, celX) => { const e = spawnEnemy(typ, x, false); const ee = G.enemies[G.enemies.length - 1]; ee.filmCel = celX; ee.film = 1; return ee; };
  if (s) {
    // n najbliższych wrogów uderza w sojusznika (lekko po kolei)
    const atakuje = n => { const ws = G.enemies.filter(e => !e.dead).sort((a, b) => Math.abs(a.x - s.x) - Math.abs(b.x - s.x)).slice(0, n); ws.forEach((e, k) => { e.filmAtak = .55 + k * .09; if (k < 2) graj(e.def.snd.atak, 'swing'); }); };
    const rana = (sila) => { burst(s.x + rnd(-15, 15), s.y - 70, 10 + sila * 6, '#c33', 200 + sila * 30, .6, 3); shake(4 + sila * 3); graj(DZWIEKI_OGOLNE.obrazenia || null, 'hit'); s.flash = .15; };
    raz(11.0, () => { G.enemies.filter(e => !e.dead && e.film).forEach(e => { const st = Math.sign(e.x - s.x) || 1, k = G.enemies.filter(q => !q.dead && q.film && Math.sign(q.x - s.x) === st && Math.abs(q.x - s.x) < Math.abs(e.x - s.x)).length; e.filmCel = s.x + st * (62 + k * 30); }); });
    raz(5.9, () => atakuje(2)); raz(8.0, () => atakuje(3)); raz(9.3, () => atakuje(3)); raz(10.0, () => atakuje(2)); raz(11.9, () => atakuje(10)); raz(12.5, () => atakuje(6));
    raz(1.8, () => { s.face = 1; const lista = F.wrogowie || ['bandit', 'zbir', 'nozownik', 'bandit', 'prochownik', 'zbir', 'bandit', 'nozownik', 'zbir', 'bandit'];
      lista.forEach((ty, i) => { const zl = i % 2 === 1, rz = Math.floor(i / 2); wrog(ty, zl ? R.kamX - 60 - rz * 50 : R.kamX + W + 60 + rz * 50, zl ? s.x - 80 - rz * 48 : s.x + 80 + rz * 48); }); });
    raz(3.2, () => { s.stan = 'atak'; s.t = 0; s.hit = 0; });
    raz(4.4, () => { s.stan = 'pchniecie'; s.t = 0; s.hit = 0; });
    raz(5.6, () => { s.face = -1; s.stan = 'tarcza'; s.t = 0; s.hit = 0; });
    raz(6.5, () => { s.face = 1; s.stan = 'trafiony'; s.t = 0; rana(1); }); raz(6.7, () => rana(1));
    raz(7.4, () => { s.stan = 'atak'; s.t = 0; s.hit = 0; });
    raz(8.6, () => { s.stan = 'trafiony'; s.t = 0; rana(2); }); raz(8.75, () => rana(1)); raz(8.9, () => rana(2)); raz(9.9, () => rana(1)); raz(10.3, () => rana(1));
    raz(9.0, () => { s.stan = 'kleczy'; s.t = 0; });
    raz(10.6, () => { s.stan = 'okrzyk'; s.t = 0; tytul(F.okrzyk || 'Za chwałę Valdoru!', '', 2.6); shake(10); graj(F.dzwiekOkrzyku || null, 'roar'); });
    raz(12.5, () => { s.stan = 'trafiony'; s.t = 0; rana(3); }); raz(12.62, () => rana(2)); raz(12.74, () => rana(3)); raz(12.86, () => rana(2)); raz(12.98, () => rana(3)); raz(13.2, () => rana(2));
    raz(13.3, () => { s.stan = 'smierc'; s.t = 0; });
    if (s.stan === 'atak' || s.stan === 'pchniecie' || s.stan === 'tarcza' || s.stan === 'trafiony') aktualizujSojusznika(s, dt); else s.t += dt;
  }
  for (const e of G.enemies) if (!e.dead) { if (e.filmAtak > 0) { e.filmAtak -= dt; e.vx = 0; e.face = Math.sign(s.x - e.x) || 1; const nowy = e.filmAtak > .25 ? 'wind' : 'strike'; if (e.state !== nowy) { e.state = nowy; e.t = 0; } else e.t += dt; }
    else if (e.film && e.state !== 'stun') { const d = e.filmCel - e.x; e.vx = Math.abs(d) > 6 && t < 12.6 ? Math.sign(d) * 130 : 0; e.x += e.vx * dt; e.walk += dt * Math.abs(e.vx) / 30; e.face = s ? Math.sign(s.x - e.x) || 1 : 1; e.state = 'move'; }
    else if (e.state === 'stun') { e.t += dt; e.vx *= Math.pow(.02, dt); e.x += e.vx * dt; if (e.t > .4) e.state = 'move'; }
    if (e.hp <= 0) e.dead = true; }
  G.enemies = G.enemies.filter(e => !e.dead);
  R.ciemno = clamp((t - 14) / 2.2, 0, 1);
  raz(17, () => { G.stan = 'wygrana'; graj(DZWIEKI_OGOLNE.zwyciestwo, 'win'); pokazPanel('wygrana'); });
}
const AI = {
  // Generał Koraga — I faza: wbija sztandar i stoi przy nim (róg wzywa posiłki); bez sztandaru tnie drzewcem i po chwili wbija go znowu
  pickG(b, p) { const A = BOSS().ataki, adx = Math.abs(p.x - b.x);
    if (b.sztandar) { const zyw = G.enemies.filter(e => !e.dead && !(e.def.spec || {}).sztandar).length; if (zyw < ((A.rogG || {}).limit || 3) && b.last !== 'rogG' && Math.random() < .5) return 'rogG'; return 'czuwa'; }
    if (!b.pierwszyWbity || b.niesieT > ((BOSS().sztandar || {}).ponownie || 6)) { b.pierwszyWbity = 1; return 'wbij'; }
    return adx < 170 ? 'cios' : 'podejscie'; },
  wbij(b, a, dt, p, A) { const z = A.zamach || .7; b.vx = 0; if (!a.done) b.face = Math.sign(p.x - b.x) || b.face || 1; if (!a.done && a.t >= z) { a.done = 1; const SZ = BOSS().sztandar || {}, e = spawnEnemy(SZ.wrog || 'sztandar', b.x + b.face * (SZ.przesuniecie || 40), false); if (e) { e.in = true; e.face = b.face; e.wlasciciel = b; b.sztandar = e; }
      b.niesieT = 0; shake(8); burst(b.x + b.face * 40, GROUND, 24, '#8a7258', 260, .5, 4, 500); G.fx.push({ k: 'ring', x: b.x + b.face * 40, y: GROUND - 4, r: 10, R: 300, t: 0, d: .6, col: '200,140,255', flat: 1 }); text(b.x, b.y - b.h - 70, 'Sztandar Koraga!', '#d6a8ff', 18); graj(A.dzwiek, 'boom'); }
    return a.t > z + .35; },
  czuwa(b, a, dt, p, A) { b.vx = 0; return a.t > (A.czas || 1.4); },
  rogG(b, a, dt, p, A) { const z = A.zamach || .6; b.vx = 0; if (!a.done && a.t >= z) { a.done = 1; graj(A.dzwiek, 'roar'); shake(6); text(b.x, b.y - b.h - 70, 'Róg Generała!', '#ffd34a', 17); const pula = A.wrogowie || ['bandit'], zyw = G.enemies.filter(e => !e.dead && !(e.def.spec || {}).sztandar).length;
      for (let i = 0; i < (A.ile || 2) && zyw + i < (A.limit || 3); i++) { const e = spawnEnemy(pula[Math.floor(Math.random() * pula.length)], i % 2 ? G.arena[0] - 30 : G.arena[1] + 30, true); if (e) e.przywolany = 1; } }
    return a.t > z + .7; },
  cios(b, a, dt, p, A) { const z = A.zamach || .5; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.done) { a.done = 1; graj(A.dzwiek || DZWIEKI_OGOLNE.zamach, 'swing'); const zs = A.zasieg || 150, hb = { x: b.face > 0 ? b.x : b.x - zs, y: b.y - b.h, w: zs, h: b.h }; if (rectHit(hb, box(p))) ranRedan(A.obrazenia || 30, b.x); burst(b.x + b.face * zs * .7, b.y - b.h * .6, 10, '#d6a8ff', 200, .3, 3); }
    return a.t > z + .45; },
  wyrywa(b, a, dt, p, A) { b.vx = 0; if (!a.txt) { a.txt = 1; text(b.x, b.y - b.h - 56, 'Odsłonięty!', '#ffd34a', 20); } if (Math.random() < dt * 14) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(20, b.h), vx: 0, vy: -40, life: .6, max: .6, col: '#ffd34a', size: 3, grav: 0 }); return a.t > (A.czas || 2.2); },
  pick(b, p) { if (BOSS().klatkiUM) return pickUM(b, p); if (BOSS().klatkiGL) return pickGL(b, p); if (BOSS().klatkiMG) return pick5(b, p); if (BOSS().klatki12) return pick12(b, p); if (BOSS().klatki11) return pick11(b, p); if (BOSS().sztandar && b.faza === 1) return AI.pickG(b, p); const F = fazaBossa(b), adx = Math.abs(p.x - b.x), o = []; let wymus = null;
    F.ataki.forEach(a => { if (!AI[a]) return; if (a === 'ciecie') { if (adx < 210) o.push(a, a); } else if (a === 'ogon') { if (adx < 240) o.push(a, a); } else if (a === 'przywolanie') { if (G.enemies.filter(e => !e.dead && !(e.def.spec || {}).krysztal).length < 2) o.push(a); } else if (a === 'krysztaly') { if (!G.enemies.some(e => !e.dead && (e.def.spec || {}).krysztal) && G.t - (b.krysztalyZbite == null ? -99 : b.krysztalyZbite) > ((BOSS().ataki.krysztaly || {}).odnowienie || 12)) wymus = a; } else if (a === 'stalaktyty') { if (!(G.stalaktyty || []).length) o.push(a, a); }
      else if (a === 'filary') { const ile = (G.filary || []).filter(f => !f.peka).length; if (ile === 0 && !b.pierwszeFilary) { b.pierwszeFilary = 1; wymus = a; } else if (ile < ((BOSS().ataki.filary || {}).maks || 3)) o.push(a, ile < 2 ? a : 'podejscie'); }
      else if (a === 'taran') { if ((G.filary || []).some(f => !f.peka)) o.push(a, a, a); else o.push(a); }
      else if (a === 'glaz') { if (!(G.glazy || []).length) o.push(a, a); }
      else if (a === 'przyplyw') { if (!G.przyplyw) o.push(a, a); }
      else if (a === 'odbicia') { if (!G.enemies.some(e => !e.dead && (e.def.spec || {}).odbicie)) o.push(a); }
      else if (a === 'banki') { if ((G.banki || []).length < 3) o.push(a); }
      else if (a === 'slupy') { o.push(a, a); } else if (a === 'kule') { o.push(a); }
      else if (a === 'lawa') { if ((G.lawy || []).filter(L => L.t < L.war + L.czas - 1.5).length < ((BOSS().ataki.lawa || {}).maks || 2)) { if (!b.pierwszaLawa) { b.pierwszaLawa = 1; wymus = a; } else o.push(a, a); } }
      else if (a === 'pikowanie') { o.push(a, a, a); }
      else if (a === 'wiatr') { if (!G.wiatr) o.push(a, a); } else if (a === 'tornada') { if (!(G.tornada || []).length) o.push(a); } else if (a === 'pioruny') { o.push(a, a); }
      else if (a === 'burza') { if (!G.burza) { if (!b.pierwszaBurza) { b.pierwszaBurza = 1; wymus = a; } else o.push(a); } }
      else if (a === 'salwa') { o.push(a, a); } else if (a === 'runa') { o.push(a, a); } else if (a === 'odskok') { if (Math.abs(p.x - b.x) < 220) o.push(a, a, a); }
      else if (a === 'klatka') { if (!G.klatkaR) { if (!b.pierwszaKlatka) { b.pierwszaKlatka = 1; wymus = a; } else o.push(a); } }
      else if (a === 'wir') { o.push(a, a); } else if (a === 'uderzenie') { o.push(a); } else if (a === 'bomby') { o.push(a, a); } else if (a === 'skok') { o.push(a, a); } else if (a === 'tarcza') { if (adx < 260) o.push(a, a); } else if (a === 'korzenie') { o.push(a, a); } else if (a === 'duchy') { if (!(G.duchy || []).length) o.push(a); } else if (a === 'uscisk') { if (b.hp < b.max * .9) o.push(a); } else if (a === 'mgla') { if ((G.mgly || []).length < 3) o.push(a); } else if (a === 'fala') { if (adx > 160) o.push(a); } else o.push(a); });
    if (wymus) return wymus; if (!o.length) o.push('podejscie'); let a; let n = 0; do a = o[Math.floor(Math.random() * o.length)]; while (a === b.last && a !== 'ciecie' && o.length > 1 && n++ < 8); return a; },
  // tarcza: zamach, krótki doskok i uderzenie tarczą — ogłusza
  tarcza(b, a, dt, p, A) { const z = A.zamach || .45; if (a.t < z) { b.vx = 0; b.poza = 'zamach'; b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.go) { a.go = 1; b.vx = b.face * (A.doskok || 520); graj(A.dzwiek, 'shield'); } b.poza = 'tarcza'; b.vx *= Math.pow(.02, dt);
    if (!a.hit && rectHit({ x: b.face > 0 ? b.x : b.x - (A.zasieg || 130), y: b.y - 150, w: A.zasieg || 130, h: 150 }, box(p))) { a.hit = 1; if (ranRedan(A.obrazenia || 22, b.x)) { ogluszRedana(A.ogluszenie || 1); shake(8); } }
    return a.t > z + .55; },
  // pazury: rzut wachlarzem pazurów-ostrzy (pociski)
  pazury(b, a, dt, p, A) { const z = A.zamach || .5; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; return false; } b.poza = 'pazury';
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'rzut'); const n = A.ile || 3, v = A.predkosc || 620; for (let i = 0; i < n; i++) { const ang = (i - (n - 1) / 2) * (A.rozrzut || .16); proj('e', 'pazur', b.x + b.face * 60, GROUND - 70, b.face * v * Math.cos(ang), v * Math.sin(ang), A.obrazenia || 14, { r: 16, life: 1.6, kolor: A.kolor || '#7dffb0' }); } }
    return a.t > z + .45; },
  // promien: ładuje kryształ, potem nisko przy ziemi strzela promieniem przez całą arenę — trzeba przeskoczyć
  promien(b, a, dt, p, A) { const z = A.zamach || .9, cz = A.czas || .55; b.vx = 0; if (a.t < z) { if (a.t < z * .5) b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; if (Math.random() < .6) G.parts.push({ x: b.x + b.face * 60 + rnd(-20, 20), y: GROUND - 60 + rnd(-20, 20), vx: rnd(-30, 30), vy: rnd(-40, 0), life: .4, max: .4, col: '#ffcf6a', size: 3, grav: 0 }); { const x0 = b.x + b.face * 70; G.promOstrz = { x0, x1: G.arena ? (b.face > 0 ? G.arena[1] : G.arena[0]) : x0 + b.face * 900, y: GROUND - (A.wysokosc || 40), k: a.t / z, t: G.t }; } return false; }
    b.poza = 'promien'; if (!a.go) { a.go = 1; graj(A.dzwiek, 'boom'); shake(8); a.hit = 0; }
    const y0 = GROUND - (A.wysokosc || 40), x0 = b.x + b.face * 70, x1 = G.arena ? (b.face > 0 ? G.arena[1] : G.arena[0]) : x0 + b.face * 900; G.promien = { x0, x1, y: y0, t: a.t - z, d: cz };
    if (!a.hit && (p.x - x0) * b.face > -20 && Math.abs(p.y - (GROUND)) < 70 && p.y > y0 - 30 && !p.dead) { a.hit = 1; ranRedan(A.obrazenia || 26, b.x, { nieblok: 1 }); }
    if (a.t > z + cz) { G.promien = null; return true; } return false; },
  // przemiana przy zmianie fazy (pole animacja w fazie bossa)
  przemiana(b, a, dt, p, A) { b.vx = 0; b.inv = Math.max(b.inv, .3); if (!a.fx && a.t > .5) { a.fx = 1; shake(12); burst(b.x, b.y - 60, 40, '#bfa77a', 360, .8, 5, 200); } return a.t > (a.czas || 1.6); },
  podejscie(b, a, dt, p) { b.face = Math.sign(p.x - b.x) || 1; b.vx = b.face * BOSS().szybkosc * b.przysp; return a.t > rnd(.6, 1) || Math.abs(p.x - b.x) < 150; },
  ciecie(b, a, dt, p, A) { const z = A.zamach || .5; b.vx = 0; if (a.t < z) b.face = Math.sign(p.x - b.x) || 1; b.poza = a.t < z ? 'zamach' : 'ciecie'; b.k = clamp((a.t - z) / .25, 0, 1);
    if (!a.done && a.t >= z + .05) { a.done = 1; const zs = A.zasieg || 180, hb = { x: b.face > 0 ? b.x : b.x - zs, y: b.y - 170, w: zs, h: 170 }; if (rectHit(hb, box(p))) ranRedan(A.obrazenia || 20, b.x); graj(A.dzwiek, 'swing'); shake(4); } return a.t > z + .5; },
  rzut(b, a, dt, p, A) { const z = A.zamach || .6; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'rzut'; }
    if (!a.done && a.t >= z) { a.done = 1; b.maBron = false; b.poza = 'puste'; graj(A.dzwiek, 'rzut'); const cel = b.face > 0 ? G.arena[1] - 20 : G.arena[0] + 20; proj('e', 'tasak', b.x + b.face * 50, GROUND - 58, b.face * (A.predkosc || 700), 0, A.obrazenia || 20, { r: 26, life: 9, wlasciciel: b, cel, A }); }
    if (a.done && b.maBron) { b.poza = null; return true; } return a.t > 8; },
  tornado(b, a, dt, p, A) { const ost = A.ostrzezenie || .9, czas = A.czas || 2.6, R = A.promien || 135;
    if (a.t < ost) { b.vx = 0; b.poza = 'zamach'; if (!a.tel) { a.tel = 1; graj(BOSS().dzwieki && BOSS().dzwieki.ryk, 'roar'); } return false; }
    if (a.t < ost + czas) { b.poza = 'tornado'; b.face = Math.sign(p.x - b.x) || 1; b.vx = b.face * 125; a.tick = (a.tick || 0) - dt; if (Math.random() < .5) G.parts.push({ x: b.x + rnd(-80, 80), y: GROUND - rnd(0, 130), vx: rnd(-200, 200), vy: rnd(-120, 40), life: .5, max: .5, col: Math.random() < .5 ? (fazaBossa(b).poswiata || '#ff4a3a') : '#c9b8a0', size: 3, grav: 0 });
      if (a.tick <= 0) { a.tick = .35; graj(A.dzwiek, 'wiatr'); if (Math.abs(p.x - b.x) < R && p.y > GROUND - 100) ranRedan(A.obrazenia || 30, b.x, { nieblok: 1 }); } return false; }
    b.vx = 0; b.poza = 'zawrot'; return a.t > ost + czas + .8; },
  szarza(b, a, dt, p, A) { const z = A.zamach || .7; if (a.t < z) { b.vx = 0; b.poza = 'zamach'; b.face = Math.sign(p.x - b.x) || 1; b.x += Math.sin(a.t * 60); return false; }
    if (!a.go) { a.go = 1; b.vx = b.face * (A.predkosc || 760); graj(A.dzwiek, 'dash'); } b.poza = 'szarza'; b.vx *= Math.pow(.3, dt); if (!a.hit && rectHit(box(b), box(p))) { a.hit = 1; ranRedan(A.obrazenia || 24, b.x); } if (Math.abs(b.vx) < 60) { b.poza = null; return true; } return false; },
  // ogon: zamach, potem szeroki zamach ogonem — trafia z przodu i z tyłu
  ogon(b, a, dt, p, A) { const z = A.zamach || .55; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; return false; } b.poza = 'ogon';
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'swing'); shake(6); const zs = A.zasieg || 210; if (Math.abs(p.x - b.x) < zs && p.y > GROUND - 150) ranRedan(A.obrazenia || 26, b.x); burst(b.x - b.face * 60, GROUND - 40, 14, '#ddd', 260, .5, 3); } return a.t > z + .55; },
  // bomby: rzuca kilka bomb łukiem; leżą chwilę (lont) i wybuchają
  bomby(b, a, dt, p, A) { const z = A.zamach || .6; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'rzut'; return false; }
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'rzut'); const n = (A.ile || 1) + (b.faza > 1 ? (A.dodatkoweWFazie2 || 0) : 0), BP = POSTACIE[BOSS().postac];
      for (let i = 0; i < n; i++) rzucBombe(b.x + b.face * 40, b.y - b.h * .75, clamp(p.x + (i - (n - 1) / 2) * (A.rozrzut || 120) + rnd(-25, 25), G.arena[0] + 30, G.arena[1] - 30), A.obrazenia || 22, { lont: (A.lont || .9) + i * .12, promien: A.promien || 85, obraz: BP && BP.pocisk ? BP.folder + '/' + BP.pocisk : '', sc: BOSS().skala * .5 * ((BP && BP.skalaPocisku) || 1), predkosc: 520 + i * 40, dzwiek: A.dzwiekWybuchu }); }
    return a.t > z + .55; },
  // uderzenie w ziemię: fale uderzeniowe w obie strony — trzeba je przeskoczyć, inaczej ogłuszają
  uderzenie(b, a, dt, p, A) { const z = A.zamach || .8; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; return false; }
    if (!a.done) { a.done = 1; b.poza = 'uderzenie'; graj(A.dzwiek, 'boom'); shake(14); const sx = b.x + b.face * 60, nV = !['balkar', 'nadu', 'bestia_redana', 'prorok', 'awatar_ziemi'].includes(BOSS().postac); if (nV) burst(sx, GROUND, 30, '#bfb4a4', 340, .7, 5, 600); if (nV) G.fx.push({ k: 'ring', x: sx, y: GROUND - 4, r: 10, R: 160, t: 0, d: .4, col: '230,210,170', flat: 1 });
      G.fale = G.fale || []; [-1, 1].forEach(dir => G.fale.push({ x: sx, dir, v: A.predkoscFali || 520, dmg: A.obrazenia || 20, ogl: A.ogluszenie || 1.2, t: 0, obrazV: ['prorok', 'awatar_ziemi'].includes(BOSS().postac) ? 'falaz' : undefined, skV: BOSS().postac === 'prorok' ? .85 : 1.05 })); }
    return a.t > z + .7; },
  // scenka w połowie walki: ogłusza Redana, biegnie do działa i podpala lont
  lont(b, a, dt, p, A) { const D = G.dzialo; b.inv = 9;
    if (!a.etap) { a.etap = 'zamach'; a.t0 = 0; }
    if (a.etap === 'zamach') { b.vx = 0; b.poza = 'zamach'; if (a.t > .7) { a.etap = 'idz'; graj(A.dzwiek, 'boom'); shake(16); burst(b.x + b.face * 60, GROUND, 34, '#bfb4a4', 360, .8, 5, 600); G.fx.push({ k: 'ring', x: b.x, y: GROUND - 4, r: 10, R: 700, t: 0, d: .6, col: '230,210,170', flat: 1 }); ranRedan(A.obrazenia || 10, b.x, { nieblok: 1 }); ogluszRedana(A.ogluszenie || 2.6); } return false; }
    if (a.etap === 'idz') { const cel = D.x + ((BOSS().dzialo || {}).stoiX || 0) - 60; b.face = Math.sign(cel - b.x) || 1; b.vx = b.face * 300; b.poza = null; if (Math.abs(b.x - cel) < 14) { b.x = cel; b.vx = 0; b.face = 1; a.etap = 'pali'; a.t0 = a.t; } return false; }
    if (a.etap === 'pali') { b.vx = 0; b.poza = 'podpalenie'; b.face = 1; if (a.t - a.t0 > 1.3 && D.stan !== 'lont') { D.stan = 'lont'; D.t = 0; graj(A.dzwiekLontu, null); mow(M.boss.dialogLont); } if (a.t - a.t0 > 1.8) { b.inv = .3; return true; } return false; }
    return true; },
  // skok na ofiarę: przyczajenie (czerwony znak pod bohaterem), skok łukiem; trafienie = ogłuszenie + seria szybkich ciosów
  skok(b, a, dt, p, A) { const z = A.zamach || .75, lot = A.lot || .55;
    if (!a.etap) { a.etap = 'zamach'; a.cel = clamp(p.x, G.arena[0] + 60, G.arena[1] - 60); a.x0 = b.x; }
    if (a.etap === 'zamach') { b.vx = 0; b.face = Math.sign(a.cel - b.x) || 1; b.poza = 'zamach'; if (a.t < z * .7) a.cel = clamp(p.x, G.arena[0] + 60, G.arena[1] - 60); if (a.t >= z) { a.etap = 'lot'; a.t0 = a.t; graj(A.dzwiek, 'roar'); } return false; }
    if (a.etap === 'lot') { const k = clamp((a.t - a.t0) / lot, 0, 1); b.x = lerp(a.x0, a.cel, k); b.y = GROUND - Math.sin(k * Math.PI) * (A.wysokosc || 170); b.vx = 0;
      if (k >= 1) { b.y = GROUND; a.etap = 'ladowanie'; a.t0 = a.t; shake(10); burst(b.x, GROUND, 24, '#6a5a4a', 280, .6, 4, 500);
        if (Math.abs(p.x - b.x) < (A.zasieg || 95) && p.y > GROUND - 60 && !p.dead && ranRedan(A.obrazenia || 22, b.x, { nieblok: 1, noKb: 1 })) { a.etap = 'szal'; a.uderzenia = 0; ogluszRedana(A.ogluszenie || 1.6); } } return false; }
    if (a.etap === 'szal') { b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face; const co = A.coSzal || .26, n = Math.floor((a.t - a.t0) / co);
      if (n > a.uderzenia && a.uderzenia < (A.ciosy || 3)) { a.uderzenia++; p.iframes = 0; ranRedan(A.obrazeniaSzalu || 9, b.x, { nieblok: 1, noKb: a.uderzenia < (A.ciosy || 3) }); graj(A.dzwiekSzalu, 'hit'); burst(p.x, p.y - 60, 10, '#c22', 220, .4, 3); shake(5); if (p.ogl > 0) p.ogl = Math.max(p.ogl, .35); }
      return a.t - a.t0 > co * ((A.ciosy || 3) + 1); }
    if (a.etap === 'ladowanie') { b.vx = 0; if (a.t - a.t0 > (A.odpoczynek || .55)) { if (b.faza > 1 && !a.drugi && Math.random() < (A.podwojnyWFazie2 || 0)) { a.etap = 'zamach'; a.t = z * .55; a.drugi = 1; a.x0 = b.x; return false; } return true; } return false; }
    return true; },
  // pazur po ziemi: czerwona fala w przód — trzeba przeskoczyć
  fala(b, a, dt, p, A) { const z = A.zamach || .55; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; return false; }
    if (!a.done) { a.done = 1; if (ileKlatek(BOSS().postac, 'fala') > 1) b.poza = 'fala'; graj(A.dzwiek, 'swing'); shake(6); G.fale = G.fale || []; G.fale.push({ x: b.x + b.face * 60, dir: b.face, v: A.predkosc || 560, dmg: A.obrazenia || 20, ogl: 0, t: 0, kolor: A.kolor || '#e0201c', obrazV: ['vlad', 'bestia_matroxa', 'awatar_wiatru', 'wiazacz'].includes(BOSS().postac) ? 'falak' : null }); }
    return a.t > z + .5; },
  // skok w cień: znika w czarnej mgle i wyskakuje za plecami bohatera
  cien(b, a, dt, p, A) { const zn = .45, ukr = A.ukrycie || .55, at = A.zamach || .32;
    if (!a.etap) { a.etap = 'znika'; b.inv = 9; }
    if (a.etap === 'znika') { b.vx = 0; b.poza = 'mgla'; b.alpha = clamp(1 - a.t / zn, 0, 1); if (!STYL_V[BOSS().postac] && !['vlad', 'bestia_matroxa', 'awatar_wiatru', 'wiazacz'].includes(BOSS().postac) && Math.random() < .8) G.parts.push({ x: b.x + rnd(-50, 50), y: b.y - rnd(0, b.h), vx: rnd(-40, 40), vy: rnd(-60, -10), life: .8, max: .8, col: Math.random() < .5 ? (A.kolor || '#0b0b10') : (A.kolor2 || '#3a0a14'), size: rnd(4, 9), grav: 0 }); if (a.t >= zn) { a.etap = 'ukryty'; a.t0 = a.t; } return false; }
    if (a.etap === 'ukryty') { b.alpha = 0; if (a.t - a.t0 >= ukr) { const strona = -(p.face || 1); b.x = clamp(p.x + strona * 85, G.arena[0] + 50, G.arena[1] - 50); b.face = Math.sign(p.x - b.x) || 1; a.etap = 'atak'; a.t0 = a.t; graj(A.dzwiek, 'swing'); if (!STYL_V[BOSS().postac] && !['vlad', 'bestia_matroxa', 'awatar_wiatru', 'wiazacz'].includes(BOSS().postac)) for (let i = 0; i < 20; i++) G.parts.push({ x: b.x + rnd(-40, 40), y: b.y - rnd(0, b.h), vx: rnd(-90, 90), vy: rnd(-90, 10), life: .6, max: .6, col: A.kolor || '#0b0b10', size: rnd(4, 9), grav: 0 }); } return false; }
    if (a.etap === 'atak') { b.alpha = Math.min(1, (a.t - a.t0) / .15); b.poza = (a.t - a.t0) < at ? 'zamach' : 'ciecie'; b.k = clamp((a.t - a.t0 - at) / .2, 0, 1);
      if (!a.done && a.t - a.t0 >= at) { a.done = 1; b.inv = 0; const zs = A.zasieg || 160, hb = { x: b.face > 0 ? b.x : b.x - zs, y: b.y - 170, w: zs, h: 170 }; if (rectHit(hb, box(p))) ranRedan(A.obrazenia || 26, b.x); shake(5); }
      if (a.t - a.t0 > at + .45) { b.alpha = 1; b.inv = 0; return true; } return false; }
    return true; },
  // kryształy osłony: prorok wznosi z ziemi bursztynowe kryształy — dopóki stoją, boss prawie nie odnosi obrażeń
  krysztaly(b, a, dt, p, A) { b.vx = 0; b.poza = 'czar'; if (!a.done && a.t > (A.zamach || .8)) { a.done = 1; graj(A.dzwiek, 'boom'); shake(8);
      const n = A.ile || 2; for (let i = 0; i < n; i++) { const x = clamp(b.x + (i % 2 ? 1 : -1) * (A.odleglosc || 190) * (1 + Math.floor(i / 2) * .6), G.arena[0] + 60, G.arena[1] - 60), k = spawnEnemy(A.wrog || 'krysztal', x, false); if (k) { k.in = true; burst(x, GROUND, 24, '#ffb347', 280, .7, 4, 400); } } }
    return a.t > (A.zamach || .8) + .5; },
  // stalaktyty: spadają ze stropu kopalni — cień na ziemi ostrzega, gdzie uderzą
  stalaktyty(b, a, dt, p, A) { const z = A.zamach || .7; b.vx = 0; b.poza = 'czar'; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    const n = (A.ile || 4) + (b.faza > 2 ? (A.dodatkoweWFazie3 || 0) : 0), co = A.co || .22;
    if (a.k == null) { a.k = 0; graj(A.dzwiek, 'boom'); shake(6); }
    while (a.k < n && a.t - z >= a.k * co) { const x = a.k === 0 ? p.x : a.k % 3 === 1 ? p.x + (p.vx || 0) * .6 + rnd(-40, 40) : rnd(G.arena[0] + 40, G.arena[1] - 40); a.k++; G.stalaktyty = G.stalaktyty || []; G.stalaktyty.push({ x: clamp(x, G.arena[0] + 30, G.arena[1] - 30), t: 0, war: A.ostrzezenie || .9, dmg: A.obrazenia || 24, r: A.promien || 42, sk: rnd(.85, 1.2) }); }
    return a.t > z + n * co + .2; },
  // --- Awatar Ziemi ---
  // filary: wznosi kamienne filary na arenie; zwabiony w filar podczas taranu rozbija go i stoi ogłuszony
  filary(b, a, dt, p, A) { b.vx = 0; b.poza = 'filary'; const z = A.zamach || .9;
    if (!a.done && a.t > z) { a.done = 1; shake(8); graj(A.dzwiek, 'boom'); G.filary = (G.filary || []).filter(f => !f.peka); const maks = A.maks || 3, [L, R] = G.arena ? [G.arena[0] + 90, G.arena[1] - 90] : [b.x - 400, b.x + 400];
      for (let k = 0; k < 30 && G.filary.length < maks; k++) { const x = k < 10 ? lerp(Math.min(b.x, p.x), Math.max(b.x, p.x), rnd(.3, .7)) : rnd(L, R);
        if (x < L || x > R || Math.abs(x - b.x) < 170 || Math.abs(x - p.x) < 70 || G.filary.some(f => Math.abs(f.x - x) < 150)) continue; G.filary.push({ x, t: 0 }); if (G.pekV) G.pekV.push({ x, R: 100, t: 0, d: .8, wyrwa: 1 }); burst(x, GROUND, 8, '#8a7258', 260, .6, 4, 500); } }
    return a.t > z + .5; },
  // taran: przysiada i szarżuje; uderzenie w filar = ogłuszenie i pełne obrażenia, w krawędź = krótkie zatrzymanie
  taran(b, a, dt, p, A) { const z = A.zamach || .9; if (a.t < z) { b.vx = 0; b.poza = 'zamach'; b.face = Math.sign(p.x - b.x) || 1; if (!a.ost) { a.ost = 1; text(b.x, b.y - b.h - 20, 'Szarża!', '#ffcf70', 18); } return false; }
    if (!a.go) { a.go = 1; graj(A.dzwiek, 'charge'); } b.poza = 'szarza'; b.vx = b.face * (A.predkosc || 560); if (Math.random() < .5) burst(b.x - b.face * 40, GROUND - 6, 3, '#8a7258', 160, .4, 4, 500);
    if (!a.hit && Math.abs(p.x - b.x) < b.w * .5 + 30 && p.y > GROUND - 120 && !p.dead) { a.hit = 1; if (ranRedan(A.obrazenia || 34, b.x)) { p.vx = b.face * 420; p.vy = -380; } }
    const f = (G.filary || []).find(f => !f.peka && f.t > .4 && Math.abs(f.x - b.x) < 50 && Math.sign(f.x - b.x) === b.face);
    if (f) { f.peka = 1; f.pekaT = 0; b.vx = 0; b.oszolom = A.ogluszenie || 3.2; shake(16); burst(f.x, GROUND - 100, 40, '#8a7258', 360, .8, 5, 500); burst(f.x, GROUND - 100, 16, '#ffb347', 260, .5, 3); graj(A.dzwiekFilar, 'boom'); text(b.x, b.y - b.h - 26, 'Ogłuszony!', '#ffd34a', 20); return true; }
    const kr = G.arena ? (b.face > 0 ? b.x > G.arena[1] - 70 : b.x < G.arena[0] + 70) : a.t > z + 2;
    if (kr || a.t > z + (A.czas || 2.2)) { b.vx = 0; shake(6); b.gap = .8; return true; } return false; },
  // głaz: unosi głaz i rzuca — głaz toczy się po arenie (przeskocz go)
  glaz(b, a, dt, p, A) { const z = A.zamach || .9; b.vx = 0; b.face = a.t < z ? Math.sign(p.x - b.x) || 1 : b.face; b.poza = a.t < z ? 'podnosi' : 'rzut';
    if (!a.done && a.t > z) { a.done = 1; graj(A.dzwiek, 'throw'); G.glazy = G.glazy || []; G.glazy.push({ x: b.x + b.face * 60, y: b.y - b.h * .9, vy: -200, dir: b.face, v: A.predkosc || 330, dmg: A.obrazenia || 26, t: 0, rot: 0, odb: 0 }); }
    return a.t > z + .5; },
  // --- Wiązacz (Rozdział 9) ---
  // salwa: seria arkanicznych pocisków w bohatera
  salwa(b, a, dt, p, A) { const z = A.zamach || .5; b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; if (a.t < z) return false; const n = A.ile || 3, co = A.co || .16; a.k = a.k || 0;
    while (a.k < n && a.t - z >= a.k * co) { a.k++; const sx = b.x + b.face * 50, sy = b.y - b.h * .62, ang = Math.atan2(p.y - 60 - sy, p.x - sx) + rnd(-.12, .12), v = A.predkosc || 560; proj('e', 'noz', sx, sy, Math.cos(ang) * v, Math.sin(ang) * v, A.obrazenia || 20, { r: A.promienPocisku || 9, obraz: A.obraz || 'assets/postacie/rekwizyty2/pocisk_arkan.png', sc: A.sc || .7 }); graj(A.dzwiek, 'zap'); }
    return a.t > z + n * co + .25; },
  // runa: klęka i zastawia runiczne pułapki pod bohaterem i obok — wybuchają i wiążą
  runa(b, a, dt, p, A) { const z = A.zamach || .5; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.done) { a.done = 1; const n = A.ile || 3, [L, R] = granicaAreny(); G.runy = G.runy || []; for (let i = 0; i < n; i++) { const x = i === 0 ? p.x : p.x + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (A.odstep || 120); G.runy.push({ x: clamp(x, L + 30, R - 30), t: 0, war: A.ostrzezenie || .95, dmg: A.obrazenia || 24, r: A.promien || 50, root: A.zwiazanie || .8 }); } graj(A.dzwiek, 'shield'); }
    return a.t > z + .7; },
  // odskok: znika w runach i pojawia się po drugiej stronie areny
  odskok(b, a, dt, p, A) { if (!a.etap) { a.etap = 'znika'; burst(b.x, b.y - b.h * .5, 24, '#c89bff', 280, .5, 4); graj(A.dzwiek, 'shield'); } b.vx = 0;
    if (a.etap === 'znika') { b.alpha = clamp(1 - a.t / .4, 0, 1); if (a.t >= .4) { const [L, R] = granicaAreny(), mid = (L + R) / 2; b.x = p.x < mid ? clamp(p.x + (A.dystans || 420), L + 60, R - 200) : clamp(p.x - (A.dystans || 420), L + 60, R - 60); a.etap = 'pojawia'; a.t0 = a.t; burst(b.x, b.y - b.h * .5, 24, '#c89bff', 280, .5, 4); } return false; }
    b.alpha = clamp((a.t - a.t0) / .35, 0, 1); b.face = Math.sign(p.x - b.x) || 1; if (a.t - a.t0 >= .4) { b.alpha = 1; return true; } return false; },
  // klatka: zamyka bohatera w arkanicznej klatce i ładuje potężny pocisk — rozbij klatkę ciosami, zanim wystrzeli
  klatka(b, a, dt, p, A) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1;
    if (!a.etap) { a.etap = 'rzuca'; } if (a.etap === 'rzuca') { if (a.t >= (A.zamach || .5)) { a.etap = 'laduje'; a.t0 = a.t; G.klatkaR = { x: clamp(p.x, G.arena[0] + 50, G.arena[1] - 50), t: 0, hp: A.wytrzymalosc || 4, hitCd: 0 }; shake(6); graj(A.dzwiek, 'shield'); tytul('Arkaniczna klatka', 'Rozbij ją, zanim Wiązacz wystrzeli!', 1.4); } return false; }
    if (Math.random() < .7) G.parts.push({ x: b.x + b.face * 40 + rnd(-10, 10), y: b.y - b.h * .8 + rnd(-10, 10), vx: rnd(-40, 40), vy: rnd(-40, 40), life: .4, max: .4, col: '#e0b8ff', size: 3 + 4 * (a.t - a.t0) / (A.ladowanie || 2.4), grav: 0 });
    if (!G.klatkaR) { text(b.x, b.y - b.h - 20, 'Przerwane!', '#ffd34a', 17); return true; }
    if (a.t - a.t0 >= (A.ladowanie || 2.4)) { const K = G.klatkaR; G.klatkaR = null; shake(14); G.fx.push({ k: 'flash', t: 0, d: .25, col: '200,140,255' }); arkanV(K.x, 1.7); pekaV('klatka4', K.x, GROUND - 78, 190); burst(K.x, GROUND - 70, 16, '#c89bff', 420, .7, 4); if (!p.dead) ranRedan(A.obrazenia || 38, b.x, { nieblok: 1 }); return true; }
    return false; },
  // uwolnienie: wszystkie kotwice rozbite — Kolos zrywa łańcuchy, Nadina go uspokaja, Kolos uderza w swojego pana i odchodzi
  uwolnienie(b, a, dt, p, A) { const Ko = G.kolos; b.vx = 0;
    if (!a.start) { a.start = 1; if (Ko) { Ko.wolny = 1; Ko.tw = 0; Ko.stan = 'zrywa'; Ko.t = 0; } else b.bariera = false; shake(14); G.fx.push({ k: 'flash', t: 0, d: .4, col: '200,140,255' }); mow(M.boss.dialogUwolnienie); if (G.nad) { G.nad.stan = 'wyczuwa'; G.nad.t = 0; G.nad.czasW = 2.6; } a.x0 = b.x; }
    if (a.t > 2.6 && a.t < 3.2 && Ko) b.x = lerp(a.x0, Ko.x - 190 * Ko.sc, clamp((a.t - 2.6) / .5, 0, 1));
    return a.t > 4.6; },
  // --- Awatar Ognia ---
  // słupy ognia: świecące szczeliny pod bohaterem i obok, po chwili wybucha z nich ogień
  slupy(b, a, dt, p, A) { const z = A.zamach || .8; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    const n = (A.ile || 4) + (b.faza > 1 ? (A.dodatkoweWFazie2 || 0) : 0), co = A.co || .2, [L, R] = granicaAreny();
    if (a.k == null) { a.k = 0; shake(8); graj(A.dzwiek, 'boom'); }
    while (a.k < n && a.t - z >= a.k * co) { const x = a.k === 0 ? p.x : p.x + (a.k % 2 ? 1 : -1) * Math.ceil(a.k / 2) * (A.odstep || 150) + rnd(-20, 20); a.k++; G.slupy = G.slupy || []; G.slupy.push({ x: clamp(x, L + 30, R - 30), t: 0, war: A.ostrzezenie || .9, czas: A.czas || .7, dmg: A.obrazenia || 30 }); }
    return a.t > z + n * co + .3; },
  // kule ognia: rzuca łukiem kilka kul; w miejscu upadku zostaje płonąca ziemia
  kule(b, a, dt, p, A) { const z = A.zamach || .6; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'rzut'); const n = (A.ile || 3) + (b.faza > 2 ? (A.dodatkoweWFazie3 || 0) : 0), [L, R] = granicaAreny();
      for (let i = 0; i < n; i++) rzucBombe(b.x + b.face * 50, b.y - b.h * .8, clamp(p.x + (i - (n - 1) / 2) * (A.rozrzut || 140) + rnd(-20, 20), L + 30, R - 30), A.obrazenia || 24, { promien: A.promien || 70, obraz: 'assets/postacie/rekwizyty2/kula_ognia.png', sc: .5, predkosc: 460 + i * 60, dzwiek: A.dzwiekWybuchu, ogien: A.ogien || { czas: 3, obrazenia: 8 } }); }
    return a.t > z + .5; },
  // lawa: uderza w ziemię, a część areny zalewa lawa (ostrzeżenie, potem parzy i spowalnia)
  lawa(b, a, dt, p, A) { const z = A.zamach || .9; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; }
    if (!a.done) { a.done = 1; shake(12); graj(A.dzwiek, 'boom'); G.lawy = (G.lawy || []).filter(L => L.t < L.war + L.czas); const sz = A.szerokosc || 190, [AL, AR] = granicaAreny(), Lx = AL + sz / 2 + 10, Rx = AR - sz / 2 - 10; let n = (A.maks || 2) - G.lawy.length;
      const xs = [p.x]; for (let k = 0; k < 30; k++) xs.push(rnd(Lx, Rx));
      for (const x0 of xs) { if (n <= 0) break; const x = clamp(x0, Lx, Rx); if (G.lawy.some(L => Math.abs(L.x - x) < sz * 1.25)) continue; G.lawy.push({ x, szer: sz, t: 0, war: A.ostrzezenie || 1.2, czas: A.czas || 10, dmg: A.obrazenia || 12 }); n--; }
      text(p.x, GROUND - 200, 'Lawa!', '#ff9a4a', 18); }
    return a.t > z + .6; },
  // feniks: wzbija się wyżej, celuje (czerwony krąg) i pikuje; po uderzeniu siedzi chwilę na ziemi (okno na kontrę)
  pikowanie(b, a, dt, p, A) { const z = A.zamach || .9, lot = A.lot || .4;
    if (!a.etap) a.etap = 'celuje';
    if (a.etap === 'celuje') { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; if (a.t < z * .75) a.cel = clamp(p.x, G.arena[0] + 60, G.arena[1] - 60); b.y += ((GROUND - (fazaBossa(b).lot || 200) - 50) - b.y) * Math.min(1, dt * 3);
      if (a.t >= z) { a.etap = 'nur'; a.t0 = a.t; a.x0 = b.x; a.y0 = b.y; graj(A.dzwiek, 'roar'); } return false; }
    if (a.etap === 'nur') { const k = clamp((a.t - a.t0) / lot, 0, 1); b.x = lerp(a.x0, a.cel, k); b.y = lerp(a.y0, GROUND, k * k); b.face = Math.sign(a.cel - a.x0) || b.face;
      if (Math.random() < .8) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(20, 120), vx: rnd(-60, 60), vy: rnd(-60, 20), life: .5, max: .5, col: Math.random() < .5 ? '#ffcf4a' : '#ff5a10', size: rnd(3, 6), grav: 0 });
      if (k >= 1) { b.y = GROUND; shake(14); burst(b.x, GROUND - 20, 40, '#ff8a2a', 380, .7, 5, 300); G.fx.push({ k: 'ring', x: b.x, y: GROUND - 4, r: 10, R: A.promien || 120, t: 0, d: .4, col: '255,140,40', flat: 1 }); graj(A.dzwiekUderzenia, 'boom');
        if (Math.abs(p.x - b.x) < (A.promien || 120) && p.y > GROUND - 130 && !p.dead) ranRedan(A.obrazenia || 38, b.x, { nieblok: 1 });
        dodajOgien(b.x - 70, A.ogien || {}); dodajOgien(b.x + 70, A.ogien || {}); b.naZiemi = (A.odpoczynek || 2) + .3; return true; } return false; }
    return true; },
  // jajo z popiołu: feniks „ginie” i zamienia się w jajo — rozbij je w czasie, inaczej odrodzi się z częścią życia
  jajo(b, a, dt, p) { const J = BOSS().jajo || {}; b.vx = 0; b.y = GROUND; if (Math.random() < dt * (6 + 20 * a.t / (J.czas || 6))) G.parts.push({ x: b.x + rnd(-30, 30), y: GROUND - rnd(10, 100), vx: rnd(-20, 20), vy: rnd(-60, -20), life: .6, max: .6, col: Math.random() < .5 ? '#ffcf4a' : '#8a7a6a', size: 3, grav: 0 });
    if (a.t >= (J.czas || 6)) { b.hp = Math.round(b.max * (J.odrodzenie || .25)); b.inv = 1; shake(16); G.fx.push({ k: 'flash', t: 0, d: .4, col: '255,160,60' }); burst(b.x, GROUND - 60, 60, '#ff8a2a', 420, 1, 5, 0); tytul(J.tytulOdrodzenia || 'Feniks odradza się!', '', 1.6); graj(BOSS().dzwieki && BOSS().dzwieki.ryk, 'roar'); mow(M.boss.dialogOdrodzenie); return true; }
    return false; },
  // --- Awatar Wiatru ---
  // wichura: przez kilka sekund wiatr spycha bohatera; co chwilę zmienia kierunek (strzałki migają przed zmianą)
  wiatr(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .7; if (!a.done && a.t > z) { a.done = 1; G.wiatr = { dir: Math.random() < .5 ? -1 : 1, t: 0, czas: A.czas || 7, co: A.co || 2.4, flipT: A.co || 2.4, sila: A.sila || 175 }; text(p.x, GROUND - 210, 'Wichura!', '#dff3ff', 20); graj(A.dzwiek, 'wiatr'); shake(5); } return a.t > z + .4; },
  // trąby powietrzne: wędrują po arenie; dotknięcie podrzuca bohatera i rani
  tornada(b, a, dt, p, A) { b.vx = 0; const z = A.zamach || .8; if (!a.done && a.t > z) { a.done = 1; G.tornada = G.tornada || []; const n = A.ile || 2, [L, R] = granicaAreny();
      for (let i = 0; i < n; i++) { const zl = i % 2 === 0; G.tornada.push({ x: zl ? L + 60 : R - 60, dir: zl ? 1 : -1, v: (A.predkosc || 150) * rnd(.85, 1.15), t: 0, czas: A.czas || 8, dmg: A.obrazenia || 22, hitT: .5 }); } graj(A.dzwiek, 'wiatr'); } return a.t > z + .5; },
  // pioruny: seria piorunów tam, gdzie stoi (i dokąd biegnie) bohater — jasny krąg ostrzega
  pioruny(b, a, dt, p, A) { const z = A.zamach || .7; b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; if (a.t < z) return false; const n = A.ile || 5, co = A.co || .4; a.k = a.k || 0;
    while (a.k < n && a.t - z >= a.k * co) { a.k++; dodajPiorun(p.x + (p.vx || 0) * .25, A); } return a.t > z + n * co + .3; },
  // oko burzy: staje na środku areny, ściany burzy zaciskają się z obu stron — rani każdego poza okiem; w tym czasie biją pioruny
  burza(b, a, dt, p, A) { if (!a.etap) a.etap = 'srodek';
    if (a.etap === 'srodek') { b.vx = 0; b.alpha = clamp(1 - a.t / .35, 0, 1); if (a.t >= .35) { const [L, R] = granicaAreny(), mid = (L + R) / 2; b.x = mid; b.face = Math.sign(p.x - b.x) || 1; a.etap = 'oko'; a.t0 = a.t;
        G.burza = { t: 0, mid, zbiega: A.zbiega || 3.5, trzyma: A.trzyma || 3, cofa: A.cofa || 1.2, szczelina: A.szczelina || 160, dmg: A.obrazenia || 15, tick: 0 }; graj(A.dzwiek, 'wiatr'); shake(10); burst(b.x, b.y - b.h * .5, 40, '#e8f4ff', 360, .7, 4); tytul('Oko burzy', 'Trzymaj się blisko Awatara!', 1.6); } return false; }
    b.vx = 0; b.alpha = Math.min(1, b.alpha + dt * 4); b.face = Math.sign(p.x - b.x) || 1; a.pT = (a.pT == null ? 1 : a.pT) - dt; if (a.pT <= 0) { a.pT = A.piorunCo || 1.2; dodajPiorun(p.x, { ostrzezenie: .8, obrazenia: A.obrazeniaPioruna || 24, promien: 46 }); }
    return a.t - a.t0 > (A.zbiega || 3.5) + (A.trzyma || 3); },
  // --- Awatar Wody ---
  // przypływ: woda zalewa połowę areny (tę, na której stoisz) — rani i spowalnia
  przyplyw(b, a, dt, p, A) { const z = A.zamach || .8; b.vx = 0; b.poza = 'zamach';
    if (!a.done && a.t > z) { a.done = 1; const mid = G.arena ? (G.arena[0] + G.arena[1]) / 2 : b.x; G.przyplyw = { strona: p.x < mid ? -1 : 1, mid, t: 0, war: A.ostrzezenie || 1.6, czas: A.czas || 4.5, dmg: A.obrazenia || 10, co: A.co || .6, tick: 0, spowolnienie: A.spowolnienie || .55 }; graj(A.dzwiek, 'splash'); text(p.x, GROUND - 180, 'Przypływ! Uciekaj na drugą stronę', '#8fd8ff', 17); }
    return a.t > z + .4; },
  // odbicia: dzieli się na trzy — dwa odbicia rozpryskują się przy trafieniu, tylko prawdziwy lśni
  odbicia(b, a, dt, p, A) { b.vx = 0; b.poza = 'rozdziela'; const z = A.zamach || .9;
    if (!a.done && a.t > z) { a.done = 1; const [L, R] = G.arena ? [G.arena[0] + 120, G.arena[1] - 120] : [b.x - 350, b.x + 350], xs = [L, (L + R) / 2, R].sort(() => Math.random() - .5);
      b.x = xs[0]; burst(b.x, b.y - b.h / 2, 30, '#7fe0ff', 300, .6, 4);
      for (const x of xs.slice(1)) { const e = spawnEnemy(A.wrog || 'odbicie_wody', x, false); if (e) { e.in = true; e.face = Math.sign(p.x - x) || 1; burst(x, b.y - b.h / 2, 30, '#7fe0ff', 300, .6, 4); } } graj(A.dzwiek, 'splash'); }
    return a.t > z + .4; },
  // bańki: wypuszcza bańki, które powoli lecą za bohaterem i pękają przy dotyku
  banki(b, a, dt, p, A) { b.vx = 0; b.poza = 'banki'; b.face = Math.sign(p.x - b.x) || 1; const n = A.ile || 4;
    a.k = a.k || 0; while (a.k < n && a.t > .4 + a.k * (A.co || .25)) { a.k++; G.banki = G.banki || []; G.banki.push({ x: b.x + b.face * 50, y: b.y - b.h * .55 + rnd(-30, 30), vx: b.face * rnd(120, 200), vy: rnd(-60, 30), t: 0, dmg: A.obrazenia || 14, sk: rnd(.8, 1.2) }); graj(A.dzwiek, 'pop'); }
    return a.t > .4 + n * (A.co || .25) + .3; },
  // wir: boss jako wir wciąga bohatera i ostrzeliwuje bańkami; potem słabnie (odpoczynek = okno na kontrę)
  wir(b, a, dt, p, A) { b.vx = 0; b.poza = 'wir'; if (p.onGround && !p.dead) p.ciag = (p.ciag || 0) + Math.sign(b.x - p.x) * (A.sila || 170);
    if (Math.random() < dt * 25) { const k = rnd(.2, 1); G.parts.push({ x: b.x + Math.cos(G.t * 9 + k * 6) * 120 * k, y: GROUND - rnd(10, 160), vx: Math.sign(b.x - p.x) * -40, vy: 0, life: .4, max: .4, col: '#8fd8ff', size: 3, grav: 0 }); }
    a.bT = (a.bT || 0) - dt; if (a.bT <= 0) { a.bT = A.banki || .9; G.banki = G.banki || []; G.banki.push({ x: b.x, y: b.y - 120, vx: Math.sign(p.x - b.x) * 160, vy: -40, t: 0, dmg: A.obrazeniaBanki || 12, sk: 1 }); }
    a.dT = (a.dT || 0) - dt; if (Math.abs(p.x - b.x) < 70 && a.dT <= 0 && !p.dead) { a.dT = .6; ranRedan(A.obrazenia || 14, b.x); }
    return a.t > (A.czas || 4); },
  // kolczaste korzenie: po kolei wyrastają pod bohaterem (znak ostrzegawczy, potem kolce)
  korzenie(b, a, dt, p, A) { const z = A.zamach || .6; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'zamach'; return false; } b.poza = 'korzenie';
    const n = (A.ile || 3) + (b.faza > 1 ? (A.dodatkoweWFazie2 || 0) : 0), co = b.faza > 1 ? (A.coWFazie2 || .32) : (A.co || .45);
    if (!a.k) { a.k = 0; graj(A.dzwiek, 'boom'); shake(5); }
    while (a.k < n && a.t - z >= a.k * co) { a.k++; G.korzenie = G.korzenie || []; G.korzenie.push({ x: clamp(p.x + rnd(-15, 15), G.arena[0] + 30, G.arena[1] - 30), t: 0, war: A.ostrzezenie || .6, dmg: A.obrazenia || 18, kamien: A.kamien ? 1 : 0 }); }
    return a.t > z + n * co + .3; },
  // duchy watahy: widmowe wilki przebiegają przez arenę — trzeba je przeskoczyć
  duchy(b, a, dt, p, A) { const z = A.zamach || .8; b.vx = 0; b.poza = 'duchy'; if (a.t < z) return false;
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'roar'); G.duchy = G.duchy || []; const n = A.ile || 2; for (let i = 0; i < n; i++) { const zl = i % 2 === 0 ? (p.x > b.x ? 1 : -1) : -(p.x > b.x ? 1 : -1); G.duchy.push({ x: zl > 0 ? G.arena[0] - 60 - i * 260 : G.arena[1] + 60 + i * 260, dir: zl, v: A.predkosc || 620, dmg: A.obrazenia || 20, t: 0, hit: 0 }); } }
    return a.t > z + .5; },
  // uścisk korzeni: łapie bohatera i wysysa z niego życie (boss się leczy)
  uscisk(b, a, dt, p, A) { const z = A.zamach || .5, ostr = A.ostrzezenie || .55; b.vx = 0; b.face = Math.sign(p.x - b.x) || b.face;
    if (!a.etap) { a.etap = 'znak'; a.x = p.x; G.korzenie = G.korzenie || []; }
    if (a.etap === 'znak') { b.poza = 'uscisk0'; if (a.t < z * .6) a.x = p.x; if (a.t >= z + ostr) { a.etap = 'chwyt'; a.t0 = a.t; if (Math.abs(p.x - a.x) < (A.zasieg || 60) && p.y > GROUND - 50 && !p.dead) { a.zlapany = 1; ogluszRedana(A.czas || 1.8); a.ticki = 0; } G.korzenie.push({ x: a.x, t: .6, war: .6, dmg: 0, trzyma: a.zlapany ? (A.czas || 1.8) : .4 }); } return false; }
    if (a.etap === 'chwyt') { b.poza = 'uscisk'; const tt = a.t - a.t0, n = A.ticki || 4, co = (A.czas || 1.8) / n;
      if (a.zlapany && a.ticki < n && tt >= a.ticki * co + co * .5) { a.ticki++; p.iframes = 0; if (ranRedan(A.obrazenia || 8, b.x, { nieblok: 1, noKb: 1 })) { const lecz = (A.obrazenia || 8) * (A.leczenie || 3); b.hp = Math.min(b.max, b.hp + lecz); text(b.x, b.y - b.h - 10, '+' + Math.round(lecz), '#7dff4a', 16); for (let i = 0; i < 8; i++) G.parts.push({ x: p.x + rnd(-10, 10), y: p.y - rnd(20, 90), vx: (b.x - p.x) * rnd(1.2, 1.8), vy: rnd(-40, 10), life: .6, max: .6, col: '#7dff4a', size: 3, grav: 0 }); } if (p.ogl > 0) p.ogl = Math.max(p.ogl, .3); }
      return tt > (a.zlapany ? (A.czas || 1.8) + .2 : .5); }
    return true; },
  // trująca mgła: zielone plamy na ziemi, ranią przez kilka sekund
  mgla(b, a, dt, p, A) { const z = A.zamach || .7; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; b.poza = 'mgla0'; return false; } b.poza = 'mgla';
    if (!a.done) { a.done = 1; graj(A.dzwiek, 'swing'); G.mgly = G.mgly || []; const n = A.ile || 3; for (let i = 0; i < n; i++) G.mgly.push({ x: clamp(b.x + b.face * (130 + i * (A.odstep || 140)), G.arena[0] + 40, G.arena[1] - 40), r: A.promien || 70, t: 0, czas: A.czas || 5, dmg: A.obrazenia || 6, tick: 0 });
      for (let i = 0; i < 16; i++) dodV({ n: 'kurz', x: b.x + b.face * rnd(60, 110), y: b.y - b.h * .72 + rnd(-8, 8), vx: b.face * rnd(120, 420), vy: rnd(10, 130), d: rnd(.5, .9), r: rnd(9, 18), col: '120,210,80' }); }
    return a.t > z + .6; },
  przywolanie(b, a, dt, p, A) { b.vx = 0; b.poza = 'rzut'; if (!a.done && a.t > .6) { a.done = 1; graj(A.dzwiek, 'roar'); for (let i = 0; i < (A.ile || 2); i++) { spawnEnemy(A.wrog || 'bandit', i % 2 ? G.arena[0] - 30 : G.arena[1] + 30, false); G.enemies[G.enemies.length - 1].przywolany = 1; } } return a.t > 1.2; }
};
function aktualizujBossa(b, dt) {
  const p = G.p; b.t += dt; b.t2 += dt; b.flash -= dt; if (BOSS().aura && b.stan !== 'pokonany' && Math.random() < dt * 30) G.parts.push({ x: b.x + rnd(-b.w, b.w), y: b.y - rnd(0, b.h), vx: rnd(-20, 20), vy: rnd(-70, -30), life: 1.1, max: 1.1, col: Math.random() < .3 && !ZWINNE.has(BOSS().postac) ? '#3a0a10' : BOSS().aura, size: ZWINNE.has(BOSS().postac) ? rnd(2, 4) : rnd(3, 7), grav: 0 }); b.chwyt = (b.chwyt || 0) - dt; b.inv -= dt; if (b.oslabiony > 0) { b.oslabiony -= dt; if (Math.random() < dt * 14) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(20, b.h), vx: 0, vy: -40, life: .6, max: .6, col: '#ffd34a', size: 3, grav: 0 }); } b.przysp = fazaBossa(b).przyspieszenie || 1;
  if (b.chlodT > 0) { b.chlodT -= dt; if (b.chlodT <= 0) b.chlod = 0; b.przysp *= 1 - .1 * (b.chlod || 0); } if (b.mrozT > 0) { b.mrozT -= dt; b.przysp *= .5; if (Math.random() < dt * 16) G.parts.push({ x: b.x + rnd(-40, 40), y: b.y - rnd(10, b.h), vx: 0, vy: -30, life: .6, max: .6, col: '#cfefff', size: 3, grav: 0 }); }
  if (b.sztandar && b.sztandar.dead) b.sztandar = null; if (BOSS().sztandar && b.faza === 1 && !b.sztandar && b.stan === 'walka') b.niesieT = (b.niesieT || 0) + dt;
  if (b.stan === 'intro') { if (b.t < 1.2) { b.vx = -110; b.x += b.vx * dt; b.walk += dt * 4; } else b.vx = 0; if (b.t > 2.6) b.stan = 'walka'; animujBossa(b, dt); return; }
  if (b.stan === 'pokonany' && b.cichy) { b.poza = 'kleka'; b.vx = 0; if (b.t > 1.4) b.alpha = Math.max(0, b.alpha - dt * .7); animujBossa(b, dt); return; }
  if (b.stan === 'pokonany') { b.poza = 'kleka'; b.vx = 0; const DZ = BOSS().dzialo;
    const KD = BOSS().klatka, KL = G.klatka; if (KD && KL && !KL.otwarta && G.scena && G.scena.i >= (KD.otworzPoLinii || 1)) { KL.otwarta = true; KL.t = 0; graj(KD.dzwiek, 'shield'); shake(6); burst(KL.x + 30, GROUND - 60, 18, '#c9a77a', 220, .5, 3); KL.w.cel = KL.x - (KD.wyjscie || 120); }
    if (DZ) { const S = G.scena; if (S && S.i >= (DZ.upadaPoLinii || 3)) b.upT = (b.upT || 0) + dt; if (S && S.i >= (DZ.strzalPoLinii || 1) && G.dzialo && !G.dzialo.wystrzelil) strzalDziala(); }
    else if (G.scena && G.scena.i >= 1 && !BOSS().zostajeCialo) b.alpha = Math.max(0, b.alpha - dt * .8); if (BOSS().zostajeCialo) { b.alpha = 1; b.y = GROUND; } animujBossa(b, dt); return; }
  const s = dt * b.przysp; const BB = BOSS(); if (p.niew > 0 && !b.act) { b.vx = 0; animujBossa(b, dt); return; }
  if (b.bariera && BB.kotwice && !G.enemies.some(e => !e.dead && (e.def.spec || {}).kotwica) && !(b.act && b.act.n === 'uwolnienie') && !(G.kolos && G.kolos.wolny)) { b.act = { n: 'uwolnienie', t: 0 }; b.oszolom = 0; }
  const KL = G.klatka, KD = BB.klatka; if (KL && KD && KD.okrzyki && !KL.otwarta) { KL.okrzykT -= dt; if (KL.okrzykT <= 0 && !G.dlg) { KL.okrzykT = KD.coIle || 14; mow([[KD.imie || 'Nieznajomy', KD.okrzyki[Math.floor(Math.random() * KD.okrzyki.length)]]]); KL.krzyk = 2.5; } }
  if (BB.leczenieZaPomocnika) { const zyw = G.enemies.filter(e => !e.dead && e.przywolany).length; if (zyw && b.hp < b.max) { b.hp = Math.min(b.max, b.hp + b.max * BB.leczenieZaPomocnika * zyw * dt); if (Math.random() < dt * 12) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - rnd(20, b.h), vx: 0, vy: -60, life: .6, max: .6, col: '#ff3040', size: 3, grav: 0 }); } }
  if (b.oszolom > 0) { b.oszolom -= dt; b.vx = 0; b.act = null; if (Math.random() < dt * 8) G.parts.push({ x: b.x + rnd(-30, 30), y: b.y - b.h - rnd(0, 20), vx: rnd(-30, 30), vy: -30, life: .6, max: .6, col: '#ffe27a', size: 3, grav: 0 }); }
  else if (!b.act) { b.gap -= s; b.vx *= Math.pow(.05, dt); if (!b.sztandar) b.face = Math.sign(p.x - b.x) || 1; b.poza = null; if (b.gap <= 0 && !p.dead) { const n = AI.pick(b, p); b.last = n; b.act = { n, t: 0 }; } }
  else { b.act.t += s; const Aa = BOSS().ataki[b.act.n] || {}; if (AI[b.act.n](b, b.act, s, p, Aa)) { b.act = null; b.poza = null; b.gap = (BOSS().przerwa || .75) / b.przysp + Math.random() * .3; if (Aa.odpoczynek) { b.gap += Aa.odpoczynek; b.oslabiony = Aa.odpoczynek; text(b.x, b.y - b.h - 20, 'Odsłonięty!', '#ffd34a', 18); } } }
  b.x += b.vx * dt; if (G.arena) b.x = clamp(b.x, G.arena[0] + 50, G.arena[1] - 50);
  { const Fl = fazaBossa(b).lot, an = b.act && b.act.n; if (Fl && b.stan === 'walka' && an !== 'pikowanie' && an !== 'jajo' && an !== 'przemiana') { b.naZiemi = (b.naZiemi || 0) - dt; const cy = b.naZiemi > 0 ? GROUND : GROUND - Fl + Math.sin(b.t2 * 2.4) * 10; b.y += (cy - b.y) * Math.min(1, dt * 3); if (b.naZiemi <= 0 && Math.random() < dt * 20) G.parts.push({ x: b.x + rnd(-60, 60), y: b.y - rnd(0, 60), vx: rnd(-30, 30), vy: rnd(10, 80), life: .5, max: .5, col: Math.random() < .5 ? '#ffcf4a' : '#ff6a20', size: 3, grav: 0 }); } }
  if (Math.abs(b.vx) > 5) b.walk += dt * Math.abs(b.vx) / 32;
  animujBossa(b, dt);
}
function animujBossa(b, dt) {
  const cel = pozaBaza(); cel.tulowDy = Math.sin(b.t2 * 2) * 4; cel.reka2 = Math.sin(b.t2 * 2) * .05;
  if (Math.abs(b.vx) > 10 && b.poza !== 'tornado' && b.poza !== 'szarza') chod(cel, b.walk, .36);
  if (b.poza === 'zamach') { cel.miecz = 2.3; cel.lean = .1; cel.reka2 = -.6; cel.noga1 = .25; cel.noga2 = -.25; }
  if (b.poza === 'ciecie') { cel.miecz = lerp(2.3, -.5, easeOut(b.k || 0)); cel.lean = -.14; cel.noga1 = .3; cel.noga2 = -.3; }
  if (b.poza === 'rzut') { cel.miecz = 2.8; cel.lean = .14; cel.reka2 = .8; }
  if (b.poza === 'puste') { cel.reka2 = .3; cel.lean = -.06; cel.tulowDy = 6; }
  if (b.poza === 'tornado') { const kat = b.t2 * 18; cel.sx = Math.cos(kat); cel.miecz = 1.4; cel.dy = -6; cel.reka2 = 1.2; }
  if (b.poza === 'szarza') { cel.lean = -.22; cel.miecz = -.5; const f = b.t2 * 22; cel.noga1 = Math.sin(f) * .6; cel.noga2 = -Math.sin(f) * .6; }
  if (b.poza === 'zawrot') { cel.lean = Math.sin(b.t2 * 6) * .12; cel.miecz = .3; }
  if (b.poza === 'kleka') { cel.dy = 26; cel.lean = .28; cel.miecz = -.3; cel.noga1 = .9; cel.noga1Dy = -24; cel.noga2 = -.5; cel.noga2Dy = -20; cel.tulowDy = 10; }
  dojdz(b.anim, cel, dt, ['miecz', 'lean', 'reka2']);
}

/* ---------- przebieg misji ---------- */
function aktualizujPoziom(dt) {
  const p = G.p, wed = M.wedrowcy || [];
  while (G.wedI < wed.length && G.camX + W > wed[G.wedI][0]) { const [rx, ty] = wed[G.wedI]; if (rx > p.x + 100) spawnEnemy(ty, rx + 60, false); G.wedI++; }
  if (G.faza < 0) { const i = G.fazy.findIndex(f => !f.done); if (i >= 0 && p.x > G.fazy[i].x - 150) { G.faza = i; const f = G.fazy[i]; G.arena = [f.x - W / 2 + 10, f.x + W / 2 - 10]; G.fala = 0; G.falaT = .9; tytul('FAZA ' + (i + 1), f.nazwa, 2.4); mow(f.dialog, .5); graj(DZWIEKI_OGOLNE.startFazy, 'phase'); } }
  else { const f = G.fazy[G.faza]; const zywi = G.enemies.filter(e => !e.dead && e.arena).length;
    if (zywi === 0) { G.falaT -= dt; if (G.falaT <= 0) { if (G.fala < f.fale.length) { f.fale[G.fala].forEach((ty, k) => { const prawo = (k + G.fala) % 2 === 0, r = Math.floor(k / 2); spawnEnemy(ty, prawo ? G.arena[1] + 30 + r * 45 : G.arena[0] - 30 - r * 45, true); }); G.fala++; G.falaT = .9; }
      else { f.done = true; [...new Set(f.fale.flat())].forEach(odblokuj); G.cp = G.faza + 1; G.faza = -1; G.arena = null; tytul('Faza ukończona', 'Droga wolna — idź dalej', 2); graj(DZWIEKI_OGOLNE.fazaUkonczona, 'phase'); heal(p.max * .3); } } } }
  if (!G.bossStart && G.fazy.every(f => f.done) && p.x > M.boss.x - 320) startBoss();
  if (G.obr) aktualizujObrone(dt);
}
function aktualizujKamere(dt) { if (G.film) { G.camX = lerp(G.camX, clamp(G.film.kamX, 0, M.boss.x - W / 2 + 10), Math.min(1, dt * 3)); return; } const p = G.p; let tg = p.x - W * .42; if (G.arena) tg = (G.arena[0] + G.arena[1]) / 2 - W / 2; tg = clamp(tg, 0, M.boss.x - W / 2 + 10); G.camX = lerp(G.camX, tg, Math.min(1, dt * 5)); }
function aktualizujReszte(dt) {
  const p = G.p;
  for (const q of G.projs) { q.t += dt; q.life -= dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
    if (q.kind === 'tasak') { const b = q.wlasciciel;
      if (!q.wraca && ((q.vx > 0 && q.x >= q.cel) || (q.vx < 0 && q.x <= q.cel))) { q.wraca = 1; q.vx = -q.vx; q.hitP = false; shake(4); burst(q.x, q.y, 10, '#ccc', 200, .4, 3); graj(q.A.dzwiekPowrotu, null); }
      if (q.wraca && Math.abs(q.x - b.x) < 40) { q.life = 0; b.maBron = true; b.chwyt = .35; }
      if (Math.random() < .5) G.parts.push({ x: q.x, y: q.y, vx: 0, vy: 0, life: .25, max: .25, col: fazaBossa(b).poswiata || '#d8d0c0', size: 3, grav: 0 });
      if (!q.hitP && rectHit({ x: q.x - q.r, y: q.y - q.r, w: q.r * 2, h: q.r * 2 }, box(p))) { if (ranRedan(q.dmg, q.x - q.vx, { nieblok: 1 })) q.hitP = true; }
      continue; }
    const hb = { x: q.x - q.r, y: q.y - q.r, w: q.r * 2, h: q.r * 2 };
    if (q.kind === 'kula') { G.parts.push({ x: q.x, y: q.y, vx: 0, vy: 0, life: .6, max: .6, col: '#666', size: 6, grav: -20 }); continue; }
    if (q.kind === 'bomba') { if (!q.lezy && q.y >= GROUND - q.r) { q.y = GROUND - q.r; q.vx = 0; q.vy = 0; q.g = 0; q.lezy = 1; }
      if (Math.random() < .6) G.parts.push({ x: q.x + rnd(-3, 3), y: q.y - q.r - 4, vx: rnd(-40, 40), vy: rnd(-90, -30), life: .3, max: .3, col: Math.random() < .5 ? '#ffd34a' : '#ff7a2a', size: 2.5, grav: 200 });
      if ((q.lezy && (q.lont -= dt) <= 0) || (!q.lezy && rectHit(hb, box(p)) && p.iframes <= 0)) { wybuch(q.x, GROUND, q.R, q.dmg, q.dzw); if (q.ogien) { dodajOgien(q.x - 26, q.ogien); dodajOgien(q.x + 26, q.ogien); } if (q.lod) dodajLod(q.x, q.lod); q.life = 0; } continue; }
    if (q.from === 'e' && rectHit(hb, box(p))) { if (ranRedan(q.dmg, q.x - q.vx)) q.life = 0; }
    if (q.from === 'p') for (const e of targets()) { if (!q.hitSet.has(e) && rectHit(hb, box(e)) && (((e.def.spec || {}).pancerz || {}).odbijaPociski) && Math.sign(q.vx) === -e.face && e.state !== 'stun') { q.from = 'e'; q.vx = -q.vx * .8; q.dmg = Math.round(q.dmg * .7); q.hitSet = new Set(); e.blokT = .3; text(e.x, e.y - e.h - 20, 'Odbite!', '#e8e0ff', 14); burst(q.x, q.y, 10, '#e8e0ff', 180, .3, 3); break; }
      if (!q.hitSet.has(e) && rectHit(hb, box(e))) { q.hitSet.add(e); trafWroga(e, q.dmg, Math.sign(q.vx), { u: q.u, kb: 220 }); if (!q.przebija && !(e.isBoss && e.sztandar && !e.sztandar.dead)) { q.life = 0; break; } } }
    if (q.x < G.camX - 200 || q.x > G.camX + W + 200 || q.y > H + 50) q.life = 0; }
  G.projs = G.projs.filter(q => q.life > 0);
  for (const f of G.fx) f.t += dt; G.fx = G.fx.filter(f => f.t < f.d);
  for (const f of (G.fale || [])) { f.t += dt; f.x += f.dir * f.v * dt; if (Math.random() < (f.obrazV ? .25 : .9)) G.parts.push({ x: f.x, y: GROUND - 4, vx: rnd(-40, 40), vy: rnd(-260, -120), life: .45, max: .45, col: f.kolor ? (Math.random() < .6 ? f.kolor : '#ffb0a0') : (Math.random() < .5 ? '#cfc6b8' : '#6a5a4a'), size: rnd(3, 6), grav: 900 });
    if (!f.hit && Math.abs(p.x - f.x) < 34 && p.y > GROUND - 28 && !p.dead) { f.hit = 1; if (ranRedan(f.dmg, f.x - f.dir * 10, { nieblok: 1 }) && f.ogl) ogluszRedana(f.ogl); }
    if (G.arena && (f.x < G.arena[0] || f.x > G.arena[1])) { f.t = 99; if (f.obrazV) dodV({ n: 'falakK', x: f.x, f: f.dir, d: .3, z: f.obrazV === 'falaz', sk: f.skV || 1 }); } } if (G.fale) G.fale = G.fale.filter(f => f.t < 5);
  aktualizujTowarzysza(dt); zTow2(() => aktualizujTowarzysza(dt)); aktualizujTrucizny(dt); aktualizujH(dt); aktualizujK(dt); aktualizujT(dt); aktualizuj3(dt); aktualizuj4(dt); aktualizuj5(dt); aktualizuj6(dt); aktualizuj7(dt); aktualizujMur(dt); aktualizujRk(dt); aktualizujZu(dt); aktualizujCH(dt); aktualizujGL(dt); aktualizujS(dt); aktualizujV(dt); aktualizujZew(dt);
  for (const k of (G.korzenie || [])) { k.t += dt; if (k.t >= k.war && !k.wyr) { k.wyr = 1; burst(k.x, GROUND, 12, '#2a2a1a', 220, .5, 3, 500); shake(3); if (k.dmg && Math.abs(p.x - k.x) < 48 && p.y > GROUND - 70 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 }); } }
  if (G.korzenie) G.korzenie = G.korzenie.filter(k => k.t < k.war + (k.trzyma || .55));
  if (G.kaluze) { for (const q of G.kaluze) q.t += dt; G.kaluze = G.kaluze.filter(q => q.t < q.czas); }
  aktualizujZywioly(dt, p); aktualizuj10(dt, p); aktualizuj11(dt, p);
  for (const k of (G.stalaktyty || [])) { k.t += dt; if (k.t >= k.war + .22 && !k.upadl) { k.upadl = 1; burst(k.x, GROUND - 10, 18, '#8a7a66', 260, .6, 4, 600); burst(k.x, GROUND - 10, 8, '#ffcf70', 200, .4, 3, 400); shake(5); ZAST.boom && ZAST.boom(); if (Math.abs(p.x - k.x) < k.r && p.y > GROUND - 140 && !p.dead) ranRedan(k.dmg, k.x, { nieblok: 1 }); } }
  if (G.stalaktyty) G.stalaktyty = G.stalaktyty.filter(k => k.t < k.war + 1.1);
  if (G.promien && !(G.bossy || []).some(q => q.act && q.act.n === 'promien' && q.stan === 'walka')) G.promien = null;
  for (const d of (G.duchy || [])) { d.t += dt; d.x += d.dir * d.v * dt; d.walk = (d.walk || 0) + dt * d.v / 30; if (Math.random() < .6) G.parts.push({ x: d.x - d.dir * 30, y: GROUND - rnd(10, 60), vx: -d.dir * 40, vy: -20, life: .5, max: .5, col: '#9dffb0', size: 3, grav: 0 });
    if (!d.hit && Math.abs(p.x - d.x) < 50 && p.y > GROUND - 45 && !p.dead) { d.hit = 1; ranRedan(d.dmg, d.x - d.dir * 20); } }
  if (G.duchy) G.duchy = G.duchy.filter(d => d.t < 4 && !(G.arena && (d.dir > 0 ? d.x > G.arena[1] + 300 : d.x < G.arena[0] - 300)));
  for (const m of (G.mgly || [])) { m.t += dt; m.tick -= dt; if (Math.random() < dt * 5) G.parts.push({ x: m.x + rnd(-m.r, m.r), y: GROUND - rnd(0, 30), vx: rnd(-10, 10), vy: rnd(-40, -15), life: 1, max: 1, col: Math.random() < .5 ? 'rgba(125,255,74,.7)' : 'rgba(60,140,40,.7)', size: rnd(1.5, 3), grav: 0 });
    if (m.tick <= 0 && Math.abs(p.x - m.x) < m.r && p.y > GROUND - 90 && !p.dead) { m.tick = .5; const iz = p.iframes; p.iframes = 0; ranRedan(m.dmg, m.x, { nieblok: 1, noKb: 1 }); p.iframes = Math.max(iz, .1); } }
  if (G.mgly) G.mgly = G.mgly.filter(m => m.t < m.czas);
  const KL = G.klatka; if (KL) { KL.t += dt; KL.krzyk -= dt; const w = KL.w; if (w.cel != null) { const d = w.cel - w.x; if (Math.abs(d) > 5) { w.x += Math.sign(d) * 190 * dt; w.walk += dt * 7; w.face = Math.sign(d); w.stan = 'chod'; } else { w.stan = 'stoi'; w.face = Math.sign(G.p.x - w.x) || -1; } } }
  const D = G.dzialo; if (D) { D.t += dt; if (D.stan === 'lont' && Math.random() < .7) G.parts.push({ x: D.x + D.lontX + rnd(-3, 3), y: GROUND - D.lontY, vx: rnd(-60, 60), vy: rnd(-120, -40), life: .35, max: .35, col: Math.random() < .5 ? '#ffd34a' : '#ff6a2a', size: 3, grav: 250 });
    if (D.stan === 'strzal' && D.t > 1.6) D.stan = 'stoi'; }
  for (const q of G.parts) { q.life -= dt; q.vy += q.grav * dt; q.x += q.vx * dt; q.y += q.vy * dt; } G.parts = G.parts.filter(q => q.life > 0); const maxP = JAK() === 'niska' ? 180 : 600; if (G.parts.length > maxP) G.parts.splice(0, G.parts.length - maxP);
  for (const t of G.texts) { t.t += dt; t.y -= 40 * dt; } G.texts = G.texts.filter(t => t.t < 1);
  for (const d of G.drops) { d.t += dt; d.vy += 900 * dt; d.x += (d.vx || 0) * dt; d.vx = (d.vx || 0) * Math.pow(.1, dt); d.y = Math.min(GROUND - KULA().wielkosc * .5 - 10, d.y + d.vy * dt); if (G.arena) d.x = clamp(d.x, G.arena[0] + 20, G.arena[1] - 20); } G.drops = G.drops.filter(d => !d.got && d.t < 14);
  for (const t of G.trupy) t.t += dt; G.trupy = G.trupy.filter(t => t.t < 3.2);
  if (G.dlg) { G.dlg.t += dt; if (G.dlg.t > G.dlg.d) G.dlg = null; } if (!G.dlg && G.dq.length) { const n = G.dq[0]; n.t += dt; if (n.t >= 0) { G.dlg = G.dq.shift(); G.dlg.t = 0; glos(G.dlg.l); } }
  if (G.tytul) { G.tytul.t += dt; if (G.tytul.t > G.tytul.d) G.tytul = null; }
}
function aktualizujNpc(dt) { for (const n of G.npc) { if (n.cel !== undefined) { const d = n.cel - n.x; n.vx = Math.abs(d) > 6 ? Math.sign(d) * (n.v || 150) : 0; n.x += n.vx * dt; n.walk += dt * Math.abs(n.vx) / 34; n.face = Math.abs(n.vx) > 1 ? Math.sign(n.vx) : Math.sign(G.p.x - n.x) || 1; } animujNpc(n, dt, G.t); } }

/* ---------- rysowanie ---------- */
function rysujWroga(c, e) {
  const d = e.def; if (e.czai) return; if (rysujWrogaS(c, e)) return;
  if (d.spec.krysztal) { rysujKrysztal(c, e); rysujPasekWroga(c, e); return; }
  if (d.spec.sztandar) { rysujSztandar(c, e); return; }
  if (d.spec.iluzja) { rysujIluzje11(c, e); return; }
  if (d.spec.odbicie) { c.save(); c.globalAlpha *= .5 + .1 * Math.sin(G.t * 6 + e.x); const pd = e.def.spec; e.def.spec = {}; rysujWroga(c, e); e.def.spec = pd; c.restore(); return; }
  if (e.pod && e.state === 'kopie' && d.klatki && ileKlatek(d.rig, 'kopanie')) { rysujKlatke(c, d.rig, 'kopanie', e.x, e.y, e.face, d.sc, { i: Math.min(ileKlatek(d.rig, 'kopanie') - 1, Math.floor((e.zakop || 0) * ileKlatek(d.rig, 'kopanie'))) }); rysujPasekWroga(c, e); return; }
  if (d.spec.nurkowanie && (e.state === 'podwoda' || e.pod)) { if (e.cel != null) { const k = clamp((e.t - ((d.spec.nurkowanie.pod || 1) - .4)) / .4, 0, 1); rysujDoWys(c, 'meduza', 'kaluza', 0, e.cel, GROUND + 6, 12 + 8 * k, 1, .5 + .4 * k); } rysujPasekWroga(c, e); return; }
  if (e.pod) { rysujKopiec(c, e); if (e.state !== 'kopie') return; c.save(); c.beginPath(); c.rect(e.x - 200, 0, 400, GROUND + 2); c.clip(); c.translate(0, (e.zakop || 0) * e.h * 1.05); }
  if (e.state === 'wind' && !d.wolf) glow(c, e.x, e.y - e.h * .55, e.h * .7, 'rgba(255,60,40,.22)');
  // błysk po trafieniu: postać rysowana drugi raz w trybie rozjaśniania (szybsze niż filtr CSS)
  const cialo = () => {
  if (d.klatki) { const R = d.rig, ma = n => ileKlatek(R, n) > 0, bieg = Math.abs(e.vx) > 8, ph = e.walk * 1.6;
    // ludzie: zamach -> atak -> powrót (klatki rozłożone na czas trwania każdej części)
    const postep = (n, t, dur) => Math.min(ileKlatek(R, n) - 1, Math.floor(clamp(t / Math.max(.01, dur), 0, .999) * ileKlatek(R, n)));
    const K10 = klatka10(e, R); if (K10) rysujKlatke(c, R, K10[0], e.x, e.y, e.face, d.sc, { i: K10[1] });
    else if (d.lob && e.tryb !== 'wrecz' && ma('rzut') && (e.state === 'wind' || e.state === 'strike' || (e.state === 'rec' && e.t < .3))) rysujKlatke(c, R, 'rzut', e.x, e.y, e.face, d.sc, { i: e.state === 'wind' ? (e.t < d.wind * .55 ? 0 : 1) : 2 });
    else if (e.state === 'zwija' && ma('zwija')) rysujKlatke(c, R, 'zwija', e.x, e.y, e.face, d.sc, { i: e.t < .22 ? 0 : 1 });
    else if (e.state === 'toczy' && ma('kula')) toczKuleV(c, e, R, d.sc);
    else if (e.state === 'oszolom' && ma('oszolom')) { rysujKlatke(c, R, 'oszolom', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t * 3) }); if (ZWINNE.has(R)) gwiazdkiV(c, e.x + e.face * 30, e.y - e.h - 8, 30); }
    else if (e.state === 'przyciaga' && ma('przyciaga')) rysujKlatke(c, R, 'przyciaga', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t * 4) });
    else if (e.state === 'lot' && ma('stoi')) rysujKlatke(c, R, 'stoi', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t2 * 4) });
    else if (e.state === 'atakuje' && ma('atak')) rysujKlatke(c, R, 'atak', e.x, e.y, e.face, d.sc);
    else if (e.blokT > 0 && ma('blok')) rysujKlatke(c, R, 'blok', e.x, e.y, e.face, d.sc);
    else if (e.state === 'zanurza' && ma('zanurza')) rysujKlatke(c, R, 'zanurza', e.x, e.y, e.face, d.sc);
    else if (e.state === 'wynurza' && ma('wynurza')) rysujKlatke(c, R, 'wynurza', e.x, e.y, e.face, d.sc);
    else if ((e.def.spec || {}).kotwica) rysujKlatke(c, R, e.hp < e.max * .5 && ma('peka') ? 'peka' : 'stoi', e.x, e.y, 1, d.sc);
    else if ((e.state === 'znika' || e.state === 'pojawia') && ma(e.state)) { c.save(); c.globalAlpha = e.alpha == null ? 1 : e.alpha; rysujKlatke(c, R, e.state, e.x, e.y, e.face, d.sc); c.restore(); }
    else if ((e.state === 'zrywa' || e.state === 'szal') && ma(e.state)) rysujKlatke(c, R, e.state, e.x, e.y, e.face, d.sc);
    else if (e.state === 'bicz' && ma('bicz')) rysujKlatke(c, R, 'bicz', e.x, e.y, e.face, d.sc, { i: e.t < .35 ? 0 : 1 });
    else if ((e.state === 'zamachS' || e.state === 'rzutS' || e.state === 'pochodniaS' || e.state === 'rzut2S') && ma('rzut')) rysujKlatke(c, R, { zamachS: 'zamach', rzutS: 'rzut', pochodniaS: 'pochodnia', rzut2S: 'rzut' }[e.state], e.x, e.y, e.face, d.sc, { i: e.state === 'rzut2S' ? 1 : 0 });
    else if (e.state === 'zar' && ma('zar')) rysujKlatke(c, R, 'zar', e.x, e.y, e.face, d.sc * (1 + .06 * Math.sin(G.t * 30)));
    else if (e.state === 'rozgrzany' && ma('rozgrzany')) rysujKlatke(c, R, 'rozgrzany', e.x, e.y, e.face, d.sc);
    else if (e.state === 'wybucha' && ma('wybuch')) rysujKlatke(c, R, 'wybuch', e.x, e.y, e.face, d.sc);
    else if (e.state === 'wdech' && ma('wdech')) rysujKlatke(c, R, 'wdech', e.x, e.y, e.face, d.sc);
    else if (e.state === 'podmuch' && ma('podmuch')) rysujKlatke(c, R, 'podmuch', e.x, e.y, e.face, d.sc);
    else if ((e.state === 'krazy' || e.state === 'celuje' || e.state === 'wzlot') && ma('lot')) rysujKlatke(c, R, 'lot', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t2 * 5) });
    else if (e.state === 'pikuje' && ma('nurkuje')) rysujKlatke(c, R, 'nurkuje', e.x, e.y, e.face, d.sc);
    else if (e.state === 'laduje' && ma('laduje')) rysujKlatke(c, R, 'laduje', e.x, e.y, e.face, d.sc);
    else if (e.state === 'strzela' && ma('piorun')) rysujKlatke(c, R, 'piorun', e.x, e.y, e.face, d.sc);
    else if (e.state === 'dryf' && ma('stoi')) rysujKlatke(c, R, 'stoi', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t2 * 3) });
    else if (e.pod && ma('zakopuje')) rysujKlatke(c, R, 'zakopuje', e.x, e.y, e.face, d.sc);
    else if (e.wyskokT > 0 && ma('wyskok')) rysujKlatke(c, R, 'wyskok', e.x, e.y, e.face, d.sc, { i: e.wyskokT > .25 ? 0 : 1 });
    else if (e.podnosiT > 0 && ma('podnosi')) rysujKlatke(c, R, 'podnosi', e.x, e.y, e.face, d.sc);
    else if (e.uciekaT > 0 && ma('ucieka')) rysujKlatke(c, R, 'ucieka', e.x, e.y, e.face, d.sc, { dy: -Math.abs(Math.sin(ph)) * 4 });
    else if (e.kradnie && ma('bieg')) rysujKlatke(c, R, 'bieg', e.x, e.y, e.face, d.sc, { dy: -Math.abs(Math.sin(ph)) * 4 });
    else if (e.state === 'wysysa' && ma('wysysa')) rysujKlatke(c, R, 'wysysa', e.x, e.y, e.face, d.sc);
    else if (e.state === 'czar' && (ma('czar') || ma('zamach'))) rysujKlatke(c, R, ma('czar') ? 'czar' : 'zamach', e.x, e.y, e.face, d.sc, { i: e.t < ((d.spec.oslona || {}).zamach || .7) ? 0 : 1 });
    else if (e.state === 'wind' && ma('zamach')) rysujKlatke(c, R, 'zamach', e.x, e.y, e.face, d.sc, { i: postep('zamach', e.t, d.wind) });
    else if (e.state === 'strike' && ma('zamach')) rysujKlatke(c, R, 'atak', e.x, e.y, e.face, d.sc, { i: postep('atak', e.t, d.strike) });
    else if (e.state === 'rec' && ma('zamach')) rysujKlatke(c, R, ma('powrot') ? 'powrot' : 'stoi', e.x, e.y, e.face, d.sc, { i: postep('powrot', e.t, d.rec) });
    else if (e.state === 'strike') {   // wilk — skok: rozpęd (szarża 3), potem kłapnięcie (atak 2–3)
      const k = e.t / (d.strike || .35);
      if (ma('szarza') && k < .45) rysujKlatke(c, R, 'szarza', e.x, e.y, e.face, d.sc, { i: 2 });
      else rysujKlatke(c, R, 'atak', e.x, e.y, e.face, d.sc, { i: ileKlatek(R, 'atak') > 1 ? 1 + Math.min(1, Math.floor((k - .45) / .3)) : 0 }); }
    else if (e.state === 'wind') rysujKlatke(c, R, ma('szarza') ? 'szarza' : 'stoi', e.x, e.y, e.face, d.sc, ma('szarza') ? { i: e.t < d.wind * .5 ? 0 : 1 } : { sy: .9, rot: -.06 });
    else if (e.state === 'rec') rysujKlatke(c, R, 'atak', e.x, e.y, e.face, d.sc, { i: 0 });
    else if (e.state === 'wycie') rysujKlatke(c, R, ma('wycie') ? 'wycie' : 'stoi', e.x, e.y, e.face, d.sc * 1.03, ma('wycie') ? {} : { rot: -.22, dy: -2 });
    else if (e.state === 'stun' || e.flash > 0) rysujKlatke(c, R, ma('trafiony') ? 'trafiony' : 'stoi', e.x, e.y, e.face, d.sc, ma('trafiony') ? { i: Math.min(ileKlatek(R, 'trafiony') - 1, Math.floor(e.t / .1)) } : { rot: .12 });
    else if (bieg && ma('chod') && !ma('bieg')) rysujKlatke(c, R, 'chod', e.x, e.y, e.face, d.sc, { i: Math.floor(e.walk * 1.2) });
    else if (bieg && ma('bieg')) rysujKlatke(c, R, 'bieg', e.x, e.y, e.face, d.sc, { i: Math.floor(e.walk * .9), dy: -Math.abs(Math.sin(ph)) * 3 });
    else if (ileKlatek(R, 'stoi') > 1) rysujKlatke(c, R, 'stoi', e.x, e.y, e.face, d.sc, { i: Math.floor(e.t2 * 2.2) });
    else rysujKlatke(c, R, 'stoi', e.x, e.y, e.face, d.sc, bieg ? { dy: -Math.abs(Math.sin(ph)) * 7, rot: Math.sin(ph) * .07, sy: 1 + Math.sin(ph * 2) * .03 } : { sy: 1 + Math.sin(e.t2 * 3) * .012 }); }
  else if (d.wolf) drawWolf(c, e.x, e.y, e.face, 1, d.col, { t: e.t2, walk: e.walk, moving: Math.abs(e.vx) > 8, jaw: e.state === 'strike' || e.state === 'wind', crouch: e.state === 'wind' });
  else rysujRig(c, d.rig, e.x, e.y, e.face, d.sc, e.anim);
  };
  c.save(); if (d.szer !== 1) { c.translate(e.x, 0); c.scale(d.szer, 1); c.translate(-e.x, 0); }   // szerokosc z wrogowie.js
  c.save(); ruchV(c, e, d.rig, e.state === 'move'); cialo(); if (e.flash > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .65; cialo(); c.restore(); } c.restore();
  c.restore();
  if (d.klatki && d.wolf && d.rig !== 'wilk' && d.rig !== 'alfa' && d.rig !== 'wilkolak' && d.rig !== 'dzik' && e.state === 'strike' && e.t < .3) { const k = e.t / .3; c.save(); c.translate(e.x + e.face * 40, e.y - 34); c.scale(e.face, 1); c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(255,245,215,${(1 - k) * .9})`; c.lineWidth = 5 - i; c.beginPath(); c.arc(-10 + i * 8, -6 + i * 7, 46, -1.3, -1.3 + 2.2 * easeOut(Math.min(1, k * 1.6))); c.stroke(); } c.restore(); }
  if (e.state === 'wycie') { const hx = e.x + e.face * 22, hy = e.y - e.h - 18; for (let i = 0; i < 3; i++) { const r = 14 + ((e.t * 40 + i * 12) % 36); c.strokeStyle = `rgba(255,225,160,${.6 * (1 - r / 50)})`; c.lineWidth = 2; c.beginPath(); c.arc(hx, hy, r, -2.4, -.7); c.stroke(); } }
  if (e.state === 'stun' && e.stun > 0) for (let i = 0; i < 3; i++) { const a = e.t2 * 5 + i * 2.1; c.fillStyle = '#ffd34a'; c.beginPath(); c.arc(e.x + Math.cos(a) * 16, e.y - e.h - 12 + Math.sin(a) * 4, 3, 0, 7); c.fill(); }
  if (e.pod) { c.restore(); return; }
  if (e.oslona > 0 && POSTACIE.kultysta && POSTACIE.kultysta.klatki.oslona) { const k = e.oslona / (e.oslMax || 1); glow(c, e.x, e.y - e.h * .5, e.h * .8, 'rgba(255,170,60,.18)'); rysujDoWys(c, 'kultysta', 'oslona', k < .5 ? 1 : 0, e.x, e.y + 6, e.h * 1.15 + 10, 1, .5 + .1 * Math.sin(G.t * 5)); }
  else if (e.oslona > 0) { const pul = .5 + .5 * Math.sin(G.t * 6), k = e.oslona / (e.oslMax || 1); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,170,60,${.35 + .35 * pul})`; c.lineWidth = 3 + 3 * k; c.fillStyle = `rgba(230,140,40,${.08 + .08 * k})`; c.beginPath(); c.ellipse(e.x, e.y - e.h * .5, e.w * .9 + 14, e.h * .6 + 8, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  if (e.lup) { for (let i = 0; i < e.lup; i++) { const kx = e.x - (e.lup - 1) * 7 + i * 14, ky = e.y - e.h - 30 + Math.sin(G.t * 5 + i) * 3; glow(c, kx, ky, 12, 'rgba(255,80,60,.5)'); c.fillStyle = '#e8403a'; c.beginPath(); c.arc(kx, ky, 5, 0, 7); c.fill(); } }
  if (e.state === 'czar') glow(c, e.x + e.face * 18, e.y - e.h * .8, 30, 'rgba(255,180,70,.5)');
  rysujWroga8(c, e);
  rysujWroga9(c, e);
  rysujWroga10(c, e);
  if (e.state === 'przyciaga') { const p = G.p, sx = e.x + e.face * 46, sy = e.y - e.h * .6, tx = p.x, ty = p.y - 55, L = Math.hypot(tx - sx, ty - sy) || 1, N = e.def.rig === 'magnetyt', kol = N ? '110,205,255' : '150,130,255'; glow(c, sx, sy, 70, `rgba(${kol},.45)`);   // łuki magnetyzmu od dłoni do bohatera
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (let q = 0; q < 3; q++) { const w = (q - 1) * 34 + 10 * Math.sin(G.t * 7 + q * 2), nx = -(ty - sy) / L, ny = (tx - sx) / L, mx = (sx + tx) / 2 + nx * w, my = (sy + ty) / 2 + ny * w; for (const [lw, al] of [[7, .14], [2.2, .6]]) { c.strokeStyle = `rgba(${kol},${al * (.7 + .3 * Math.sin(G.t * 18 + q))})`; c.lineWidth = lw; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(mx, my, tx, ty); c.stroke(); }
      const u = 1 - ((G.t * 1.7 + q / 3) % 1), v = 1 - u, px = v * v * sx + 2 * v * u * mx + u * u * tx, py = v * v * sy + 2 * v * u * my + u * u * ty; glow(c, px, py, 11, `rgba(220,245,255,.9)`); } c.restore(); }
  rysujPasekWroga(c, e);
}
function rysujPasekWroga(c, e) { if (e.str6) return; if (G.porw) return; const paski = OPT('paski', 'trafieni'); if (paski === 'zawsze' || (paski === 'trafieni' && e.hp < e.max)) { const b = box(e); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(e.x - 22, b.y - 14, 44, 6); c.fillStyle = '#d23a2a'; c.fillRect(e.x - 21, b.y - 13, 42 * Math.max(0, e.hp / e.max), 4); } }
function rysujTasak(c, x, y, rot, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(-30, -8); c.quadraticCurveTo(10, -22, 34, -14); c.lineTo(40, 2); c.quadraticCurveTo(10, 10, -30, 6); c.closePath(); fillOut(c, '#c9c4bc', 2.5); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-20, -10, 40, 3); c.fillStyle = '#7a1f1f'; c.fillRect(8, -6, 14, 4); limb(c, -30, -1, -46, 0, 6, '#5a3a1e'); c.restore(); }
function rysujPocisk(c, q) {
  if (q.kind === 'pazur' && obraz(EFV('pazury'))) { const f = Math.sign(q.vx) || 1; glow(c, q.x, q.y, 34, 'rgba(255,120,90,.25)'); c.save(); c.translate(q.x, q.y); c.rotate(Math.atan2(q.vy * f, Math.abs(q.vx)) + f * .12 * Math.sin(q.t * 20)); obrS(c, EFV('pazury'), 0, 0, 58, { face: f, srodek: 1 }); c.restore(); return; }
  if (q.kind === 'pazur') { c.save(); c.translate(q.x, q.y); c.rotate(Math.atan2(q.vy, q.vx)); glow(c, 0, 0, 26, 'rgba(120,255,170,.25)'); c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.strokeStyle = i ? 'rgba(220,255,235,.9)' : (q.kolor || '#7dffb0'); c.lineWidth = i ? 2 : 6; c.beginPath(); c.arc(-14, (i - 1) * 7, 22, -.9, .9); c.stroke(); } c.restore(); return; }
  if (q.kind === 'kula') { c.fillStyle = '#111'; c.beginPath(); c.arc(q.x, q.y, 9, 0, 7); c.fill(); return; }
  if (q.kind === 'bomba') { if (q.lezy && q.lont > 0) { const k = .5 + .5 * Math.sin(G.t * 18); c.strokeStyle = `rgba(255,70,40,${.35 + .4 * k})`; c.lineWidth = 3; c.beginPath(); c.ellipse(q.x, GROUND - 2, q.R, q.R * .22, 0, 0, 7); c.stroke(); }
    glow(c, q.x, q.y - q.r, 18, 'rgba(255,200,90,.5)'); const im = q.obraz && obraz(q.obraz); c.save(); c.translate(q.x, q.y); if (q.ogien) c.rotate(Math.atan2(q.vy, q.vx) - (String(q.obraz).includes('rekwizyty2') ? 0 : 2.36)); else if (!q.lezy) c.rotate(q.t * 7);
    if (im) { const w = im.naturalWidth * q.sc, h = im.naturalHeight * q.sc; c.drawImage(im, -w / 2, -h / 2, w, h); } else { c.fillStyle = '#222'; c.beginPath(); c.arc(0, 0, q.r, 0, 7); c.fill(); } c.restore(); return; }
  if (q.kind === 'tasak') { const pw = fazaBossa(q.wlasciciel).poswiata; glow(c, q.x, q.y, 50, pw ? pw + '66' : 'rgba(255,240,220,.2)'); const BP = POSTACIE[BOSS().postac], imT = BP && BP.pocisk && obraz(BP.folder + '/' + BP.pocisk); if (imT) { const ks = BOSS().skala * 1.5 * (BP.skalaObrazkow || 1), w = imT.naturalWidth * ks, h = imT.naturalHeight * ks; c.save(); c.translate(q.x, q.y); c.rotate(q.t * 18); c.drawImage(imT, -w / 2, -h / 2, w, h); c.restore(); } else rysujTasak(c, q.x, q.y, q.t * 18, 1.1); return; }
  if (q.kind === 'pocisk') { const im = obraz(q.obraz); if (im) { c.save(); c.translate(q.x, q.y); c.scale(Math.sign(q.vx), 1); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); return; } glow(c, q.x, q.y, 22, 'rgba(255,230,160,.55)'); c.save(); c.translate(q.x, q.y); c.rotate(q.t * 20); c.fillStyle = '#e6ebef'; c.fillRect(-10, -2, 20, 4); c.restore(); return; }
  const imN = q.obraz && obraz(q.obraz.replace('rekwizyty/kula_ognia', 'rekwizyty2/kula_ognia')); if (q.obraz && /odlamek_lot|nadina2\/efekty\/odlamek/.test(q.obraz)) { glow(c, q.x, q.y, 30, 'rgba(120,200,255,.35)'); obrS(c, FXN('odlamek' + (1 + Math.floor(G.t * 14 + q.y) % 2) + '.png'), q.x - Math.sign(q.vx || 1) * 20, q.y, 33, { srodek: 1, rot: Math.atan2(q.vy, q.vx) }); return; }
  if (imN && q.obraz.includes('rekwizyty2/pocisk_arkan')) { glow(c, q.x, q.y, 34, 'rgba(190,110,255,.4)'); obrS(c, 'assets/postacie/rekwizyty2/pocisk_arkan' + (Math.floor(G.t * 14 + q.x * .01) % 2 ? '2' : '') + '.png', q.x - Math.sign(q.vx || 1) * 26, q.y, 42, { srodek: 1, rot: Math.atan2(q.vy, q.vx) }); return; }
  if (imN) { c.save(); c.translate(q.x, q.y); c.rotate(Math.atan2(q.vy, q.vx)); const w = imN.naturalWidth * q.sc, h = imN.naturalHeight * q.sc; c.drawImage(imN, -w / 2, -h / 2, w, h); c.restore(); return; }
  c.save(); c.translate(q.x, q.y); c.rotate(Math.atan2(q.vy, q.vx)); c.beginPath(); c.moveTo(-10, -3); c.lineTo(10, 0); c.lineTo(-10, 3); c.closePath(); fillOut(c, '#dcdce4', 1.5); limb(c, -10, 0, -18, 0, 3, '#5a3a1e'); c.restore();
}
// Boss z klatek: wybór pozy z jego aktualnego ataku
function klatkaBossa(b) { const w = klatkaBossa0(b), Z = (fazaBossa(b) || {}).klatki; if (Z && w && Z[w[0]] && b.stan !== 'pokonany') { const R = BOSS().postac; w[0] = Z[w[0]]; w[1] = Math.min(w[1], Math.max(0, ileKlatek(R, w[0]) - 1)); if (w[0] === Z.stoi || w[0] === Z.chod) w[1] = Math.floor(b.t2 * 3) % Math.max(1, ileKlatek(R, w[0])); } return w; }
function klatkaBossa0(b) {
  if (BOSS().klatki12) return klatka12(b);
  if (BOSS().klatkiTwor) return klatkaTwor(b);
  if (BOSS().klatkiNO) return klatkaNO(b);
  if (BOSS().klatkiVO) return klatkaVO(b);
  if (BOSS().klatkiMapa) return klatkaMapa(b);
  if (BOSS().klatkiUM) return klatkaUM(b);
  if (BOSS().klatkiGL) return klatkaGL(b);
  if (BOSS().klatkiMG) return klatkaMG(b);
  if (BOSS().klatki11) return klatka11(b);
  const R = BOSS().postac, ma = n => ileKlatek(R, n) > 0, ile = n => ileKlatek(R, n), a = b.act, n = a && a.n;
  if (R === 'wiazacz' && b.stan === 'pokonany') { if (G.scena && G.scena.i >= 4) b.lezyV = 1; return ['smierc', b.lezyV ? 2 : b.t < .4 ? 0 : 1]; }   // klęczy, gdy mówi, potem pada
  if (b.stan === 'pokonany') { if (BOSS().dzialo) { const S = G.scena; if (!S || S.i < (BOSS().dzialo.upadaPoLinii || 3)) return ['smierc', 0]; b.upT = (b.upT || 0); return ['smierc', Math.min(ile('smierc') - 1, 1 + Math.floor(b.upT / .3))]; } return ['smierc', Math.min(ile('smierc') - 1, Math.floor(b.t / .3))]; }
  if (!a && b.oszolom > 0 && ma('oszolom')) return ['oszolom', 0];
  if (!a && b.sztandar && !b.sztandar.dead && ma('czuwa')) return ['czuwa', 0];
  if (n === 'cios' && ma('cios')) { const z = ((BOSS().ataki || {}).cios || {}).zamach || .5; return ['cios', a.t < z * .5 ? 0 : a.t < z ? 1 : 2]; }
  if (n === 'filary' && ma('filary')) return ['filary', 0];
  if (n === 'taran') return [b.poza === 'zamach' && ma('zamach') ? 'zamach' : ma('szarza') ? 'szarza' : 'chod', 0];
  if (n === 'glaz' && ma('podnosi')) return [b.poza === 'podnosi' ? 'podnosi' : 'rzut', 0];
  if (n === 'przyplyw' && ma('zamach')) return ['zamach', 0];
  if (n === 'odbicia' && ma('rozdziela')) return ['rozdziela', 0];
  if (n === 'banki' && ma('banki')) return ['banki', 0];
  if (n === 'wir' && ma('wir')) return ['wir', Math.floor(a.t * 8) % 2];
  if (n === 'przemiana') return [a.klatki, Math.min(ile(a.klatki) - 1, Math.floor(a.t / (a.czas || 1.6) * ile(a.klatki)))];
  if ((n === 'krysztaly' || n === 'stalaktyty') && ma('strop')) { const z = ((BOSS().ataki || {})[n] || {}).zamach || .7; return ['strop', a.t < z ? 0 : 1]; }
  if ((n === 'krysztaly' || n === 'stalaktyty') && ma('czar')) return ['czar', Math.floor(a.t * 6) % 2];
  if (n === 'promien') return b.poza === 'zamach' ? [ma('czar') ? 'czar' : 'stoi', Math.floor(a.t * 6) % 2] : [ma('promien') ? 'promien' : 'stoi', 0];
  if (n === 'ciecie') return b.poza === 'zamach' ? ['ciecie', 0] : ['ciecie', (b.k || 0) < .7 ? 1 : 2];
  if (n === 'skok' && ma('skok')) { if (a.etap === 'zamach') return ['skok', 0]; if (a.etap === 'lot') return ['skok', 1]; if (a.etap === 'szal' && ma('szal')) return ['szal', Math.floor((a.t - a.t0) / .13) % ile('szal')]; return ['skok', 2]; }
  if (n === 'fala' && ma('fala')) return ['fala', b.poza === 'zamach' ? 0 : 1];
  if (n === 'korzenie' && ma('korzenie')) return ['korzenie', b.poza === 'zamach' ? 0 : 1];
  if (n === 'duchy' && ma('duchy')) return ['duchy', Math.floor(a.t * 4) % 2];
  if (n === 'uscisk' && ma('uscisk')) return ['uscisk', b.poza === 'uscisk' ? 1 : 0];
  if (n === 'mgla' && ma('mgla')) return ['mgla', b.poza === 'mgla' ? 0 : 1];
  if (n === 'odskok') return [a.etap === 'pojawia' ? 'pojawia' : 'znika', 0];
  if (n === 'klatka' && ma('klatka')) return [a.etap === 'rzuca' ? 'klatka' : 'czar', 0];
  if (n === 'uwolnienie') return [a.t < 3.2 ? 'bariera' : 'zatacza', 0];
  if (n === 'jajo') return ['jajo', a.t > ((BOSS().jajo || {}).czas || 6) * .6 ? 1 : 0];
  if (n === 'pikowanie') return a.etap === 'nur' ? ['nurkuje', 0] : ['feniks', Math.floor(a.t * 7) % 2];
  if (n === 'burza' && ma('oko')) return [a.etap === 'srodek' ? 'znika' : 'oko', 0];
  if (n === 'cien' && ma('znika')) { if (a.etap === 'znika' || a.etap === 'ukryty') return ['znika', 0]; return [b.poza === 'zamach' ? 'pojawia' : 'pchniecie', 0]; }
  if (n === 'cien') { if (a.etap === 'znika' || a.etap === 'ukryty') return [ma('mgla') ? 'mgla' : 'stoi', Math.min(1, Math.floor(a.t / .25))]; return ['ciecie', b.poza === 'zamach' ? 0 : (b.k || 0) < .7 ? 1 : 2]; }
  if (n === 'bomby') { const z = ((BOSS().ataki || {}).bomby || {}).zamach || .6; return ['rzut', a.t < z * .6 ? 0 : a.t < z + .15 ? 1 : 2]; }
  if (n === 'uderzenie' && ma('uderzenie')) { const z = ((BOSS().ataki || {}).uderzenie || {}).zamach || .8; return ['uderzenie', a.t < z * .5 ? 0 : a.t < z ? 1 : a.t < z + .3 ? 2 : 3]; }
  if (n === 'lont') { if (a.etap === 'zamach') return ['uderzenie', a.t < .35 ? 0 : 1]; if (a.etap === 'pali' && ma('podpalenie')) return ['podpalenie', Math.floor((a.t - a.t0) * 3) % 2]; if (Math.abs(b.vx) > 10) return ['chod', Math.floor(b.walk * 1.1)]; return ['uderzenie', 3]; }
  if (n === 'rzut') return b.maBron && b.poza === 'rzut' ? ['rzut', 0] : ['rzut', 1];
  if (n === 'tornado') { if (b.poza === 'zamach') return ['tornado', 0]; if (b.poza === 'tornado') return ['tornado', 1, Math.floor(b.t2 * 12) % 2]; return ['tornado', 2]; }
  if (n === 'szarza') return b.poza === 'zamach' ? ['szarza', 0] : ['szarza', 1];
  if (n === 'tarcza' && ma('tarcza')) return ['tarcza', b.poza === 'zamach' ? 0 : 1];
  if (n === 'pazury' && ma('pazury')) return ['pazury', b.poza === 'zamach' ? 0 : 1];
  if (n === 'przywolanie') return ma('przywolanie') ? ['przywolanie', a.t < .6 ? 0 : 1] : [ma('ryk') ? 'ryk' : 'stoi', 0];
  if (n === 'ogon' && ma('ogon')) { const z = ((BOSS().ataki || {}).ogon || {}).zamach || .55, k = ile('ogon'); return ['ogon', a.t < z ? Math.min(k - 1, Math.floor(a.t / z * Math.max(1, k - 2))) : Math.min(k - 1, Math.max(0, k - 2) + Math.floor((a.t - z) / .25))]; }
  if (n && ma(n) && n !== 'podejscie') return [n, Math.min(ile(n) - 1, Math.floor(a.t * 4))];
  if (b.stan === 'intro' && b.t > 1.3 && b.t < 2.6 && ma('ryk')) return ['ryk', 0];
  if (!a && b.chwyt > 0) return ['rzut', 2];
  if (!a && b.oslabiony > 0 && ma('zmeczony')) return ['zmeczony', Math.floor(b.t2 * 3) % 2];
  if (Math.abs(b.vx) > 10 && ma('chod')) return ['chod', Math.floor(b.walk * 1.1)];
  return ['stoi', Math.floor(b.t2 * 1.6)];
}
function rysujBossa(c, b) {
  if (G.tloSceny) return;
  if (b.mrozT > 0) glow(c, b.x, b.y - b.h * .5, b.h * .9, 'rgba(150,220,255,.28)');   // scena z własnym tłem (np. dziennik) — bez bossa na ekranie
  const B = BOSS(), F = fazaBossa(b);
  c.save(); c.globalAlpha = b.alpha;
  if (B.aura && b.stan !== 'pokonany') { if (B.postac === 'wiazacz') c.globalAlpha = b.alpha * .5; const g = c.createRadialGradient(b.x, b.y - b.h * .45, 10, b.x, b.y - b.h * .45, b.h * 1.05 + Math.sin(b.t2 * 3) * 8); g.addColorStop(0, B.aura + 'aa'); g.addColorStop(.6, B.aura + '55'); g.addColorStop(1, B.aura + '00'); c.fillStyle = g; c.beginPath(); c.ellipse(b.x, b.y - b.h * .45, b.h * 1.3, b.h * 1.05, 0, 0, 7); c.fill(); c.globalAlpha = b.alpha; }
  if (F.poswiata && b.stan === 'walka') glow(c, b.x, b.y - 80, 130 + Math.sin(b.t2 * 6) * 10, F.poswiata + '5a');
  if (b.poza === 'tornado' && MALTORN.has(B.postac)) tornadoV(c, b, (B.ataki.tornado && B.ataki.tornado.promien) || 135, 0);
  else if (b.poza === 'tornado') { c.save(); c.translate(b.x, GROUND); const R = (B.ataki.tornado && B.ataki.tornado.promien) || 135; for (let i = 0; i < 6; i++) { const r = R * .3 + i * R * .13, yy = -20 - i * 22; c.strokeStyle = i % 2 ? (F.poswiata || '#ff5040') + 'aa' : 'rgba(220,200,180,.5)'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, yy, r, 12 + i * 2, 0, b.t2 * 14 + i, b.t2 * 14 + i + 4); c.stroke(); } c.restore(); }
  if (b.act && b.act.n === 'tornado' && b.act.t < ((B.ataki.tornado && B.ataki.tornado.ostrzezenie) || .9)) { const R = (B.ataki.tornado && B.ataki.tornado.promien) || 135; c.strokeStyle = `rgba(255,60,40,${.4 + .4 * Math.sin(b.t * 25)})`; c.lineWidth = 3; c.beginPath(); c.ellipse(b.x, GROUND, R, 22, 0, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,40,30,.12)'; c.fill(); }
  const cialoB = () => { if (maKlatki(B.postac)) { const [n, i, odw0] = klatkaBossa(b), odwr = odw0 || (n === 'wir' && ileKlatek(B.postac, 'wir') === 1 && Math.floor(b.t2 * 13) % 2); rysujKlatke(c, B.postac, n, b.x, b.y, odwr ? -b.face : b.face, B.skala, { i }); } else rysujRig(c, B.postac, b.x, b.y, b.face, B.skala, b.anim, { bezBroni: !b.maBron }); };
  const bV = MALTORN.has(B.postac); c.save(); ruchV(c, b, B.postac, !b.act || b.act.n === 'podejscie'); cialoB();
  if (b.flash > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .45; cialoB(); c.restore(); } c.restore();
  if (bV && b.poza === 'tornado') tornadoV(c, b, (B.ataki.tornado && B.ataki.tornado.promien) || 135, 1);
  if (b.bariera) { const zk = G.enemies.filter(e => !e.dead && (e.def.spec || {}).kotwica).length, kB = zk <= 1 ? 2 : Math.sin(b.t2 * 4) > .55 ? 1 : 0; glow(c, b.x, b.y - b.h * .6, b.h, 'rgba(190,120,255,.22)'); rysujDoWys(c, 'rekwizyty', 'bariera', kB, b.x, b.y + 20, b.h * 1.42 * [1, 1.043, 1.003][kB], 1, .92); }
  c.restore();
}
// Kula zdrowia: unosi się, pulsuje i miga przed zniknięciem
function rysujKule(c, d) {
  const K = KULA(), r = K.wielkosc / 2, y = d.y - 6 + Math.sin(d.t * 3) * 4, puls = 1 + Math.sin(d.t * 5) * .06;
  if (d.t > 11 && Math.floor(d.t * 8) % 2) return;
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(d.x, GROUND + 2, r * .8, 4, 0, 0, 7); c.fill();
  glow(c, d.x, y, r * 2.4 * puls, 'rgba(255,90,60,.45)');
  const im = obraz(K.obraz);
  if (im) c.drawImage(im, d.x - r * puls, y - r * puls, r * 2 * puls, r * 2 * puls);
  else { c.fillStyle = '#e0402e'; c.beginPath(); c.arc(d.x, y, r, 0, 7); c.fill(); }
  for (let i = 0; i < 3; i++) { const a = d.t * 2 + i * 2.1; c.fillStyle = `rgba(255,225,150,${.5 + .5 * Math.sin(d.t * 6 + i)})`; c.fillRect(d.x + Math.cos(a) * r * 1.3 - 1.5, y + Math.sin(a) * r * .5 - 1.5, 3, 3); }
}
// Bohater: z klatek (jeśli postać je ma) albo z części
function klatkaGracza(p) {
  const R = HB.postac, a = p.akcja, ma = n => ileKlatek(R, n) > 0, ile = n => ileKlatek(R, n), CI = ma('ciecie') ? 'ciecie' : 'atak', LOT = ma('lot') ? 'lot' : ma('spadanie') ? 'spadanie' : 'skok';
  if (p.dead) return ['smierc', Math.min(ile('smierc') - 1, Math.floor(p.dieT / .16))];
  if (p.kleczy && KLECZY[R] && ma(KLECZY[R][0])) return KLECZY[R];
  if (p.ogl > 0 && !a) return [ma('trafiony') ? 'trafiony' : 'stoi', 0];
  if (a) { const k = clamp(a.t / a.dur, 0, 1); { const kh = klatkaH(a, k) || klatkaS(a, k); if (kh) return kh; }
    if (a.typ === 'kombo' || a.typ === 'pocisk') { if (CI === 'atak') return ['atak', k < .3 ? (a.kombo === 1 ? 1 : 0) : Math.min(2, (a.kombo || 0) + 1)]; if (k < .22) return ['ciecie', 0]; return ['ciecie', Math.min(ile('ciecie') - 1, 1 + (a.kombo || 0))]; }
    if (a.typ === 'noze') return [ma('rzut') ? 'rzut' : CI, k < .35 ? 0 : 1];
    if (a.typ === 'cien') return [ma('cien') ? 'cien' : CI, a.t < .2 ? 1 : a.t < .35 ? 0 : 2];
    if (a.typ === 'trucizna') return [ma('trucizna') ? 'trucizna' : 'stoi', Math.floor(a.t * 6) % 2];
    if (a.typ === 'znikniecie') return [ma('znikniecie') ? 'znikniecie' : 'stoi', k < .5 ? 0 : 1];
    if (a.typ === 'odlamek') return ['odlamek', k < .45 ? 0 : 1];
    if (a.typ === 'fala') return [ma('fala') ? 'fala' : 'stoi', k < .35 ? 0 : 1];
    if (a.typ === 'mgla') return [ma('mgla') ? 'mgla' : 'leczy', 0];
    if (a.typ === 'wiezienie') return ['wiezienie', a.t < .32 ? 0 : 1];
    if (a.typ === 'slizg') return ['slizg', a.t < .1 ? 0 : 1];
    if (a.typ === 'tarcza') return ['tarcza', k < .3 ? 0 : 1];
    if (a.typ === 'szarza') return ma('szarza') ? ['szarza', 0] : ['tarcza', 1];
    if (a.typ === 'wir') return [ma('wir') ? 'wir' : 'ciecie', Math.floor(a.t * 16)];
    if (a.typ === 'skok') { if (!a.lad) return [p.vy < 0 && ma('unies') ? 'unies' : ma('lot') ? 'lot' : 'skok', 0]; return [ma('przysiad') ? 'przysiad' : 'ciecie', ma('przysiad') ? 0 : 1]; } }
  if (G.wyrwUM && ma('dusza') && p.flash <= .15) return ['dusza', 0];
  if (p.wyp > 0 && ma('wypalenie')) return ['wypalenie', 0];
  if (p.przeg > 0 && ma('przegrzanie') && !(Math.abs(p.vx) > 20) && p.onGround) return ['przegrzanie', 0];
  if (!p.onGround) return [p.vy < 0 || LOT === 'skok' ? 'skok' : LOT, 0];
  if ((p.kbT > 0 || p.flash > .15) && ma('trafiony')) return ['trafiony', 0];
  if (Math.abs(p.vx) > 20 && ileKlatek(R, 'bieg') >= 4) return ['bieg', Math.floor(p.walk * .95)];
  if (Math.abs(p.vx) > 20 && ma('chod')) return ['chod', Math.floor(p.walk * 1.15)];
  return ['stoi', Math.floor(G.t * 2)];
}
function rysujGracza(c, p) {
  if (G.ukryjBohatera) return;
  if (!maKlatki(HB.postac)) { rysujRig(c, HB.postac, p.x, p.y, p.face, HB.skala, p.anim); return; }
  const [n, i] = klatkaGracza(p), o = { i };
  if (p.dead && p.dieT > 2.2) c.globalAlpha *= Math.max(0, 1 - (p.dieT - 2.2));
  if (p.niew > 0) c.globalAlpha *= .42 + .08 * Math.sin(G.t * 10);
  c.save(); ruchV(c, p, HB.postac, !p.akcja && !p.dead, n); rysujKlatke(c, HB.postac, n, p.x, p.y, n === 'wir' && ileKlatek(HB.postac, 'wir') === 1 && Math.floor(G.t * 13) % 2 ? -p.face : p.face, HB.skala, o); c.restore();
  if (p.trucBuff > 0 && Math.random() < .5) G.parts.push({ x: p.x + p.face * rnd(5, 30), y: p.y - rnd(45, 80), vx: 0, vy: -30, life: .4, max: .4, col: '#7dff4a', size: 2.5, grav: 0 });
}
function rysujPlatformy(c) { for (const pl of G.platformy) {
  const PW = typeof PLATFORMY !== 'undefined' && PLATFORMY[pl.wyglad], im = PW && obraz(PW.obraz);
  if (im) { const s = pl.w / (im.naturalWidth * .9), w = im.naturalWidth * s, h = im.naturalHeight * s, top = pl.y - (PW.gora || 0) * s;
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(pl.x + pl.w / 2, GROUND + 2, pl.w * .45, 6, 0, 0, 7); c.fill();
    c.drawImage(im, pl.x + pl.w / 2 - w / 2, top, w, h); continue; } c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(pl.x + 6, GROUND - 4, pl.w - 12, 8); c.fillStyle = '#3a2a1c'; c.fillRect(pl.x + 10, pl.y, 10, GROUND - pl.y); c.fillRect(pl.x + pl.w - 20, pl.y, 10, GROUND - pl.y); c.strokeStyle = '#3a2a1c'; c.lineWidth = 5; c.beginPath(); c.moveTo(pl.x + 15, pl.y + 10); c.lineTo(pl.x + pl.w - 15, GROUND - 10); c.moveTo(pl.x + pl.w - 15, pl.y + 10); c.lineTo(pl.x + 15, GROUND - 10); c.stroke(); for (let k = 0; k < pl.w; k += 34) { c.fillStyle = k % 68 ? '#6b4a30' : '#7a5636'; c.fillRect(pl.x + k, pl.y - 4, Math.min(34, pl.w - k) - 2, 14); } c.strokeStyle = OUT; c.lineWidth = 2; c.strokeRect(pl.x, pl.y - 4, pl.w, 14); } }
function rysujSlady(c, p, t) {
  const a = p.akcja; if (!a) return; const k = a.t / a.dur, f = p.face;
  c.save(); c.lineCap = 'round';
  if (a.typ === 'kombo') { const al = Math.max(0, 1 - k * 1.3); c.translate(p.x + f * 12, p.y - 72); c.scale(f, 1); c.strokeStyle = `rgba(255,255,255,${al})`; c.lineWidth = 14 * al + 2;
    if (a.kombo === 0 && k > .3) { c.beginPath(); c.arc(0, 0, 80, -1.9, -1.9 + 2.7 * easeOut(clamp((k - .3) / .4, 0, 1))); c.stroke(); }
    if (a.kombo === 1 && k > .25) { c.beginPath(); c.arc(0, 10, 80, 1.1, 1.1 - 2.6 * easeOut(clamp((k - .25) / .4, 0, 1)), true); c.stroke(); }
    if (a.kombo === 2 && k > .3 && k < .7) { c.beginPath(); c.moveTo(10, 0); c.lineTo(130, 0); c.stroke(); } }
  if (a.typ === 'wir') { const kat = a.t * Math.PI * 2 * 2.6; c.translate(p.x, p.y - 62); for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(255,255,255,${.55 - i * .16})`; c.lineWidth = 10 - i * 3; c.beginPath(); c.ellipse(0, 0, 118, 46, 0, kat - .3 - i * .5, kat + .9 - i * .5); c.stroke(); } glow(c, 0, 0, 90, 'rgba(255,240,200,.15)'); }
  if (a.typ === 'tarcza' && k < .45) { c.translate(p.x + f * 60, p.y - 70); glow(c, 0, 0, 60, `rgba(190,220,255,${.5 * (1 - k * 2)})`); }
  if (a.typ === 'szarza') { c.translate(p.x, p.y - 65); glow(c, f * 30, 0, 70, 'rgba(255,200,120,.35)'); }
  c.restore();
}
function bar(c, x, y, w, h, v, col) { c.fillStyle = '#000'; c.fillRect(x - 2, y - 2, w + 4, h + 4); c.fillStyle = '#1a0f08'; c.fillRect(x, y, w, h); c.fillStyle = col; c.fillRect(x, y, w * clamp(v, 0, 1), h); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x, y, w * clamp(v, 0, 1), h * .4); }
function wrap(c, s, x, y, mw, lh) { const words = s.split(' '); let line = '', lines = []; for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > mw && line) { lines.push(line); line = w; } else line = t; } lines.push(line); if (lines.length > 1) y -= lh * (lines.length - 1) / 2; lines.forEach((l, i) => c.fillText(l, x, y + i * lh)); }
// Ikona rysowana przez grę (gdy w danych nie ma pliku ikony)
function ikonaTypu(c, typ, x, y) {
  c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round'; const st = (col, w = 3) => { c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
  if (typ === 'kombo') { c.beginPath(); c.moveTo(-12, 12); c.lineTo(12, -12); st('#e6ebef', 5); c.beginPath(); c.moveTo(-14, 4); c.lineTo(-4, 14); st('#d9ad3c', 4); }
  if (typ === 'tarcza') { c.beginPath(); c.moveTo(-11, -12); c.lineTo(11, -12); c.lineTo(11, 0); c.quadraticCurveTo(10, 10, 0, 15); c.quadraticCurveTo(-10, 10, -11, 0); c.closePath(); c.fillStyle = '#2f4fa8'; c.fill(); st('#cfd6dc', 2.5); c.fillStyle = '#e3b43a'; c.fillRect(-3, -6, 6, 12); }
  if (typ === 'szarza') for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-14 + i * 9, -10); c.lineTo(-4 + i * 9, 0); c.lineTo(-14 + i * 9, 10); st(i == 2 ? '#ffd34a' : '#e88', 4); }
  if (typ === 'wir') { c.beginPath(); c.arc(0, 0, 13, 0, 5); st('#e6ebef', 4); c.beginPath(); c.arc(0, 0, 6, 2, 6.5); st('#ffd34a', 3); }
  if (typ === 'skok') { c.beginPath(); c.moveTo(0, -14); c.lineTo(0, 6); st('#e6ebef', 4); c.beginPath(); c.moveTo(-14, 14); c.lineTo(14, 14); st('#ffd34a', 3); c.beginPath(); c.moveTo(-10, 8); c.lineTo(-16, 2); c.moveTo(10, 8); c.lineTo(16, 2); st('#ffd34a', 2.5); }
  if (typ === 'pocisk') { c.beginPath(); c.moveTo(-14, 10); c.lineTo(10, -10); st('#e6ebef', 4); c.beginPath(); c.moveTo(10, -10); c.lineTo(2, -9); c.lineTo(9, -2); c.closePath(); c.fillStyle = '#e6ebef'; c.fill(); }
  c.restore();
}
function portret(c, kto, x, y, r) {
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#2a1d10'; c.fill(); c.clip();
  const cel = PORTRETY[kto] || 'bandyta';
  if (cel.includes('/')) { const im = obraz(cel); if (im) { const s = (r * 2) / Math.min(im.width, im.height); c.drawImage(im, x - im.width * s / 2, y - im.height * s / 2, im.width * s, im.height * s); } }
  else { const P = postac(cel); if (P) { const im = obraz(P.folder + '/tulow.png'), T = P.czesci.tulow, OF = P.portret || [80, 70]; if (im) { const s = r / 34; c.translate(x, y); c.scale(P.szkielet === 'rycerz' ? -s : s, s); c.drawImage(im, -OF[0], -OF[1], T.w, T.h); } } }
  c.restore(); c.strokeStyle = '#d8b04a'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
}
function rysujHUD(c) {
  const p = G.p;
  if (G.stan === 'scena') { rysujScene(c); return; }
  if (G.stan === 'wybor') { rysujWybor(c); return; }
  if (G.stan === 'ratunek') { rysujHUDRatunku(c); return; }
  if (G.film && G.stan === 'wygrana') { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); return; }
  if (G.stan === 'film') { const R = G.film; if (R.ciemno > 0) { c.fillStyle = `rgba(0,0,0,${R.ciemno})`; c.fillRect(0, 0, W, H); }
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, W, 40); c.fillRect(0, H - 40, W, 40); c.font = '600 11px "Alegreya Sans"'; c.fillStyle = '#aaa'; c.textAlign = 'right'; c.fillText((window.KLAW ? KLAW.nazwa('pomin') : 'X') + ' — pomiń', W - 14, H - 16); c.textAlign = 'left';
    if (G.tytul) { const T = G.tytul, a = Math.min(1, T.t * 2.5, (T.d - T.t) * 2); c.globalAlpha = Math.max(0, a); c.textAlign = 'center'; c.font = '900 42px "Cinzel Decorative",Cinzel,serif'; c.fillStyle = '#000'; c.fillText(T.a, W / 2 + 2, 152); c.fillStyle = '#f3dd92'; c.fillText(T.a, W / 2, 150); c.textAlign = 'left'; c.globalAlpha = 1; }
    return; }
  if (G.boss && G.boss.stan === 'walka') { const F = fazaBossa(G.boss); if (F.tint) { c.fillStyle = F.tint; c.fillRect(0, 0, W, H); } }
  if (G.zew > .02 && G.stan !== 'scena') { const bicie = Math.pow(Math.max(0, Math.sin(G.zewBicie * 5.5)), 6), a = G.zew * (.32 + .18 * bicie), g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .62); g.addColorStop(0, 'rgba(120,0,0,0)'); g.addColorStop(1, `rgba(150,0,10,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // obrona: pasek czasu
  if (G.obr && !G.obr.koniec && G.stan === 'gra') { const R = G.obr, x = 300, w = 360, y = 24, z = Math.max(0, R.czas - R.t); c.textAlign = 'center'; c.font = '700 15px Cinzel,serif'; c.fillStyle = '#000'; c.fillText((M.boss.obrona.napis || 'Utrzymaj barykadę') + ' — ' + Math.floor(z / 60) + ':' + String(Math.floor(z % 60)).padStart(2, '0'), W / 2 + 1, y - 3); c.fillStyle = '#f3dd92'; c.fillText((M.boss.obrona.napis || 'Utrzymaj barykadę') + ' — ' + Math.floor(z / 60) + ':' + String(Math.floor(z % 60)).padStart(2, '0'), W / 2, y - 4); c.textAlign = 'left';
    c.fillStyle = '#000'; c.fillRect(x - 2, y + 2, w + 4, 14); c.fillStyle = '#2a1d10'; c.fillRect(x, y + 4, w, 10); c.fillStyle = '#d8b04a'; c.fillRect(x, y + 4, w * Math.min(1, R.t / R.czas), 10); }
  const Zs = ZAS(); c.fillStyle = 'rgba(16,10,6,.8)'; c.strokeStyle = '#7a5a28'; c.lineWidth = 2; c.beginPath(); rr(c, 12, 10, 250, (Zs ? 84 : 70) + (ZAR() ? 12 : 0), 8); c.fill(); c.stroke();
  portret(c, HB.imie, 42, 42, 24);
  c.font = '700 15px Cinzel,serif'; c.fillStyle = '#f3dd92'; c.textAlign = 'left'; c.fillText(HB.imie, 76, 32); c.font = '700 11px Cinzel,serif'; c.fillStyle = '#c9a6ff'; c.textAlign = 'right'; c.fillText('Poz. ' + (MOD().poziom || 1), 248, 31); c.textAlign = 'left';
  bar(c, 76, 42, 172, 14, p.hp / p.max, p.hp / p.max < .3 ? '#e0402e' : '#3fbf4a'); c.font = '700 11px "Alegreya Sans"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(Math.ceil(p.hp) + ' / ' + p.max, 162, 53); c.textAlign = 'left';
  if (Zs && Zs.dusze) hudS(c, Zs); else if (Zs) { bar(c, 76, 60, 172, 10, p.zas / Zs.max, Zs.kolor || '#c0392b'); c.font = '700 9px "Alegreya Sans"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(Zs.nazwa + ' ' + Math.floor(p.zas), 162, 68.5); c.textAlign = 'left'; } hudH(c, Zs);
  if (M.zewBestii && G.zew != null) { const y = (Zs ? 100 : 86) + (ZAR() ? 12 : 0), bic = Math.pow(Math.max(0, Math.sin((G.zewBicie || 0) * 5.5)), 6); c.fillStyle = 'rgba(16,6,6,.85)'; c.strokeStyle = '#7a2a28'; c.lineWidth = 2; c.beginPath(); rr(c, 12, y, 250, 24, 6); c.fill(); c.stroke();
    c.font = '700 10px Cinzel,serif'; c.fillStyle = '#ff9a8a'; c.textAlign = 'left'; c.fillText(M.zewBestii.nazwa || 'ZEW BESTII', 20, y + 16); bar(c, 108, y + 7, 146, 10, G.zew, `rgb(${170 + 80 * bic},20,30)`); }
  if (window.ROZWOJ_API) { const P = ROZWOJ_API.poziom(M.bohater || 'redan'), yb = (Zs ? 76 : 62) + (ZAR() ? 12 : 0); c.fillStyle = '#1a1008'; c.fillRect(76, yb, 172, 4); c.fillStyle = '#a87bff'; c.fillRect(76, yb, 172 * (P.doNast ? P.wPoziomie / P.doNast : 1), 4);
    const pk = ROZWOJ_API.punkty(M.bohater || 'redan'); G.ikTal = null;
    if (pk > 0) { const x = 14, y = 96 + (M.zewBestii ? 30 : 0) + (ZAR() ? 12 : 0), s = 34, k = .5 + .5 * Math.sin(G.t * 5); G.ikTal = { x, y, w: s + 96, h: s };
      glow(c, x + s / 2, y + s / 2, 30 + k * 8, `rgba(255,205,90,${.25 + .25 * k})`); c.fillStyle = '#1a1008'; c.fillRect(x, y, s, s); c.strokeStyle = '#ffd34a'; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, s - 2, s - 2);
      c.fillStyle = '#ffd34a'; c.fillRect(x + s / 2 - 3, y + 8, 6, s - 16); c.fillRect(x + 8, y + s / 2 - 3, s - 16, 6);
      c.font = '700 12px "Alegreya Sans"'; c.textAlign = 'left'; c.fillStyle = '#ffe9a8'; c.fillText('Talent' + (pk > 1 ? ' ×' + pk : ''), x + s + 8, y + 14);
      c.font = '600 10px "Alegreya Sans"'; c.fillStyle = '#cbb68a'; c.fillText('kliknij lub ' + (window.KLAW ? KLAW.nazwa('talenty') : 'T'), x + s + 8, y + 28); } }
  const b = G.boss, B = BOSS();
  const LB = (G.bossy || (b ? [b] : [])).filter(q => q.stan !== 'pokonany');
  if (b && G.bossStart && LB.length) { const ile = LB.length; LB.forEach((b, bi) => { BIEZ = b; const B = BOSS(); const w = ile > 1 ? 300 : 420, x = ile > 1 ? W / 2 - 310 + bi * 320 : 270, y = 22, nap = (B.nazwa + (B.tytul && ile < 2 ? ' · ' + B.tytul : '')).toUpperCase(), sx = x + w / 2; c.textAlign = 'center'; c.font = '700 18px Cinzel,serif'; c.fillStyle = '#000'; c.fillText(nap, sx + 1, y - 2); c.fillStyle = '#ffd0c8'; c.fillText(nap, sx, y - 3);
    c.fillStyle = '#000'; c.fillRect(x - 3, y + 2, w + 6, 20); c.fillStyle = '#2a0f1a'; c.fillRect(x, y + 5, w, 14); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#8a1f2a'); g.addColorStop(1, '#d23a3a'); c.fillStyle = g; c.fillRect(x, y + 5, w * Math.max(0, b.hp / b.max), 14);
    B.fazy.forEach((f, i) => { if (f.od >= 1) return; const tx = x + w * f.od; c.fillStyle = b.faza > i ? '#777' : '#ffd34a'; c.fillRect(tx - 1.5, y + 1, 3, 22); c.beginPath(); c.moveTo(tx - 6, y - 1); c.lineTo(tx + 6, y - 1); c.lineTo(tx, y + 6); c.closePath(); c.fill(); });
    c.font = '700 13px Cinzel,serif'; c.fillStyle = '#ffd34a'; c.fillText('FAZA ' + ['I', 'II', 'III', 'IV', 'V'][b.faza - 1], sx, y + 38); c.textAlign = 'left'; }); BIEZ = null; }
  else if (!G.bossStart) { const kon = M.boss.x - 320 - M.start, pct = clamp((G.maxX - M.start) / kon, 0, 1), nap = M.kampaniaNazwa + ' · ' + M.nazwa;
    const PP = typeof PASEK_POSTEPU !== 'undefined' ? PASEK_POSTEPU : {}, rm = PP.ramka && obraz(PP.ramka), wp = PP.wypelnienie && obraz(PP.wypelnienie);
    let x, w, y, h, ty, tx;
    if (rm) {   // ozdobna ramka; współrzędne w pikselach obrazka z dane/ustawienia.js (PASEK_POSTEPU)
      const fw = PP.szerokosc || 400, s = fw / rm.naturalWidth, fx = W / 2 - fw / 2, fy = 4, PS = PP.pasek || [231, 155.5, 621.5, 38], NP = PP.napis || [549, 90], PR = PP.procent; c.drawImage(rm, fx, fy, fw, rm.naturalHeight * s);
      x = fx + PS[0] * s; y = fy + PS[1] * s; w = PS[2] * s; h = PS[3] * s; tx = fx + NP[0] * s; ty = fy + NP[1] * s;
      if (wp) { const sw = wp.naturalWidth * pct; if (sw > 1) c.drawImage(wp, 0, 0, sw, wp.naturalHeight, x, y, w * pct, h); } else { c.fillStyle = '#b0202a'; c.fillRect(x, y, w * pct, h); }
      const tekst = PP.tylkoMisja ? M.nazwa : nap, maxW = (PP.napisSzer || 9999) * s; let fs = 12; c.font = '700 ' + fs + 'px Cinzel,serif'; while (fs > 8 && c.measureText(tekst).width > maxW) { fs--; c.font = '700 ' + fs + 'px Cinzel,serif'; }
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(tekst, tx + 1, ty + 1); c.fillStyle = '#f3dd92'; c.fillText(tekst, tx, ty);
      const ptxt = Math.round(pct * 100) + '%'; c.font = '700 10px Cinzel,serif';
      if (PR) { c.fillStyle = '#000'; c.fillText(ptxt, fx + PR[0] * s + 1, fy + PR[1] * s + 1); c.fillStyle = '#ffd88a'; c.fillText(ptxt, fx + PR[0] * s, fy + PR[1] * s); }
      else { c.textAlign = 'right'; c.fillStyle = '#000'; c.fillText(ptxt, x + w - 5, y + h / 2 + 1); c.fillStyle = '#fff'; c.fillText(ptxt, x + w - 6, y + h / 2); }
      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    } else {
      x = 300; w = 360; y = 26; h = 10; c.textAlign = 'center'; c.font = '700 13px Cinzel,serif'; c.fillStyle = '#000'; c.fillText(nap, W / 2 + 1, y - 7); c.fillStyle = '#f3dd92'; c.fillText(nap, W / 2, y - 8);
      bar(c, x, y, w, h, pct, '#d8b04a'); c.font = '700 14px Cinzel,serif'; c.fillStyle = '#fff'; c.fillText('Postęp: ' + Math.round(pct * 100) + '%', W / 2, y + 30);
    }
    G.fazy.forEach(f => { const fx2 = x + w * clamp((f.x - M.start) / kon, 0, 1); c.save(); c.translate(fx2, y + h / 2); c.rotate(Math.PI / 4); c.fillStyle = f.done ? '#ffd34a' : '#3a2a14'; c.strokeStyle = '#000'; c.lineWidth = 2; c.fillRect(-5, -5, 10, 10); c.strokeRect(-5, -5, 10, 10); c.restore(); });
    if (G.faza >= 0) { const f = G.fazy[G.faza]; c.textAlign = 'center'; c.font = '600 13px "Alegreya Sans"'; c.fillStyle = '#000'; const ft = 'Faza ' + (G.faza + 1) + ': ' + f.nazwa + ' — fala ' + Math.max(1, G.fala) + '/' + f.fale.length; c.fillText(ft, W / 2 + 1, (rm ? 84 : 72) + 1); c.fillStyle = '#ffb070'; c.fillText(ft, W / 2, rm ? 84 : 72); }
    c.textAlign = 'left'; }
  KLAWISZE.forEach((k, i) => { const u = U(k); if (!u.typ) return; const x = W / 2 - 160 + i * 64, y = H - 66, cd = p.cd[k], max = u.odnowienie || 1; c.fillStyle = 'rgba(16,10,6,.85)'; c.strokeStyle = cd <= 0 ? '#d8b04a' : '#5a4220'; c.lineWidth = 2; c.beginPath(); rr(c, x, y, 54, 54, 7); c.fill(); c.stroke();
    const im = obraz(u.ikona); if (im) { const s = Math.min(58 / im.naturalWidth, 58 / im.naturalHeight), iw = im.naturalWidth * s, ih = im.naturalHeight * s; c.drawImage(im, x + 27 - iw / 2, y + 27 - ih / 2, iw, ih); } else ikonaTypu(c, u.typ, x + 27, y + 28);
    if (cd > 0) { c.save(); c.beginPath(); rr(c, x, y, 54, 54, 7); c.clip(); c.fillStyle = 'rgba(0,0,0,.62)'; c.beginPath(); c.moveTo(x + 27, y + 27); c.arc(x + 27, y + 27, 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (cd / max)); c.fill(); c.restore(); if (cd > .5) { c.font = '700 15px "Alegreya Sans"'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(cd.toFixed(cd < 10 ? 1 : 0), x + 27, y + 33); c.textAlign = 'left'; } }
    if ((p.cisza && k !== 'Q') || (M.cicho && k !== 'Shift')) { c.save(); c.beginPath(); rr(c, x, y, 54, 54, 7); c.clip(); c.fillStyle = 'rgba(110,40,160,.55)'; c.fillRect(x, y, 54, 54); c.restore(); }
    const ko = kosztU(u); if (ko > 0 && p.zas < ko) { c.save(); c.beginPath(); rr(c, x, y, 54, 54, 7); c.clip(); c.fillStyle = p.brak === k && p.brakT > 0 && Math.floor(G.t * 12) % 2 ? 'rgba(220,40,30,.55)' : 'rgba(90,10,10,.45)'; c.fillRect(x, y, 54, 54); c.restore(); }
    if (ko > 0) { c.font = '700 10px "Alegreya Sans"'; c.textAlign = 'right'; c.fillStyle = '#000'; c.fillText(ko, x + 52, y + 52); c.fillStyle = p.zas >= ko ? '#ff9a8a' : '#ff4a3a'; c.fillText(ko, x + 51, y + 51); c.textAlign = 'left'; }
    const kn = nazwaKl(k).replace('Shift', '⇧'); c.font = '700 10px Cinzel'; c.fillStyle = '#000'; c.fillText(kn, x + 5, y + 14); c.fillStyle = '#f3dd92'; c.fillText(kn, x + 4, y + 13); });
  if (G.dlg) { const d = G.dlg, a = Math.min(1, d.t * 4, (d.d - d.t) * 3); c.globalAlpha = Math.max(0, a); const y = G.bossStart ? 100 : 122; c.fillStyle = 'rgba(12,8,6,.86)'; c.strokeStyle = '#7a5a28'; c.lineWidth = 2; c.beginPath(); rr(c, W / 2 - 300, y, 600, 58, 8); c.fill(); c.stroke(); portret(c, d.kto, W / 2 - 268, y + 29, 22); c.textAlign = 'center'; c.font = '700 12px Cinzel'; c.fillStyle = '#ffd34a'; c.fillText(d.kto.toUpperCase(), W / 2 + 20, y + 18); c.font = '500 16px "Alegreya Sans"'; c.fillStyle = '#f1e6cf'; wrap(c, d.txt, W / 2 + 20, y + 39, 510, 17); c.textAlign = 'left'; c.globalAlpha = 1; }
  if (G.tytul) { const T = G.tytul, a = Math.min(1, T.t * 2.5, (T.d - T.t) * 2); c.globalAlpha = Math.max(0, a); c.textAlign = 'center'; c.font = '900 46px "Cinzel Decorative",Cinzel,serif'; c.fillStyle = '#000'; c.fillText(T.a, W / 2 + 2, H / 2 - 38); const g = c.createLinearGradient(0, H / 2 - 80, 0, H / 2 - 30); g.addColorStop(0, '#fff6d0'); g.addColorStop(1, '#d8a63a'); c.fillStyle = g; c.fillText(T.a, W / 2, H / 2 - 40); c.font = '700 20px Cinzel,serif'; c.fillStyle = '#ffd0c8'; c.fillText(T.b, W / 2, H / 2 - 8); c.globalAlpha = 1; c.textAlign = 'left'; }
}
function rysujScene(c) {
  const S = G.scena, l = S.linie[S.i]; if (!l) return;
  c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, W, 46); c.fillRect(0, H - 46, W, 46);
  const y = 58, a = Math.min(1, S.t * 5); c.globalAlpha = a;
  c.fillStyle = 'rgba(12,8,6,.9)'; c.strokeStyle = '#7a5a28'; c.lineWidth = 2; c.beginPath(); rr(c, 90, y, W - 180, 112, 10); c.fill(); c.stroke();
  portret(c, l[0], 150, y + 56, 40);
  c.font = '700 15px Cinzel'; c.fillStyle = '#ffd34a'; c.fillText(l[0].toUpperCase(), 210, y + 30);
  c.font = '500 18px "Alegreya Sans"'; c.fillStyle = '#f1e6cf';
  const pokaz = l[1].slice(0, Math.floor(S.t * 60)); const words = pokaz.split(' '); let line = '', yy = y + 58; for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > W - 330 && line) { c.fillText(line, 210, yy); yy += 22; line = w; } else line = t; } c.fillText(line, 210, yy);
  c.font = '600 13px "Alegreya Sans"'; c.fillStyle = `rgba(243,221,146,${.5 + .5 * Math.sin(G.t * 4)})`; c.textAlign = 'right'; c.fillText(nazwaKl('jump') + ' — dalej · ' + nazwaKl('pomin') + ' — pomiń', W - 110, y + 100); c.textAlign = 'left'; c.globalAlpha = 1;
}
function rysuj(dt) {
  const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height);
  c.setTransform(K, 0, 0, K, OX, OY); c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
  const sh = G.shake > 0 ? [rnd(-G.shake, G.shake), rnd(-G.shake, G.shake)] : [0, 0];
  c.save(); c.translate(sh[0] * .4, sh[1] * .4); rysujTlo(c, G.camX, G.t); nocTlo(c); rysujBitwe(c); c.restore();
  c.save(); c.translate(-G.camX + sh[0], sh[1]);
  if (G.arena) [G.arena[0], G.arena[1]].forEach(x => { const g = c.createLinearGradient(x - 20, 0, x + 20, 0); g.addColorStop(0, 'rgba(255,190,90,0)'); g.addColorStop(.5, 'rgba(255,190,90,.35)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(x - 20, GROUND - 220, 40, 220); });
  rysujPlatformy(c);
  for (const t of G.trupy) { c.save(); c.globalAlpha = clamp((3.2 - t.t) / .7, 0, 1); if (t.t < .2 && ileKlatek(t.rig, 'smierc') === 1 && ileKlatek(t.rig, 'zamach') && ZWINNE.has(t.rig)) rysujKlatke(c, t.rig, 'stoi', t.x, t.y, t.face, t.sc, { rot: -1.25 * (t.t / .2) * (t.t / .2), dy: 4 }); else rysujKlatke(c, t.rig, 'smierc', t.x, t.y, t.face, t.sc, { i: Math.min(ileKlatek(t.rig, 'smierc') - 1, Math.floor(t.t / .13)) }); c.restore(); }
  for (const d of G.drops) rysujKule(c, d);
  const cien = (x, y, r) => { c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(x, y + 3, r, 7, 0, 0, 7); c.fill(); };
  rysujPortal(c);
  if (G.przedmiot && G.przedmiot.on) { const Pq = G.przedmiot, im = obraz(Pq.obraz); Pq.t += 1 / 60; if (im) { const px = G.p.x + G.p.face * 48, py = (G.podlogaSceny || GROUND) - 150 + Math.sin(Pq.t * 2.5) * 6, w = im.naturalWidth * Pq.skala, h = im.naturalHeight * Pq.skala; glow(c, px, py - h * .35, 50, 'rgba(170,230,255,.45)'); c.globalAlpha = Math.min(1, Pq.t * 1.5); c.drawImage(im, px - w / 2, py - h / 2, w, h); c.globalAlpha = 1; } }
  rysujOltarz(c); rysujZywioly(c); rysuj10Ziemia(c); rysuj11Ziemia(c); rysuj12Ziemia(c); rysujHZiemia(c); rysujKZiemia(c); rysujTZiemia(c); rysuj3Ziemia(c); rysuj4Ziemia(c); rysuj5Ziemia(c); rysuj6Ziemia(c); rysuj7Ziemia(c); rysujMurZiemia(c); rysujRkZiemia(c); rysujZuZiemia(c); rysujGLZiemia(c); rysujSZiemia(c); rysujVZiemia(c);
  for (const q of (G.kaluze || [])) { const a = clamp(Math.min(q.t / .3, (q.czas - q.t) / 1), 0, 1); rysujDoWys(c, q.rig || 'meduza', 'kaluza', 0, q.x, GROUND + 8, (q.szer || 55) * .32, 1, .8 * a); }
  for (const n of G.npc) { if (n.ukryty) continue; if (maKlatki(n.postac)) { const PN = POSTACIE[n.postac], idzie = Math.abs(n.vx) > 10 && PN.klatki.chod; const st = idzie ? 'chod' : pozaSceny(n, PN, n.klatka && PN.klatki[n.klatka] ? n.klatka : 'stoi'); if (PN.cien !== false && !n.bezCienia) cien(n.x, n.y, 34 * (PN.cienSkala || 1));
      const iR = n.razT != null ? Math.min([].concat(PN.klatki[st]).length - 1, Math.floor((G.t - n.razT) * (PN.tempoRaz || 4))) : null;
      if (PN.poswiata) glow(c, n.x, n.y - wzrost(n.postac, n.sk || PN.skala, .5), wzrost(n.postac, n.sk || PN.skala, .75), PN.poswiata);
      if (n.zaslonaY != null) { c.save(); c.beginPath(); c.rect(n.x - 600, -2000, 1200, n.zaslonaY + 2000); c.clip(); }
      rysujKlatke(c, n.postac, st, n.x, n.y, n.face, n.sk || PN.skala || HB.skala, { i: idzie ? Math.floor(n.walk * 1.2) : n.idx != null ? n.idx : iR != null ? iR : Math.floor(G.t * (st === 'stoi' ? 2 : 4)) });
      const SW = PN.swiatlo && PN.swiatlo[st]; if (SW) { const q = (PN.skalaObrazkow || 1) * (n.sk || PN.skala || 1), lx = n.x + SW[0] * q * n.face, ly = n.y + SW[1] * q; glow(c, lx, ly, SW[2] * (1 + .08 * Math.sin(G.t * 5)), `rgba(${SW[3]},.4)`); if (SW[4] && Math.random() < .35) G.parts.push({ x: lx + rnd(-16, 16), y: ly + rnd(-4, 14), vx: rnd(-12, 12), vy: rnd(-70, -25), life: .8, max: .8, col: Math.random() < .5 ? '#bfe0ff' : '#7fb4ff', size: 2.5, grav: 0 }); }
      if (n.zaslonaY != null) c.restore(); }
    else { cien(n.x, n.y, 34); rysujRig(c, n.postac, n.x, n.y, n.face, n.sk || SKALA_RIG, n.anim); } }
  for (const m of (G.mgly || [])) { const kon = m.czas - m.t, k = m.t < .22 ? 1 : kon < .35 ? 4 : 2 + Math.floor(m.t / .4 + (m.x % 3)) % 2, s = m.r * 2.9 / 320 * (1 + .03 * Math.sin(m.t * 3)), im = obraz(EFV('mglaz' + k)), al = Math.min(1, kon / .35) * .9; glow(c, m.x, GROUND - 25, m.r * 1.3, `rgba(110,230,60,${.2 * al})`);   // namalowana trująca mgła (arkusz autora)
    if (im) { if (k === 2 || k === 3) obrS(c, EFV('mglaz' + (5 - k)), m.x - m.r * .25, GROUND + 4, im.naturalHeight * s * .85, { face: -1, alfa: al * .75 }); obrS(c, EFV('mglaz' + k), m.x, GROUND + 9, im.naturalHeight * s, { alfa: al }); } }
  for (const k of (G.korzenie || [])) { if (k.t < k.war) { const pul = .5 + .5 * Math.sin(G.t * 20); c.strokeStyle = k.kamien ? `rgba(255,180,60,${.4 + .4 * pul})` : `rgba(150,255,90,${.4 + .4 * pul})`; c.lineWidth = 3; c.beginPath(); c.ellipse(k.x, GROUND, 46, 10, 0, 0, 7); c.stroke(); }
    else if (k.kamien) { const u = k.t - k.war, wz = Math.min(1, u / .09), kon = (k.trzyma || .55) - u, wy = 112; glow(c, k.x, GROUND - 40, 70, 'rgba(255,170,60,.22)');   // namalowane kamienne kolce wyrastają z ziemi
      c.save(); c.beginPath(); c.rect(k.x - 90, 0, 180, GROUND + 12); c.clip(); obrS(c, EFV('kolcek'), k.x, GROUND + 12 + wy * (1 - wz), wy, { alfa: clamp(kon / .14, 0, 1) }); c.restore(); }
    else { const u = k.t - k.war, kon = (k.trzyma || .55) - u, n = u < .07 ? 1 : kon < .16 ? 4 : k.trzyma > 1 ? 3 : 2, im = obraz(EFV('korz' + n)); glow(c, k.x, GROUND - 40, 70, 'rgba(120,255,110,.22)'); if (im) obrS(c, EFV('korz' + n), k.x, GROUND + 8, im.naturalHeight * .3, { alfa: n === 4 ? clamp(kon / .12, 0, 1) : 1 }); } }   // namalowane korzenie: kiełkują, kolce (albo uścisk, gdy trzymają), kruszą się
  for (const k of (G.stalaktyty || [])) { const sp = clamp((k.t - k.war) / .22, 0, 1), z = clamp(k.t / k.war, 0, 1);
    if (!k.upadl) { c.fillStyle = `rgba(0,0,0,${.15 + .35 * z})`; c.beginPath(); c.ellipse(k.x, GROUND - 2, k.r * (.4 + .6 * z), 7 + 3 * z, 0, 0, 7); c.fill(); const pul = .5 + .5 * Math.sin(G.t * 22); c.strokeStyle = `rgba(255,150,60,${(.3 + .4 * pul) * z})`; c.lineWidth = 2; c.stroke(); if (Math.random() < .3) G.parts.push({ x: k.x + rnd(-10, 10), y: 10, vx: 0, vy: rnd(80, 160), life: .6, max: .6, col: '#6b5f52', size: rnd(2, 4), grav: 600 }); }
    const ty = k.upadl ? GROUND + 6 : lerp(-20, GROUND + 6, sp * sp), dl = 70 * k.sk, sz = 15 * k.sk, a = k.upadl ? clamp(1 - (k.t - k.war - .22) / .85, 0, 1) : 1;
    const PR = POSTACIE.prorok && POSTACIE.prorok.klatki;
    if (PR && PR.stalaktyt && (k.t >= k.war * .55 || k.upadl)) { if (k.upadl) rysujDoWys(c, 'prorok', 'gruz', 0, k.x, GROUND + 10, 36 * k.sk, 1, a); else rysujDoWys(c, 'prorok', 'stalaktyt', 0, k.x, ty, 104 * k.sk, 1, 1); }
    else if (k.t >= k.war * .55 || k.upadl) { c.save(); c.globalAlpha = a; c.translate(k.x, ty); if (k.upadl) c.rotate(.12); c.beginPath(); c.moveTo(-sz, -dl); c.lineTo(sz, -dl); c.lineTo(sz * .35, -dl * .35); c.lineTo(0, 0); c.lineTo(-sz * .4, -dl * .45); c.closePath(); c.fillStyle = '#7a6d5e'; c.fill(); c.strokeStyle = '#2e261e'; c.lineWidth = 2.5; c.stroke(); c.fillStyle = 'rgba(255,190,90,.45)'; c.fillRect(-sz * .15, -dl * .9, sz * .3, dl * .4); c.restore(); } }
  for (const d of (G.duchy || [])) if (POSTACIE.wilk) { c.save(); c.globalAlpha = .62; c.filter = 'sepia(1) hue-rotate(70deg) saturate(3) brightness(1.4)'; rysujKlatke(c, 'wilk', POSTACIE.wilk.klatki.bieg ? 'bieg' : 'stoi', d.x, GROUND, d.dir, (WROGOWIE.wolf.skala || .64), { i: Math.floor(d.walk) }); c.restore(); glow(c, d.x, GROUND - 40, 60, 'rgba(140,255,160,.25)'); }
  if (G.klatka && POSTACIE.klatka) { const KL = G.klatka, KD = (BOSS() || {}).klatka || {}, wp = KD.wiezien || 'nieznajomy', ws = KD.wiezienSkala || (POSTACIE[wp] && POSTACIE[wp].skala) || .34, w = KL.w;
    const rysujW = () => { if (!POSTACIE[wp]) return; let n = w.stan, i = Math.floor(G.t * 1.5); if (!KL.otwarta) n = KL.krzyk > 0 ? 'krzyk' : 'siedzi'; if (n === 'chod') i = Math.floor(w.walk * 1.2); if (!POSTACIE[wp].klatki[n]) n = 'stoi'; rysujKlatke(c, wp, n, w.x, GROUND - (KL.otwarta && w.cel != null && Math.abs(w.x - KL.x) > 40 ? 0 : (KD.podest || 18)), w.face, ws, { i }); };
    if (KL.otwarta && w.cel != null && Math.abs(w.x - KL.x) > 40) { rysujKlatke(c, 'klatka', 'klatka', KL.x, GROUND + 4, 1, KL.sc, { i: 1 }); rysujW(); }
    else { if (!KL.otwarta) glow(c, KL.x, GROUND - 70, 78, 'rgba(200,185,235,.5)'); rysujW(); rysujKlatke(c, 'klatka', 'klatka', KL.x, GROUND + 4, 1, KL.sc, { i: KL.otwarta ? 1 : 0 }); } }
  if (G.dzialo && POSTACIE.dzialo) { const D = G.dzialo; rysujKlatke(c, 'dzialo', 'dzialo', D.x, GROUND + 6, -1, D.sc, { i: D.stan === 'lont' ? 1 : D.stan === 'strzal' && D.t < 1.3 ? 2 : 0, dx: D.stan === 'strzal' && D.t < .25 ? -8 : 0 }); }
  if (G.promien) { const P = G.promien, k = Math.min(1, P.t / .08) * (P.t > P.d - .15 ? Math.max(0, (P.d - P.t) / .15) : 1), xa = Math.min(P.x0, P.x1), xb = Math.max(P.x0, P.x1);
    if (!promienV(c, P, k)) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [hh, col] of [[34, 'rgba(255,150,40,.25)'], [18, 'rgba(255,200,90,.6)'], [6, 'rgba(255,250,220,.95)']]) { c.fillStyle = col; c.fillRect(xa, P.y - hh * k / 2, xb - xa, hh * k); } c.restore(); } }
  rysujObserwatora(c); dlaBossow(b => { if (b.alpha > .02) { cien(b.x, GROUND, 50); rysujBossa(c, b); } });
  for (const e of G.enemies) if (!e.dead && !e.pod && !(e.def.spec || {}).krysztal) cien(e.x, GROUND, e.w * .6);
  for (const e of G.enemies) if (!e.dead && e.state !== 'strike' && e.state !== 'wybuch') rysujWroga(c, e);
  if (G.soj) rysujSojusznika(c, G.soj);   // sojusznik przed tłumem wrogów
  const p = G.p; const podl = G.platformy.find(pl => p.x > pl.x && p.x < pl.x + pl.w && p.y <= pl.y + 1); cien(p.x, podl ? podl.y - 4 : (G.podlogaSceny || GROUND), 38 * Math.max(.4, 1 - ((podl ? podl.y : GROUND) - p.y) / 300));
  if (G.tow && !G.ukryjBohatera) rysujTowarzysza(c, G.tow); if (G.tow2 && !G.ukryjBohatera) rysujTowarzysza(c, G.tow2);
  poswiataS(c, p); c.save(); if (p.iframes > 0 && !p.dead && !p.akcja && G.stan === 'gra' && Math.floor(G.t * 16) % 2) c.globalAlpha = .6; if (p.dead && !maKlatki(HB.postac)) c.globalAlpha = Math.max(0, 1.6 - p.dieT); rysujGracza(c, p); if (p.flash > 0 && Math.floor(G.t * 20) % 2 === 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha *= .5; rysujGracza(c, p); } c.restore();
  for (const e of G.enemies) if (!e.dead && (e.state === 'strike' || e.state === 'wybuch')) rysujWroga(c, e);   // atakujący wróg na pierwszym planie
  if (p.ogl > 0) for (let i = 0; i < 4; i++) { const a = G.t * 6 + i * 1.57; c.fillStyle = '#ffd34a'; c.beginPath(); c.arc(p.x + Math.cos(a) * 22, p.y - 150 + Math.sin(a) * 6, 4, 0, 7); c.fill(); }
  if (!stylV()) rysujSlady(c, p, G.t);
  for (const q of G.projs) rysujPocisk(c, q);
  rysuj10Gora(c); rysuj11Gora(c); rysuj12Gora(c); rysujHGora(c); rysujKGora(c); rysujTGora(c); rysuj3Gora(c); rysuj4Gora(c); rysuj5Gora(c); rysujRkGora(c); rysujZuGora(c); rysujCHGora(c); rysujGLGora(c); rysujSGora(c); rysujVGora(c);
  for (const f of (G.fale || [])) if (f.obraz) rysujDoWys(c, 'rekwizyty', f.obraz, 0, f.x, GROUND + 8, 95, f.dir < 0 ? 1 : -1, .95);
  for (const f of (G.fale || [])) if (f.obrazV) { const i = f.t < .12 ? 1 : 2 + Math.floor(f.t / .09) % 2; const Z = f.obrazV === 'falaz', sk = f.skV || 1; glow(c, f.x, GROUND - 40, 90, Z ? `rgba(255,170,60,${.28 * sk})` : 'rgba(255,50,40,.28)'); obrS(c, EFV(f.obrazV + i), f.x - f.dir * 14, GROUND + (Z ? 14 : 9), Z ? (i === 1 ? 66 : i === 2 ? 98 : 91) * sk : i === 1 ? 78 : 122, { face: f.dir }); }   // falaz = kamienna fala (ołtarz, Prorok)
  for (const f of (G.fale || [])) if (f.kolor && !f.obrazV && /^#(7fd4ff|4aa8ff)$/.test(f.kolor)) { glow(c, f.x, GROUND - 40, 90, 'rgba(90,180,255,.25)'); rysujDoWys(c, 'nadina_fx', 'tsunami', f.t < .14 ? 0 : 1, f.x - f.dir * 26, GROUND + 12, 138 + 5 * Math.sin(f.t * 18), f.dir, .97); } else if (f.kolor && !f.obrazV) { c.save(); c.globalAlpha = .85; c.strokeStyle = f.kolor; c.lineWidth = 8; c.shadowColor = f.kolor; c.shadowBlur = 18; c.beginPath(); c.arc(f.x - f.dir * 36, GROUND - 6, 56, f.dir > 0 ? -1.3 : Math.PI + 1.3 - 2.2, f.dir > 0 ? .1 : Math.PI + 1.2, false); c.stroke(); c.restore(); }
  for (const f of G.fx) if (f.k === 'wybuch') { const P = null; if (!P) wybuchV(c, f); else if (P) { const im = obraz(P.folder + '/' + P.klatki.wybuch[0]); const s = im ? f.R * 2.3 / im.naturalWidth : .6; c.save(); c.globalAlpha = Math.min(1, 2.2 * (1 - f.t / f.d)); rysujKlatke(c, 'wybuch', 'wybuch', f.x, f.y + 8, 1, s, { i: f.t / f.d < .35 ? 0 : 1 }); c.restore(); } else glow(c, f.x, f.y - 30, f.R, 'rgba(255,140,40,.6)'); }
  for (const f of G.fx) if (f.k === 'ring') { const k = f.t / f.d; c.strokeStyle = `rgba(${f.col},${1 - k})`; c.lineWidth = 8 * (1 - k) + 1; c.beginPath(); if (f.flat) c.ellipse(f.x, f.y, lerp(f.r, f.R, k), lerp(f.r, f.R, k) * .25, 0, 0, 7); else c.arc(f.x, f.y, lerp(f.r, f.R, k), 0, 7); c.stroke(); }
  for (const q of G.parts) { c.globalAlpha = Math.max(0, q.life / q.max); c.fillStyle = q.col; c.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size); } c.globalAlpha = 1;
  for (const t of G.texts) { c.globalAlpha = 1 - t.t; c.font = `700 ${t.size}px "Alegreya Sans",sans-serif`; c.textAlign = 'center'; c.fillStyle = '#000'; c.fillText(t.s, t.x + 1.5, t.y + 1.5); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y); } c.globalAlpha = 1; c.textAlign = 'left';
  c.restore();
  if (JAK() !== 'niska') c.drawImage(winieta(), 0, 0, W, H);
  if (p.hp / p.max < .3 && !p.dead) { c.fillStyle = `rgba(160,0,0,${.12 + .08 * Math.sin(G.t * 6)})`; c.fillRect(0, 0, W, H); }
  for (const f of G.fx) if (f.k === 'flash') { c.fillStyle = `rgba(${f.col || '255,220,200'},${.5 * (1 - f.t / f.d)})`; c.fillRect(0, 0, W, H); }
  rysujHUD(c);
  if (window.OPCJE && OPCJE.fps) { c.font = '700 12px monospace'; c.textAlign = 'right'; c.fillStyle = '#000'; c.fillText(Math.round(FPS) + ' FPS', W - 7, H - 25); c.fillStyle = FPS < 50 ? '#ff8a6a' : '#9f9'; c.fillText(Math.round(FPS) + ' FPS', W - 8, H - 26); c.textAlign = 'left'; }
  c.restore();
}

/* ===================== EFEKTY WALKI 2 (V) — Redan, Matrox i starsi wrogowie =====================
   stylV: kolory efektów bohatera z mieczem (kto tu jest, ten ma nowe efekty zamiast białych łuków z rysujSlady).
   ZWINNE: starsze postacie, które dostają płynniejszy ruch (oddech, pochylenie w biegu, sprężynowanie po ciosie). */
const STYL_V = {
  redan_klatki: { ob: 'stal', rdzen: '255,255,255', kol: '150,200,255', cien: '60,110,220', iskra: '#ffe2a0', kryt: '255,205,90' },
  matrox: { ob: 'fiolet', rdzen: '245,235,255', kol: '175,130,255', cien: '80,40,160', iskra: '#d9c2ff', kryt: '255,120,200' } };
const ZWINNE = new Set(['redan_klatki', 'bestia_redana', 'bestia_matroxa', 'matrox', 'garros_klatki', 'czerwony_bandyta', 'nozownik_klatki', 'zbir_klatki', 'wilk', 'alfa', 'nadu', 'balkar', 'prochownik', 'wilkolak', 'vlad', 'rozpruwacz', 'morgrim', 'dzik', 'niedzwiedz', 'kultysta', 'wedrowiec', 'odstepca', 'zywiolak', 'odlamek', 'prorok', 'toczyglaz', 'magnetyt', 'meduza', 'krab', 'topielica', 'awatar_ziemi', 'awatar_wody', 'salamandra', 'iskrzak', 'zarowiec', 'wichrzyk', 'harpia', 'chmurnik', 'awatar_ognia', 'awatar_wiatru', 'zaklinacz', 'spetany', 'nadzorca', 'smolarz', 'wiazacz', 'nadina', 'dobosz', 'sieciarz', 'pieczetnik', 'psiarz', 'ogar']);
const stylV = () => HB && STYL_V[HB.postac];
const maloV = () => JAK() === 'niska';
function initV() { G.efV = []; G.cieniV = []; G.pekV = []; G.iluV = null; }
function dodV(o) { if (!G.efV) return; o.t = 0; G.efV.push(o); if (G.efV.length > 70) G.efV.shift(); return o; }
function iskryV(x, y, n, dir, col, v = 380) { if (maloV()) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const a = rnd(-.95, .75), s = rnd(.35, 1) * v; dodV({ n: 'iskra', x, y, vx: Math.cos(a) * s * dir, vy: Math.sin(a) * s, d: rnd(.16, .36), col, g: 700, wys: rnd(1.5, 3) }); } }
function kurzV(x, y, n, dir, col = '190,165,130') { if (maloV()) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) dodV({ n: 'kurz', x: x + rnd(-14, 14), y: y - rnd(0, 8), vx: dir * rnd(20, 130) + rnd(-25, 25), vy: -rnd(8, 50), d: rnd(.4, .8), r: rnd(7, 16), col }); }
// Matrox: kłąb dymu (Shift, E, cienie), krzyżowe cięcie z cienia i błysk noża — wszystko z arkuszy
function dymV(x, y, m = 1, tyl = 0, obr = 'dym') { dodV({ n: 'dym', obr, x, y, m, tyl, d: .62 }); }
function iksV(e) { dodV({ n: 'iks', x: e.x, y: e.y - (e.h || 100) * .52, d: .34 }); }
// postacie w scenach (pole zywy w postacie.js): kto mówi, ten gestykuluje, a reszta czasem zmienia pozę. Animacja podana w misji ma pierwszeństwo
const MOWCY = { Mael: 'mael', Kaz: 'kaz', Czarodziejka: 'czarodziejka', 'Strażnik': 'straznik_kazoranu', Broks: 'broks', Wortes: 'wortes', Ondar: 'ondar', 'Strażnik Nerudii': 'straznik_nerudii', Thorvald: 'thorvald', Aranshe: 'aranshe', Naquil: 'naquil', Wazzum: 'wazzum', Ajris: 'ajris', Tomir: 'zwiadowca', Nadina: 'nadina' };
function pozaSceny(n, PN, st) { if (!PN.zywy || st !== 'stoi') return st; const S = G.stan === 'scena' && G.scena, L = S && S.linie[S.i]; if (!L) return st;
  if (MOWCY[L[0]] === n.postac) return PN.klatki.rozkaz && S.i % 3 === 2 ? 'rozkaz' : PN.klatki.mowi ? 'mowi' : st; return PN.klatki.slucha && (S.i + n.postac.length) % 4 < 2 ? 'slucha' : st; }
const EFV = n => 'assets/postacie/efekty/' + n + '.png';
// namalowane cięcie (ciecie_* / zanik_* w kolorze S.ob): odsłania się wzdłuż łuku, na końcu strzępi się i gaśnie. Prawa krawędź łuku = zasięg ciosu
function cieciaV(c, S, R, k, wGore) { const st = k > .62, im = obraz(EFV((st ? 'zanik_' : 'ciecie_') + (S.ob || 'stal'))); if (!im) return; const h = R * 1.66, s = (st ? h * .95 : h) / im.naturalHeight, w = im.naturalWidth * s; c.save(); if (wGore) c.scale(1, -1);
  if (k < .3) { const a = lerp(-1.5, 1.7, easeOut(k / .3)); c.beginPath(); c.moveTo(-R * .25, 0); c.arc(-R * .25, 0, R * 3, -2.4, a); c.closePath(); c.clip(); }
  c.globalAlpha *= .86 * (st ? Math.max(0, 1 - (k - .62) / .38) : 1); c.drawImage(im, R * 1.3 - w + (st ? R * .06 : 0), -im.naturalHeight * s / 2, w, im.naturalHeight * s); c.restore(); }
// klatki zapętlane: start, potem 2 i 3 na zmianę, na końcu 4
function petlaV(c, n, t, d, x, y, s, o = {}) { const p = o.start || .07, q = o.koniec || .12, i = t < p ? 1 : t > d - q ? 4 : 2 + Math.floor((t - p) / (o.tempo || .06)) % 2, im = obraz(EFV(n + i)); if (im) obrS(c, EFV(n + i), x, y, im.naturalHeight * s, { face: o.face || 1, srodek: o.srodek, alfa: (o.alfa || 1) * (i === 4 ? clamp((d - t) / q, 0, 1) : 1) }); }
// pchnięcie: wąski grot światła
function grotV(c, dl, gr, S, alfa) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [m, col, al] of [[2.1, S.cien, .4], [1.2, S.kol, .65], [.45, S.rdzen, 1]]) { c.fillStyle = `rgba(${col},${alfa * al})`; c.beginPath(); c.moveTo(-dl * .18, 0); c.quadraticCurveTo(dl * .55, -gr * m, dl, 0); c.quadraticCurveTo(dl * .55, gr * m, -dl * .18, 0); c.fill(); } c.restore(); }
function cienV(rig, kl, i, x, y, face, sk, col, d = .24) { if (!G.cieniV) return; G.cieniV.push({ rig, kl, i, x, y, face, sk, col, d, t: 0 }); if (G.cieniV.length > 14) G.cieniV.shift(); }
// namalowany efekt: lista klatek z assets/postacie/efekty, progi = kiedy zmienia się klatka (0..1)
const PROGI_V = [.13, .42, .7];
function obrazV(c, n, k, x, y, skala, o = {}) { const i = k < PROGI_V[0] ? 1 : k < PROGI_V[1] ? 2 : k < PROGI_V[2] ? 3 : 4, im = obraz('assets/postacie/efekty/' + n + i + '.png'); if (!im) return; const p0 = i > 1 ? PROGI_V[i - 2] : 0, p1 = i < 4 ? PROGI_V[i - 1] : 1, u = (k - p0) / (p1 - p0), s = skala * (.94 + .1 * u); obrS(c, 'assets/postacie/efekty/' + n + i + '.png', x, y - (i === 4 ? (o.unosi || 0) * u : 0), im.naturalHeight * s, { face: o.face || 1, srodek: o.srodek, alfa: i === 4 ? 1 - u : 1 }); }
function pekniecieV(x, R) { G.pekV.push({ x, R, t: 0, d: .62 }); }
// --- zdarzenia umiejętności bohatera ---
function aktV(a, p, f, u) { const S = stylV(); if (!S || !G.efV) return; const tr = p.trucBuff > 0 ? { ob: 'jad', rdzen: '240,255,225', kol: '140,255,90', cien: '40,140,40', iskra: '#b8ff7a', kryt: S.kryt } : S; if (p.niew > 0) return;
  if (a.typ === 'kombo' && !a.vv && a.t >= .1) { a.vv = 1; if (a.kombo === 2) { dodV({ n: 'grot', S: tr, f, d: .26, p }); kurzV(p.x - f * 12, p.y, 4, -f); } else dodV({ n: 'sierp', S: tr, f, nr: a.kombo, d: .27, p }); }
  if (a.typ === 'tarcza' && !a.vv && a.t >= .1) { a.vv = 1; dodV({ n: 'puklerz', x: p.x + f * 46, y: p.y - 66, f, d: .42, S }); kurzV(p.x + f * 30, p.y, 8, f); }
  if (a.typ === 'szarza') { a.vc = (a.vc || 0) - 1; if (a.vc <= 0) { a.vc = 3; const [n, i] = klatkaGracza(p); cienV(HB.postac, n, i, p.x, p.y, f, HB.skala, '255,190,90'); kurzV(p.x - f * 20, p.y, 2, -f); } if (!a.vv) { a.vv = 1; dodV({ n: 'klin', f, d: a.dur, p }); } }
  if (a.typ === 'wir') { if (!a.vv) { a.vv = 1; G.iluV = { t: 0, d: a.dur, S, p }; } if (Math.random() < .5) kurzV(p.x + rnd(-80, 80), p.y, 1, Math.random() < .5 ? 1 : -1); if (Math.random() < .55) { const s = Math.random() < .5 ? 1 : -1; iskryV(p.x + s * 105, p.y - rnd(35, 85), 1, s, S.iskra, 260); } }
  if (a.typ === 'skok') { if (!a.lad) { a.vc = (a.vc || 0) - 1; if (a.vc <= 0 && !p.onGround) { a.vc = 4; const [n, i] = klatkaGracza(p); cienV(HB.postac, n, i, p.x, p.y, f, HB.skala, p.vy > 0 ? '255,200,110' : '150,200,255', .3); } } else if (!a.vl) { a.vl = 1; const x = p.x + f * 40; pekniecieV(x, 165, '255,190,90'); for (const s of [1, -1]) { kurzV(x, GROUND, 7, s * 2.2); kurzV(x, p.y, 10, s * 1.8); iskryV(x, p.y - 6, 8, s, '#ffd98a', 480); } } } }
// --- trafienie: błysk w kształcie cięcia, iskry ---
function trafV(e, dir, kryt, o) { e.sprV = 1; const S = stylV(); if (!S || !o.u || !G.efV || !['kombo', 'tarcza', 'szarza', 'wir', 'cien', 'noze', 'skok'].includes(o.u.typ)) return; const x = e.x - dir * Math.min(22, (e.w || 40) * .3), y = e.y - (e.h || 100) * rnd(.45, .62);
  if (o.u.typ === 'noze') { dodV({ n: 'blysk', x, y, rot: rnd(-.5, .5), d: .2 }); iskryV(x, y, kryt ? 9 : 4, dir || 1, S.iskra, 360); return; } if (o.u.typ === 'cien') { iskryV(x, y, 12, dir || 1, S.iskra, 520); return; }
  dodV({ n: 'trafienie', x, y, rot: rnd(-.6, .6), R: kryt ? 74 : 46, d: kryt ? .26 : .18, S, kryt }); iskryV(x, y, kryt ? 12 : 6, dir || 1, kryt ? '#ffd65a' : S.iskra, kryt ? 520 : 380); }
const BAND_V = { ob: 'ogien', rdzen: '255,245,225', kol: '255,170,110', cien: '170,50,30' }, KREW_V = { ob: 'krew', rdzen: '255,235,220', kol: '255,90,60', cien: '190,15,25' }, STAL_V = { ob: 'kosc', rdzen: '255,255,250', kol: '235,205,170', cien: '150,70,50' };
function aktualizujV(dt) { if (!G.efV) return;
  for (const q of G.efV) { q.t += dt; if (q.vx != null) { q.x += q.vx * dt; q.y += q.vy * dt; if (q.g) q.vy += q.g * dt; else { q.vx *= Math.pow(.15, dt); q.vy *= Math.pow(.2, dt); } if (q.g && q.y > GROUND) { q.y = GROUND; q.vy *= -.35; } } } G.efV = G.efV.filter(q => q.t < q.d);
  for (const q of G.cieniV) q.t += dt; G.cieniV = G.cieniV.filter(q => q.t < q.d); for (const q of G.pekV) q.t += dt; G.pekV = G.pekV.filter(q => q.t < q.d);
  if (G.iluV) { const I = G.iluV; I.t += dt; if (I.t >= I.d || !I.p.akcja || I.p.akcja.typ !== 'wir') G.iluV = null; }
  const spr = q => { q.sprV = Math.max(0, (q.sprV || 0) - dt * 5.5); const v = q.vx || 0; q.pochV = (q.pochV || 0) + (clamp(v / 900, -.16, .16) - (q.pochV || 0)) * Math.min(1, dt * 9); }; spr(G.p);
  for (const e of G.enemies) { spr(e); const r = e.def.rig; if (e.dead) continue;
    if (r === 'odstepca') { if (e.wyskokT > 0) { if (!e.vvK) { e.vvK = 1; G.pekV.push({ x: e.x, R: 100, t: 0, d: 1.6, krater: 1 }); for (const s of [1, -1]) kurzV(e.x, GROUND, 7, s * 2); } } else e.vvK = 0; }
    if (r === 'nadzorca') { if (e.state === 'bicz' && e.bDone) { if (!e.vvB) { e.vvB = 1; const cB = e.celB; biczV(e, cB ? clamp(Math.abs(cB.x - e.x) - 50, 110, 290) : 150); } } else if (e.state !== 'bicz') e.vvB = 0; }
    if (r === 'ogar') { if (e.state === 'skokP') { e.kV = (e.kV || 0) - dt; if (e.kV <= 0) { e.kV = .05; cienV('ogar', 'skok', 0, e.x, e.y, e.face, e.def.sc, '200,205,215', .2); } if (e.trafil && !e.vvK) { e.vvK = 1; dodV({ n: 'kly', kly: 1, f: e.face, d: .28, p: e, sk: 1, dx: 1.5, dy: .9 }); } e.vvL = 1; } else if (e.vvL) { e.vvL = 0; e.vvK = 0; kurzV(e.x, GROUND, 5, 1.4); kurzV(e.x, GROUND, 5, -1.4); } }
    if (r === 'zaklinacz') { if (e.state === 'znika' || e.state === 'pojawia') { if (e.vvZ !== e.state) { e.vvZ = e.state; dymV(e.x, e.y, .95); } } else e.vvZ = 0; }
    if (r === 'zarowiec') { if (e.state === 'wybucha') { if (!e.vvW) { e.vvW = 1; G.fx.push({ k: 'wybuch', x: e.x, y: GROUND, R: 150, t: 0, d: .8 }); } } else e.vvW = 0; }
    if (r === 'wichrzyk') { if (e.state === 'podmuch') { e.kV = (e.kV || 0) - dt; if (e.kV <= 0) { e.kV = .13; dodV({ n: 'smuga', f: e.face, x: e.x + e.face * 70, y: e.y - 62 + rnd(-16, 16), d: .5 }); } } else e.kV = 0; }
    if (r === 'harpia') { if (e.state === 'pikuje') { e.kV = (e.kV || 0) - dt; if (e.kV <= 0) { e.kV = .05; cienV('harpia', 'nurkuje', 0, e.x, e.y, e.face, e.def.sc, '170,220,255', .26); } e.vvL = 1; } else if (e.vvL) { e.vvL = 0; for (const s of [1, -1]) kurzV(e.x, GROUND, 7, s * 1.8); } }
    if (e.state === 'strike') { if (!e.vvS) { e.vvS = 1; if (r === 'odlamek') dodV({ n: 'kly', f: e.face, d: .24, p: e, sk: .8, dx: 1.2, dy: 1 }); if (r === 'toczyglaz') dodV({ n: 'kly', f: e.face, d: .28, p: e, sk: 1.1, dx: 1.7, dy: 1.2 }); if (r === 'topielica') dodV({ n: 'kly', f: e.face, d: .3, p: e, sk: 1.15, dx: 1.7, dy: 2.2 }); if (r === 'krab') { dodV({ n: 'kly', kly: 1, f: e.face, d: .3, p: e, sk: 1.05, dx: 1.9, dy: 1.1 }); kurzV(e.x + e.face * 70, GROUND, 4, e.face); } if (r === 'sieciarz') dodV({ n: 'grot', S: { ob: 'stal' }, f: e.face, d: .28, p: e, w: 150, yy: 74, dx: 14 }); if (r === 'psiarz') { dodV({ n: 'sierp', S: BAND_V, f: e.face, nr: 0, d: .32, p: e, R: 96, yy: 70 }); kurzV(e.x + e.face * 50, GROUND, 5, e.face); } if (r === 'ogar') dodV({ n: 'kly', kly: 1, f: e.face, d: .26, p: e, sk: .85, dx: 1.5, dy: .9 }); if (r === 'dobosz') iskryV(e.x + e.face * 82, e.y - 78, 5, e.face, '#ffe2a0', 220); if (r === 'pieczetnik') iskryV(e.x + e.face * 62, e.y - 98, 8, e.face, '#d29bff', 340); if (r === 'nadzorca') biczV(e, 128); if (r === 'spetany') { dodV({ n: 'sierp', S: WODA_V, f: e.face, nr: 0, d: .32, p: e, R: 92, yy: 62 }); if (Math.random() < .6) rozpryskV(e.x + e.face * 80, GROUND, 62, .42); } if (r === 'zaklinacz') iskryV(e.x + e.face * 62, e.y - 92, 10, e.face, '#d29bff', 360); if (r === 'smolarz') kurzV(e.x + e.face * 50, GROUND, 5, e.face); if (r === 'salamandra') dodV({ n: 'kly', kly: 1, f: e.face, d: .3, p: e, sk: 1.15, dx: 2.4, dy: 1.1 }); if (r === 'zarowiec') { dodV({ n: 'sierp', S: BAND_V, f: e.face, nr: 0, d: .34, p: e, R: 108, yy: 78 }); kurzV(e.x + e.face * 90, GROUND, 6, e.face); } if (r === 'harpia') dodV({ n: 'kly', f: e.face, d: .3, p: e, sk: 1.1, dx: 1.7, dy: 1.6 }); if (r === 'magnetyt') { iskryV(e.x + e.face * 80, e.y - 72, 9, e.face, '#9fe0ff', 360); dodV({ n: 'sierp', S: WODA_V, f: e.face, nr: 0, d: .26, p: e, R: 74, yy: 68 }); } if (r === 'czerwony_bandyta' || r === 'zbir_klatki' || (r === 'prochownik' && e.tryb === 'wrecz')) { const D = r === 'zbir_klatki'; dodV({ n: 'sierp', S: BAND_V, f: e.face, nr: 0, d: D ? .34 : .24, p: e, R: D ? 92 : 62, yy: D ? 66 : 54 }); if (D) kurzV(e.x + e.face * 70, GROUND, 8, e.face); } if (r === 'wilk' || r === 'alfa') dodV({ n: 'kly', kly: r === 'alfa', f: e.face, d: .3, p: e, sk: r === 'alfa' ? 1.35 : 1 }); }
      if (r === 'odstepca' && !e.vvP && e.t > (e.def.strike || .35) * .25) { e.vvP = 1; dodV({ n: 'sierp', S: STAL_V, f: e.face, nr: 0, d: .28, p: e, R: 78, yy: 58 }); kurzV(e.x + e.face * 60, GROUND, 5, e.face); }
      if (r === 'dzik' && !e.vvP && e.t > (e.def.strike || .35) * .4) { e.vvP = 1; dodV({ n: 'sierp', S: STAL_V, f: e.face, nr: 1, d: .26, p: e, R: 62, yy: 46 }); kurzV(e.x + e.face * 40, GROUND, 6, e.face); }
      if (r === 'wilkolak' && !e.vvP && e.t > (e.def.strike || .35) * .45) { e.vvP = 1; dodV({ n: 'kly', f: e.face, d: .3, p: e, sk: 1.5, dx: 1.5, dy: 1.9 }); } } else e.vvS = e.vvP = 0;
    if (r !== 'nozownik_klatki' && Math.abs(e.vx || 0) > 90 && e.state !== 'stun' && Math.random() < dt * 5) kurzV(e.x - e.face * 14, GROUND, 1, -e.face); }
  for (const q of G.projs) if (q.kind === 'noz' && !maloV()) { q.slV = q.slV || []; q.slV.push([q.x, q.y]); if (q.slV.length > 8) q.slV.shift(); }
  dlaBossow(x => bossV(x, dt)); const b = G.boss;
  if (b && b.stan === 'walka' && BOSS() && STYL_V[BOSS().postac]) { const S = STYL_V[BOSS().postac], a = b.act, n = a && a.n;
    if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; dodV({ n: 'sierp', S, f: b.face, nr: 0, d: .3, p: b }); kurzV(b.x + b.face * 50, GROUND, 4, b.face); }
    if (n === 'truciznaCH' && a.go && !a.vv) { a.vv = 1; dodV({ n: 'grot', S: { ob: 'jad' }, f: b.face, d: .28, p: b }); }
    if (n === 'cien') { if (!a.vd) { a.vd = 1; dymV(b.x, b.y); } if (b.alpha < .1) a.vz = 1; else if (a.vz && a.vd === 1) { a.vd = 2; dymV(b.x, b.y, .85, 1); } if (b.poza === 'ciecie' && !a.vv) { a.vv = 1; dodV({ n: 'grot', S, f: b.face, d: .28, p: b }); } }
    if (n === 'znikCH' && a.etap === 3 && !a.vv) { a.vv = 1; dodV({ n: 'iks', x: b.x + b.face * 40, y: b.y - 62, d: .34 }); } } if (b) { spr(b); if (BOSS() && BOSS().postac === 'garros_klatki' && b.stan === 'walka') { const SZ = b.faza > 1, S = SZ ? KREW_V : STAL_V, a = b.act, n = a && a.n;
      if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; dodV({ n: 'sierp', S, f: b.face, nr: 0, d: .32, p: b, R: 112, yy: 72, gr: 40 }); kurzV(b.x + b.face * 90, GROUND, 7, b.face); if (SZ) iskryV(b.x + b.face * 95, GROUND - 50, 8, b.face, '#ff7a5a', 420); }
      if (n === 'szarza' && b.poza === 'szarza') { b.vc = (b.vc || 0) - 1; if (b.vc <= 0) { b.vc = 4; cienV('garros_klatki', 'szarza', 1, b.x, b.y, b.face, BOSS().skala, '255,70,50'); kurzV(b.x, GROUND, 3, -b.face); } }
      if (SZ && !b.vSzal) { b.vSzal = 1; shake(12); pekniecieV(b.x, 200, '255,60,40'); for (const s of [1, -1]) { kurzV(b.x, GROUND, 7, s * 2.2); kurzV(b.x, GROUND, 12, s * 2); } }
      if (SZ) { if (Math.random() < dt * 16) G.parts.push({ x: b.x + rnd(-45, 45), y: GROUND - rnd(0, 120), vx: rnd(-18, 18), vy: -rnd(40, 110), life: .8, max: .8, col: Math.random() < .5 ? '#ff5a3a' : '#ffb06a', size: 2.5, grav: 0 }); b.vk = (b.vk || 0) - dt; if (b.vk <= 0 && Math.abs(b.vx) > 40 && n !== 'tornado') { b.vk = .12; const w = klatkaBossa(b); cienV('garros_klatki', w[0], w[1], b.x, b.y, b.face, BOSS().skala, '255,40,30', .3); } }
      for (const q of G.projs) if (q.kind === 'tasak') { q.slV = q.slV || []; q.slV.push([q.x, q.y, q.t]); if (q.slV.length > 9) q.slV.shift(); if (Math.random() < dt * 20) iskryV(q.x, q.y, 1, -Math.sign(q.vx) || 1, SZ ? '#ff7a5a' : '#ffe2b0', 200); } } } }
// --- Vlad: pazury, wstrząs po skoku, krwawy dym przy skoku w cień, powidoki w drugiej fazie ---
function vladV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n, SZ = b.faza > 1, paz = (d = {}) => dodV(Object.assign({ n: 'kly', f: b.face, d: .34, p: b, sk: 2, dx: 2.1, dy: 2.1 }, d));
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; paz(); paz({ sk: 1.6, dx: 2.7, dy: 1.5 }); kurzV(b.x + b.face * 80, GROUND, 7, b.face); }
  if (n === 'skok') { if (a.etap === 'lot') { a.vc = (a.vc || 0) - 1; if (a.vc <= 0) { a.vc = 4; cienV('vlad', 'skok', 1, b.x, b.y, b.face, BOSS().skala, '255,50,40', .3); } } if ((a.etap === 'ladowanie' || a.etap === 'szal') && !a.vv) { a.vv = 1; pekniecieV(b.x, 150); for (const s of [1, -1]) kurzV(b.x, GROUND, 9, s * 2); } if (a.etap === 'zamach') a.vv = 0;
    if (a.etap === 'szal' && a.uderzenia > (a.vu || 0)) { a.vu = a.uderzenia; paz({ d: .24, sk: 1.7, dx: 1.3 + (a.vu % 2) * .5, dy: 1.5 }); } }
  if (n === 'fala' && a.done && !a.vv) { a.vv = 1; for (const s of [1, -1]) kurzV(b.x + b.face * 50, GROUND, 6, s * 2); }
  if (n === 'przywolanie' && a.t > .6 && !a.vv) { a.vv = 1; shake(8); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2); }
  if (n === 'cien') { if (!a.vd) { a.vd = 1; dymV(b.x, b.y, 1.2, 0, 'dymk'); } if (b.alpha < .1) a.vz = 1; else if (a.vz && a.vd === 1) { a.vd = 2; dymV(b.x, b.y, 1, 1, 'dymk'); } if (a.done && !a.vv) { a.vv = 1; paz(); } }
  if (SZ && !b.vSzal) { b.vSzal = 1; shake(12); pekniecieV(b.x, 200); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2); }
  b.vk = (b.vk || 0) - dt; if (SZ && b.vk <= 0 && Math.abs(b.vx) > 60) { b.vk = .13; const w = klatkaBossa(b); cienV('vlad', w[0], w[1], b.x, b.y, b.face, BOSS().skala, '255,40,30', .28); }
  if (SZ && Math.random() < dt * 16) G.parts.push({ x: b.x + rnd(-50, 50), y: GROUND - rnd(0, 130), vx: rnd(-18, 18), vy: -rnd(40, 110), life: .8, max: .8, col: Math.random() < .5 ? '#ff4a3a' : '#a02038', size: 2.5, grav: 0 }); }
// --- Bestie z Wymiaru Natury: odbicia bohaterów biją ich kolorami (Redan: stal i pęknięcia, Matrox: fioletowy dym i pazury) ---
const MALTORN = new Set(['garros_klatki', 'bestia_redana']);   // kto ma namalowane tornado
function bestiaV(b, dt, R) { if (b.stan !== 'walka') return; const MR = R === 'bestia_redana', a = b.act, n = a && a.n, SZ = b.faza > 1, sk = BOSS().skala, kol = MR ? '255,60,45' : '170,110,255', paz = (d = {}) => dodV(Object.assign({ n: 'kly', f: b.face, d: .34, p: b, sk: MR ? 1.9 : 1.7, dx: 2, dy: 1.9 }, d));
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; paz(); if (!MR) dodV({ n: 'sierp', S: STYL_V.matrox, f: b.face, nr: 1, d: .3, p: b, R: 92, yy: 66 }); kurzV(b.x + b.face * 70, GROUND, 6, b.face); }
  if (n === 'tarcza' && a.go && !a.vv) { a.vv = 1; dodV({ n: 'puklerz', x: b.x + b.face * 62, y: b.y - 70, f: b.face, d: .42, S: STYL_V.redan_klatki }); kurzV(b.x, GROUND, 8, -b.face); }
  if (n === 'uderzenie' && a.done && !a.vv) { a.vv = 1; pekniecieV(b.x + b.face * 60, 180); for (const s of [1, -1]) kurzV(b.x + b.face * 60, GROUND, 8, s * 2.2); }
  if (n === 'skok') { if (a.etap === 'lot') { a.vc = (a.vc || 0) - 1; if (a.vc <= 0) { a.vc = 4; cienV(R, 'skok', 1, b.x, b.y, b.face, sk, kol, .3); } } if ((a.etap === 'ladowanie' || a.etap === 'szal') && !a.vv) { a.vv = 1; if (MR) pekniecieV(b.x, 135); else dymV(b.x, b.y, .7, 1); for (const s of [1, -1]) kurzV(b.x, GROUND, 8, s * 2); } if (a.etap === 'zamach') a.vv = 0;
    if (a.etap === 'szal' && a.uderzenia > (a.vu || 0)) { a.vu = a.uderzenia; paz({ d: .24, sk: 1.5, dx: 1.2 + (a.vu % 2) * .5, dy: 1.4 }); } }
  if (n === 'cien') { if (!a.vd) { a.vd = 1; dymV(b.x, b.y, 1.05); } if (b.alpha < .1) a.vz = 1; else if (a.vz && a.vd === 1) { a.vd = 2; dymV(b.x, b.y, .9, 1); } if (a.done && !a.vv) { a.vv = 1; dodV({ n: 'iks', x: b.x + b.face * 62, y: b.y - 64, d: .34 }); } }
  if (SZ && !b.vSzal) { b.vSzal = 1; shake(12); if (MR) pekniecieV(b.x, 190); else dymV(b.x, b.y, 1.3); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2); }
  b.vk = (b.vk || 0) - dt; const sz = n === 'szarza' && b.poza === 'szarza'; if (b.vk <= 0 && (sz || (SZ && Math.abs(b.vx) > 60 && n !== 'tornado'))) { b.vk = sz ? .07 : .13; const w = klatkaBossa(b); cienV(R, w[0], w[1], b.x, b.y, b.face, sk, kol, .28); if (sz) kurzV(b.x - b.face * 40, GROUND, 3, -b.face); }
  if (SZ && Math.random() < dt * 14) G.parts.push({ x: b.x + rnd(-45, 45), y: GROUND - rnd(0, 120), vx: rnd(-18, 18), vy: -rnd(40, 110), life: .8, max: .8, col: MR ? (Math.random() < .5 ? '#ff4a3a' : '#a02038') : (Math.random() < .5 ? '#c9a2ff' : '#6b3fb0'), size: 2.5, grav: 0 }); }
// --- Morgrim: zielone cięcie kostura, wstrząs przy korzeniach, powidoki i żar lasu w drugiej fazie ---
function morgrimV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n, SZ = b.faza > 1;
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; dodV({ n: 'sierp', S: { ob: 'jad' }, f: b.face, nr: 0, d: .34, p: b, R: 112, yy: 74 }); kurzV(b.x + b.face * 80, GROUND, 7, b.face); }
  if (n === 'korzenie' && a.k != null && !a.vv) { a.vv = 1; for (const s of [1, -1]) kurzV(b.x + b.face * 50, GROUND, 7, s * 2, '150,150,110'); }
  if ((n === 'duchy' && a.done || n === 'przywolanie' && a.t > .6) && !a.vv) { a.vv = 1; shake(7); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2, '150,170,120'); }
  if (SZ && !b.vSzal) { b.vSzal = 1; shake(12); for (const dx of [-150, -75, 75, 150]) G.korzenie = (G.korzenie || []).concat({ x: b.x + dx, t: .6, war: .6, dmg: 0, trzyma: .7 }); for (const s of [1, -1]) kurzV(b.x, GROUND, 10, s * 2.2); }
  b.vk = (b.vk || 0) - dt; if (SZ && b.vk <= 0 && Math.abs(b.vx) > 60) { b.vk = .14; const w = klatkaBossa(b); cienV('morgrim', w[0], w[1], b.x, b.y, b.face, BOSS().skala, '110,255,90', .28); }
  if (SZ && Math.random() < dt * 14) G.parts.push({ x: b.x + rnd(-60, 60), y: GROUND - rnd(0, 140), vx: rnd(-18, 18), vy: -rnd(30, 90), life: .9, max: .9, col: Math.random() < .5 ? '#7dff6a' : '#3f8a3a', size: 2.5, grav: 0 }); }
// --- Rozdział 7: Awatar Ziemi, Awatar Wody i moby prób ---
const WODA_V = { ob: 'woda', rdzen: '240,255,255', kol: '110,215,255', cien: '20,80,170', iskra: '#bff0ff' };
function rozpryskV(x, y, h, d = .5) { return dodV({ n: 'rozprysk', x, y, h, d }); }
function toczKuleV(c, e, R, sc) { const P = POSTACIE[R], h = 210 * P.skalaObrazkow * sc, r = h / 2; e.rotV = (e.rotV || 0) + (e.x - (e.pxV == null ? e.x : e.pxV)) / r; e.pxV = e.x; glow(c, e.x, e.y - r, r * 1.5, 'rgba(255,140,40,.28)'); obrS(c, P.folder + '/kula1.png', e.x, e.y - r + 2, h, { srodek: 1, rot: e.rotV }); }
function gwiazdkiV(c, x, y, r) { c.save(); for (let i = 0; i < 4; i++) { const a = G.t * 4 + i * 1.571, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .3, s = 5 + 2 * Math.sin(a); glow(c, px, py, 12, 'rgba(255,220,110,.55)'); c.fillStyle = '#ffe9a0'; c.beginPath(); for (let k = 0; k < 8; k++) { const q = k * Math.PI / 4 + G.t * 2, m = k % 2 ? s * .4 : s; c.lineTo(px + Math.cos(q) * m, py + Math.sin(q) * m); } c.fill(); } c.restore(); }
function ziemiaV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n;
  if (n === 'uderzenie' && a.done && !a.vv) { a.vv = 1; pekniecieV(b.x + b.face * 90, 210); for (const s of [1, -1]) { kurzV(b.x + b.face * 90, GROUND, 8, s * 2.2); kurzV(b.x + b.face * 90, GROUND, 8, s * 1.4); } }
  if (n === 'taran' && b.poza === 'szarza') { a.kV = (a.kV || 0) - dt; if (a.kV <= 0) { a.kV = .07; kurzV(b.x - b.face * 60, GROUND, 4, -b.face * 1.6); } a.cV = (a.cV || 0) - dt; if (a.cV <= 0) { a.cV = .09; cienV('awatar_ziemi', 'szarza', 0, b.x, b.y, b.face, b.sc || BOSS().skala || 1, '255,150,60', .22); } }
  if (b.oszolom > 0 && !b.oszV) { b.oszV = 1; pekniecieV(b.x + b.face * 50, 170); for (const s of [1, -1]) kurzV(b.x + b.face * 50, GROUND, 9, s * 2); } if (!(b.oszolom > 0)) b.oszV = 0;
  if (n === 'glaz' && a.done && !a.vv) { a.vv = 1; kurzV(b.x + b.face * 40, GROUND, 6, b.face); } if (n === 'filary' && a.done && !a.vv) { a.vv = 1; for (const s of [1, -1]) kurzV(b.x, GROUND, 8, s * 1.8); } }
function wodaV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n;
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; dodV({ n: 'sierp', S: WODA_V, f: b.face, nr: 0, d: .34, p: b, R: 138, yy: 96 }); rozpryskV(b.x + b.face * 120, GROUND + 8, 70, .45); }
  if (n === 'odbicia' && a.done && !a.vv) { a.vv = 1; rozpryskV(b.x, GROUND + 10, 170); G.enemies.filter(e => !e.dead && (e.def.spec || {}).odbicie).forEach(e => rozpryskV(e.x, GROUND + 10, 170)); }
  if (n === 'przyplyw' && a.done && !a.vv) { a.vv = 1; rozpryskV(b.x, GROUND + 10, 130); } if (n === 'przemiana' && !a.vv) { a.vv = 1; rozpryskV(b.x, GROUND + 10, 230, .7); }
  if (n === 'wir') { a.kV = (a.kV || 0) - dt; if (a.kV <= 0) { a.kV = .28; rozpryskV(b.x + rnd(-60, 60), GROUND + 10, rnd(60, 95), .45); } } }
// --- Rozdział 8: Awatar Ognia (żar, lawa, feniks, jajo) i Awatar Wiatru (włócznia, znikanie, oko burzy) ---
function lodRunV() { const b = G.boss && BOSS(); return !!(b && String(b.postac).startsWith('nadina')); }   // pułapki Nadiny są z lodu, nie z arkanów
function arkanV(x, m = 1) { if (G.efV) dodV({ n: 'dym', obr: 'arkan', x, y: GROUND + 6, m, d: .62 }); }
function pekaV(n, x, y, h) { if (G.efV) dodV({ n: 'rozwiew', src: 'assets/postacie/rekwizyty2/' + n + '.png', x, y, h, f: 1, d: .5, un: 8, ro: .4, sxr: 0 }); }
function biczV(e, w) { dodV({ n: 'bicz', p: e, f: e.face, w, d: .34 }); iskryV(e.x + e.face * (50 + w), e.y - 79, 5, e.face, '#ffe2a0', 260); }
// --- Rozdział 9: Wiązacz (salwy, runy, klatka, dym przy odskoku) ---
function wiazaczV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n;
  if (n === 'salwa' && (a.k || 0) > (a.vk || 0)) { a.vk = a.k; iskryV(b.x + b.face * 78, b.y - b.h * .68, 6, b.face, '#d29bff', 340); }
  if (n === 'odskok' && a.etap !== a.vE) { a.vE = a.etap; dymV(b.x, b.y, 1.15); }
  if (n === 'runa' && a.done && !a.vv) { a.vv = 1; arkanV(b.x + b.face * 34, .45); } }
function ogienV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n, lot = b.faza > 2;
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; dodV({ n: 'sierp', S: BAND_V, f: b.face, nr: 0, d: .34, p: b, R: 142, yy: 92 }); kurzV(b.x + b.face * 100, GROUND, 7, b.face); }
  if ((n === 'slupy' && a.k != null || n === 'lawa' && a.done) && !a.vv && !lot) { a.vv = 1; pekniecieV(b.x + b.face * 70, 185); for (const s of [1, -1]) kurzV(b.x + b.face * 70, GROUND, 8, s * 2); }
  if (n === 'kule' && a.done && !a.vv) { a.vv = 1; iskryV(b.x + b.face * 90, b.y - b.h * .75, 12, b.face, '#ffb347', 420); }
  if (n === 'przemiana' && a.t > .5 && !a.vv) { a.vv = 1; shake(10); G.fx.push({ k: 'wybuch', x: b.x, y: GROUND, R: 170, t: 0, d: .8 }); }
  if (n === 'pikowanie') { if (a.etap === 'nur') { a.kV = (a.kV || 0) - dt; if (a.kV <= 0) { a.kV = .04; cienV('awatar_ognia', 'nurkuje', 0, b.x, b.y, b.face, BOSS().skala || 1, '255,140,50', .28); } a.vL = 1; } else if (a.vL && !a.vv) { a.vv = 1; pekniecieV(b.x, 200); for (const s of [1, -1]) { kurzV(b.x, GROUND, 9, s * 2.2); kurzV(b.x, GROUND, 6, s * 1.2); } } }
  if (lot && n !== 'jajo') { b.kV = (b.kV || 0) - dt; if (b.kV <= 0) { b.kV = .12; G.parts.push({ x: b.x - b.face * rnd(40, 110), y: b.y - rnd(10, 90), vx: -b.face * rnd(20, 70), vy: rnd(-10, 40), life: .9, max: .9, col: Math.random() < .5 ? '#ffc04a' : '#ff6a1a', size: 3, grav: 30 }); } } }
function wiatrV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n;
  if ((n === 'ciecie' || n === 'cien') && a.done && !a.vv) { a.vv = 1; dodV({ n: 'grot', S: { ob: 'stal' }, f: b.face, d: .32, p: b, w: 250, yy: 118, dx: 40 }); kurzV(b.x + b.face * 90, GROUND, 6, b.face, '200,210,225'); }
  if (n === 'cien' && a.etap !== a.vE) { a.vE = a.etap; if (a.etap === 'znika' || a.etap === 'atak') dymV(b.x, b.y, 1.25, 0, 'dymw'); }
  if ((n === 'wiatr' || n === 'tornada') && a.done && !a.vv) { a.vv = 1; for (let i = 0; i < 3; i++) dodV({ n: 'smuga', f: b.face, x: b.x + b.face * 60, y: b.y - 60 - i * 55, d: .5 + i * .08 }); }
  if (n === 'burza' && a.etap !== a.vE) { a.vE = a.etap; dymV(b.x, b.y, 1.3, 0, 'dymw'); if (a.etap === 'oko') for (const s of [1, -1]) kurzV(b.x, GROUND, 9, s * 2.4, '200,210,225'); } }
// --- Prorok: bursztynowe cięcie kostura, pył przy czarach, w Kamiennym Pancerzu pięści i pęknięcia ziemi ---
const BURSZ_V = { ob: 'ogien', rdzen: '255,250,220', kol: '255,200,100', cien: '160,95,20' };
function prorokV(b, dt) { if (b.stan !== 'walka') return; const a = b.act, n = a && a.n, KP = b.faza > 2;
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; if (KP) { pekniecieV(b.x + b.face * 85, 135); for (const s of [1, -1]) kurzV(b.x + b.face * 85, GROUND, 7, s * 2); } else { dodV({ n: 'sierp', S: BURSZ_V, f: b.face, nr: 0, d: .34, p: b, R: 116, yy: 64 }); iskryV(b.x + b.face * 95, GROUND - 60, 8, b.face, '#ffcf6a', 380); kurzV(b.x + b.face * 80, GROUND, 6, b.face); } }
  if (n === 'uderzenie' && a.done && !a.vv) { a.vv = 1; pekniecieV(b.x + b.face * 60, 190); for (const s of [1, -1]) { kurzV(b.x + b.face * 60, GROUND, 8, s * 2.2); kurzV(b.x + b.face * 60, GROUND, 8, s * 1.4); } }
  if ((n === 'krysztaly' && a.done || (n === 'stalaktyty' || n === 'korzenie') && a.k != null || n === 'przywolanie' && a.t > .6) && !a.vv) { a.vv = 1; for (const s of [1, -1]) kurzV(b.x + b.face * 50, GROUND, 7, s * 2); iskryV(b.x + b.face * 60, GROUND - 30, 8, b.face, '#ffcf6a', 300); }
  if (n === 'przemiana' && a.t > .9 && !b.vSzal) { b.vSzal = 1; shake(12); pekniecieV(b.x, 150); for (const s of [1, -1]) { kurzV(b.x, GROUND, 8, s * 2.2); kurzV(b.x, GROUND, 8, s * 1.4); } }
  if (b.faza > 1 && Math.random() < dt * 14) G.parts.push({ x: b.x + rnd(-60, 60), y: GROUND - rnd(0, 140), vx: rnd(-18, 18), vy: -rnd(30, 90), life: .9, max: .9, col: Math.random() < .5 ? '#ffc45a' : '#b0701e', size: 2.5, grav: 0 }); }
// namalowany promień z bursztynu: błysk przy kosturze, powtarzany środek, ostry koniec
function promienV(c, P, k) { const im = obraz(EFV('promienz')); if (!im || !im.naturalWidth) return false; const f = Math.sign(P.x1 - P.x0) || 1, L = Math.abs(P.x1 - P.x0) + 34, H = im.naturalHeight, s = .5 * (1 + .05 * Math.sin(G.t * 50)), A = 262, B = 930, K = im.naturalWidth, y = -H * s * k / 2, h = H * s * k;
  glow(c, P.x0 + f * 10, P.y - 8, 120 * k, 'rgba(255,170,60,.4)'); c.save(); c.globalAlpha *= clamp(k * 1.4, 0, 1); c.translate(P.x0 - f * 34, P.y - 8); c.scale(f, 1);
  const w1 = A * s, w3 = (K - B) * s, sr = Math.max(0, L - w1 - w3), ile = Math.max(1, Math.round(sr / ((B - A) * s))), w2 = sr / ile; c.drawImage(im, 0, 0, A, H, 0, y, w1 + .5, h);
  for (let i = 0; i < ile; i++) { c.save(); c.translate(w1 + i * w2, 0); if (i % 2) { c.translate(w2, 0); c.scale(-1, 1); } c.drawImage(im, A, 0, B - A, H, -.5, y, w2 + 1, h); c.restore(); }
  c.drawImage(im, B, 0, K - B, H, w1 + sr - .5, y, w3, h); c.restore(); if (Math.random() < .7) G.parts.push({ x: lerp(P.x0, P.x1, Math.random()), y: P.y + rnd(-18, 18), vx: f * rnd(40, 160), vy: rnd(-60, 20), life: .4, max: .4, col: '#ffd27a', size: 2.5, grav: 0 }); return true; }
function rysujPortal(c) {
  if (G.portal && G.portal.on) { const P = G.portal, fy = (G.podlogaSceny || GROUND) - 95; P.t += 1 / 60; const k = Math.min(1, P.t * 1.2); if (portalV(c, P, fy)) return; c.save(); c.translate(P.x, fy); c.scale(.62 * k, 1.1 * k);
    const PK = { arkana: ['245,225,255', '170,90,255', '60,15,110', '220,180,255', '#e0b0ff', '#8a4aff'], bursztyn: ['255,245,210', '255,180,70', '170,90,20', '255,220,150', '#ffdc96', '#ffb347'], woda: ['225,250,255', '90,190,255', '20,80,170', '190,235,255', '#bfefff', '#5ab8ff'], ogien: ['255,240,200', '255,110,30', '150,30,10', '255,190,110', '#ffcf4a', '#ff5a10'], wiatr: ['245,250,255', '200,225,255', '120,140,200', '230,240,255', '#ffffff', '#bcd8ff'] }[P.kolor] || ['230,255,240', '110,230,170', '40,140,110', '200,255,225', '#bfffe0', '#6fe0a8'];
    const g = c.createRadialGradient(0, 0, 5, 0, 0, 110); g.addColorStop(0, `rgba(${PK[0]},.95)`); g.addColorStop(.35, `rgba(${PK[1]},.8)`); g.addColorStop(.75, `rgba(${PK[2]},.45)`); g.addColorStop(1, `rgba(${PK[2]},0)`); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill();
    for (let i = 0; i < 5; i++) { c.strokeStyle = `rgba(${PK[3]},${.55 - i * .08})`; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 30 + i * 16, P.t * (2 + i * .4) + i, P.t * (2 + i * .4) + i + 3.6); c.stroke(); } c.restore();
    if (Math.random() < .5) G.parts.push({ x: P.x + rnd(-60, 60), y: fy + rnd(-90, 90), vx: rnd(-20, 20), vy: rnd(-50, -10), life: 1, max: 1, col: Math.random() < .5 ? PK[4] : PK[5], size: 2.5, grav: 0 }); }
}
// namalowany portal: najpierw mały, potem pełny pierścień z obracającym się wirem; kolory: bursztyn, arkana, woda, ogien, wiatr, zielony
function portalV(c, P, fy) { const K = ['bursztyn', 'arkana', 'woda', 'ogien', 'wiatr'].includes(P.kolor) ? P.kolor : 'zielony', R = obraz(EFV('portal2_' + K)), Wi = obraz(EFV('portalw_' + K)); if (!R || !R.naturalWidth || !Wi || !Wi.naturalWidth) return false;
  const dol = fy + 95, u = Math.min(1, P.t * 1.4), k = u < 1 ? 1 - Math.pow(1 - u, 3) : 1, s = .68 * k * (1 + .012 * Math.sin(P.t * 5)), kol = { bursztyn: '255,180,70', arkana: '170,90,255', woda: '90,190,255', ogien: '255,110,30', wiatr: '200,225,255', zielony: '110,230,170' }[K];
  const cy = dol + 10 - 205 * s; glow(c, P.x, cy, 190 * k, `rgba(${kol},${.34 + .08 * Math.sin(P.t * 6)})`); c.save(); c.translate(P.x, cy); c.scale(s * 160 / 282, s); c.rotate(-P.t * 1.6); c.drawImage(Wi, -145, -145, 290, 290); c.restore();
  c.save(); c.drawImage(R, P.x - 165 * s, cy - 189 * s, 330 * s, 394 * s); c.restore();
  if (Math.random() < .5) G.parts.push({ x: P.x + rnd(-60, 60), y: fy + rnd(-90, 90), vx: rnd(-20, 20), vy: rnd(-50, -10), life: 1, max: 1, col: `rgb(${kol})`, size: 2.5, grav: 0 }); return true; }
// --- Nadu i Balkar: ślady ciosów, wstrząsy, żar w drugiej fazie ---
function bossV(b, dt) { const B = BOSS(), R = B && B.postac; if (R === 'vlad') return vladV(b, dt); if (R === 'prorok') return prorokV(b, dt); if (R === 'awatar_ziemi') return ziemiaV(b, dt); if (R === 'awatar_wody') return wodaV(b, dt); if (R === 'awatar_ognia') return ogienV(b, dt); if (R === 'awatar_wiatru') return wiatrV(b, dt); if (R === 'wiazacz') return wiazaczV(b, dt); if (R === 'morgrim') return morgrimV(b, dt); if (R === 'bestia_redana' || R === 'bestia_matroxa') return bestiaV(b, dt, R); if ((R !== 'nadu' && R !== 'balkar') || b.stan !== 'walka') return; const N = R === 'nadu', a = b.act, n = a && a.n, SZ = b.faza > 1, S = N ? KREW_V : SZ ? BAND_V : STAL_V, kol = N ? '255,60,50' : '255,150,60';
  if (n === 'ciecie' && a.done && !a.vv) { a.vv = 1; if (N) dodV({ n: 'kly', kly: 1, f: b.face, d: .38, p: b, sk: 2.1, dx: 3.2, dy: 2 }); else { dodV({ n: 'sierp', S, f: b.face, nr: 0, d: .34, p: b, R: 112, yy: 74, gr: 40 }); pekniecieV(b.x + b.face * 105, 70, '255,170,90'); } kurzV(b.x + b.face * 100, GROUND, 9, b.face); }
  if (n === 'ogon' && a.done && !a.vv) { a.vv = 1; for (const f of [1, -1]) dodV({ n: 'ogon', f: f * b.face, d: .42, p: b }); kurzV(b.x, GROUND, 14, b.face * 2); }
  if (n === 'uderzenie' && a.done && !a.vv) { a.vv = 1; const x = b.x + b.face * 80; pekniecieV(x, 190, kol); iskryV(x, GROUND - 8, 14, b.face, N ? '#ff7a6a' : '#ffd08a', 520); for (const s of [1, -1]) { kurzV(x, GROUND, 7, s * 2.2); kurzV(x, GROUND, 10, s * 2); } }
  if (n === 'przywolanie' && a.t > .6 && !a.vv) { a.vv = 1; shake(8); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2); }
  b.vk = (b.vk || 0) - dt; const sz = n === 'szarza' && b.poza === 'szarza'; if (b.vk <= 0 && (sz || (SZ && Math.abs(b.vx) > 60))) { b.vk = sz ? .07 : .13; const w = klatkaBossa(b); cienV(R, w[0], w[1], b.x, b.y, b.face, B.skala, kol, .28); kurzV(b.x - b.face * 50, GROUND, sz ? 3 : 1, -b.face); }
  if (SZ && !b.vSzal) { b.vSzal = 1; shake(12); pekniecieV(b.x, 210, kol); for (const s of [1, -1]) kurzV(b.x, GROUND, 7, s * 2.2); }
  if (SZ && Math.random() < dt * 16) G.parts.push({ x: b.x + rnd(-70, 70), y: GROUND - rnd(0, 120), vx: rnd(-18, 18), vy: -rnd(40, 110), life: .8, max: .8, col: N ? (Math.random() < .5 ? '#ff4a3a' : '#a02038') : (Math.random() < .5 ? '#ffb04a' : '#ff6a1a'), size: 2.5, grav: 0 }); }
// --- wybuch: namalowane klatki (błysk, kula ognia, ogień w dymie, dym) ---
function wybuchV(c, f) { const k = f.t / f.d; if (!f.kurz) { f.kurz = 1; if (G.efV) { kurzV(f.x, GROUND, 7, 2.4); kurzV(f.x, GROUND, 7, -2.4); } } glow(c, f.x, f.y - f.R * .5, f.R * 2.4, `rgba(255,150,50,${.55 * Math.max(0, 1 - k * 1.6)})`); obrazV(c, 'wybuch', k, f.x, f.y + 12, f.R * 2.5 / 500, { unosi: f.R * .35 }); }
// --- płynniejszy ruch starszych postaci ---
function ruchV(c, q, rig, zywy, kl) { if (!ZWINNE.has(rig)) return; const sp = q.sprV || 0, v = Math.abs(q.vx || 0), idzie = zywy && v > 8, oddech = zywy && !idzie ? Math.sin(G.t * 2.6 + (q.x0V = q.x0V || Math.random() * 6)) * .014 : 0, ph = (q.walk || 0) * Math.PI, f = q.face || 1;
  let sy = 1 + oddech, sx = 1 - oddech * .6, rot = zywy ? (q.pochV || 0) : 0, dy = 0; if (idzie && (q.onGround == null || q.onGround)) { const s = Math.sin(ph); dy = -Math.abs(s) * 3.2; sy += (Math.abs(s) - .5) * .03; } if (kl === 'skok') { sy += .035; sx -= .025; }
  const im = sp * Math.sin(sp * 9); sx += im * .075; sy -= im * .065; c.translate(q.x, q.y + dy); c.rotate(rot); c.scale(sx, sy); c.translate(-q.x, -q.y); }
// --- tornado Garrosa: namalowane klatki za postacią i półprzezroczyste przed nią ---
function tornadoV(c, b, R, przod) { const A = BOSS().ataki.tornado || {}, a = b.act, od = a && a.n === 'tornado' ? a.t - (A.ostrzezenie || .9) : .5; petlaV(c, 'tornado', Math.max(0, od), A.czas || 2.6, b.x, GROUND + 6, R / 215, { start: .14, koniec: .25, tempo: .075, alfa: przod ? .26 : 1 }); }
function rysujVZiemia(c) { if (!G.efV) return;
  for (const q of G.pekV) if (q.wyrwa) { const k = q.t / q.d; obrS(c, EFV('wyrwa1'), q.x, GROUND + 14, 128 * Math.min(1, .45 + k * 4), { alfa: clamp((1 - k) / .45, 0, 1) }); } else if (q.krater) { const k = q.t / q.d; obrS(c, EFV('krater1'), q.x, GROUND + 11, q.R * .42, { alfa: clamp((1 - k) / .4, 0, 1) }); } else obrazV(c, 'uderz', q.t / q.d, q.x, GROUND + 9, q.R * 1.95 / 520);
  for (const q of G.efV) if (q.n === 'dym' && q.tyl) obrazV(c, q.obr, q.t / q.d, q.x, q.y + 5, .35 * q.m, { unosi: 16 });
  for (const q of G.efV) if (q.n === 'klin') petlaV(c, 'szarza', q.t, q.d, q.p.x - q.f * 62, q.p.y + 8, .5, { face: q.f });   // szarża: płomień za Redanem, przed nim tylko lekka poświata
  for (const q of G.cieniV) { const a = (1 - q.t / q.d); glow(c, q.x, q.y - 62, 78, `rgba(${q.col},${.3 * a})`); c.save(); c.globalAlpha = .42 * a; rysujKlatke(c, q.rig, q.kl, q.x, q.y, q.face, q.sk, { i: q.i }); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .3 * a; rysujKlatke(c, q.rig, q.kl, q.x, q.y, q.face, q.sk, { i: q.i }); c.restore(); }
  for (const q of G.projs) if (q.slV && q.slV.length > 1) { const im = q.kind === 'tasak'; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const kr = im && G.boss && G.boss.faza > 1; const A = q.slV[0], Z = [q.x, q.y], dl = Math.hypot(Z[0] - A[0], Z[1] - A[1]); if (dl > 4) { c.translate(Z[0], Z[1]); c.rotate(Math.atan2(Z[1] - A[1], Z[0] - A[0])); const kol = im ? (kr ? '255,70,45' : '255,215,165') : '230,235,255', g = c.createLinearGradient(-dl, 0, 0, 0); g.addColorStop(0, `rgba(${kol},0)`); g.addColorStop(1, `rgba(${kol},${im ? .5 : .65})`); c.fillStyle = g; for (const w of im ? [30, 13] : [3]) { c.beginPath(); c.moveTo(-dl, 0); c.quadraticCurveTo(-dl * .3, -w, 0, -w); c.quadraticCurveTo(w * .6, 0, 0, w); c.quadraticCurveTo(-dl * .3, w, -dl, 0); c.fill(); } } c.restore(); }
}
function wirV(c) { const I = G.iluV, p = I.p; petlaV(c, 'wir', I.t, I.d, p.x, p.y - 60, .53, { srodek: 1 }); }
function rysujVGora(c) { if (!G.efV) return;
  if (G.przyplyw && G.przyplyw.t > G.przyplyw.war) { const [x0, x1] = zakresFali(G.przyplyw); tafla(c, x0, x1, 46 * wysFali(G.przyplyw), .62, -110, .7); }   // pas wody przed nogami postaci
  for (const k of (G.korzenie || [])) if (!k.kamien && k.t >= k.war) { const u = k.t - k.war, kon = (k.trzyma || .55) - u, n = u < .07 ? 1 : kon < .16 ? 4 : k.trzyma > 1 ? 3 : 2, im = obraz(EFV('korz' + n)); if (im) { c.save(); c.beginPath(); c.rect(k.x - 90, GROUND - (n === 3 ? 92 : 52), 180, 120); c.clip(); obrS(c, EFV('korz' + n), k.x, GROUND + 8, im.naturalHeight * .3, { alfa: (n === 3 ? .8 : .9) * (n === 4 ? clamp(kon / .12, 0, 1) : 1) }); c.restore(); } }   // dół korzeni przed postacią
  if (G.iluV) { wirV(c); glow(c, G.iluV.p.x, G.iluV.p.y - 60, 120, `rgba(${G.iluV.S.kol},.12)`); }
  for (const q of G.efV) { const k = q.t / q.d; c.save();
    if (q.n === 'falakK') obrS(c, EFV(q.z ? 'falaz4' : 'falak4'), q.x, GROUND + 9, (q.z ? 60 * q.sk : 118) * (1 + .1 * k), { face: q.f, alfa: 1 - k });
    else if (q.n === 'dym') { if (!q.tyl) obrazV(c, q.obr, k, q.x, q.y + 5, .35 * q.m, { unosi: 16 }); }
    else if (q.n === 'smuga') { obrS(c, 'assets/postacie/rekwizyty2/smuga.png', q.x + q.f * 330 * easeOut(k), q.y, 74 + 40 * k, { srodek: 1, face: q.f, alfa: Math.min(1, k * 8, (1 - k) * 2) }); }
    else if (q.n === 'bicz') { const P = q.p, kl = k < .35 ? 1 : 2, w = q.w * (kl === 1 ? .9 : 1.08), im = obraz('assets/postacie/rekwizyty2/bicz' + kl + '.png'); if (im) obrS(c, 'assets/postacie/rekwizyty2/bicz' + kl + '.png', P.x + q.f * (50 + w / 2), P.y - 79 + (kl === 1 ? -8 : 0), (kl === 1 ? 62 : 46), { face: q.f, srodek: 1, sx: w / (im.naturalWidth * (kl === 1 ? 62 : 46) / im.naturalHeight), alfa: Math.min(1, (1 - k) * 3) }); }
    else if (q.n === 'rozwiew') { obrS(c, q.src, q.x, q.y - (q.un || 30) * k, q.h * (1 + (q.ro == null ? .25 : q.ro) * k), { srodek: 1, face: q.f, sx: 1 + (q.sxr == null ? .5 : q.sxr) * k, alfa: (1 - k) * 1.2 }); }
    else if (q.n === 'rozprysk') { const e1 = easeOut(clamp(k / .35, 0, 1)); obrS(c, EFV('rozprysk'), q.x, q.y + 4, q.h * (.35 + .65 * e1), { sx: 1.1 - .1 * e1 + .15 * k, alfa: Math.min(1, (1 - k) * 2) }); }
    else if (q.n === 'iks') { const r = k < .5, e1 = easeOut(clamp(k / .22, 0, 1)); obrS(c, EFV(r ? 'iks1' : 'iks2'), q.x, q.y, 128 * (r ? .55 + .45 * e1 : 1 + .12 * k), { srodek: 1, alfa: r ? 1 : (1 - k) * 2 }); }
    else if (q.n === 'blysk') { c.translate(q.x, q.y); c.rotate(q.rot); obrS(c, EFV('blysk'), 0, 0, 78 * (.6 + .5 * easeOut(k)), { srodek: 1, alfa: Math.min(1, (1 - k) * 1.8) }); }
    else if (q.n === 'sierp') { const P = q.p; c.translate(P.x, P.y - (q.yy || 74)); c.scale(q.f, 1); cieciaV(c, q.S, q.R || 92, k, q.nr === 1); }
    else if (q.n === 'ogon') { const P = q.p, e1 = easeOut(clamp(k / .4, 0, 1)); c.translate(P.x + q.f * lerp(20, 95, e1), P.y); obrS(c, EFV('ogon'), 0, 6, 128 * (.8 + .25 * e1), { face: q.f, alfa: Math.min(1, (1 - k) * 2) }); }
    else if (q.n === 'grot') { const P = q.p, e1 = easeOut(clamp(k / .3, 0, 1)), im = obraz(EFV('pchniecie_' + (q.S.ob || 'stal'))); if (im) { const w = (q.w || 172) * (.45 + .55 * e1), h = im.naturalHeight * w / im.naturalWidth; obrS(c, EFV('pchniecie_' + (q.S.ob || 'stal')), P.x + q.f * (2 + (q.dx || 0) + w / 2), P.y - (q.yy || 70), h * (1 - k * .25), { face: q.f, srodek: 1, alfa: Math.min(1, (1 - k) * 2) }); } }
    else if (q.n === 'kly') { const P = q.p, m = q.sk || 1; c.translate(P.x + q.f * 42 * (q.dx || m), P.y - 36 * (q.dy || m)); c.scale(q.f * m, m); const a = Math.min(1, (1 - k) * 2.4); if (q.kly) { const ot = 15 * (1 - easeOut(clamp(k / .35, 0, 1))); obrS(c, EFV('kly_gora'), 0, 3 - ot, 34, { alfa: a }); obrS(c, EFV('kly_dol'), 1, 30 + ot, 34, { alfa: a }); } else { const e1 = easeOut(clamp(k / .35, 0, 1)); c.beginPath(); c.rect(-60, -50, 120, 100 * e1); c.clip(); obrS(c, EFV('pazury'), 2, 2, 74, { srodek: 1, alfa: a }); } }
    else if (q.n === 'trafienie') { const a = 1 - k, r = q.R * (.5 + .6 * easeOut(k)); c.translate(q.x, q.y); glow(c, 0, 0, r * 1.15, `rgba(${q.kryt ? q.S.kryt : q.S.kol},${.5 * a})`); c.rotate(q.rot); grotV(c, r * 1.25, 5 * a, q.S, a); c.scale(-1, 1); grotV(c, r * 1.1, 5 * a, q.S, a); c.rotate(1.57); grotV(c, r * .6, 4 * a, q.S, a * .9); c.scale(-1, 1); grotV(c, r * .6, 4 * a, q.S, a * .9); }
    else if (q.n === 'iskra') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - k; c.strokeStyle = q.col; c.lineWidth = q.wys; c.lineCap = 'round'; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * .035, q.y - q.vy * .035); c.stroke(); }
    else if (q.n === 'kurz') { const r = q.r * (.6 + 1.1 * k), g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); g.addColorStop(0, `rgba(${q.col},${.42 * (1 - k)})`); g.addColorStop(1, `rgba(${q.col},0)`); c.fillStyle = g; c.beginPath(); c.arc(q.x, q.y, r, 0, 7); c.fill(); }
    else if (q.n === 'puklerz') obrazV(c, 'tarcza', k, q.x + q.f * (14 + 62 * easeOut(k)), q.y, .34, { face: q.f, srodek: 1 });
    else if (q.n === 'klin') { const P = q.p; petlaV(c, 'szarza', q.t, q.d, P.x - q.f * 62, P.y + 8, .5, { face: q.f, alfa: .22 }); }
    c.restore(); } }

/* ===================== KAMPANIA TROLLI — DARKAS, SZAMAN (S) =====================
   Zasób Dusze (zasob.dusze: true): ogniki wokół bohatera. Nie odnawiają się same — co trzeci celny cios Widmową dłonią i każdy pokonany wróg dają Duszę.
   Typy umiejętności: 'widmo' (cios wielką dłonią ducha, trzymaj klawisz), 'totemS' (totem bije falami co tempo s),
   'lalka' (nić wiąże wrogów: część obrażeń zadanych jednemu dostają pozostali, a lalka kłuje co sekundę),
   'przodkowie' (duchy wojowników szarżują przez całą arenę), 'dusza' (dusza leci do przodu; drugie naciśnięcie = powrót).
   Talenty: grubaNic, nicCzas, szpile, uklucie, marionetka / totemCzas, totemTempo, totemTwarz, totemWybuch, dwaTotemy / dlonZasieg, duszeMax, sciezka, ostatniRozkaz, olbrzym. */
const FXS = n => 'assets/postacie/darkas_fx/' + n + '.png', FXU = n => 'assets/postacie/umezar_fx/' + n + '.png';
const maDusze = () => !!(HB && HB.zasob && HB.zasob.dusze);
// obrazek o zadanej wysokości: y = dół (albo środek, gdy srodek: 1)
function obrS(c, src, x, y, wys, o = {}) { const im = obraz(src); if (!im) return; const s = wys / im.naturalHeight, w = im.naturalWidth * s; c.save(); if (o.alfa != null) c.globalAlpha *= clamp(o.alfa, 0, 1); if (o.lighter) c.globalCompositeOperation = 'lighter'; c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale((o.face || 1) * (o.sx || 1), o.sy || 1); c.drawImage(im, -w / 2, o.srodek ? -wys / 2 : -wys, w, wys); c.restore(); }
function initS() { Object.assign(G, { duszeS: [], totemyS: [], efS: [], przodS: [], sludzyS: [], sciezkiS: [], histS: [], jadUM: [], kaluzeUM: [], wezeUM: [], oczyUM: null, kragUM: null, wyrwUM: null, promUM: null }); if (G.p) { G.p.powrotS = null; G.p.trafS = 0; } if (!AI.skokUM) Object.assign(AI, AIUM); }
function dodajDusze(n, x, y) { if (!maDusze()) return; for (let i = 0; i < n; i++) G.duszeS.push({ x: x + rnd(-12, 12), y: y + rnd(-12, 12), x0: x, y0: y, t: -i * .08 }); }
function wolnaS(c) { return !c.dead && !(c.def && c.def.spec && c.def.spec.nietykalny); }
// --- użycie umiejętności ---
function blokS(k) { const p = G.p;
  if (k === 'Shift' && p.powrotS && p.powrotS.t > .28 && !p.akcja && !p.dead && U('Shift').typ === 'dusza') { const P = p.powrotS; p.powrotS = null; G.efS.push({ n: 'powrot', x: p.x, y: p.y, face: p.face, t: 0, d: .4 }); p.x = P.x; p.y = P.y; p.vx = 0; p.vy = 0; p.iframes = Math.max(p.iframes, .4); graj(HB.dzwieki.powrot, 'dash'); burst(p.x, p.y - 60, 22, '#a8f4ee', 220, .5, 3, -60); return true; }
  if (G.wyrwUM && k !== 'Q' && k !== 'Shift') { if (p.brakT <= 0) { text(p.x, p.y - 140, 'Wróć najpierw do ciała!', '#bff6f2', 15); p.brakT = .8; } return true; }
  return false; }
function uzyjS(u, p, f, akc) {
  switch (u.typ) {
    case 'widmo': p.nrS = (p.nrS || 0) + 1; akc(.38, { nr: p.nrS }); graj(u.dzwiek, 'swing'); return true;
    case 'totemS': akc(.55); return true;
    case 'lalka': akc(.6); graj(u.dzwiek, 'charge'); return true;
    case 'przodkowie': akc(.85); graj(u.dzwiek, 'roar'); return true;
    case 'dusza': akc((u.dystans || 260) / 930); p.powrotS = { x: p.x, y: p.y, face: f, t: 0, czas: u.powrot || 2.5 }; p.iframes = Math.max(p.iframes, .4); graj(u.dzwiek, 'dash'); return true;
  } return false; }
function aktS(a, p, f, u) { const m = MOD();
  if (a.typ === 'widmo' && !a.h1 && a.t >= .12) { a.h1 = 1; const zs = (u.zasieg || 165) * (1 + (m.dlonZasieg || 0)); G.efS.push({ n: 'dlon', nr: a.nr, x: p.x, y: p.y, dx: zs * .62, face: f, wys: 105 + zs * .12, t: 0, d: .26, gon: 1 });
    trafStrefa({ x: f > 0 ? p.x - 12 : p.x - zs, y: p.y - 160, w: zs + 12, h: 172 }, u.obrazenia, f, { u, kb: 170 }, a.hit);
    if (a.hit.size) { p.trafS = (p.trafS || 0) + 1; if (p.trafS % 3 === 0) { const e = [...a.hit][0]; dodajDusze(1, e.x, e.y - e.h * .6); } } }
  if (a.typ === 'totemS' && !a.h1 && a.t >= .28) { a.h1 = 1; const [L, R] = G.arena ? G.arena : [G.camX, G.camX + W], x = clamp(p.x + f * 72, L + 30, R - 30); const mx = 1 + (m.dwaTotemy || 0); while (G.totemyS.length >= mx) { const T = G.totemyS.shift(); koniecTotemuS(T); }
    G.totemyS.push({ x, y: p.y < GROUND - 5 ? p.y : GROUND, t: 0, czas: (u.czas || 8) + (m.totemCzas || 0), bij: .35, u }); graj(u.dzwiek, 'boom'); shake(6); burst(x, GROUND, 18, '#6b5a44', 240, .5, 4, 500);
    if (m.totemTwarz) for (const e of targets()) if (!e.isBoss && !e.def.heavy && Math.abs(e.x - x) < 330) { e.state = 'stun'; e.t = 0; e.stun = .6 * m.totemTwarz; e.vx = (x - e.x) * 3.4; text(e.x, e.y - e.h - 14, 'Twarz strażnika', '#ffcf8a', 12); } }
  if (a.typ === 'lalka' && !a.h1 && a.t >= .3) { a.h1 = 1; const ile = (u.ile || 3) + (m.szpile || 0), cel = targets().filter(e => wolnaS(e) && Math.abs(e.x - p.x) < (u.zasieg || 460) && !(e.def.spec || {}).krysztal).sort((x, y) => Math.abs(x.x - p.x) - Math.abs(y.x - p.x)).slice(0, ile);
    const czas = (u.czas || 6) + (m.nicCzas || 0); for (const e of cel) { e.nicT = czas; e.nicTick = 1; e.nicSum = 0; burst(e.x, e.y - e.h * .5, 12, '#d6a0ff', 180, .4, 3); } if (cel.length) text(p.x, p.y - 150, cel.length > 1 ? 'Związani!' : 'Przeklęty!', '#d6a0ff', 16); else { text(p.x, p.y - 150, 'Nikogo w zasięgu', '#b9a8c8', 14); dodajZasob(kosztU(u)); p.cd.E = Math.min(p.cd.E, 1); } }
  if (a.typ === 'przodkowie' && !a.h1 && a.t >= .35) { a.h1 = 1; shake(8); G.fx.push({ k: 'flash', t: 0, d: .3, col: '160,240,235' }); const st = f > 0 ? G.camX - 70 : G.camX + W + 70, n = u.ile || 3;
    for (let i = 0; i < n; i++) G.przodS.push({ x: st - f * i * 120, y: GROUND, dir: f, v: 820, t: 0, dmg: u.obrazenia, hit: new Set(), u, wys: 128 + (i % 2) * 10 }); if (m.olbrzym) G.przodS.push({ x: st - f * (n * 120 + 90), y: GROUND, dir: f, v: 760, t: 0, dmg: u.obrazenia * 2.2, hit: new Set(), u, wys: 215, duzy: 1 }); }
  if (a.typ === 'dusza') { p.vx = f * 930; if (!p.onGround) p.vy = Math.min(p.vy, 40); G.efS.push({ n: 'smuga', x: p.x, y: p.y, face: f, t: 0, d: .22 });
    for (const e of targets()) if (!a.hit.has(e) && Math.abs(e.x - p.x) < 46 + (e.w || 40) * .5 && Math.abs(e.y - p.y) < 160) { a.hit.add(e); trafWroga(e, u.obrazenia, f, { u, kb: 120 }); }
    for (const e of G.enemies) if (e.state === 'czepia') { e.state = 'stun'; e.t = 0; e.stun = .9; e.vx = -f * 420; text(e.x, e.y - e.h, 'Strząśnięta!', '#bff6f2', 15); }
    if (a.t >= a.dur && m.sciezka && !a.kon) { a.kon = 1; const P = p.powrotS || { x: p.x }; G.sciezkiS.push({ x1: Math.min(P.x, p.x), x2: Math.max(P.x, p.x), t: 0, czas: 3, tick: 0, dmg: 8 * m.sciezka, u }); } } }
function koniecTotemuS(T) { const m = MOD(); T.kon = 1; burst(T.x, T.y - 60, 24, '#7a5a3a', 260, .6, 4, 400); if (m.totemWybuch) { shake(7); G.fx.push({ k: 'ring', x: T.x, y: T.y - 4, r: 10, R: 150, t: 0, d: .4, col: '255,190,90', flat: 1 }); burst(T.x, T.y - 60, 30, '#ffcf70', 340, .6, 5); graj(DZWIEKI_OGOLNE.wybuch || null, 'boom'); for (const e of targets()) if (Math.abs(e.x - T.x) < 150 + (e.w || 40) * .4) trafWroga(e, 30 * m.totemWybuch, Math.sign(e.x - T.x) || 1, { u: T.u, kb: 320 }); } }
// obrażenia od nici/lalki: bez odrzutu i bez przerywania ataków
function ranNicS(e, d, kol) { d = Math.max(1, Math.round(d)); if (e.dead || e.inv > 0) return; e.hp -= d; e.nicSum = (e.nicSum || 0) + d; if (OPT('liczby', true)) text(e.x + rnd(-12, 12), e.y - e.h - 2, d, kol || '#d6a0ff', 13); if (e.isBoss) { bossFaza(e); kulaTrudny(e); if (e.hp <= 0) e.hp = 1; } else if (e.hp <= 0) zabij(e); }
function trafS(e, dmg) { if (G.nicRek || !(e.nicT > 0)) return; G.nicRek = 1; const m = MOD(), cz = (U('E').nic || .4) + (m.grubaNic || 0); for (const q of targets()) if (q !== e && q.nicT > 0) ranNicS(q, dmg * cz); G.nicRek = 0; }
function smiercWrogaS(e) { const S = e.def.spec || {}, m = MOD();
  if (maDusze()) dodajDusze(1, e.x, e.y - e.h * .6);
  if (e.nicT > 0 && m.marionetka) { const q = targets().filter(x => x !== e && !(x.nicT > 0) && Math.abs(x.x - e.x) < 420).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; if (q) { q.nicT = Math.max(3, e.nicT); q.nicTick = 1; q.nicSum = 0; text(q.x, q.y - q.h - 16, 'Marionetka!', '#d6a0ff', 14); } }
  if (S.dusza) G.efS.push({ n: 'wolna', x: e.x, y: e.y, t: 0, d: 1.5, face: e.face });
  if (S.waz && e.slad) for (let i = 0; i < 9; i++) { const q = e.slad[Math.min(e.slad.length - 1, i * 5)]; if (q) burst(q.x, q.y, 8, i % 2 ? '#e6d8b4' : '#a8f4ee', 200, .7, 4, 500); }
  if (S.cien) burst(e.x, e.y - 60, 40, '#5a2a8a', 280, .8, 5, -60); }
function aktualizujS(dt) { const p = G.p, m = MOD(); if (!G.totemyS) return; const b = G.boss;
  if (p && !p.dead) { const [kl, i] = maKlatki(HB.postac) ? klatkaGracza(p) : ['stoi', 0]; G.histS.push({ t: G.t, x: p.x, y: p.y, f: p.face, kl, i, cios: p.akcja && p.akcja.typ === 'widmo' && p.akcja.h1 && !p.akcja.zapis ? (p.akcja.zapis = 1) : 0 }); while (G.histS.length && G.t - G.histS[0].t > 4) G.histS.shift(); }
  for (const q of G.duszeS) { q.t += dt; if (q.t >= .4 && !q.kon) { q.kon = 1; if (p.zas < ZAS().max) graj(HB.dzwieki.dusza, 'phase'); dodajZasob(1); } } G.duszeS = G.duszeS.filter(q => !q.kon);
  if (p.powrotS) { p.powrotS.t += dt; if (p.powrotS.t > p.powrotS.czas || p.dead) p.powrotS = null; }
  for (const T of G.totemyS) { T.t += dt; T.bij -= dt; T.puls = Math.max(0, (T.puls || 0) - dt); if (T.bij <= 0 && T.t < T.czas) { T.bij = (T.u.tempo || 1.2) / (1 + (m.totemTempo || 0)); T.puls = .32; graj(HB.dzwieki.beben, 'boom'); const R = T.u.promien || 170; G.fx.push({ k: 'ring', x: T.x, y: T.y - 4, r: 20, R, t: 0, d: .38, col: '150,240,232', flat: 1 }); for (const e of targets()) if (Math.abs(e.x - T.x) < R + (e.w || 40) * .4 && Math.abs(e.y - T.y) < 230) trafWroga(e, T.u.obrazenia, Math.sign(e.x - T.x) || 1, { u: Object.assign({}, T.u, { dzwiekTrafienia: null }), kb: 60 }); }
    if (T.t >= T.czas && !T.kon) koniecTotemuS(T); } G.totemyS = G.totemyS.filter(T => !T.kon);
  for (const e of targets()) if (e.nicT > 0) { e.nicT -= dt; e.nicTick -= dt; if (e.nicTick <= 0) { e.nicTick = 1; e.szpilaS = .25; ranNicS(e, (U('E').obrazenia || 8) * (m.obrazeniaMn || 1)); if (Math.random() < .6) graj(HB.dzwieki.uklucie, null); if (e.dead) continue; } e.szpilaS = (e.szpilaS || 0) - dt;
    if (e.nicT <= 0) { e.nicT = 0; if (m.uklucie && e.nicSum > 0) { burst(e.x, e.y - e.h * .5, 24, '#e0a0ff', 280, .5, 4); ranNicS(e, e.nicSum * .2 * m.uklucie, '#ff9af0'); } e.nicSum = 0; } }
  for (const q of G.przodS) { q.t += dt; q.x += q.dir * q.v * dt; if (Math.random() < .5) G.parts.push({ x: q.x - q.dir * 40, y: GROUND - rnd(5, 90), vx: -q.dir * 60, vy: rnd(-30, 10), life: .5, max: .5, col: '#a8f4ee', size: 3, grav: 0 });
    for (const e of targets()) if (!q.hit.has(e) && Math.abs(e.x - q.x) < 46 + (e.w || 40) * .5 && e.y - e.h < GROUND && e.y > GROUND - q.wys - 40) { q.hit.add(e); const z = !e.isBoss; trafWroga(e, q.dmg, q.dir, { u: q.u, kb: 260, stun: q.duzy ? .8 : 0 }); if (z && e.dead && m.ostatniRozkaz && G.sludzyS.length < 3) G.sludzyS.push({ rig: e.def.rig, sc: e.def.sc, h: e.h, x: e.x, t: 0, cd: .4, face: q.dir, walk: 0 }); } }
  G.przodS = G.przodS.filter(q => q.t < 3 && (q.dir > 0 ? q.x < G.camX + W + 260 : q.x > G.camX - 260));
  for (const s of G.sludzyS) { s.t += dt; s.cd -= dt; s.cios = (s.cios || 0) - dt; const cel = targets().sort((a, c) => Math.abs(a.x - s.x) - Math.abs(c.x - s.x))[0]; if (cel) { const d = cel.x - s.x; s.face = Math.sign(d) || 1; if (Math.abs(d) > 70) { s.x += s.face * 190 * dt; s.walk += dt * 6; } else if (s.cd <= 0) { s.cd = .9; s.cios = .25; trafWroga(cel, 22 * (m.obrazeniaMn || 1), s.face, { kb: 140 }); } } }
  G.sludzyS = G.sludzyS.filter(s => s.t < 6);
  for (const q of G.sciezkiS) { q.t += dt; q.tick -= dt; if (q.tick <= 0) { q.tick = .5; for (const e of targets()) if (e.x > q.x1 - 25 && e.x < q.x2 + 25 && e.y > GROUND - 150) ranNicS(e, q.dmg * (m.obrazeniaMn || 1), '#a8f4ee'); } } G.sciezkiS = G.sciezkiS.filter(q => q.t < q.czas);
  for (const f of G.efS) f.t += dt; G.efS = G.efS.filter(f => f.t < f.d);
  aktualizujUM(dt, p, b); }
function klatkaS(a, k) { if (!a) return null;
  if (a.typ === 'widmo') return ['dlon', k < .3 ? 0 : a.nr % 2 ? 1 : 2];
  if (a.typ === 'totemS') return ['totem', a.t < .28 ? 0 : 1];
  if (a.typ === 'lalka') return ['laleczka', a.t < .3 ? 0 : 1];
  if (a.typ === 'przodkowie') return ['wezwanie', a.t < .35 ? 0 : 1];
  if (a.typ === 'dusza') return ['dusza', 0];
  return null; }
function rysujSZiemia(c) { if (!G.totemyS) return; const p = G.p;
  for (const q of G.sciezkiS) { const a = clamp((q.czas - q.t) / .6, 0, 1); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, GROUND - 34, 0, GROUND + 4); g.addColorStop(0, 'rgba(120,240,230,0)'); g.addColorStop(1, `rgba(120,240,230,${.5 * a})`); c.fillStyle = g; c.fillRect(q.x1 - 10, GROUND - 34, q.x2 - q.x1 + 20, 38); c.restore(); }
  for (const T of G.totemyS) { const ws = easeOut(clamp(T.t / .18, 0, 1)), kon = T.czas - T.t; c.save(); if (kon < 1 && Math.floor(G.t * 10) % 2) c.globalAlpha = .6; if (T.puls > 0) glow(c, T.x, T.y - 70, 110, 'rgba(120,240,230,.4)'); obrS(c, FXS(T.puls > 0 ? 'totem_bije' : 'totem'), T.x, T.y + 8, 138 * (T.puls > 0 ? 1.04 : 1), { sy: ws }); c.restore(); }
  if (p.powrotS && !p.dead) { const P = p.powrotS, a = clamp((P.czas - P.t) * 1.5, 0, 1) * (.45 + .12 * Math.sin(G.t * 9)); c.save(); c.globalAlpha = a; rysujKlatke(c, HB.postac, 'powrot', P.x, P.y, P.face, HB.skala, {}); c.restore(); c.strokeStyle = `rgba(150,245,238,${a})`; c.lineWidth = 2; c.beginPath(); c.ellipse(P.x, P.y, 34 * clamp((P.czas - P.t) / P.czas, 0, 1), 8, 0, 0, 7); c.stroke(); }
  for (const s of G.sludzyS) { c.save(); c.globalAlpha = .55 * clamp((6 - s.t) / .6, 0, 1); rysujKlatke(c, s.rig, s.cios > 0 && ileKlatek(s.rig, 'atak') ? 'atak' : 'stoi', s.x + (s.cios > 0 ? s.face * 14 : 0), GROUND, s.face, s.sc, { i: Math.floor(s.t * 3) }); c.restore(); glow(c, s.x, GROUND - s.h * .5, s.h * .7, 'rgba(120,240,230,.35)'); }
  rysujUMZiemia(c); }
function rysujSGora(c) { if (!G.totemyS) return; const p = G.p;
  // nici między związanymi i lalka nad każdym z nich
  const zw = targets().filter(e => e.nicT > 0).sort((a, b) => a.x - b.x); c.save(); c.lineCap = 'round';
  for (let i = 1; i < zw.length; i++) { const a = zw[i - 1], b = zw[i], y1 = a.y - a.h * .5, y2 = b.y - b.h * .5; [[7, 'rgba(170,80,255,.25)'], [2.5, 'rgba(230,180,255,.9)']].forEach(([w, col]) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a.x, y1); c.quadraticCurveTo((a.x + b.x) / 2, (y1 + y2) / 2 + 26 + 10 * Math.sin(G.t * 7 + i), b.x, y2); c.stroke(); }); } c.restore();
  for (const e of zw) obrS(c, FXS('laleczka'), e.x, e.y - e.h - 34 + Math.sin(G.t * 4 + e.x) * 3, 38, { srodek: 1, rot: e.szpilaS > 0 ? rnd(-.25, .25) : 0, alfa: Math.min(1, e.nicT * 2) });
  for (const q of G.przodS) { const bob = Math.sin(q.t * 22) * 4; glow(c, q.x, GROUND - q.wys * .5, q.wys * .7, 'rgba(120,240,230,.25)'); obrS(c, FXS(q.duzy ? 'olbrzym' : 'wojownik'), q.x, q.y + 6 + bob, q.wys, { face: q.dir, alfa: .92 }); }
  for (const f of G.efS) { const k = f.t / f.d;
    if (f.n === 'dlon') { const x = p.x + f.face * f.dx * (.55 + .45 * easeOut(Math.min(1, k * 2))), y = p.y - 72 + (f.nr % 2 ? lerp(-34, 22, k) : lerp(26, -30, k)); obrS(c, FXS(k < .35 ? 'dlon' : 'ciecie'), x, y, f.wys * (.8 + .25 * k), { srodek: 1, face: f.face, alfa: 1.5 - 1.5 * k, rot: f.face * (f.nr % 2 ? lerp(-.3, .55, k) : lerp(.5, -.35, k)) }); }
    if (f.n === 'smuga') { c.save(); c.globalAlpha = .35 * (1 - k); rysujKlatke(c, HB.postac, 'dusza', f.x, f.y, f.face, HB.skala, {}); c.restore(); }
    if (f.n === 'powrot') { c.save(); c.globalAlpha = .7 * (1 - k); rysujKlatke(c, HB.postac, 'dusza', f.x, f.y - 20 * k, f.face, HB.skala, {}); c.restore(); }
    if (f.n === 'wolna') { c.save(); c.globalAlpha = 1 - k; glow(c, f.x, f.y - 60 - 110 * k, 80, 'rgba(220,250,255,.35)'); rysujKlatke(c, 'zagubiona_dusza', 'wolna', f.x, f.y - 110 * k, f.face, 1, {}); c.restore(); } }
  if (maDusze() && !p.dead && !G.ukryjBohatera && G.stan !== 'scena') { const n = Math.floor(p.zas); for (let i = 0; i < n; i++) { const a = G.t * 1.7 + i * 6.283 / Math.max(1, n), x = p.x + Math.cos(a) * 46, y = p.y - 78 + Math.sin(a) * 16 + Math.sin(G.t * 3 + i) * 3; obrS(c, FXS('dusza'), x, y, 15, { srodek: 1, face: Math.sin(a) > 0 ? -1 : 1, alfa: Math.sin(a) > 0 ? .95 : .55 }); } }
  for (const q of G.duszeS) if (q.t > 0) { const k = q.t / .4, x = lerp(q.x, p.x, k * k), y = lerp(q.y, p.y - 70, k * k) - Math.sin(k * 3.14) * 40; glow(c, x, y, 22, 'rgba(150,245,238,.5)'); obrS(c, FXS('dusza'), x, y, 24, { srodek: 1, face: Math.sign(p.x - q.x0) || 1 }); }
  rysujUMGora(c); }
function hudS(c, Zs) { const p = G.p, n = Zs.max; for (let i = 0; i < n; i++) { const x = 84 + i * 21, y = 65, on = i < Math.floor(p.zas); c.fillStyle = '#000'; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); c.strokeStyle = on ? '#a8f4ee' : '#3d5453'; c.lineWidth = 1.5; c.stroke(); if (on) obrS(c, FXS('dusza'), x - 1, y, 12, { srodek: 1 }); } c.font = '700 9px "Alegreya Sans"'; c.fillStyle = '#bff6f2'; c.textAlign = 'right'; if (n <= 6) c.fillText(Zs.nazwa, 248, 68.5); c.textAlign = 'left'; }
// dusza bohatera w wymiarze duchów (etap z duchowy: true): blada poświata i unoszące się iskry
function poswiataS(c, p) { if (!M.duchowy || p.dead || G.ukryjBohatera || G.tloSceny) return; glow(c, p.x, p.y - 62, 92 + 6 * Math.sin(G.t * 3), 'rgba(140,240,232,.26)'); if (Math.random() < .12) G.parts.push({ x: p.x + rnd(-22, 22), y: p.y - rnd(0, 110), vx: 0, vy: -34, life: .9, max: .9, col: '#bff6f2', size: 2.5, grav: 0 }); }
/* ----- wrogowie wymiaru duchów: specjalne.dusza (Zagubiona dusza), .waz (Wąż przodków), .cien (Cień Darkasa), .przodek (Gniewny przodek) ----- */
function bezStunuS(e) { const S = e.def.spec || {}; return S.waz || (S.dusza && e.state === 'czepia') || (S.przodek && e.state === 'krzykS'); }
function ogrArenaS(e) { if (G.arena && e.in) e.x = clamp(e.x, G.arena[0] + 20, G.arena[1] - 20); else if (G.arena && e.x > G.arena[0] + 40 && e.x < G.arena[1] - 40) e.in = true; }
function specjalWrogaS(e, dt, S, d, p) { const dx = p.x - e.x, adx = Math.abs(dx);
  const stun = () => { if (e.state !== 'stun') return false; e.vx *= Math.pow(.02, dt); e.x += e.vx * dt; ogrArenaS(e); if (e.t >= .28 + (e.stun || 0)) { e.state = 'move'; e.cd = Math.max(e.cd, .5); } return true; };
  if (S.dusza) { const D = S.dusza; if (e.baza == null) e.baza = rnd(24, 52); if (stun()) return true; const ty = GROUND - e.baza + Math.sin(e.t2 * 2.6) * 9;
    if (e.state === 'move') { e.face = Math.sign(dx) || e.face; e.vx = e.face * d.spd * (p.dead ? 0 : 1); e.x += e.vx * dt; e.y += (ty - e.y) * Math.min(1, dt * 4); if (!p.dead && adx < (D.zasieg || 190) && e.cd <= 0) { e.state = 'szykuje'; e.t = 0; graj(d.snd.krzyk, null); } }
    else if (e.state === 'szykuje') { e.vx = 0; e.x += Math.sin(e.t * 60) * .9; e.face = Math.sign(dx) || e.face; if (e.t > (D.zamach || .55)) { e.state = 'leci'; e.t = 0; } }
    else if (e.state === 'leci') { e.x += e.face * (D.predkosc || 430) * dt; e.y += (p.y - 14 - e.y) * Math.min(1, dt * 5); if (adx < 34 && Math.abs(p.y - 14 - e.y) < 70 && !p.dead && !(p.iframes > 0)) { e.state = 'czepia'; e.t = 0; e.tickS = .5; e.strona = -e.face; text(p.x, p.y - 150, 'Zrzuć ją! (' + nazwaKl('Shift') + ')', '#bff6f2', 15); } else if (e.t > .65) { e.state = 'move'; e.cd = d.cd; } }
    else if (e.state === 'czepia') { e.x = p.x + e.strona * 12; e.y = p.y - 8; e.face = -e.strona; e.tickS -= dt; if (e.tickS <= 0 && G.stan === 'gra') { e.tickS = .75; if (maDusze() && p.zas >= 1) { p.zas -= 1; text(p.x, p.y - 140, '-1 Dusza', '#ff9a8a', 14); } else { const iz = p.iframes; p.iframes = 0; ranRedan(d.dmg, e.x, { noKb: 1, nieblok: 1 }); p.iframes = Math.max(0, iz); } } if (p.dead || e.t > (D.trzyma || 5)) { e.state = 'stun'; e.t = 0; e.stun = .8; e.vx = e.strona * 300; } }
    else { e.state = 'move'; } ogrArenaS(e); return true; }
  if (S.przodek) { const D = S.przodek; if (stun()) { e.y += (GROUND - 6 - e.y) * Math.min(1, dt * 4); return true; }
    if (e.state === 'move') { if (e.str == null) e.str = Math.random() < .5 ? -1 : 1; e.face = Math.sign(dx) || e.face; const tx = p.x + e.str * 175, ty = GROUND - 92 + Math.sin(e.t2 * 2.2) * 12; e.x += clamp(tx - e.x, -d.spd * dt * 2, d.spd * dt * 2); e.y += (ty - e.y) * Math.min(1, dt * 3); if (e.cd <= 0 && Math.abs(tx - e.x) < 60 && !p.dead) { e.state = 'krzykS'; e.t = 0; e.kx = p.x; e.zrob = 0; graj(d.snd.krzyk, 'roar'); } }
    else if (e.state === 'krzykS') { const z = D.zamach || .85, R = D.promien || 125; if (!e.zrob && e.t >= z) { e.zrob = 1; shake(7); G.fx.push({ k: 'ring', x: e.kx, y: GROUND - 4, r: 10, R, t: 0, d: .35, col: '150,245,225', flat: 1 }); burst(e.kx, GROUND - 30, 30, '#a8f4ee', 320, .5, 4, -100); if (Math.abs(p.x - e.kx) < R && p.y > GROUND - 150 && !p.dead) ranRedan(d.dmg, e.kx + (p.x < e.kx ? 1 : -1)); } if (e.t >= z + .35) { e.state = 'zmeczony'; e.t = 0; } }
    else if (e.state === 'zmeczony') { e.y += (GROUND - 6 - e.y) * Math.min(1, dt * 5); if (e.t > (D.zmeczony || 1.7)) { e.state = 'move'; e.cd = d.cd; e.str = Math.random() < .5 ? -1 : 1; } }
    else e.state = 'move'; ogrArenaS(e); return true; }
  if (S.cien) { const D = S.cien, op = D.opoznienie || 1.15; if (e.nrC == null) { e.nrC = G.enemies.filter(q => q !== e && !q.dead && (q.def.spec || {}).cien).length; e.wej = 0; } e.wej += dt; e.cios = (e.cios || 0) - dt; e.y = Math.min(e.y, GROUND);
    if (e.state === 'stun') { e.vx *= Math.pow(.02, dt); e.x += e.vx * dt; ogrArenaS(e); if (e.t >= .3 + (e.stun || 0)) { e.state = 'move'; e.t = 0; } return true; }
    const cz = G.t - op - e.nrC * .55; let H = null; for (let i = G.histS.length - 1; i >= 0; i--) if (G.histS[i].t <= cz) { H = G.histS[i]; break; } H = H || G.histS[0]; if (!H) return true;
    if (e.state === 'zamS') { if (e.t > .45 && !e.zrob) { e.zrob = 1; ciosCienia(e, d, p); } if (e.t > .8) { e.state = 'move'; e.cd = d.cd; } return true; }
    const v = e.wej < 1.4 ? 260 : 620; e.x += clamp(H.x - e.x, -v * dt, v * dt); e.y += clamp(H.y - e.y, -950 * dt, 950 * dt); const blisko = Math.abs(H.x - e.x) < 25; e.face = blisko ? H.f : Math.sign(H.x - e.x) || e.face; e.klC = blisko ? [H.kl, H.i] : ['bieg', Math.floor(e.t2 * 9)];
    if (blisko && G.histS.some(h => h.cios && h.t <= cz && h.t > cz - dt * 1.5)) ciosCienia(e, d, p);
    else if (!p.dead && e.cd <= 0 && e.cios <= 0 && adx < 95 && Math.abs(p.y - e.y) < 60 && e.wej > 1.4) { e.state = 'zamS'; e.t = 0; e.zrob = 0; e.face = Math.sign(dx) || e.face; }
    ogrArenaS(e); return true; }
  if (S.waz) { const D = S.waz; if (!e.slad) { e.slad = []; e.hy = GROUND - 150; e.kat = e.face > 0 ? 0 : Math.PI; e.atk = rnd(2.5, 4); } if (e.state === 'stun' || e.state === 'wind' || e.state === 'strike') e.state = 'move'; e.ugr = (e.ugr || 0) - dt; const [L, R] = G.arena || [G.camX, G.camX + W];
    const cel = (x, y, obr) => { let r = Math.atan2(y - e.hy, x - e.x) - e.kat; r = Math.atan2(Math.sin(r), Math.cos(r)); e.kat += clamp(r, -obr * dt, obr * dt); }; let v = d.spd;
    if (!e.cx || Math.hypot(e.cx - e.x, e.cy - e.hy) < 70 || e.t > 3.2) { e.str = -(e.str || Math.sign(e.x - (L + R) / 2) || 1); e.cx = (L + R) / 2 + e.str * rnd(180, (R - L) / 2 - 70); e.cy = GROUND - (e.gora ? rnd(60, 95) : rnd(190, 250)); e.gora = !e.gora; e.t = 0; }
    if (e.state === 'move') { cel(e.cx, e.cy, 2.7); e.atk -= dt; if (e.atk <= 0 && e.in && !p.dead && adx < 430 && adx > 110) { e.state = 'mierzyS'; e.t = 0; graj(d.snd.syk, 'roar'); } }
    else if (e.state === 'mierzyS') { v = 46; cel(p.x, p.y - 55, 7); if (e.t > (D.zamach || .65)) { e.state = 'atakS'; e.t = 0; } }
    else if (e.state === 'atakS') { v = D.predkoscAtaku || 640; if (e.t > .75) { e.state = 'move'; e.t = 9; e.atk = d.cd * rnd(.85, 1.2); } }
    e.x += Math.cos(e.kat) * v * dt; e.hy += Math.sin(e.kat) * v * dt; if (e.hy > GROUND - 24) { e.hy = GROUND - 24; e.kat = -Math.abs(e.kat % Math.PI) * .5; if (Math.cos(e.kat) * (p.x - e.x) < 0 && e.state === 'atakS') e.t = 1; } if (e.hy < 150) e.hy = 150; if (e.x > L + 60 && e.x < R - 60) e.in = true; if (e.in) e.x = clamp(e.x, L + 24, R - 24); e.face = Math.cos(e.kat) >= 0 ? 1 : -1; e.y = e.hy + e.h / 2; e.vx = 0;
    e.slad.unshift({ x: e.x, y: e.hy, k: e.kat }); if (e.slad.length > 260) e.slad.length = 260; e.czl = czlonyWeza(e, D.dlugosc || 9);
    if (!p.dead && e.ugr <= 0) { const py = p.y - 58; if (Math.hypot(e.x - p.x, e.hy - py) < 56) { e.ugr = 1; ranRedan(d.dmg, e.x); } else if (e.czl.some(q => Math.abs(q.x - p.x) < 26 && Math.abs(q.y - py) < 58)) { e.ugr = 1; ranRedan(Math.round(d.dmg * .55), e.x); } } return true; }
  return false; }
function czlonyWeza(e, n) { const o = []; let dys = 0, cel = 34, P = e.slad[0]; for (let i = 1; i < e.slad.length && o.length < n; i++) { const q = e.slad[i]; dys += Math.hypot(q.x - P.x, q.y - P.y); P = q; if (dys >= cel) { o.push(q); cel += 25; } } return o; }
function ciosCienia(e, d, p) { e.cios = .3; e.cd = d.cd; G.efCien = G.efCien || []; graj(d.snd.atak, 'swing'); if (!p.dead && (p.x - e.x) * e.face > -15 && Math.abs(p.x - e.x) < (d.range || 120) && Math.abs(p.y - e.y) < 110) ranRedan(d.dmg, e.x); }
function klatkaWrogaS(e, R) { const S = e.def.spec || {};
  if (S.dusza) return e.state === 'czepia' ? ['czepia', 0] : e.state === 'leci' || e.state === 'szykuje' ? ['leci', 0] : ['stoi', 0];
  if (S.przodek) return e.state === 'krzykS' ? ['krzyk', 0] : e.state === 'stun' ? ['trafiony', 0] : ['stoi', Math.floor(e.t2 * 4)];
  if (S.cien) { if (e.state === 'stun') return ['trafiony', 0]; if (e.cios > 0) return ['dlon', 1]; if (e.state === 'zamS') return ['dlon', 0]; const k = e.klC || ['stoi', 0]; return ileKlatek(R, k[0]) ? k : ['stoi', 0]; }
  return null; }
function rysujWrogaS(c, e) { const S = e.def.spec || {}, p = G.p;
  if (S.waz) { if (!e.slad) return true; const ot = e.state === 'mierzyS' || e.state === 'atakS', N = e.czl || []; c.save(); for (let i = N.length - 1; i >= 0; i--) { const q = N[i], r = 1 - i / (N.length + 3), od = Math.cos(q.k) < 0; obrS(c, 'assets/postacie/waz_przodkow/segment.png', q.x, q.y, 36 * r + 4, { srodek: 1, rot: od ? q.k + Math.PI : q.k, face: od ? -1 : 1 }); } c.restore(); glow(c, e.x, e.hy, 60, ot ? 'rgba(255,120,90,.35)' : 'rgba(120,240,230,.3)');
    const od = Math.cos(e.kat) < 0, rys = () => obrS(c, 'assets/postacie/waz_przodkow/' + (ot ? 'glowa_atak' : 'glowa') + '.png', e.x + (e.state === 'mierzyS' ? rnd(-2, 2) : 0), e.hy, ot ? 82 : 74, { srodek: 1, rot: od ? e.kat + Math.PI : e.kat, face: od ? -1 : 1 }); rys(); if (e.flash > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .65; rys(); c.restore(); } rysujPasekWroga(c, e); return true; }
  if (S.przodek && e.state === 'krzykS' && !e.zrob) { const R = S.przodek.promien || 125, k = e.t / (S.przodek.zamach || .85), mig = .5 + .5 * Math.sin(G.t * 24); c.save(); c.fillStyle = `rgba(110,240,215,${.1 + .22 * k * mig})`; c.strokeStyle = `rgba(190,255,240,${.5 + .4 * mig})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(e.kx, GROUND, R, 20, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(e.kx, GROUND, R * k, 20 * k, 0, 0, 7); c.stroke(); c.restore(); }
  if (S.cien) { glow(c, e.x, e.y - 60, 80, 'rgba(90,40,150,.4)'); if (e.cios > 0) { c.save(); c.globalAlpha = e.cios / .3; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.strokeStyle = i ? '#e6c8ff' : '#7a3ad0'; c.lineWidth = 7 - i * 2; c.beginPath(); c.arc(e.x + e.face * 34, e.y - 62 + i * 13, 58, e.face > 0 ? -.9 : 2.2, e.face > 0 ? .8 : 4); c.stroke(); } c.restore(); } }
  return false; }
/* ----- boss Ume'zar, Strażnik Progu (klatkiUM) -----
   Trzy fazy = trzy maski (przedrostki klatek rys_/waz_/przodek_). Ataki:
   skokUM (mgła z oczami: prawdziwe oczy świecą do końca, fałszywe gasną — potem skok), pazurUM (doskok z pazurami),
   plucieUM (jad łukiem, zostają kałuże), wezeUM (węże spod ziemi pod bohaterem), kragUM (węże od obu krawędzi, bezpieczny tylko krąg światła),
   bebenUM (uderzenia w bęben: fale po ziemi, skacz w rytm), wyrwanieUM (dusza wyrwana z ciała: wróć do ciała przed czasem, inaczej obrażenia; zdążysz = boss odsłonięty). */
const maskaUM = b => ['rys', 'waz', 'przodek'][(b.faza || 1) - 1] || 'przodek';
const AIUM = {
  skokUM(b, a, dt, p, A) { const [L, R] = granicaAreny(), ile = (A.ile || 2) + (b.faza >= 3 ? A.dodatkoweWFazie3 || 0 : 0); b.vx = 0; a.et = a.et || 'mgla'; a.k = a.k || 0; a.s = (a.s || 0) + dt;
    if (a.et === 'mgla') { if (!a.go) { a.go = 1; graj(A.dzwiekMgly, 'wiatr'); for (let i = 0; i < 24; i++) G.parts.push({ x: b.x + rnd(-60, 60), y: b.y - rnd(0, b.h), vx: rnd(-50, 50), vy: rnd(-50, 10), life: .9, max: .9, col: Math.random() < .5 ? '#3a4658' : '#222a36', size: rnd(6, 12), grav: 0 }); } b.inv = Math.max(b.inv, .2); b.alpha = clamp(1 - a.s / .35, 0, 1);
      if (a.s > .4) { a.et = 'oczy'; a.s = 0; b.y = GROUND; const xs = [clamp(p.x - 285, L + 55, R - 55), clamp(p.x + 285, L + 55, R - 55)], pr = Math.random() < .5 ? 0 : 1; G.oczyUM = xs.map((x, i) => ({ x, pr: i === pr, t: 0 })); a.x = xs[pr]; } return false; }
    if (a.et === 'oczy') { b.inv = Math.max(b.inv, .2); b.alpha = 0; b.x = a.x; const z = A.zamach || .95; for (const o of (G.oczyUM || [])) { o.t = a.s; o.z = z; } if (a.s > z) { G.oczyUM = null; a.et = 'lot'; a.s = 0; a.hit = 0; b.alpha = 1; b.inv = 0; b.face = Math.sign(p.x - b.x) || 1; a.x0 = b.x; a.x1 = clamp(p.x + b.face * 30, L + 60, R - 60); graj(A.dzwiek, 'roar'); } return false; }
    if (a.et === 'lot') { const T = A.lot || .5, k = clamp(a.s / T, 0, 1); b.x = lerp(a.x0, a.x1, k); b.y = GROUND - Math.sin(k * Math.PI) * 125; if (!a.hit && k > .3 && Math.abs(p.x - b.x) < 78 && p.y > b.y - 170 && p.y - p.h < b.y - 10) { a.hit = 1; ranRedan(A.obrazenia || 18, b.x); } if (k >= 1) { b.y = GROUND; a.et = 'lad'; a.s = 0; shake(8); burst(b.x, GROUND, 22, '#9aa6b4', 280, .5, 4, 500); } return false; }
    if (a.s > (a.k + 1 < ile ? .35 : A.odslona || 1)) { a.k++; if (a.k >= ile) return true; a.et = 'mgla'; a.s = 0; a.go = 0; } return false; },
  pazurUM(b, a, dt, p, A) { const z = A.zamach || .5; if (a.t < z) { b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; return false; } if (!a.go) { a.go = 1; b.vx = b.face * (A.doskok || 520); graj(A.dzwiek, 'swing'); } b.vx *= Math.pow(.03, dt); const zs = A.zasieg || 165; if (!a.hit && a.t < z + .3 && rectHit({ x: b.face > 0 ? b.x : b.x - zs, y: b.y - 170, w: zs, h: 170 }, box(p))) { a.hit = 1; ranRedan(A.obrazenia || 16, b.x); } return a.t > z + .55; },
  plucieUM(b, a, dt, p, A) { const z = A.zamach || .65, n = A.ile || 3; b.vx = 0; if (a.t < z) { b.face = Math.sign(p.x - b.x) || 1; return false; } if (!a.go) { a.go = 1; graj(A.dzwiek, 'rzut'); const [L, R] = granicaAreny(), sx = b.x + b.face * 60, sy = b.y - b.h * .72; for (let i = 0; i < n; i++) { const cel = clamp(p.x + (i - (n - 1) / 2) * (A.rozrzut || 150), L + 30, R - 30), T = .75 + i * .07; G.jadUM.push({ x: sx, y: sy, vx: (cel - sx) / T, vy: (GROUND - 10 - sy - .5 * 1400 * T * T) / T, cel, T, t: 0, dmg: A.obrazenia || 12, czas: A.czas || 5 }); } } return a.t > z + .6; },
  wezeUM(b, a, dt, p, A) { const z = A.zamach || .5, n = A.ile || 5, co = A.co || .42; b.vx = 0; b.face = Math.sign(p.x - b.x) || 1; a.k = a.k || 0; const [L, R] = granicaAreny(); while (a.k < n && a.t - z >= a.k * co) { a.k++; G.wezeUM.push({ x: clamp(p.x + (p.vx || 0) * .18, L + 30, R - 30), t: 0, war: A.ostrzezenie || .6, dmg: A.obrazenia || 15, dz: A.dzwiek, f: Math.random() < .5 ? 1 : -1 }); } return a.t > z + n * co + .5; },
  kragUM(b, a, dt, p, A) { const z = A.zamach || 1.2, [L, R] = granicaAreny(); b.vx = 0; if (!a.go) { a.go = 1; const st = Math.random() < .5 ? -1 : 1, d = rnd(150, 270); let x = p.x + st * d; if (x < L + 110 || x > R - 110) x = p.x - st * d; x = clamp(x, L + 110, R - 110); G.kragUM = { x, r: A.promien || 78, t: 0, d: z + .9 }; text(x, GROUND - 190, 'Do kręgu!', '#bff6f2', 20); graj(A.dzwiekOstrz, 'charge'); }
    if (!a.f && a.t > z - .5) { a.f = 1; const K = G.kragUM; for (let x = L + 25; x < R; x += 62) if (Math.abs(x - K.x) > K.r) G.wezeUM.push({ x, t: -Math.min(x - L, R - x) / 1500, war: .5, dmg: A.obrazenia || 24, dz: Math.random() < .25 ? A.dzwiek : null, f: x < K.x ? 1 : -1 }); } return a.t > z + 1.1; },
  bebenUM(b, a, dt, p, A) { const n = A.ile || 3, co = A.co || .8, z = A.zamach || .6; b.vx = 0; a.k = a.k || 0; if (a.k < n && a.t >= z + a.k * co) { a.k++; a.ude = a.t; falaUM(b, A); } return a.t > z + n * co + .3; },
  wyrwanieUM(b, a, dt, p, A) { const z = A.zamach || 1; b.vx = 0; if (!a.et) { a.et = 'ciagnie'; graj(A.dzwiek, 'roar'); text(b.x, b.y - b.h - 18, 'Oddaj mi swoją duszę!', '#e6f6ff', 17); } const [L, R] = granicaAreny(), sr = (L + R) / 2;
    if (a.et === 'ciagnie') { b.face = Math.sign(p.x - b.x) || 1; G.promUM = { k: a.t / z }; if (a.t >= z) { G.promUM = null; if (p.dead) return true; a.et = 'wyrw'; a.t0 = a.t; a.bt = 1.1; const cx = clamp(p.x, L + 60, R - 60); G.wyrwUM = { x: cx, t: 0, czas: A.czas || 6, f: p.face, A }; p.powrotS = null; p.akcja = null; p.x = cx < sr ? R - 75 : L + 75; p.y = GROUND; p.vx = 0; p.vy = 0; p.iframes = Math.max(p.iframes, 1); b.x = sr; shake(14); G.fx.push({ k: 'flash', t: 0, d: .5, col: '190,245,255' }); tytul('Wróć do ciała!', '', 1.6); } return false; }
    const K = G.wyrwUM; if (!K) return true; b.face = Math.sign(K.x - b.x) || 1; a.bt -= dt; if (a.bt <= 0) { a.bt = A.coFala || 1.35; a.ude = a.t; falaUM(b, BOSS().ataki.bebenUM || {}); } return false; }
};
function falaUM(b, A) { shake(9); graj(A.dzwiek, 'boom'); burst(b.x, GROUND, 24, '#bfe8ff', 300, .5, 4, 500); G.fale = G.fale || []; [-1, 1].forEach(dir => G.fale.push({ x: b.x + dir * 50, dir, v: A.predkosc || 470, dmg: A.obrazenia || 15, ogl: 0, t: 0, kolor: '#9fe8ff' })); if (Math.abs(G.p.x - b.x) < 95 && G.p.y > GROUND - 40 && !G.p.dead) ranRedan(A.obrazenia || 15, b.x, { nieblok: 1 }); }
function pickUM(b, p) { const F = fazaBossa(b), A = BOSS().ataki, adx = Math.abs(p.x - b.x), o = []; b.cdUM = b.cdUM || {};
  if (!b['p' + b.faza]) { b['p' + b.faza] = 1; const n = F.pierwszy; if (n && AI[n]) { b.cdUM[n] = G.t; return n; } }
  for (const n of F.ataki) { if (!AI[n]) continue; const od = (A[n] || {}).odnowienie || 0; if (od && G.t - (b.cdUM[n] == null ? -99 : b.cdUM[n]) < od) continue; if (n === 'pazurUM') { if (adx < 300) o.push(n, n); } else if (n === 'podejscie') { if (adx > 230) o.push(n); } else o.push(n, n); }
  if (!o.length) return adx > 200 ? 'podejscie' : 'pazurUM'; let n, i = 0; do n = o[Math.floor(Math.random() * o.length)]; while (n === b.last && i++ < 6); b.cdUM[n] = G.t; return n; }
function trafWrogaUM(e, dmg) { if (!e.isBoss || !BOSS().klatkiUM) return; if (e.alpha < .5) return 0; if (e.oszolom > 0) return Math.round(dmg * ((BOSS().ataki.wyrwanieUM || {}).bonusObrazen || 1.4)); }
function klatkaUM(b) { const a = b.act, n = a && a.n, A = (BOSS().ataki || {})[n] || {}, m = maskaUM(b);
  if (b.stan === 'pokonany') return ['kleczy', 0];
  if (b.oszolom > 0) return ['kleczy', 0];
  if (n === 'przemiana') return [a.t < (a.czas || 1.6) * .5 ? (b.faza === 2 ? 'rys_czai' : 'waz_wzywa') : m + '_stoi', 0];
  if (n === 'skokUM') return [a.et === 'lot' ? 'rys_skok' : a.et === 'lad' && a.s < .3 ? 'rys_pazur' : 'rys_czai', 0];
  if (n === 'pazurUM') return [a.go ? 'rys_pazur' : 'rys_czai', 0];
  if (n === 'plucieUM') return [a.go ? 'waz_pluje' : 'waz_wdech', 0];
  if (n === 'wezeUM' || n === 'kragUM') return ['waz_wzywa', 0];
  if (n === 'bebenUM' || (n === 'wyrwanieUM' && a.et === 'wyrw')) return [a.ude != null && a.t - a.ude < .3 ? 'przodek_beben' : 'przodek_stoi', 0];
  if (n === 'wyrwanieUM') return ['przodek_ciagnie', 0];
  return [m + '_stoi', 0]; }
function aktualizujUM(dt, p, b) {
  for (const q of G.jadUM) { q.t += dt; q.vy += 1400 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (!q.hit && rectHit({ x: q.x - 15, y: q.y - 15, w: 30, h: 30 }, box(p)) && !p.dead) { q.hit = 1; ranRedan(q.dmg, q.x - q.vx); } if (q.y >= GROUND - 8) { q.kon = 1; burst(q.x, GROUND - 6, 16, '#b45ae0', 220, .5, 4, 400); G.kaluzeUM.push({ x: q.x, t: 0, czas: q.czas, dmg: Math.max(3, Math.round(q.dmg * .4)), tick: 0 }); } } G.jadUM = G.jadUM.filter(q => !q.kon && q.t < 4);
  for (const q of G.kaluzeUM) { q.t += dt; q.tick -= dt; if (q.tick <= 0 && q.t > .2 && p.onGround && p.y > GROUND - 5 && Math.abs(p.x - q.x) < 56 && !p.dead && G.stan === 'gra') { q.tick = .6; const iz = p.iframes; if (iz <= 0 || p.flash <= 0) { p.iframes = 0; ranRedan(q.dmg, q.x, { noKb: 1, nieblok: 1 }); p.iframes = Math.max(iz, .1); } } } G.kaluzeUM = G.kaluzeUM.filter(q => q.t < q.czas);
  for (const q of G.wezeUM) { q.t += dt; if (q.t >= q.war && !q.wyr) { q.wyr = 1; burst(q.x, GROUND, 10, '#5c564e', 260, .5, 4, 600); shake(3); graj(q.dz, null); if (Math.abs(p.x - q.x) < 42 && p.y > GROUND - 115 && !p.dead) ranRedan(q.dmg, q.x, { nieblok: 1 }); } } G.wezeUM = G.wezeUM.filter(q => q.t < q.war + .75);
  if (G.kragUM) { G.kragUM.t += dt; if (G.kragUM.t > G.kragUM.d) G.kragUM = null; }
  const zyje = b && b.stan === 'walka' && BOSS().klatkiUM; if (!zyje) { G.oczyUM = null; G.kragUM = null; G.promUM = null; G.wyrwUM = null; if (b && b.stan === 'pokonany' && BOSS().klatkiUM) { G.wezeUM = []; G.jadUM = []; G.kaluzeUM = []; G.totemyS = []; b.y = GROUND; b.alpha = 1; if (G.stan === 'scena' && !b.odsunUM && !G.tloSceny) { b.odsunUM = 1; const [L, R] = granicaAreny(), sr = (L + R) / 2; b.x = sr + 130; b.face = -1; p.x = sr - 110; p.face = 1; } } return; }
  if (!b.act || b.act.n !== 'skokUM') { G.oczyUM = null; if (b.alpha < 1) b.alpha = 1; if (b.y < GROUND) b.y = Math.min(GROUND, b.y + 900 * dt); } if (!b.act || b.act.n !== 'wyrwanieUM') G.promUM = null;
  if (b.act && b.act.n === 'przemiana' && b.kulaUM !== b.faza) { b.kulaUM = b.faza; G.drops.push({ x: b.x, y: GROUND - 90, vy: -320, vx: rnd(-90, 90), t: 0 }); }   // zmiana maski = kula zdrowia
  const K = G.wyrwUM; if (K && G.stan === 'gra') { K.t += dt; if (p.dead || !b.act || b.act.n !== 'wyrwanieUM') { G.wyrwUM = null; return; }
    if (Math.abs(p.x - K.x) < 42 && p.y > GROUND - 70) { G.wyrwUM = null; text(p.x, p.y - 150, 'Dusza w ciele!', '#bff6f2', 20); dodajDusze(2, p.x, p.y - 80); p.iframes = Math.max(p.iframes, .6); burst(p.x, p.y - 60, 36, '#a8f4ee', 320, .7, 4, -80); G.fx.push({ k: 'ring', x: p.x, y: p.y - 60, r: 10, R: 140, t: 0, d: .5, col: '160,245,238' }); b.act = null; b.gap = .6; b.oszolom = K.A.odslona || 2.6; text(b.x, b.y - b.h - 18, 'Odsłonięty!', '#ffd34a', 20); graj(HB.dzwieki.powrot, 'heal'); }
    else if (K.t >= K.czas) { G.wyrwUM = null; b.act = null; b.gap = .8; p.x = K.x; p.y = GROUND; p.iframes = 0; text(p.x, p.y - 150, 'Za późno!', '#ff8a7a', 20); ranRedan(K.A.obrazenia || 40, b.x, { nieblok: 1 }); if (!p.dead) ogluszRedana(.8); } } }
function rysujUMZiemia(c) { const p = G.p, b = G.boss;
  if (G.kragUM) { const K = G.kragUM, pul = .5 + .5 * Math.sin(G.t * 10), g = c.createLinearGradient(0, GROUND - 260, 0, GROUND); g.addColorStop(0, 'rgba(150,245,238,0)'); g.addColorStop(1, `rgba(150,245,238,${.3 + .15 * pul})`); c.save(); c.fillStyle = g; c.fillRect(K.x - K.r, GROUND - 260, K.r * 2, 262); c.strokeStyle = `rgba(210,255,250,${.6 + .4 * pul})`; c.lineWidth = 3; c.beginPath(); c.ellipse(K.x, GROUND, K.r, 13, 0, 0, 7); c.stroke(); c.restore(); }
  for (const q of (G.kaluzeUM || [])) { const a = clamp(Math.min(q.t / .2, (q.czas - q.t) / .6), 0, 1); obrS(c, FXU('kaluza'), q.x, GROUND + 16, 46 + 2 * Math.sin(G.t * 6 + q.x), { alfa: a }); if (Math.random() < .06) G.parts.push({ x: q.x + rnd(-40, 40), y: GROUND - 2, vx: 0, vy: -40, life: .7, max: .7, col: '#d08af0', size: 3, grav: 0 }); }
  for (const q of (G.wezeUM || [])) if (q.t > 0) { if (q.t < q.war) { const k = q.t / q.war, m = .5 + .5 * Math.sin(G.t * 24); c.save(); c.fillStyle = `rgba(20,14,10,${.5 * k})`; c.beginPath(); c.ellipse(q.x, GROUND, 36 * k + 8, 7, 0, 0, 7); c.fill(); c.strokeStyle = `rgba(255,170,90,${.35 + .5 * m * k})`; c.lineWidth = 2.5; c.stroke(); c.restore(); if (Math.random() < .3) G.parts.push({ x: q.x + rnd(-24, 24), y: GROUND - 2, vx: rnd(-20, 20), vy: rnd(-140, -50), life: .4, max: .4, col: '#6b6257', size: 3, grav: 600 }); } else { const k = q.t - q.war; obrS(c, FXU('waz'), q.x, GROUND + 14, 150, { face: q.f, sy: easeOut(Math.min(1, k / .09)) * (k > .5 ? clamp(1 - (k - .5) / .25, 0, 1) : 1) }); } }
  const K = G.wyrwUM; if (K && b) { const zb = 1 - K.t / K.czas; glow(c, K.x, GROUND - 50, 110, `rgba(150,245,238,${.3 + .15 * Math.sin(G.t * 6)})`); rysujKlatke(c, HB.postac, ileKlatek(HB.postac, 'trans') ? 'trans' : 'stoi', K.x, GROUND, K.f, HB.skala, { i: Math.floor(G.t * 2) }); c.save(); c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 8; c.beginPath(); c.arc(K.x, GROUND - 165, 17, 0, 7); c.stroke(); c.strokeStyle = zb < .35 ? '#ff7a5a' : '#a8f4ee'; c.lineWidth = 5; c.beginPath(); c.arc(K.x, GROUND - 165, 17, -1.571, -1.571 + 6.283 * zb); c.stroke();
    c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(150,245,238,${.35 + .2 * Math.sin(G.t * 12)})`; c.lineWidth = 3; c.setLineDash([12, 9]); c.lineDashOffset = -G.t * 90 * Math.sign(K.x - p.x); c.beginPath(); c.moveTo(p.x, p.y - 60); c.quadraticCurveTo((p.x + K.x) / 2, GROUND - 190, K.x, GROUND - 70); c.stroke(); c.restore(); } }
function rysujUMGora(c) { const p = G.p, b = G.boss;
  for (const o of (G.oczyUM || [])) { const z = o.z || .95, gas = o.pr ? 1 : clamp(1 - (o.t - z * .5) / (z * .2), 0, 1), a = Math.min(1, o.t / .2) * (o.pr ? 1 : .15 + .85 * gas); obrS(c, FXU('mgla'), o.x, GROUND + 6, 165 + 8 * Math.sin(G.t * 7), { alfa: a, face: o.x > p.x ? -1 : 1 }); if (o.pr && o.t > z * .55) glow(c, o.x, GROUND - 78, 80, `rgba(255,190,70,${.35 + .25 * Math.sin(G.t * 26)})`); }
  for (const q of (G.jadUM || [])) { const im = Math.atan2(q.vy, q.vx); c.fillStyle = `rgba(180,90,224,${.2 + .3 * clamp(q.t / q.T, 0, 1)})`; c.beginPath(); c.ellipse(q.cel, GROUND, 40, 7, 0, 0, 7); c.fill(); obrS(c, FXU('jad'), q.x, q.y, 44, { srodek: 1, rot: im + .6 }); }
  if (G.promUM && b) { const k = G.promUM.k, x1 = b.x + b.face * 95, y1 = b.y - b.h * .68, x2 = p.x, y2 = p.y - 65; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(170,240,255,${.2 + .5 * k})`; c.lineWidth = 2 + 5 * k - i; c.beginPath(); c.moveTo(x1, y1); c.bezierCurveTo(x1 + b.face * 60, y1 - 50 + 60 * Math.sin(G.t * 9 + i * 2), x2, y2 - 90 + 50 * Math.sin(G.t * 11 + i), x2, y2); c.stroke(); } c.restore(); glow(c, x2, y2, 40 + 50 * k, 'rgba(170,245,255,.5)'); } }

/* ---------- pętla ---------- */
let last = 0, FPS = 60;
function petla(now) {
  if (!wlaczona) return;
  const dt = Math.min(.05, (now - last) / 1000); FPS = FPS * .95 + (1 / Math.max(.001, (now - last) / 1000 || .016)) * .05; last = now;
  if (G.przej && G.stan !== 'pauza') { const P = G.przej; P.t += dt; if (!P.zrob && P.t >= P.d / 2) { P.zrob = true; if (G.stan === 'przejscie') G.stan = 'gra'; P.fn(); } if (P.t >= P.d) G.przej = null; }
  if (G.stan === 'gra') {
    if (tap('pomin') && (G.dlg || G.dq.length)) { G.dlg = null; G.dq = []; glos(null); }
    if (tap('talenty')) otworzTalenty();
    else if (tap('pauza')) pauza();
    else { let s = dt; if (G.hitstop > 0) { G.hitstop -= dt; s = 0; } if (G.slowmo > 0) { G.slowmo -= dt; s *= .3; }
      G.t += s; aktualizujRedana(s); animujRedana(G.p, s, G.t); for (const e of G.enemies) if (!e.dead) aktualizujWroga(e, s * spowWroga(e)); G.enemies = G.enemies.filter(e => !e.dead); dlaBossow(b => aktualizujBossa(b, s)); aktualizujNpc(s); aktualizujReszte(s); aktualizujPoziom(s); aktualizujKamere(s); G.shake = Math.max(0, G.shake - dt * 30); }
  } else if (G.stan === 'scena') {
    G.t += dt; const S = G.scena; S.t += dt; const pelna = S.t * 60 >= S.linie[S.i][1].length;
    if (tap('pomin')) { glos(null); G.stan = 'gra'; const f = S.poKoncu; G.scena = null; if (f) f(); }   // X = pomiń całą rozmowę
    else if (tap('dalej')) { if (!pelna) S.t = 99; else { S.i++; S.t = 0; graj(DZWIEKI_OGOLNE.dalejDialog, null); if (S.i >= S.linie.length) { glos(null); G.stan = 'gra'; const f = S.poKoncu; G.scena = null; if (f) f(); } else glos(S.linie[S.i]); } }
    const p = G.p; p.vx = 0; if (!p.onGround) { p.vy += 2100 * dt; fizyka(p, dt); } animujRedana(p, dt, G.t); aktualizujNpc(dt); dlaBossow(b => aktualizujBossa(b, dt)); aktualizujReszte(dt); aktualizujKamere(dt); G.shake = Math.max(0, G.shake - dt * 30);
  } else if (G.stan === 'wybor') { G.t += dt; aktualizujWybor(dt); animujRedana(G.p, dt, G.t); aktualizujNpc(dt); aktualizujReszte(dt); aktualizujKamere(dt);
  } else if (G.stan === 'ratunek') { G.t += dt; if (tap('pomin') && G.rat && G.rat.etap === 'rog') G.rat.t = Math.max(G.rat.t, 7); aktualizujRatunek(dt); animujRedana(G.p, dt, G.t); aktualizujNpc(dt); dlaBossow(b => aktualizujBossa(b, dt)); aktualizujReszte(dt); aktualizujKamere(dt); G.shake = Math.max(0, G.shake - dt * 30);
  } else if (G.stan === 'film') { G.t += dt; if (tap('pomin') && G.film.t < 17) { G.film.t = Math.max(G.film.t, 16.5); } aktualizujFilm(dt); for (const e of G.enemies) if (!e.dead && !e.def.wolf) animujWroga(e, dt); aktualizujReszte(dt); aktualizujKamere(dt); G.shake = Math.max(0, G.shake - dt * 30);
  } else if (G.stan === 'pauza' && !G.talentyOkno && !G.opcjeOkno && tap('pauza')) wznow();
  else if (G.stan === 'smierc' || G.stan === 'wygrana') animujRedana(G.p, dt, G.t);
  rysuj(dt);
  if (G.przej) { const a = clamp(1 - Math.abs(G.przej.t / G.przej.d * 2 - 1) * 1.15, 0, 1); ctx.setTransform(K, 0, 0, K, OX, OY); ctx.fillStyle = 'rgba(0,0,0,' + a + ')'; ctx.fillRect(0, 0, W, H); }
  for (const k in pressed) delete pressed[k];
  requestAnimationFrame(petla);
}

/* ---------- panele (pauza / śmierć / wygrana) ---------- */
const panel = document.getElementById('graPanel');
// pdZaUkonczenie w misji: PD za ukończenie (raz na wygraną, bez mnożnika; na trudnym nic); dostaje je też pdTez
function bonusPD() { if (!M.pdZaUkonczenie || M.trudny || !window.ROZWOJ_API || G._bonusPD) return ''; G._bonusPD = 1;
  if (M.pdTez && M.pdTez !== M.bohater) ROZWOJ_API.dodajPD(M.pdTez, M.pdZaUkonczenie, M.poziom || 1); const w = ROZWOJ_API.dodajPD(M.bohater || 'redan', M.pdZaUkonczenie, M.poziom || 1);
  return w.dodane ? ' · +' + w.dodane + ' PD za ukończenie' + (w.awans ? ' · Poziom ' + w.poziom + '!' : '') : ''; }
function pokazPanel(typ) { const bonus = typ === 'wygrana' ? bonusPD() : '';
  const P = { pauza: ['Pauza', '', [['Wznów', wznow], ['Opcje', otworzOpcje], ['Od punktu kontrolnego', odrodz], ['Wyjdź do kampanii', () => zakoncz(false)]]],
    barykada: ['Barykada padła', 'Trolle wdarły się do miasta. Zaczniesz obronę od nowa.', [['Spróbuj jeszcze raz', odrodz], ['Wyjdź do kampanii', () => zakoncz(false)]]],
    uprowadzeni: ['Zostaliście uprowadzeni', 'Hataxi was złapali. Zaczniecie ten etap od nowa.', [['Spróbuj jeszcze raz', odrodz], ['Wyjdź do kampanii', () => zakoncz(false)]]],
    przegrana: ['Przegrana walka', 'Spróbuj jeszcze raz — walka zacznie się od nowa.', [['Walcz jeszcze raz', odrodz], ['Wyjdź do kampanii', () => zakoncz(false)]]],
    smierc: ['Poległeś', G.obrPotem ? 'Wrócisz na początek obrony — Generał pozostanie pokonany.' : G.bossStart ? 'Wrócisz na arenę bossa z pełnym zdrowiem.' : G.cp > 0 ? 'Wrócisz na koniec fazy ' + G.cp + '.' : 'Wrócisz na początek misji.', [['Wróć do punktu kontrolnego', odrodz], ['Wyjdź do kampanii', () => zakoncz(false)]]],
    wygrana: ['Misja ukończona', M.nazwa + ' · Pokonani wrogowie: ' + G.zabici + ' · Czas: ' + Math.floor(G.t / 60) + ':' + String(Math.floor(G.t % 60)).padStart(2, '0') + ' · Śmierci: ' + G.smierci + bonus, (window.MA_NASTEPNA && window.MA_NASTEPNA(M.id) ? [['Kontynuuj', () => zakoncz(true, true)], ['Wróć do kampanii', () => zakoncz(true)]] : [['Wróć do kampanii', () => zakoncz(true)]])] }[typ];
  panel.innerHTML = `<div class="ramka okno"><h2></h2><p class="maly"></p><div class="graPrzyciski"></div></div>`;
  panel.querySelector('h2').textContent = P[0]; panel.querySelector('p').textContent = P[1];
  P[2].forEach(([t, fn], i) => { const b = document.createElement('button'); b.className = 'przycisk' + (i ? ' ciemny' : ''); b.textContent = t; b.onclick = fn; panel.querySelector('.graPrzyciski').appendChild(b); });
  panel.classList.add('on');
}
// okno talentów w trakcie misji (gra stoi; resetować talentów tu nie można)
function otworzTalenty() { if (G.stan !== 'gra' || !window.TALENTY_W_GRZE) return; if ((G.boss && G.boss.stan === 'pokonany') || G.law7 || G.koniecObr5 || (G.ob7 && G.ob7.faza === 'lawina')) return; G.stan = 'pauza'; G.talentyOkno = true;
  window.TALENTY_W_GRZE(M.bohater || 'redan', () => { G.talentyOkno = false; const r = G.p.hp / G.p.max; wczytajMody(); G.p.max = maxZdrowie(); G.p.hp = Math.min(G.p.max, Math.max(1, Math.round(G.p.max * r))); if (G.stan === 'pauza') wznow(); else { panel.classList.remove('on'); last = performance.now(); } }); }
function otworzOpcje() { if (!window.OPCJE_W_GRZE) return; panel.classList.remove('on'); G.opcjeOkno = true; window.OPCJE_W_GRZE(() => { G.opcjeOkno = false; pokazPanel('pauza'); }); }
function pauza() { if (G.stan !== 'gra') return; G.stan = 'pauza'; pokazPanel('pauza'); }
function wznow() { panel.classList.remove('on'); if (G.stan === 'pauza') G.stan = 'gra'; last = performance.now(); }
function odrodz() {
  if (G.obrPotem) { panel.classList.remove('on'); G.enemies = []; G.projs = []; G.fx = []; G.drops = []; G.dq = []; G.dlg = null; G.fale = []; G.slowmo = 0; init10(); if (G.p) G.p.ogl = 0; G.obr = null;
    const x = (G.arena[0] + G.arena[1]) / 2 - 120; spawnRedan(x); stworzTowarzysza(); stworzTowarzysza2(); G.stan = 'gra'; last = performance.now(); startObronyPotem(); return; }
  panel.classList.remove('on'); G.enemies = []; G.projs = []; G.fx = []; G.drops = []; G.trupy = []; G.dq = []; G.dlg = null; G.faza = -1; G.arena = null; G.slowmo = 0; G.platformy = []; G.npc = []; G.fale = []; G.dzialo = null; G.klatka = null; G.korzenie = []; G.stalaktyty = []; G.kaluze = []; G.filary = []; G.glazy = []; G.promienGL = null; G.kamienieGL = []; G.ogienGL = []; G.szarzaGL = null; G.banki = []; G.przyplyw = null; G.ognie = []; G.lawy = []; G.slupy = []; G.tornada = []; G.pioruny = []; G.wiatr = null; G.burza = null; G.smoly = []; G.rzuty9 = []; G.runy = []; G.klatkaR = null; G.kolos = null; G.promien = null; G.duchy = []; G.mgly = []; if (G.p) G.p.ogl = 0; G.obr = null; G.soj = null; G.film = null; G.oltarzOn = false; G.oltarzT = 0; init10(); if (G.p) G.p.siec = null;
  G.zlap6 = null; G.nad6 = null; G.ob7 = null; G.law7 = null; G.mur = null; G.toporRk = null; G.odwrotRk = null; if (G.pole8) G.pole8.ciala = []; G.zul = null; G.kregi = []; G.przegranaCH = 0; G.truCH = 0; G.cienieCH = null; G.promienGL = null; G.kamienieGL = []; G.ogienGL = []; G.szarzaGL = null; G.deszczGL = 0;
  przywrocBohatera11(); let x; if (G.bossStart) { G.bossStart = false; G.boss = null; G.bossy = []; G.obserwator = null; x = M.boss.x - 420; if (M.muzykaBoss && window.DZW) window.DZW.muzyka(M.muzyka || MUZYKA_MENU); } else x = G.cp > 0 ? G.fazy[G.cp - 1].x + 260 : M.start;
  G.fazy.forEach((f, i) => { if (i >= G.cp) f.done = false; }); const wed = M.wedrowcy || []; G.wedI = wed.findIndex(r => r[0] > x + W); if (G.wedI < 0) G.wedI = wed.length;
  spawnRedan(x); stworzTowarzysza(); stworzTowarzysza2(); G.camX = clamp(x - W * .42, 0, M.boss.x - W / 2); G.stan = 'gra'; last = performance.now();
}
function zakoncz(wygrana, dalej) { wlaczona = false; panel.classList.remove('on'); glos(null); if (naKoniec) naKoniec(wygrana, !!dalej); }

/* ---------- portrety do Bestiariusza ---------- */
function portretWroga(canvas, id) {
  const c = canvas.getContext('2d'), w = canvas.width, h = canvas.height; c.clearRect(0, 0, w, h);
  if (BOSSOWIE[id]) { rysujRig(c, BOSSOWIE[id].postac, w / 2, h * .95, -1, (h * .88) / 420, pozaBaza()); return; }
  const d = defWroga(id); if (!d) return;
  if (d.klatki) { const im = obraz(POSTACIE[d.rig].folder + '/' + [].concat(POSTACIE[d.rig].klatki.stoi)[0]); if (im) { const s = Math.min(w * .92 / im.naturalWidth, h * .8 / im.naturalHeight); rysujKlatke(c, d.rig, 'stoi', w / 2, h * .9, 1, s); } return; }
  if (d.wolf) { drawWolf(c, w / 2 - 6, h * .78, -1, w / 150, d.col, { t: 0 }); return; }
  rysujRig(c, d.rig, w / 2, h * .95, -1, (h * .88) / 420, pozaBaza());
}

return {
  start(misja, cb) { M = misja; if (misja.etapy && misja.etapy.some(e => e.boss && e.boss.turniej)) M = Object.assign({}, misja, { _rywal: null, _polfinal: null, _finalista: null, _dlgCH: null, etapy: misja.etapy.map(e => Object.assign({}, e, { boss: Object.assign({}, e.boss) })) }); resetTrudny(); M._bohOryg = { b: M.bohater, t: M.towarzysz }; M._kp11 = null; if (M.etapy) ustawEtap(0); HB = BOHATEROWIE[M.bohater] || BOHATEROWIE.redan; HB.dzwieki = HB.dzwieki || {}; naKoniec = cb; fit(); if (window.DZW && DZW.wczytaj) DZW.wczytaj(plikiDzwiekow()); nowaGra(); wlaczona = true; audio(); last = performance.now(); requestAnimationFrame(petla); },
  portretWroga, get G() { return G; }, spawn: (typ, x) => spawnEnemy(typ, x, false), dbgEtap: i => { if (M && M.etapy) przejscie(() => zacznijEtap(i), .5); }
};
})();
