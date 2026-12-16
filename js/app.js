// wersja plików (z index.html) — przeglądarka po aktualizacji pobiera świeże pliki zamiast starych z pamięci
const WERSJA_PLIKOW = (((document.querySelector('script[src*="js/app.js"]') || {}).src || '').match(/\?v=[^&]+/) || [''])[0];
// ============================================================
//  ORTHALIS — ekrany, konta, tła i animacje
// ============================================================
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- zapis ---------- */
const pam = {};
const zapis = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : (pam[k] ?? d); } catch (e) { return pam[k] ?? d; } },
  set(k, v) { pam[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let DB = zapis.get('orthalis2_konta', { konta: {} });
let OPC = Object.assign({ anim: true, muzyka: 10, efekty: 80, glosy: 90, okrzyki: true, jakosc: 'wysoka', fps: false }, zapis.get('orthalis2_opcje', {}));
if (!OPC.v2) { OPC.muzyka = 10; OPC.v2 = 1; zapis.set('orthalis2_opcje', OPC); }   // nowa domyślna głośność muzyki: 10%
OPC = Object.assign({ wstrzas: true, liczby: true, paski: 'trafieni' }, OPC);
window.OPCJE = OPC;
/* ---------- klawisze (gracz może je zmienić w Sterowaniu) ---------- */
const DOMYSLNE_KL = { pomin: ['KeyX'], left: ['ArrowLeft'], right: ['ArrowRight'], down: ['ArrowDown'], jump: ['Space'], Q: ['KeyQ'], W: ['KeyW'], E: ['KeyE'], R: ['KeyR'], Shift: ['ShiftLeft', 'ShiftRight'], pauza: ['KeyP'], talenty: ['KeyT'] };
OPC.klawisze = Object.assign(JSON.parse(JSON.stringify(DOMYSLNE_KL)), OPC.klawisze || {});
const NAZWY_KL = { ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Spacja', ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl', ControlRight: 'Ctrl', AltLeft: 'Alt', AltRight: 'Alt', Escape: 'Esc', Enter: 'Enter', Tab: 'Tab', Backspace: '⌫', CapsLock: 'Caps', Comma: ',', Period: '.', Slash: '/', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backquote: '`', Minus: '-', Equal: '=' };
const nazwaKodu = c => NAZWY_KL[c] || String(c || '?').replace(/^Key/, '').replace(/^Digit/, '').replace(/^Numpad/, 'Num ');
if (!OPC.v3) { OPC.v3 = 1; OPC.klawisze.pauza = (OPC.klawisze.pauza || []).filter(k => k !== 'Escape'); if (!OPC.klawisze.pauza.length) OPC.klawisze.pauza = ['KeyP']; zapis.set('orthalis2_opcje', OPC); }   // Esc służy teraz do cofania w menu
if (!OPC.klawisze.talenty) { OPC.klawisze.talenty = ['KeyT']; zapis.set('orthalis2_opcje', OPC); }
window.KLAW = { kody: a => OPC.klawisze[a] || [], nazwa: a => nazwaKodu((OPC.klawisze[a] || [])[0]) };
let USER = null;

async function hash(login, haslo, sol) {
  const d = new TextEncoder().encode(sol + '|' + login.toLowerCase() + '|' + haslo);
  try { const b = await crypto.subtle.digest('SHA-256', d); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  catch (e) { let h = 2166136261; for (const c of d) { h ^= c; h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16); }
}

/* ---------- dźwięk: muzyka, efekty, głosy ---------- */
let AC = null, master;
let wGrze = false;
const muz = new Audio(); muz.loop = true; muz.preload = 'auto'; muz.volume = 0;
let muzPlik = '', fadeT = null;
const glosnosc = () => (OPC.muzyka / 100) * (wGrze ? .6 : 1);
function fade(cel, poKoncu) { clearInterval(fadeT); fadeT = setInterval(() => { const d = cel - muz.volume; if (Math.abs(d) < .03) { muz.volume = cel; clearInterval(fadeT); if (poKoncu) poKoncu(); } else muz.volume = Math.max(0, Math.min(1, muz.volume + Math.sign(d) * .03)); }, 50); }
// zmienia muzykę z płynnym wyciszeniem; ten sam plik = nic nie zmienia
function muzyka(plik) {
  plik = plik || MUZYKA_MENU;
  if (plik === muzPlik && !muz.paused) { fade(glosnosc()); return; }
  const start = () => { muzPlik = plik; muz.src = plik; muz.volume = 0; if (OPC.muzyka > 0) muz.play().then(() => fade(glosnosc())).catch(() => {}); };
  if (!muz.paused && muz.volume > 0) fade(0, start); else start();
}
function graj() { if (OPC.muzyka > 0) muzyka(muzPlik || MUZYKA_MENU); }
function cisza() { clearInterval(fadeT); muz.pause(); }
// efekty dźwiękowe z plików (kilka może grać naraz)
// Przez Web Audio: plik dekodowany raz, potem gra natychmiast i bez zacięć.
// Gdy strona jest otwarta z dysku (file://), przeglądarka nie pozwala tak wczytać pliku —
// wtedy gra zwykłym odtwarzaczem. Plik, którego nie da się wczytać, zastępuje dźwięk wbudowany.
const bufory = {}, zle = new Set(), pulaEf = {};
function wczytajBufor(plik) {
  if (bufory[plik] !== undefined || !AC || location.protocol === 'file:') return;
  bufory[plik] = null;
  fetch(plik).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
    .then(b => new Promise((ok, nie) => AC.decodeAudioData(b, ok, nie)))
    .then(buf => { bufory[plik] = buf; }).catch(() => { bufory[plik] = false; zle.add(plik); });
}
function efekt(plik) {
  if (!plik) return false; if (OPC.efekty <= 0) return true;
  if (zle.has(plik)) return false;
  const buf = bufory[plik];
  if (buf && AC) { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = OPC.efekty / 100; s.connect(g); g.connect(AC.destination); s.start(); return true; }
  wczytajBufor(plik);
  const pula = pulaEf[plik] = pulaEf[plik] || [];
  let a = pula.find(x => x.paused || x.ended);
  if (!a) { if (pula.length >= 4) a = pula[0]; else { a = new Audio(plik); a.onerror = () => zle.add(plik); pula.push(a); } }
  a.volume = OPC.efekty / 100; try { a.currentTime = 0; } catch (e) {} a.play().catch(() => {});
  return true;
}
function wczytajDzwieki(lista) { audio(); (lista || []).forEach(wczytajBufor); }
// głos w dialogu — nowa linijka przerywa poprzednią
const glosA = new Audio();
function glos(plik) { glosA.pause(); if (!plik || OPC.glosy <= 0) return; glosA.src = plik; glosA.volume = OPC.glosy / 100; glosA.play().catch(() => {}); }
window.DZW = { efekt, glos, muzyka, wczytaj: wczytajDzwieki, efekty: () => OPC.efekty / 100 };
function audio() {
  if (muz.paused) graj();
  if (AC) return;
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .35; master.connect(AC.destination); } catch (e) { AC = null; }
}
function ton(f, d, typ = 'triangle', g = .08, opozn = 0) {
  if (!AC || OPC.efekty <= 0) return; g *= OPC.efekty / 100;
  const t = AC.currentTime + opozn, o = AC.createOscillator(), v = AC.createGain();
  o.type = typ; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .02); v.gain.exponentialRampToValueAtTime(.0008, t + d);
  o.connect(v); v.connect(master); o.start(t); o.stop(t + d + .05);
}
const klik = () => { if (DZWIEKI_OGOLNE.klik) efekt(DZWIEKI_OGOLNE.klik); };   // pusto = cisza

/* ---------- misje: każda w osobnym pliku dane/misje/<id>.js ---------- */
window.MISJE = {};
window.MISJA = (id, dane) => { window.MISJE[id] = dane; };
const bledyMisji = {};
function wczytajMisje(gotowe) {
  // pliki misji wczytujemy po kolei, żeby wiedzieć, w którym jest ewentualny błąd
  const lista = []; KAMPANIE.forEach(k => k.misje.forEach(m => { if (m.dostepna) lista.push(m.id); }));
  const nastepna = () => { const id = lista.shift(); if (!id) return gotowe();
    window.OSTATNI_BLAD = null; const s = document.createElement('script'); s.src = 'dane/misje/' + id + '.js' + WERSJA_PLIKOW;
    s.onload = () => { const b = window.OSTATNI_BLAD; if (!MISJE[id]) bledyMisji[id] = 'Błąd w pliku dane/misje/' + id + '.js' + (b && b.linia ? ', linia ' + b.linia : '') + (b && b.msg && b.msg !== 'Script error.' ? ' (' + b.msg + ')' : '') + '. Plik musi zaczynać się od MISJA(\'' + id + '\', {'; nastepna(); };
    s.onerror = () => { bledyMisji[id] = 'Nie znaleziono pliku dane/misje/' + id + '.js'; nastepna(); };
    document.body.appendChild(s); };
  nastepna();
}


/* ---------- tła ---------- */
// Jeśli w assets/ jest grafika — używamy jej. Jeśli nie — malujemy tło zastępcze.
const tla = {};
function wczytaj(klucz) {
  return new Promise(ok => {
    if (tla[klucz] !== undefined) return ok(tla[klucz]);
    const img = new Image();
    img.onload = () => { tla[klucz] = EKRANY[klucz] || klucz; ok(tla[klucz]); };
    img.onerror = () => { if (klucz === 'bohater') return wczytaj('kampania').then(u => { tla[klucz] = u; ok(u); }); tla[klucz] = namaluj(klucz); ok(tla[klucz]); };
    img.src = EKRANY[klucz] || klucz;
  });
}
function namaluj(klucz) {
  const W = 1600, H = 900, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const R = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const noc = klucz !== 'logowanie';
  let gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, noc ? '#0d1224' : '#1c2448'); gr.addColorStop(.55, noc ? '#3a2a4a' : '#6b4a6a'); gr.addColorStop(1, noc ? '#c0603a' : '#f0a060');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(255,240,220,${R(i) * .7})`; g.fillRect(R(i + 1) * W, R(i + 2) * H * .5, 1.5, 1.5); }
  const sx = klucz === 'menu' ? 1150 : 1200, sy = 560;
  gr = g.createRadialGradient(sx, sy, 0, sx, sy, 420); gr.addColorStop(0, 'rgba(255,200,130,.75)'); gr.addColorStop(1, 'rgba(255,160,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffe2b0'; g.beginPath(); g.arc(sx, sy, 70, 0, 7); g.fill();
  const grzbiet = (baza, amp, f, kol, s) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 10) g.lineTo(x, baza - (Math.sin(x * f + s) * amp + Math.sin(x * f * 2.7 + s * 2) * amp * .4)); g.lineTo(W, H); g.fillStyle = kol; g.fill(); };
  grzbiet(600, 80, .004, '#4a4068', 1); grzbiet(660, 60, .006, '#2e2a48', 3);
  // zamek na wzgórzu
  const zx = klucz === 'kampania' ? 380 : 420, zy = 610;
  g.fillStyle = '#1a1626';
  g.beginPath(); g.moveTo(zx - 260, H); g.quadraticCurveTo(zx - 160, zy - 10, zx, zy); g.quadraticCurveTo(zx + 180, zy - 10, zx + 300, H); g.fill();
  const wieza = (x, w, h, dach) => { g.fillRect(x - w / 2, zy - h, w, h); for (let i = 0; i < w / 10; i++) if (i % 2 === 0) g.fillRect(x - w / 2 + i * 10, zy - h - 10, 10, 10); if (dach) { g.beginPath(); g.moveTo(x - w / 2 - 6, zy - h); g.lineTo(x, zy - h - dach); g.lineTo(x + w / 2 + 6, zy - h); g.fill(); } };
  wieza(zx - 120, 50, 150, 70); wieza(zx + 110, 46, 130, 60); g.fillRect(zx - 110, zy - 100, 220, 100); wieza(zx - 10, 70, 230, 110); wieza(zx + 40, 30, 180, 60);
  g.fillStyle = '#ffcf7a'; for (let i = 0; i < 14; i++) { const x = zx - 100 + R(i + 40) * 200, y = zy - 30 - R(i + 60) * 160; g.fillRect(x, y, 4, 7); }
  const flaga = (x, y) => { g.fillStyle = '#1a1626'; g.fillRect(x, y - 50, 3, 50); g.fillStyle = '#9a2a2a'; g.beginPath(); g.moveTo(x + 3, y - 50); g.lineTo(x + 34, y - 44); g.lineTo(x + 3, y - 36); g.fill(); };
  flaga(zx - 10, zy - 340); flaga(zx - 120, zy - 220);
  grzbiet(760, 40, .008, '#14111e', 5);
  for (let i = 0; i < 40; i++) { const x = R(i + 80) * W, h = 80 + R(i + 90) * 120; g.fillStyle = '#0c0a14'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - h * (.3 - k * .07), 800 - h * k * .25); g.lineTo(x, 800 - h * (.45 + k * .25)); g.lineTo(x + h * (.3 - k * .07), 800 - h * k * .25); g.fill(); } }
  g.fillStyle = '#0a0810'; g.fillRect(0, 790, W, H - 790);
  if (klucz === 'kampania' || klucz === 'prolog') { g.fillStyle = 'rgba(10,8,16,.35)'; g.fillRect(0, 0, W, H); }
  return c.toDataURL('image/jpeg', .85);
}
// odRazu = podmiana pod czarną zasłoną, bez przenikania (żeby nie mignęło stare tło)
let tloKamp = null;   // własne tło wybranej kampanii (pole tlo w dane/kampanie.js)
function tloKampanii() { const k = KAMPANIE.find(x => x.id === wybKamp), url = (k && k.tlo) || null; if (url === tloKamp) return; if (!url) { ustawTlo('kampania'); return; }
  tloKamp = url; const t = $('#tlo'), im = new Image(); im.onload = () => { if (tloKamp !== url) return; t.style.opacity = 0; setTimeout(() => { t.style.backgroundImage = `url("${url}")`; t.style.opacity = 1; }, 250); }; im.src = url; }
async function ustawTlo(klucz, odRazu) {
  tloKamp = null; const url = await wczytaj(klucz), t = $('#tlo');
  if (odRazu) { t.style.transition = 'none'; t.style.backgroundImage = `url("${url}")`; t.style.opacity = 1; void t.offsetWidth; t.style.transition = ''; return; }
  t.style.opacity = 0;
  setTimeout(() => { t.style.backgroundImage = `url("${url}")`; t.style.opacity = 1; }, 250);
}

/* ---------- iskry i mgła ---------- */
const fx = $('#fx'), fc = fx.getContext('2d');
let FW = 0, FH = 0;
function dopasuj() { const d = Math.min(devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fx.width = FW * d; fx.height = FH * d; fc.setTransform(d, 0, 0, d, 0, 0); }
addEventListener('resize', dopasuj); dopasuj();
const iskry = Array.from({ length: 70 }, () => nowaIskra(true));
function nowaIskra(start) { return { x: Math.random() * innerWidth, y: start ? Math.random() * innerHeight : innerHeight + 10, v: 20 + Math.random() * 50, r: .8 + Math.random() * 2.2, f: Math.random() * 7, a: .4 + Math.random() * .6 }; }
const mgla = Array.from({ length: 7 }, (_, i) => ({ x: Math.random() * innerWidth, y: innerHeight * (.55 + Math.random() * .4), r: 200 + Math.random() * 250, v: 8 + Math.random() * 14 }));
let ost = performance.now();
function klatka(t) {
  const dt = Math.min(.05, (t - ost) / 1000); ost = t;
  if (aktualne === 'ekGra') { requestAnimationFrame(klatka); return; }   // w trakcie gry iskry menu stoją (oszczędza wydajność)
  fc.clearRect(0, 0, FW, FH);
  if (OPC.anim) {
    for (const m of mgla) { m.x += m.v * dt; if (m.x - m.r > FW) m.x = -m.r; const g = fc.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r); g.addColorStop(0, 'rgba(200,180,220,.07)'); g.addColorStop(1, 'rgba(200,180,220,0)'); fc.fillStyle = g; fc.fillRect(m.x - m.r, m.y - m.r, m.r * 2, m.r * 2); }
    for (const s of iskry) {
      s.y -= s.v * dt; s.x += Math.sin(t / 900 + s.f) * 18 * dt; if (s.y < -10) Object.assign(s, nowaIskra(false));
      const a = s.a * (.6 + .4 * Math.sin(t / 200 + s.f));
      const g = fc.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4); g.addColorStop(0, `rgba(255,200,110,${a})`); g.addColorStop(1, 'rgba(255,140,60,0)');
      fc.fillStyle = g; fc.beginPath(); fc.arc(s.x, s.y, s.r * 4, 0, 7); fc.fill();
    }
  }
  requestAnimationFrame(klatka);
}
requestAnimationFrame(klatka);

/* ---------- przejścia między ekranami ---------- */
const TLO_EKRANU = { ekLogin: 'logowanie', ekMenu: 'menu', ekOpcje: 'menu', ekSterowanie: 'menu', ekBestiariusz: 'kampania', ekKronika: 'kampania', ekBohater: 'bohater', ekKampania: 'kampania', ekMisja: 'kampania', ekGra: 'kampania' };
let aktualne = null;
function pokaz(id) {
  if (id === aktualne) return;
  const z = $('#zaslona'); z.classList.add('on');
  setTimeout(async () => {
    const zmianaTla = TLO_EKRANU[id] !== TLO_EKRANU[aktualne];
    if (zmianaTla && id !== 'ekGra') await ustawTlo(TLO_EKRANU[id], !!aktualne);   // nowe tło gotowe, zanim zniknie zasłona
    aktualne = id; const sc = document.getElementById('scena'); sc.scrollTop = 0; sc.scrollLeft = 0; document.body.classList.toggle('login', id === 'ekLogin'); document.body.classList.toggle('menu', TLO_EKRANU[id] === 'menu'); document.body.classList.toggle('wgrze', id === 'ekGra'); ['#tlo', '#fx', '#winieta'].forEach(s => { $(s).style.display = id === 'ekGra' ? 'none' : ''; });
    $$('.ekran').forEach(e => e.classList.toggle('on', e.id === id));
    if (id === 'ekKampania') rysujKampanie();
    if (id === 'ekOpcje') rysujOpcje();
    if (id === 'ekSterowanie') { sluchaj = null; rysujKlawisze('#klawisze', bohSter(), false); }
    if (id === 'ekKronika') rysujKronike();
    if (id === 'ekBohater') rysujBohatera();
    if (id === 'ekMenu') kropkaPunktow();
    z.classList.remove('on');
  }, aktualne ? 470 : 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; audio(); klik();
  if (b.dataset.idz) pokaz(b.dataset.idz);
});

/* ---------- logowanie ---------- */
let trybNowe = false;
function tryb(nowe) {
  trybNowe = nowe; $('#zmienTryb').textContent = nowe ? 'Masz już konto? Zaloguj się' : 'Nie masz konta? Załóż nowe';
  $('#formLogin').classList.toggle('nowe', nowe); $('#btnLogin').textContent = nowe ? 'Załóż konto' : 'Zaloguj';
  $('#pHaslo').autocomplete = nowe ? 'new-password' : 'current-password'; $('#blad').textContent = '';
}
$('#zmienTryb').onclick = () => tryb(!trybNowe);
$('#startBtn').onclick = () => { audio(); $('#ekLogin').classList.add('forma'); setTimeout(() => $('#pLogin').focus(), 300); };
addEventListener('keydown', e => { if (aktualne === 'ekLogin' && !$('#ekLogin').classList.contains('forma')) $('#startBtn').click(); });
$('#formLogin').addEventListener('submit', async e => {
  e.preventDefault(); audio();
  const login = $('#pLogin').value.trim(), haslo = $('#pHaslo').value, klucz = login.toLowerCase(), blad = $('#blad');
  if (!/^[\p{L}\d_\-]{3,20}$/u.test(login)) { blad.textContent = 'Login: 3–20 znaków (litery, cyfry, _ lub -).'; return; }
  if (haslo.length < 4) { blad.textContent = 'Hasło musi mieć co najmniej 4 znaki.'; return; }
  if (trybNowe) {
    if (haslo !== $('#pHaslo2').value) { blad.textContent = 'Hasła się różnią.'; return; }
    if (DB.konta[klucz]) { blad.textContent = 'Taki login już istnieje.'; return; }
    const sol = Math.random().toString(36).slice(2);
    DB.konta[klucz] = { login, sol, hash: await hash(login, haslo, sol), postep: {}, utworzono: Date.now() };
    zapis.set('orthalis2_konta', DB);
  } else {
    const k = DB.konta[klucz];
    if (!k) { blad.textContent = 'Nie ma takiego konta. Załóż nowe.'; return; }
    if (await hash(login, haslo, k.sol) !== k.hash) { blad.textContent = 'Błędne hasło.'; return; }
  }
  USER = klucz; try { sessionStorage.setItem('orthalis2_user', klucz); } catch (_) {}
  $('#pHaslo').value = ''; $('#pHaslo2').value = '';
  ton(392, .5, 'triangle', .08); ton(523, .6, 'triangle', .08, .12); ton(659, .8, 'triangle', .08, .24);
  wejdzDoMenu();
});
function wejdzDoMenu() { $('#kto').textContent = 'Zalogowano jako ' + DB.konta[USER].login; pokaz('ekMenu'); }
$('#btnWyloguj').onclick = () => { USER = null; try { sessionStorage.removeItem('orthalis2_user'); } catch (_) {} tryb(false); $('#ekLogin').classList.remove('forma'); pokaz('ekLogin'); };

/* ---------- kampania ---------- */
const HERB = {
  gwiazda: '<svg class="herb" viewBox="0 0 40 40"><path d="M20 3l4 12h12l-10 7 4 13-10-8-10 8 4-13L4 15h12z" fill="#d8b04a" stroke="#2a1806" stroke-width="2"/></svg>',
  lew: '<svg class="herb" viewBox="0 0 40 40"><path d="M6 4h28v14c0 10-7 16-14 19C13 34 6 28 6 18z" fill="#2f4fa8" stroke="#cfd6dc" stroke-width="2.5"/><path d="M14 26c2-6 4-10 9-12-1 3 0 5 3 6-3 0-4 2-5 5 2-1 4 0 5 2-4-1-8 0-12-1z" fill="#e3b43a"/></svg>',
  mlot: '<svg class="herb" viewBox="0 0 40 40"><path d="M6 4h28v14c0 10-7 16-14 19C13 34 6 28 6 18z" fill="#8a3b1c" stroke="#c9a46a" stroke-width="2.5"/><g transform="rotate(-35 20 20)"><rect x="18.6" y="11" width="2.8" height="20" rx="1" fill="#6b4a2a" stroke="#2a1806" stroke-width=".8"/><rect x="12" y="7.5" width="16" height="7" rx="1.2" fill="#d8b04a" stroke="#2a1806" stroke-width="1.2"/><rect x="18" y="30" width="4" height="3" rx="1" fill="#d8b04a"/></g></svg>',
  maska: '<svg class="herb" viewBox="0 0 40 40"><path d="M6 4h28v14c0 10-7 16-14 19C13 34 6 28 6 18z" fill="#1f4a42" stroke="#9fe0d4" stroke-width="2.5"/><path d="M13 9h14l1.5 8-3 9-5.5 5-5.500-5-3-9z" fill="#8a5a30" stroke="#2a1806" stroke-width="1.2"/><path d="M14.500 15l4 1.500-1 2.500-3-1zM25.500 15l-4 1.500 1 2.500 3-1z" fill="#8ff5e6"/><path d="M15.500 24h9l-1.500 2.500h-6z" fill="#2a1806"/><path d="M15 25l-2-5M25 25l2-5" stroke="#efe6cf" stroke-width="1.800" fill="none"/><path d="M20 9v9" stroke="#5a3818" stroke-width="1.200"/></svg>'
};
const herb = h => HERB[h] || (h && h.includes('/') ? `<img class="herb" src="${esc(h)}" alt="">` : HERB.gwiazda);
const postep = () => (USER && DB.konta[USER].postep) || {};
// misja grywalna = ma plik, ma dostepna: true i (jeśli ma "wymaga") tamta misja jest ukończona
// następna misja w tej samej kampanii (do przycisku „Kontynuuj” po wygranej)
function nastepnaMisja(id) { for (const k of KAMPANIE) { const i = k.misje.findIndex(x => x.id === id); if (i >= 0) return k.misje[i + 1] || null; } return null; }
window.MA_NASTEPNA = id => { const n = nastepnaMisja(id); return !!(n && n.dostepna && MISJE[n.id]); };
function stanMisji(m) { if (!m.dostepna) return 'wkrotce'; if (bledyMisji[m.id] || !MISJE[m.id]) return 'blad'; if (m.wymaga && !postep()[m.wymaga]) return 'zablokowana'; return 'ok'; }
let wybKamp = KAMPANIE[0] && KAMPANIE[0].id, wybMisja = null;
// poziom trudny: dostępny, gdy misja jest ukończona na normalnym, a bohater, którym grasz, ma maksymalny poziom. Nie daje PD — przejście zapisuje się w koncie (trudne) pod przyszłe osiągnięcia.
const trudne = () => (USER && DB.konta[USER].trudne) || {};
const wybTrud = {};
function trudnyDostepny(m) { const id = m.id || wybMisja; return !!postep()[id] && poziomZPD(stanBoh(kimGrasz(m)).pd).poziom >= RW().maxPoziom; }
function rysujKampanie() {
  $('#listaKampanii').innerHTML = KAMPANIE.map(k => { const gra = k.misje.some(m => stanMisji(m) === 'ok');
    return `<div class="kamp">
      <button class="kampNag${k.id === wybKamp ? ' on' : ''}" data-kamp="${esc(k.id)}">
        <span class="${gra ? '' : 'zablok'}">${herb(k.herb)}</span>
        <span><b class="${gra ? '' : 'zablok'}">${esc(k.nazwa)}</b><small>${gra ? esc(k.podtytul || '') : 'Zablokowana — ' + esc(k.podtytul || '')}</small></span>
      </button>
      ${k.id === wybKamp ? `<ul class="misje">${k.misje.map(m => { const s = stanMisji(m), uk = postep()[m.id]; return `<li><button data-misja="${esc(m.id)}" ${s === 'ok' || s === 'blad' ? '' : 'disabled'} class="${m.id === wybMisja ? 'on' : ''}">${uk ? '✓ ' : ''}${esc(m.nazwa)}${trudne()[m.id] ? ' <span class="czaszka" title="Ukończona na poziomie trudnym">☠</span>' : ''}${s === 'wkrotce' ? ' <small>(wkrótce)</small>' : s === 'zablokowana' ? ' <small>(zablokowana)</small>' : ''}</button></li>`; }).join('')}</ul>` : ''}
    </div>`; }).join('');
  tloKampanii();
  $$('[data-kamp]').forEach(b => b.onclick = () => { wybKamp = b.dataset.kamp; const k = KAMPANIE.find(x => x.id === wybKamp); wybMisja = (k.misje.find(m => stanMisji(m) === 'ok') || {}).id || null; rysujKampanie(); });
  $$('[data-misja]').forEach(b => b.onclick = () => { wybMisja = b.dataset.misja; rysujKampanie(); });
  rysujOpis();
}
function rysujOpis() {
  const k = KAMPANIE.find(x => x.id === wybKamp); if (!k) return; const box = $('#opisMisji');
  if (!wybMisja) wybMisja = (k.misje.find(m => stanMisji(m) === 'ok') || {}).id || null;
  const wpis = k.misje.find(x => x.id === wybMisja), m = wpis && MISJE[wpis.id];
  if (wpis && bledyMisji[wpis.id]) { box.innerHTML = `<div class="znacznik">BŁĄD W MISJI</div><h2>${esc(wpis.nazwa)}</h2><p class="lore">${esc(bledyMisji[wpis.id])}.</p><p class="maly">Sprawdź przecinki, nawiasy i apostrofy w pliku misji. Szczegóły: konsola przeglądarki (F12).</p>`; return; }
  if (!wpis || !m) {
    box.innerHTML = `<div class="znacznik">${esc(k.nazwa.toUpperCase())}</div><h2>${esc(k.nazwa)}</h2><div class="ilustracja zablok" id="ilu"></div><p class="lore">Ta kampania jest jeszcze zablokowana.</p><p class="maly">${k.misje.length} misji w przygotowaniu.</p>`;
    wczytaj('kampania').then(u => { const i = $('#ilu'); if (i) i.style.backgroundImage = `url("${u}")`; }); return;
  }
  const uk = postep()[wpis.id];
  box.innerHTML = `<div class="znacznik">${esc(k.nazwa.toUpperCase())}${uk ? ' · UKOŃCZONA' : ''}${trudne()[wpis.id] ? ' · TRUDNY ☠' : ''}</div><h2>${esc(m.nazwa || wpis.nazwa)}</h2><div class="ilustracja" id="ilu"></div><p class="lore"></p>${m.cele && m.cele.length ? `<div class="maly">Cele misji</div><ul class="cele">${m.cele.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}<button class="przycisk" id="btnStart">Rozpocznij</button>`;
  box.querySelector('.lore').textContent = m.opis || '';
  $('#ilu').style.backgroundImage = m.ilustracja ? `url("${m.ilustracja}")` : '';
  $('#btnStart').onclick = () => { $('#misjaZnacznik').textContent = k.nazwa.toUpperCase(); $('#misjaTytul').textContent = m.nazwa || wpis.nazwa; $('#misjaTekst').textContent = m.opis || ''; sterOtwarte = false; rysujTowarzyszy(m); $('#misjaTekst').insertAdjacentHTML('beforeend', '<span class="misjaPoziom"></span>'); odswiezBriefing(m); pokaz('ekMisja'); };
}

/* ---------- wersja gry w prawym dolnym rogu ----------
   Bierze się sama z dopisku ?v=RRRRMMDDx w index.html (np. 20261216f = 16.12.2026 f). */
{ const s = document.querySelector('script[src*="js/app.js"]'), m = /v=(\d{4})(\d\d)(\d\d)(\w*)/.exec(s ? s.getAttribute('src') : '');
  if (m) { const d = document.createElement('div'); d.id = 'wersjaGry'; d.textContent = `wersja ${m[3]}.${m[2]}.${m[1]}${m[4] ? ' ' + m[4] : ''}`; document.body.appendChild(d); } }
/* ---------- sterowanie i opcje ---------- */
const AKCJE = H => [['left', 'Ruch w lewo'], ['right', 'Ruch w prawo'], ['jump', 'Skok'], ['down', 'Zeskok z platformy'],
  ...['Q', 'W', 'E', 'R', 'Shift'].filter(k => H.umiejetnosci && H.umiejetnosci[k]).map(k => [k, H.umiejetnosci[k].nazwa]), ['pauza', 'Pauza'], ['pomin', 'Pomiń rozmowę'], ['talenty', 'Talenty (w misji)']];
// opisy = ekran misji (tylko podgląd z opisami umiejętności); bez opisów = ekran Sterowanie (z przypisywaniem)
function rysujKlawisze(sel, H, opisy) {
  if (opisy) {
    const um = Object.entries(H.umiejetnosci || {}).map(([k, u]) => [KLAW.nazwa(k), u.nazwa + (u.koszt && H.zasob ? ' (' + u.koszt + ' ' + H.zasob.nazwa + 'u)' : '') + (u.opis ? ' — ' + u.opis : '')]);
    $(sel).innerHTML = [[KLAW.nazwa('left') + ' ' + KLAW.nazwa('right'), 'Ruch'], [KLAW.nazwa('jump'), 'Skok'], [KLAW.nazwa('down'), 'Zeskok z platformy'], ...um, [KLAW.nazwa('pauza'), 'Pauza'], [KLAW.nazwa('pomin'), 'Pomiń rozmowę'], [KLAW.nazwa('talenty'), 'Talenty (w misji)']].map(([k, o]) => `<kbd>${esc(k)}</kbd><span>${esc(o)}</span>`).join('');
    return;
  }
  $(sel).innerHTML = AKCJE(H).map(([a, o]) => `<button class="klPrzycisk${sluchaj === a ? ' czeka' : ''}" data-akcja="${a}"><kbd>${sluchaj === a ? 'naciśnij…' : esc(KLAW.nazwa(a))}</kbd></button><span>${esc(o)}</span>`).join('');
  $$(sel + ' .klPrzycisk').forEach(b => b.onclick = () => { sluchaj = b.dataset.akcja; rysujKlawisze(sel, H, false); });
}
let sluchaj = null;
const bohSter = () => BOHATEROWIE.redan || Object.values(BOHATEROWIE)[0];
addEventListener('keydown', e => {
  if (!sluchaj) return; e.preventDefault(); e.stopImmediatePropagation();
  if (e.code !== 'Escape' || sluchaj === 'pauza') {
    const stary = OPC.klawisze[sluchaj] || [];
    for (const a in OPC.klawisze) if (a !== sluchaj && OPC.klawisze[a].includes(e.code)) OPC.klawisze[a] = stary.length ? [stary[0]] : [];   // zamiana, gdy klawisz był zajęty
    OPC.klawisze[sluchaj] = [e.code]; zapis.set('orthalis2_opcje', OPC);
  }
  sluchaj = null; rysujKlawisze('#klawisze', bohSter(), false);
}, true);
// Esc = „Wróć” w menu
const WSTECZ = { ekBohater: 'ekMenu', ekSterowanie: 'ekMenu', ekOpcje: 'ekMenu', ekBestiariusz: 'ekMenu', ekKronika: 'ekMenu', ekKampania: 'ekMenu', ekMisja: 'ekKampania' };
addEventListener('keydown', e => { if (e.code === 'Escape' && !sluchaj && WSTECZ[aktualne]) { e.preventDefault(); pokaz(WSTECZ[aktualne]); } });
$('#klDomyslne').onclick = () => { OPC.klawisze = JSON.parse(JSON.stringify(DOMYSLNE_KL)); sluchaj = null; zapis.set('orthalis2_opcje', OPC); rysujKlawisze('#klawisze', bohSter(), false); };
rysujKlawisze('#klawisze', bohSter(), false);
// Pełny ekran: Esc nie wyrzuca z niego od razu (Chrome: przytrzymaj Esc, żeby wyjść),
// a jeśli przeglądarka go wyłączy, wraca przy następnym kliknięciu.
function pelnyEkran() { const p = document.documentElement.requestFullscreen(); if (p && p.then) p.then(() => { try { navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(['Escape']); } catch (e) {} }).catch(() => {}); }
document.addEventListener('click', () => { if (OPC.pelny && !document.fullscreenElement) { try { pelnyEkran(); } catch (e) {} } }, true);
function przelaczPelny() { OPC.pelny = !document.fullscreenElement; zapis.set('orthalis2_opcje', OPC); try { if (document.fullscreenElement) document.exitFullscreen(); else pelnyEkran(); } catch (e) {} }
// F = pełny ekran wł./wył. (poza polami tekstowymi i gdy F nie jest przypisane do akcji)
addEventListener('keydown', e => {
  if (e.code !== 'KeyF' || e.repeat || sluchaj || /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) return;
  if (Object.values(OPC.klawisze).some(k => k.includes('KeyF'))) return;
  e.preventDefault(); przelaczPelny();
});
document.addEventListener('fullscreenchange', () => { if (aktualne === 'ekOpcje') rysujOpcje(); setTimeout(() => dispatchEvent(new Event('resize')), 50); });
function rysujOpcje() {
  const b = $('#opAnim'); b.textContent = OPC.anim ? 'Wł.' : 'Wył.'; b.onclick = () => { OPC.anim = !OPC.anim; zapis.set('orthalis2_opcje', OPC); rysujOpcje(); };
  const NJ = { wysoka: 'Wysoka', srednia: 'Średnia', niska: 'Niska' }, KJ = ['wysoka', 'srednia', 'niska'];
  const bj = $('#opJakosc'); bj.textContent = NJ[OPC.jakosc] || 'Wysoka'; bj.onclick = () => { OPC.jakosc = KJ[(KJ.indexOf(OPC.jakosc) + 1) % 3]; zapis.set('orthalis2_opcje', OPC); rysujOpcje(); dispatchEvent(new Event('resize')); };
  const przel = (id, k) => { const b = $('#' + id); b.textContent = OPC[k] ? 'Wł.' : 'Wył.'; b.onclick = () => { OPC[k] = !OPC[k]; zapis.set('orthalis2_opcje', OPC); rysujOpcje(); }; };
  przel('opOkrzyki', 'okrzyki'); przel('opWstrzas', 'wstrzas'); przel('opLiczby', 'liczby');
  const NP = { zawsze: 'Zawsze', trafieni: 'Po trafieniu', nigdy: 'Nigdy' }, KP = ['zawsze', 'trafieni', 'nigdy'];
  const bp = $('#opPaski'); bp.textContent = NP[OPC.paski] || 'Po trafieniu'; bp.onclick = () => { OPC.paski = KP[(KP.indexOf(OPC.paski) + 1) % 3]; zapis.set('orthalis2_opcje', OPC); rysujOpcje(); };
  const pe = $('#opPelny'), jest = !!document.fullscreenElement; pe.textContent = jest ? 'Wł.' : 'Wył.';
  pe.onclick = przelaczPelny;
  const bf = $('#opFps'); bf.textContent = OPC.fps ? 'Wł.' : 'Wył.'; bf.onclick = () => { OPC.fps = !OPC.fps; zapis.set('orthalis2_opcje', OPC); rysujOpcje(); };
  [['opMuzyka', 'muzyka'], ['opEfekty', 'efekty']].forEach(([id, k]) => {
    const s = $('#' + id), w = $('#' + id + 'W'), pokazW = () => { w.textContent = OPC[k] + '%'; s.style.setProperty('--p', OPC[k] + '%'); };
    s.value = OPC[k]; pokazW();
    s.oninput = () => { OPC[k] = +s.value; pokazW(); zapis.set('orthalis2_opcje', OPC);
      if (k === 'muzyka') { clearInterval(fadeT); muz.volume = glosnosc(); if (OPC.muzyka > 0 && muz.paused) graj(); if (OPC.muzyka === 0) cisza(); } };
    s.onchange = () => { if (k === 'efekty') { audio(); ton(660, .12, 'triangle', .1); } };
  });
}

/* ---------- towarzysz (pole towarzysze w pliku misji) ---------- */
let wybTow = {};   // misja -> wybrany towarzysz ('' = bez)
let wybGracz = {};  // misja -> kim grasz (pole grywalni w pliku misji)
// champion (pole zapiszChampiona w misji): kto wygrał tę misję, gra w misjach z polem championem: true. Aby zmienić, trzeba wygrać ją ponownie.
function championKonta() { return USER && DB.konta[USER] ? DB.konta[USER].champion || null : null; }
function grywalni(m) { if (m.championem && championKonta() && BOHATEROWIE[championKonta()]) return [championKonta()]; return (m.grywalni || []).filter(id => BOHATEROWIE[id] && odblokowany(id)); }
function kimGrasz(m) { if (m.bohaterDomyslny === undefined) m.bohaterDomyslny = m.bohater || 'redan'; if (m.championem && championKonta() && BOHATEROWIE[championKonta()]) return championKonta(); const g = grywalni(m), w = wybGracz[wybMisja]; return g.includes(w) ? w : m.bohaterDomyslny; }
function listaTow(m) { if (m.bezTowarzysza) return []; const g = grywalni(m), boh = kimGrasz(m); return (g.length ? g.concat((m.towarzysze || []).filter(id => !g.includes(id))) : (m.towarzysze || [])).filter(id => BOHATEROWIE[id] && odblokowany(id) && id !== boh); }
function rysujTowarzyszy(m) {
  const el = $('#towarzyszWybor'); if (!el) return; const lista = listaTow(m), g = grywalni(m), boh = kimGrasz(m);
  const mid = wybMisja; if (m.championem) { const ch = championKonta(); el.innerHTML = ch && BOHATEROWIE[ch] ? `<div class="towGracz">Grasz: <b>${esc(BOHATEROWIE[ch].imie)}</b>, Champion Trzech Koron <span class="maly">(poz. ${poziomZPD(stanBoh(ch).pd).poziom}) · aby walczyć kimś innym, wygraj jeszcze raz ${esc(m.championZ || 'poprzednią misję')}</span></div>` : ''; if (ch) return; }
  if (!lista.length && g.length < 2) { el.innerHTML = ''; return; } if (wybTow[mid] === undefined || (wybTow[mid] && !lista.includes(wybTow[mid]))) wybTow[mid] = lista[0] || '';
  const gr = g.length > 1 ? '<div class="towGracz">Grasz: ' + g.map(id => { const P = poziomZPD(stanBoh(id).pd).poziom; return `<label class="${id === boh ? 'on' : ''}"><input type="radio" name="kimGram" data-gracz="${id}" ${id === boh ? 'checked' : ''}> <b>${esc(BOHATEROWIE[id].imie)}</b> <span class="maly">(${esc(BOHATEROWIE[id].klasa || '')}, poz. ${P})</span></label>`; }).join('') + '</div>' : '';
  if (m.wszyscyTowarzysze) { el.innerHTML = gr + '<div class="towGracz">Towarzysze: ' + lista.map(id => `<b>${esc(BOHATEROWIE[id].imie)}</b> <span class="maly">(poz. ${poziomZPD(stanBoh(id).pd).poziom})</span>`).join(' · ') + '</div>'; $$('[data-gracz]').forEach(c => c.onchange = () => { wybGracz[mid] = c.dataset.gracz; wybTow[mid] = undefined; rysujTowarzyszy(m); odswiezBriefing(m); }); return; }
  el.innerHTML = gr + lista.map(id => { const P = poziomZPD(stanBoh(id).pd).poziom, on = wybTow[mid] === id; return `<label class="${on ? 'on' : ''}"><input type="checkbox" data-tow="${id}" ${on ? 'checked' : ''}> Towarzysz: <b>${esc(BOHATEROWIE[id].imie)}</b> <span class="maly">(poz. ${P})</span></label>`; }).join('');
  $$('[data-tow]').forEach(c => c.onchange = () => { wybTow[mid] = c.checked ? c.dataset.tow : ''; rysujTowarzyszy(m); });
  $$('[data-gracz]').forEach(c => c.onchange = () => { wybGracz[mid] = c.dataset.gracz; wybTow[mid] = undefined; rysujTowarzyszy(m); odswiezBriefing(m); });
}
// sterowanie w briefingu: rozwinięte tylko w pierwszej misji (albo gdy misja ma pole sterowanie: true); w pozostałych przycisk "Pokaż sterowanie"
let sterOtwarte = false;
function ustawSterowanie(m) { const pokaz = wybMisja === 'prolog-1' || m.sterowanie || sterOtwarte, P = $('#sterPrzel'), K = $('#klawisze2'); if (!P || !K) return;
  K.style.display = pokaz ? '' : 'none'; P.style.display = (wybMisja === 'prolog-1' || m.sterowanie) ? 'none' : ''; P.textContent = sterOtwarte ? 'Ukryj sterowanie ▴' : 'Pokaż sterowanie ▾';
  P.onclick = () => { sterOtwarte = !sterOtwarte; ustawSterowanie(m); }; }
function rysujTrudnosc(m) { const el = $('#trudnoscWybor'); if (!el) return; const id = wybMisja, ok = trudnyDostepny(m);
  if (!ok) { wybTrud[id] = false; el.innerHTML = postep()[id] ? `<div class="maly">Poziom trudny: odblokujesz, gdy ${esc((BOHATEROWIE[kimGrasz(m)] || {}).imie || 'bohater')} osiągnie ${RW().maxPoziom} poziom.</div>` : ''; return; }
  el.innerHTML = '<div class="towGracz">Poziom: ' + [['', 'Normalny'], ['1', 'Trudny ☠']].map(([v, n]) => `<label class="${!!wybTrud[id] === !!v ? 'on' : ''}"><input type="radio" name="trudnosc" data-trud="${v}" ${!!wybTrud[id] === !!v ? 'checked' : ''}> <b>${n}</b></label>`).join('') + '</div>' +
    (wybTrud[id] ? '<div class="maly">Silniejsi wrogowie, którzy potrafią oddać w środku serii, i bossowie z nowymi mechanikami. Bez doświadczenia — liczy się samo przejście.</div>' : '');
  $$('[data-trud]').forEach(c => c.onchange = () => { wybTrud[id] = !!c.dataset.trud; rysujTrudnosc(m); }); }
function odswiezBriefing(m) { rysujTrudnosc(m); const boh = kimGrasz(m); rysujKlawisze('#klawisze2', BOHATEROWIE[boh] || BOHATEROWIE.redan, true); ustawSterowanie(m); const PZ = poziomZPD(stanBoh(boh).pd).poziom, el = document.querySelector('#misjaTekst .misjaPoziom');
  if (el) el.innerHTML = `Zalecany poziom: <b>${m.poziom || 1}</b> · ${esc((BOHATEROWIE[boh] || {}).imie || 'Bohater')}: poziom <b>${PZ}</b>`; }
/* ---------- rozgrywka ---------- */
$('#btnGraj').onclick = () => {
  const m = MISJE[wybMisja]; if (!m) return; const k = KAMPANIE.find(x => x.id === wybKamp); wyrownajPD();
  m.kampaniaNazwa = k ? k.nazwa : ''; const id = wybMisja; m.id = id; m.trudny = !!(wybTrud[id] && trudnyDostepny(m)); m.bohater = kimGrasz(m); const LT = listaTow(m); m.towarzysz = LT.length ? (wybTow[id] === undefined ? LT[0] : wybTow[id]) || null : null;
  document.activeElement && document.activeElement.blur(); pokaz('ekGra'); wGrze = true; muzyka(m.muzyka || MUZYKA_MENU);
  setTimeout(() => window.GRA.start(m, (wygrana, dalej) => {
    if (wygrana && USER) { const K = DB.konta[USER]; K.postep = K.postep || {}; K.postep[id] = K.postep[id] || Date.now(); if (m.zapiszChampiona) K.champion = m.bohater; if (m.trudny) { K.trudne = K.trudne || {}; K.trudne[id] = K.trudne[id] || Date.now(); } zapis.set('orthalis2_konta', DB); }
    wGrze = false; muzyka(MUZYKA_MENU); pokaz('ekKampania');
    if (wygrana && dalej) { const nx = nastepnaMisja(id); if (nx && stanMisji(nx) === 'ok') { wybMisja = nx.id; rysujKampanie(); setTimeout(() => { const b = $('#btnStart'); if (b) b.click(); }, 60); } }
  }), 450);
};

/* ---------- bestiariusz ---------- */
/* ---------- rozwój bohatera: poziomy, PD, talenty ---------- */
const RW = () => (typeof ROZWOJ !== 'undefined' ? ROZWOJ : { maxPoziom: 20, prog: { baza: 100, wzrost: 1.5 }, luzPoziomow: 2, karaZaPoziom: .25, zaPoziom: { zdrowie: .06, obrazenia: .03 }, punktyZaPoziom: 1 });
const progPD = L => Math.round(RW().prog.baza * Math.pow(L, RW().prog.wzrost));
function stanBoh(id) { if (!USER) return { pd: 0, talenty: {} }; const k = DB.konta[USER]; k.bohaterowie = k.bohaterowie || {}; return k.bohaterowie[id] = k.bohaterowie[id] || { pd: 0, talenty: {} }; }
function poziomZPD(pd) { let L = 1; while (L < RW().maxPoziom && pd >= progPD(L)) { pd -= progPD(L); L++; } return { poziom: L, wPoziomie: L < RW().maxPoziom ? pd : 0, doNast: L < RW().maxPoziom ? progPD(L) : 0 }; }
const drzewkoBoh = id => { const H = BOHATEROWIE[id]; return H && typeof TALENTY !== 'undefined' ? TALENTY[H.drzewko] : null; };
const wszystkieTalenty = D => D ? D.galezie.flatMap(g => g.talenty.map(t => Object.assign({ galaz: g.id }, t))) : [];
const wydane = st => Object.values(st.talenty || {}).reduce((a, b) => a + b, 0);
const punktyBoh = id => { const st = stanBoh(id); return (poziomZPD(st.pd).poziom - 1) * RW().punktyZaPoziom - wydane(st); };
// ile punktów jest w gałęzi w rzędach niższych niż "rzad"
const wGalezi = (D, st, gal, rzad) => wszystkieTalenty(D).filter(t => t.galaz === gal && t.rzad < rzad).reduce((a, t) => a + (st.talenty[t.id] || 0), 0);
const prog = (D, rzad) => (D.progiRzedow || [0, 3, 6])[rzad - 1] || 0;
function moznaDodac(id, t) { const D = drzewkoBoh(id), st = stanBoh(id); return punktyBoh(id) > 0 && (st.talenty[t.id] || 0) < t.max && wGalezi(D, st, t.galaz, t.rzad) >= prog(D, t.rzad); }
function moznaZabrac(id, t) {
  const D = drzewkoBoh(id), st = stanBoh(id); if (!(st.talenty[t.id] > 0)) return false;
  st.talenty[t.id]--; const ok = wszystkieTalenty(D).every(x => !(st.talenty[x.id] > 0) || wGalezi(D, st, x.galaz, x.rzad) >= prog(D, x.rzad)); st.talenty[t.id]++; return ok;
}
// suma efektów talentów + bonusy za poziom — gra używa tego na starcie misji
function modyBoh(id) {
  const st = stanBoh(id), D = drzewkoBoh(id), L = poziomZPD(st.pd).poziom, e = {};
  for (const t of wszystkieTalenty(D)) { const n = st.talenty[t.id] || 0; if (n) for (const k in t.efekt) e[k] = (e[k] || 0) + t.efekt[k] * n; }
  e.poziom = L; e.zdrowieMn = (1 + RW().zaPoziom.zdrowie * (L - 1)) * (1 + (e.zdrowie || 0)); e.obrazeniaMn = (1 + RW().zaPoziom.obrazenia * (L - 1)) * (1 + (e.obrazenia || 0));
  return e;
}
function dodajPD(id, ile, poziomMisji) {
  const st = stanBoh(id), przed = poziomZPD(st.pd), R = RW(); if (przed.poziom >= R.maxPoziom) return { dodane: 0, awans: false, poziom: przed.poziom };
  const nad = przed.poziom - (poziomMisji || 1) - R.luzPoziomow, mn = nad > 0 ? Math.max(0, 1 - R.karaZaPoziom * nad) : 1, d = Math.round(ile * mn);
  if (d <= 0) return { dodane: 0, awans: false, poziom: przed.poziom };
  st.pd += d; zapis.set('orthalis2_konta', DB); const po = poziomZPD(st.pd);
  return { dodane: d, awans: po.poziom > przed.poziom, poziom: po.poziom };
}
window.ROZWOJ_API = { mody: modyBoh, dodajPD, poziom: id => poziomZPD(stanBoh(id).pd), punkty: punktyBoh };
// wybory gracza w misjach (np. kto idzie do zamku w Rozdziale 10) — zapamiętane na koncie, czytane przez Kronikę i kolejne misje
window.WYBORY = { get: id => (USER && DB.konta[USER] && (DB.konta[USER].wybory || {})[id]) || null,
  set: (id, v) => { if (!USER) return; const k = DB.konta[USER]; k.wybory = k.wybory || {}; k.wybory[id] = v; zapis.set('orthalis2_konta', DB); } };
// bohater z polem dolaczaZ (np. Nadina) za pierwszym razem dostaje tyle PD, ile ma wskazany bohater — nie zaczyna od 1 poziomu
function wyrownajPD() { if (!USER) return; for (const id in BOHATEROWIE) { const B = BOHATEROWIE[id]; if (!B.dolaczaZ || !odblokowany(id)) continue; const st = stanBoh(id); if (st.wyrownany) continue; st.pd = Math.max(st.pd || 0, stanBoh(B.dolaczaZ).pd || 0); st.wyrownany = 1; zapis.set('orthalis2_konta', DB); } }
function kropkaPunktow() { const k = $('#punktyKropka'); if (!k) return; wyrownajPD(); const n = bohZDrzewkiem().reduce((a, id) => a + Math.max(0, punktyBoh(id)), 0); k.textContent = n > 0 ? n : ''; k.style.display = n > 0 ? '' : 'none'; }
let bohWyb = null, talWyb = null;
// bohater z polem odblokowanie: 'id-misji' pojawia się dopiero po jej ukończeniu (bez spoilerów)
const odblokowany = id => { const B = BOHATEROWIE[id]; if (!B || !B.odblokowanie) return !!B; const P = USER && DB.konta[USER] && DB.konta[USER].postep || {}; return !!P[B.odblokowanie]; };
const bohZDrzewkiem = () => Object.keys(BOHATEROWIE).filter(i => odblokowany(i) && BOHATEROWIE[i].drzewko && typeof TALENTY !== 'undefined' && TALENTY[BOHATEROWIE[i].drzewko]);
// statystyki w zakładce Bohater — każdy bohater ma własną listę (pole "staty" w dane/bohaterowie.js)
const STATY_OGOLNE = {
  zdrowie:    (H, m) => ['Zdrowie', Math.round(H.zdrowie * m.zdrowieMn)],
  obrazenia:  (H, m) => ['Obrażenia', '+' + Math.round((m.obrazeniaMn - 1) * 100) + '%'],
  kryt:       (H, m) => ['Trafienie krytyczne', Math.round((.12 + (m.kryt || 0)) * 100) + '%'],
  odnowienia: (H, m) => ['Odnowienia', '-' + Math.round((m.odnowienia || 0) * 100) + '%'],
  pancerz:    (H, m) => ['Redukcja obrażeń', Math.round((m.pancerz || 0) * 100) + '%'],
  zasob:      (H, m) => [H.zasob ? H.zasob.nazwa : 'Zasób', H.zasob ? H.zasob.max : '—']
};
function statyBohatera(H, m) {
  const lista = H.staty || ['zdrowie', 'obrazenia', 'kryt', 'odnowienia', 'pancerz', 'zasob'];
  return lista.map(s => {
    if (typeof s === 'string') return STATY_OGOLNE[s] ? STATY_OGOLNE[s](H, m) : [s, '—'];
    const v = (s.baza || 0) + (m[s.klucz] || 0);   // format: '+%' (np. +20%), '%' (np. 8%), 's' (sekundy), '' (liczba)
    const txt = s.format === '+%' ? '+' + Math.round(v * 100) + '%' : s.format === '%' ? Math.round(v * 100) + '%' : s.format === 's' ? (Math.round(v * 10) / 10).toString().replace('.', ',') + ' s' : String(Math.round(v * 10) / 10);
    return [s.nazwa, txt];
  });
}
// umiejętności w zakładce Bohater: opis + obrażenia na obecnym poziomie (z talentami)
const TALENT_UMIEJ = { fala: 'falaMn', cien: 'cienMn', trucizna: 'truciznaMn' };   // talent, który wzmacnia daną umiejętność
function umiejetnosciBohatera(H, m) {
  const U = H.umiejetnosci || {}, zas = H.zasob ? H.zasob.nazwa : '';
  const liczba = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
  return Object.keys(U).map(k => {
    const u = U[k], mn = m.obrazeniaMn * (1 + (m[TALENT_UMIEJ[u.typ]] || 0)), info = [];
    if (u.typ === 'trucizna' && u.obrazeniaNaSek) info.push('Trucizna: ' + Math.round(u.obrazeniaNaSek * mn) + ' obrażeń na sekundę');
    else if (u.typ === 'mgla' && u.leczenie) info.push('Leczy: ' + Math.round(H.zdrowie * m.zdrowieMn * u.leczenie * (1 + (m.mglaLeczy || 0))) + ' zdrowia');
    else if (u.obrazenia) { const o = Math.round(u.obrazenia * mn); info.push('Obrażenia: ' + (u.uderzenia ? o + ' × ' + u.uderzenia : u.ile ? o + ' × ' + u.ile : u.typ === 'kombo' ? o + ' za cios' : o)); }
    if (u.odnowienie) info.push('Odnowienie: ' + liczba(u.odnowienie * (1 - (m.odnowienia || 0))) + ' s');
    if (u.koszt) info.push('Koszt: ' + u.koszt + (zas ? ' ' + zas : ''));
    return `<div class="bohUm">${u.ikona ? `<img src="${esc(u.ikona)}${WERSJA_PLIKOW}" alt="">` : ''}<div><b><span class="klawisz">${esc(k)}</span> ${esc(u.nazwa || k)}</b><p>${esc(u.opis || '')}</p><small>${esc(info.join(' · '))}</small></div></div>`;
  }).join('');
}
function rysujBohatera() {
  wyrownajPD(); const ids = bohZDrzewkiem(); bohWyb = bohWyb && BOHATEROWIE[bohWyb] ? bohWyb : ids[0];
  const id = bohWyb, H = BOHATEROWIE[id], st = stanBoh(id), P = poziomZPD(st.pd), D = drzewkoBoh(id), m = modyBoh(id), pkt = punktyBoh(id);
  const zak = ids.length > 1 ? '<div class="bohZakladki">' + ids.map(i => `<button class="przycisk ciemny maly${i === id ? ' on' : ''}" data-boh="${i}">${esc(BOHATEROWIE[i].imie)}</button>`).join('') + '</div>' : '';
  const pr = P.doNast ? Math.round(P.wPoziomie / P.doNast * 100) : 100;
  const st2 = statyBohatera(H, m);
  $('#bohKarta').innerHTML = `${zak}<div class="bohPortret" id="bohPortret"></div><h2>${esc(H.imie)}</h2><div class="maly">${esc(H.klasa || '')}</div>
    <div class="bohPoziom">Poziom <b>${P.poziom}</b>${P.poziom >= RW().maxPoziom ? ' (maks.)' : ''}</div>
    <div class="bohPD"><i style="width:${pr}%"></i><span>${P.doNast ? P.wPoziomie + ' / ' + P.doNast + ' PD' : 'Maksymalny poziom'}</span></div>
    <div class="bestStaty">${st2.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
    <div class="bohUmiejetnosci"><div class="maly">Umiejętności (poziom ${P.poziom})</div>${umiejetnosciBohatera(H, m)}</div>
    <div class="bohOpis">${H.tytul ? `<div class="maly">${esc(H.tytul)}</div>` : ''}${H.bron || H.wyglad ? `<dl>${H.bron ? `<dt>Broń</dt><dd>${esc(H.bron)}</dd>` : ''}${H.wyglad ? `<dt>Wygląd</dt><dd>${esc(H.wyglad)}</dd>` : ''}</dl>` : ''}${H.opis ? `<div class="maly">Historia</div><p class="lore">${esc(H.opis)}</p>` : ''}</div>`;
  $$('#bohKarta [data-boh]').forEach(b => b.onclick = () => { bohWyb = b.dataset.boh; talWyb = null; rysujBohatera(); });
  const im = new Image(), PP = POSTACIE[H.postac]; if (PP && PP.klatki) { im.src = PP.folder + '/' + [].concat(PP.klatki.stoi)[0] + WERSJA_PLIKOW; $('#bohPortret').appendChild(im); }
  $('#bohPunkty').innerHTML = `Punkty do wydania: <b>${Math.max(0, pkt)}</b> <span class="maly">· wydane ${wydane(st)}</span>`;
  if (!D) { $('#bohGalezie').innerHTML = '<p class="lore">Ten bohater nie ma jeszcze drzewka talentów.</p>'; return; }
  $('#bohGalezie').innerHTML = D.galezie.map(g => { const w = wGalezi(D, st, g.id, 99);
    const rzedy = [1, 2, 3].map(rz => { const ts = g.talenty.filter(t => t.rzad === rz), zabl = w < prog(D, rz) && wGalezi(D, st, g.id, rz) < prog(D, rz);
      return `<div class="bohRzad${zabl ? ' zabl' : ''}">${zabl ? `<div class="bohProg">${prog(D, rz)} pkt w gałęzi</div>` : ''}${ts.map(t => { const n = st.talenty[t.id] || 0, T = Object.assign({ galaz: g.id }, t);
        return `<button class="bohTal${n ? ' ma' : ''}${n >= t.max ? ' pelny' : ''}${moznaDodac(id, T) ? ' moze' : ''}${talWyb === t.id ? ' wyb' : ''}" data-tal="${t.id}" style="--k:${g.kolor}">${t.ikona ? `<img src="${esc(t.ikona)}" alt="">` : `<em>${esc(t.nazwa[0])}</em>`}<span>${n}/${t.max}</span></button>`; }).join('')}</div>`; }).join('');
    return `<div class="bohGalaz" style="--k:${g.kolor}"><h3>${esc(g.nazwa)} <small>${w}</small></h3>${rzedy}</div>`; }).join('');
  const info = t => { if (!t) return; const n = st.talenty[t.id] || 0; $('#bohInfo').innerHTML = `<b style="color:${(D.galezie.find(g => g.id === t.galaz) || {}).kolor}">${esc(t.nazwa)}</b> <span class="maly">${n}/${t.max} · rząd ${t.rzad}${prog(D, t.rzad) ? ' (wymaga ' + prog(D, t.rzad) + ' pkt w gałęzi)' : ''}</span><br>${esc(t.opis)}`; };
  const T = tid => wszystkieTalenty(D).find(t => t.id === tid);
  $$('#bohGalezie .bohTal').forEach(b => { const t = T(b.dataset.tal);
    b.onmouseenter = () => info(t);
    b.onclick = () => { talWyb = t.id; if (moznaDodac(id, t)) { st.talenty[t.id] = (st.talenty[t.id] || 0) + 1; zapis.set('orthalis2_konta', DB); } rysujBohatera(); info(t); };
    b.oncontextmenu = e => { e.preventDefault(); talWyb = t.id; if (moznaZabrac(id, t) && (!wMisji || (st.talenty[t.id] || 0) > (wMisji.snap[t.id] || 0))) { st.talenty[t.id]--; if (!st.talenty[t.id]) delete st.talenty[t.id]; zapis.set('orthalis2_konta', DB); } rysujBohatera(); info(t); }; });
  if (talWyb) info(T(talWyb));
}
// Talenty w trakcie misji: to samo okno jako nakładka na grę. Bez resetu; prawy przycisk cofa tylko punkty dodane teraz.
let wMisji = null;
// Opcje otwierane z pauzy w trakcie misji
let wOpcjach = null;
window.OPCJE_W_GRZE = poZamknieciu => { wOpcjach = { fn: poZamknieciu }; const E = $('#ekOpcje'); E.classList.add('nakladka', 'on'); rysujOpcje(); E.querySelector('[data-idz=ekMenu]').textContent = 'Wróć do pauzy'; };
function zamknijOpcjeWGrze() { if (!wOpcjach) return; const f = wOpcjach.fn; wOpcjach = null; const E = $('#ekOpcje'); E.classList.remove('nakladka', 'on'); E.querySelector('[data-idz=ekMenu]').textContent = 'Wróć'; if (f) f(); }
document.addEventListener('click', e => { if (wOpcjach && e.target.closest('#ekOpcje [data-idz=ekMenu]')) { e.preventDefault(); e.stopImmediatePropagation(); zamknijOpcjeWGrze(); } }, true);
addEventListener('keydown', e => { if (!wOpcjach) return; if (e.code === 'KeyF') return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat && (e.code === 'Escape' || (OPC.klawisze.pauza || []).includes(e.code))) zamknijOpcjeWGrze(); }, true);
window.TALENTY_W_GRZE = (id, poZamknieciu) => {
  bohWyb = id; talWyb = null; wMisji = { snap: Object.assign({}, stanBoh(id).talenty), fn: poZamknieciu };
  const E = $('#ekBohater'); E.classList.add('nakladka', 'on'); $('#bohReset').style.display = 'none'; E.querySelector('.wstecz').textContent = 'Wróć do walki';
  rysujBohatera(); $('#bohInfo').textContent = 'Lewy przycisk — dodaj punkt. Prawy — cofnij punkt dodany teraz. Resetować talenty można tylko w menu Bohater.';
};
function zamknijTalentyWGrze() { if (!wMisji) return; const f = wMisji.fn; wMisji = null; const E = $('#ekBohater'); E.classList.remove('nakladka', 'on'); $('#bohReset').style.display = ''; E.querySelector('.wstecz').textContent = 'Wróć'; kropkaPunktow(); if (f) f(); }
document.addEventListener('click', e => { if (wMisji && e.target.closest('#ekBohater .wstecz')) { e.preventDefault(); e.stopImmediatePropagation(); zamknijTalentyWGrze(); } }, true);
addEventListener('keydown', e => { if (!wMisji) return; e.preventDefault(); e.stopImmediatePropagation();
  if (!e.repeat && (e.code === 'Escape' || (OPC.klawisze.talenty || []).includes(e.code) || (OPC.klawisze.pauza || []).includes(e.code))) zamknijTalentyWGrze(); }, true);
$('#bohReset').onclick = () => { if (!bohWyb || wMisji) return; stanBoh(bohWyb).talenty = {}; zapis.set('orthalis2_konta', DB); talWyb = null; rysujBohatera(); };
const odkryte = () => (USER && DB.konta[USER].bestiariusz) || {};
window.ODBLOKUJ = id => { if (!USER) return; const k = DB.konta[USER]; k.bestiariusz = k.bestiariusz || {}; if (!k.bestiariusz[id]) { k.bestiariusz[id] = Date.now(); zapis.set('orthalis2_konta', DB); } };
let wybBest = null;
function obrazWpisu(w, duzy) {
  const src = duzy ? (w.obrazDuzy || w.obraz) : (w.ikona || w.obraz);
  if (src) { const i = new Image(); i.src = /^(data:|blob:|https?:)/.test(src) ? src : src + WERSJA_PLIKOW; i.alt = ''; return i; }
  const c = document.createElement('canvas'); c.width = 240; c.height = 300;
  const rysuj = () => window.GRA && window.GRA.portretWroga(c, w.id); rysuj(); setTimeout(rysuj, 400); return c;
}
const gwiazdki = n => { n = Math.max(0, Math.min(5, Math.round(n || 0))); return n ? '<span class="gw">' + '★'.repeat(n) + '<i>' + '★'.repeat(5 - n) + '</i></span>' : ''; };
const RODZAJ = { wrecz: 'Walczy wręcz', dystans: 'Rzuca nożami z dystansu', ciezki: 'Ciężki — uderza w ziemię', wilk: 'Bestia — rzuca się z pazurami' };
const NAZWY_ATAKOW = { ciecie: 'Cięcie', rzut: 'Rzut tasakiem', tornado: 'Tornado', szarza: 'Szarża', przywolanie: 'Wezwanie pomocy' };
function statystyki(w) {
  const r = [];
  if (w.boss) { const B = BOSSOWIE[w.id]; if (!B) return '';
    const at = [...new Set((B.fazy || []).flatMap(f => f.ataki || []))].filter(a => NAZWY_ATAKOW[a]);
    const ob = at.map(a => (B.ataki[a] || {}).obrazenia).filter(Boolean);
    r.push(['Zdrowie', B.zdrowie], ['Szybkość', B.szybkosc], ['Obrażenia', ob.length ? Math.min(...ob) + '–' + Math.max(...ob) : '—'], ['Fazy walki', (B.fazy || []).length], ['Ataki', at.map(a => NAZWY_ATAKOW[a]).join(', ')]);
  } else { const E = WROGOWIE[w.id]; if (!E) return '';
    r.push(['Zdrowie', E.zdrowie], ['Obrażenia', E.obrazenia], ['Szybkość', E.szybkosc + (E.szybkosc >= 150 ? ' — bardzo szybki' : E.szybkosc >= 100 ? ' — średnia' : ' — powolny')], ['Sposób walki', RODZAJ[E.typ] || E.typ]); }
  const T = w.boss && BOSSOWIE[w.id] && BOSSOWIE[w.id].trudny;
  return '<div class="bestStaty">' + r.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('') + '</div>' + (T && T.mechanika ? `<p class="maly"><b>Na poziomie trudnym ☠:</b> ${esc(T.mechanika)}</p>` : '');
}
// wrogowie przywoływani przez innych (np. ogary Psiarza) nie są w falach misji — odkrywają się razem z wrogiem, który ich przywołuje
function odkryjPrzywolanych() { const od = odkryte(); Object.keys(od).forEach(id => { const sp = (WROGOWIE[id] || {}).specjalne || {}; Object.values(sp).forEach(v => { if (v && typeof v === 'object' && v.wrog && BESTIARIUSZ.some(w => w.id === v.wrog) && !od[v.wrog]) window.ODBLOKUJ(v.wrog); }); }); }
function rysujBestiariusz() { odkryjPrzywolanych();
  const od = odkryte(), siatka = $('#bestSiatka'); siatka.innerHTML = '';
  $('#bestLicznik').textContent = 'Odkryto ' + BESTIARIUSZ.filter(w => od[w.id]).length + ' z ' + BESTIARIUSZ.length;
  BESTIARIUSZ.forEach(w => {
    const b = document.createElement('button'); b.className = 'bestPole' + (od[w.id] ? '' : ' cien') + (w.boss ? ' boss' : '') + (wybBest === w.id ? ' on' : '');
    const ram = document.createElement('div'); ram.className = 'bestIkona'; ram.appendChild(obrazWpisu(w, false)); if (!od[w.id]) ram.insertAdjacentHTML('beforeend', '<em>?</em>'); b.appendChild(ram);
    const s = document.createElement('span'); s.innerHTML = (od[w.id] ? esc(w.nazwa) : '???') + (od[w.id] ? gwiazdki(w.trudnosc) : ''); b.appendChild(s);
    b.onclick = () => { wybBest = w.id; rysujBestiariusz(); }; siatka.appendChild(b);
  });
  const w = BESTIARIUSZ.find(x => x.id === wybBest), box = $('#bestOpis');
  if (!w) { box.innerHTML = '<h2>Księga przeciwników</h2><p class="lore">Każdy wróg, którego pokonasz, trafia do tej księgi. Wpis odblokowuje się po przejściu fazy, w której go spotkałeś. Bossowie pojawiają się po zwycięstwie nad nimi.</p><p class="lore">Gwiazdki pokazują, jak groźny jest przeciwnik: od ★ (łatwy) do ★★★★★ (śmiertelnie niebezpieczny).</p>'; return; }
  if (!od[w.id]) { box.innerHTML = '<div class="znacznik">' + (w.boss ? 'BOSS' : 'PRZECIWNIK') + '</div><h2>???</h2><div class="bestObraz" id="bestIlu"></div><p class="lore">Jeszcze nie spotkałeś tego przeciwnika. Przejdź etap, w którym się pojawia, aby odkryć wpis.</p>'; const im = obrazWpisu(w, true); im.style.filter = 'brightness(0) opacity(.7)'; $('#bestIlu').appendChild(im); return; }
  box.innerHTML = `<div class="znacznik">${w.boss ? 'BOSS' : 'PRZECIWNIK'}</div><h2>${esc(w.nazwa)}</h2><div class="maly">${esc(w.ranga || '')}</div>${w.trudnosc ? `<div class="bestTrud">Trudność ${gwiazdki(w.trudnosc)}</div>` : ''}<div class="bestObraz" id="bestIlu"></div>${statystyki(w)}${w.bron || w.wyglad ? `<dl>${w.bron ? `<dt>Broń</dt><dd>${esc(w.bron)}</dd>` : ''}${w.wyglad ? `<dt>Wygląd</dt><dd>${esc(w.wyglad)}</dd>` : ''}</dl>` : ''}<div class="maly">Historia</div>${akapity(w.opis)}`;
  $('#bestIlu').appendChild(obrazWpisu(w, true));
}

/* ---------- Kronika świata (dane/kronika.js) ---------- */
let kronDzial = null, kronWpis = null, kronPunkt = null, kronSwiat = null;
// Mapa świata (KRONIKA.mapaSwiata): kontynenty nieodkryte w misjach są szare. Punkt z polem region otwiera mapę regionu (KRONIKA.mapa).
function rysujMapeSwiata(MS, el, PST) { const odk = k => !k.odblokowanie || !!PST[k.odblokowanie], pk = (MS.punkty || []).filter(p => !p.widoczny || PST[p.widoczny] || odk(p));
  const wszystkie = (typeof KAMPANIE !== 'undefined' ? KAMPANIE : []).flatMap(k => k.misje || []).filter(m => m.dostepna); let terazM = wszystkie.find(m => !PST[m.id] && (!m.wymaga || PST[m.wymaga])); if (!terazM) terazM = [...wszystkie].reverse().find(m => PST[m.id]);
  const tuNazwa = terazM && ((MS.misje || {})[terazM.id] || (MS.region ? MS.region.nazwa : '')), tuP = pk.find(p => p.nazwa === tuNazwa), wyb = kronPunkt != null && pk[kronPunkt];
  el.innerHTML = `<h2 class="mapaTytul">${esc(MS.nazwa || 'Orthalis')}</h2><div class="mapaObraz"><canvas id="mapaSwCan" style="width:100%;display:block"></canvas>${tuP ? `<div class="mapaTuJestes" style="left:${tuP.x}%;top:${tuP.y}%"><i></i><span>Tu jesteś</span></div>` : ''}${pk.map((p, i) => `<button class="mapaPunkt ${p.region || p.typ === 'krolestwo' ? 'krol' : ''}${kronPunkt === i ? ' on' : ''}" data-ms="${i}" style="left:${p.x}%;top:${p.y}%" title="${esc(p.nazwa)}"><span>${esc(p.nazwa)}</span></button>`).join('')}</div>`
    + `<div class="mapaOpis">${wyb ? '<h3>' + esc(wyb.nazwa) + '</h3><p class="lore">' + esc(wyb.opis || '') + '</p>' + (wyb.region ? '<button class="przycisk ciemny maly" id="mapaRegion">Otwórz mapę: ' + esc(wyb.nazwa) + '</button>' : '') : '<p class="lore">' + esc(MS.opis || '') + '</p>' + (terazM && tuNazwa ? '<p class="lore"><b>Tu jesteś:</b> ' + esc(tuNazwa) + ' — ' + esc(terazM.nazwa) + '</p>' : '')}</div>`;
  const im = new Image(); im.onload = () => { const cv = $('#mapaSwCan'); if (!cv) return; cv.width = im.naturalWidth; cv.height = im.naturalHeight; const c = cv.getContext('2d'); c.drawImage(im, 0, 0);
    for (const k of (MS.kontynenty || [])) if (!odk(k)) { c.save(); c.beginPath(); k.obszar.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x / 100 * cv.width, y / 100 * cv.height)); c.closePath(); c.clip(); c.filter = 'grayscale(1) brightness(.72) contrast(.8)'; c.drawImage(im, 0, 0); c.filter = 'none'; c.fillStyle = 'rgba(60,60,60,.25)'; c.fillRect(0, 0, cv.width, cv.height); c.restore(); } };
  im.src = MS.obraz;
  $$('[data-ms]').forEach(b => b.onclick = () => { const p = pk[+b.dataset.ms]; if (p.region && kronPunkt === +b.dataset.ms) { kronSwiat = p.region === true ? false : p.region; kronPunkt = null; } else kronPunkt = +b.dataset.ms; rysujKronike(); });
  const br = $('#mapaRegion'); if (br) br.onclick = () => { kronSwiat = wyb.region === true ? false : wyb.region; kronPunkt = null; rysujKronike(); }; }
const kronOdkryty = w => { if (!w.odblokowanie) return true; const P = USER && DB.konta[USER] && DB.konta[USER].postep || {}; return !!P[w.odblokowanie]; };
const akapity = t => String(t || '').split(/\n\n+/).map(a => a.startsWith('## ') ? '<h3 class="kronSrod">' + esc(a.slice(3)) + '</h3>' : '<p class="lore">' + esc(a) + '</p>').join('');
// dodatek z polem wybor: { 'id-misji': 'klucz' } pojawia się tylko, gdy gracz tak wybrał w tej misji
const wyborOk = d => !d.wybor || Object.keys(d.wybor).every(m => window.WYBORY && WYBORY.get(m) === d.wybor[m]);
const tekstWpisu = w => [w.opis].concat((w.dodatki || []).filter(d => kronOdkryty(d) && wyborOk(d)).map(d => d.tekst)).join('\n\n');
function rysujKronike() {
  if (typeof KRONIKA === 'undefined') return; const K = KRONIKA, dz = K.dzialy || [];
  if (!kronDzial) kronDzial = (dz[0] || {}).id || 'mapa';
  $('#kronZakladki').innerHTML = dz.map(d => `<button class="przycisk ciemny maly${d.id === kronDzial ? ' on' : ''}" data-kdz="${d.id}">${esc(d.nazwa)}</button>`).join('') + `<button class="przycisk ciemny maly${kronDzial === 'bestiariusz' ? ' on' : ''}" data-kdz="bestiariusz">Bestiariusz</button><button class="przycisk ciemny maly${kronDzial === 'mapa' ? ' on' : ''}" data-kdz="mapa">Mapa świata</button>`;
  $$('[data-kdz]').forEach(b => b.onclick = () => { kronDzial = b.dataset.kdz; kronWpis = null; kronPunkt = null; rysujKronike(); });
  const mapa = kronDzial === 'mapa', best = kronDzial === 'bestiariusz'; $('#kronUklad').style.display = mapa || best ? 'none' : ''; $('#kronMapa').style.display = mapa ? '' : 'none'; $('#kronBest').style.display = best ? '' : 'none';
  if (best) return rysujBestiariusz();
  if (mapa && K.mapaSwiata) { const PST0 = USER && DB.konta[USER] && DB.konta[USER].postep || {}; if (kronSwiat == null) kronSwiat = !!PST0['ludzie-12'];
    if (kronSwiat === true) { rysujMapeSwiata(K.mapaSwiata, $('#kronMapa'), PST0); return; } }
  if (mapa) { const M = (typeof kronSwiat === 'string' && K.regiony && K.regiony[kronSwiat]) || K.mapa || {}, pk = (M.punkty || []).filter(kronOdkryty), el = $('#kronMapa');
    if (!M.obraz) { el.innerHTML = '<h2>Mapa świata</h2><p class="lore">Kartografowie wciąż szkicują tę mapę. Wkrótce pojawi się tutaj.</p>' + (pk.length ? '<p class="lore">Znane miejsca: ' + pk.map(p => '<b>' + esc(p.nazwa) + '</b>').join(', ') + '.</p>' : ''); return; }
    // "Tu jesteś": misja do zrobienia (pierwsza dostępna, nieukończona) albo ostatnia ukończona
    const PST = USER && DB.konta[USER] && DB.konta[USER].postep || {}, wszystkie = (typeof KAMPANIE !== 'undefined' ? KAMPANIE : []).flatMap(k => k.misje || []).filter(m => m.dostepna);
    let terazM = wszystkie.find(m => !PST[m.id] && (!m.wymaga || PST[m.wymaga])); if (!terazM) terazM = [...wszystkie].reverse().find(m => PST[m.id]);
    const terazNazwa = terazM && (M.misje || {})[terazM.id], tuIdx = pk.findIndex(q => q.nazwa === terazNazwa), tuP = tuIdx >= 0 ? pk[tuIdx] : (M.punkty || []).find(q => q.nazwa === terazNazwa);
    const wyb = kronPunkt != null && pk[kronPunkt], wpisOk = wyb && wyb.wpis && dz.some(d => (d.wpisy || []).some(w => w.id === wyb.wpis && kronOdkryty(w)));
    el.innerHTML = (K.mapaSwiata ? '<div class="mapaWidoki"><button class="przycisk ciemny maly" id="mapaNaSwiat">← Mapa świata</button></div>' : '') + (M.nazwa ? `<h2 class="mapaTytul">${esc(M.nazwa)}</h2>` : '') + `<div class="mapaObraz"><img src="${esc(M.obraz)}" alt="Mapa świata">${tuP ? `<div class="mapaTuJestes" style="left:${tuP.x}%;top:${tuP.y}%"><i></i><span>Tu jesteś</span></div>` : ''}${pk.map((p, i) => `<button class="mapaPunkt ${p.typ === 'krolestwo' ? 'krol' : ''}${kronPunkt === i ? ' on' : ''}" data-mp="${i}" style="left:${p.x}%;top:${p.y}%" title="${esc(p.nazwa)}"><span>${esc(p.nazwa)}</span></button>`).join('')}</div>`
      + `<div class="mapaOpis">${wyb ? '<h3>' + esc(wyb.nazwa) + '</h3><p class="lore">' + esc(wyb.opis || '') + '</p>' + (wpisOk ? '<button class="przycisk ciemny maly" id="mapaWpis">Czytaj w kronice</button>' : '') : '<p class="lore">' + esc(M.opis || '') + ' Kliknij miejsce na mapie, aby dowiedzieć się więcej.</p>' + (terazM ? '<p class="lore"><b>Tu jesteś:</b> ' + esc(terazNazwa || '?') + ' — ' + (PST[terazM.id] ? 'ostatnia ukończona misja: ' : 'następna misja: ') + esc(terazM.nazwa) + '</p>' : '')}</div>`;
    $$('[data-mp]').forEach(b => b.onclick = () => { kronPunkt = +b.dataset.mp; rysujKronike(); }); const ns = $('#mapaNaSwiat'); if (ns) ns.onclick = () => { kronSwiat = true; kronPunkt = null; rysujKronike(); };
    const bw = $('#mapaWpis'); if (bw) bw.onclick = () => { const d = dz.find(d => (d.wpisy || []).some(w => w.id === wyb.wpis)); kronDzial = d.id; kronWpis = wyb.wpis; kronPunkt = null; rysujKronike(); }; return; }
  const D = dz.find(d => d.id === kronDzial) || dz[0]; if (!D) return; const wp = D.wpisy || [];
  $('#kronDzial').textContent = D.nazwa; $('#kronLicznik').textContent = 'Odkryto ' + wp.filter(kronOdkryty).length + ' z ' + wp.length;
  $('#kronLista').innerHTML = wp.map(w => { const o = kronOdkryty(w); return `<button class="kronPoz${o ? '' : ' cien'}${kronWpis === w.id ? ' on' : ''}" data-kw="${w.id}">${o && (w.ikona || K.ikonaDomyslna) ? `<img src="${esc(w.ikona || K.ikonaDomyslna)}" alt="">` : '<i></i>'}<span><b>${o ? esc(w.nazwa) : '???'}</b><small>${o ? esc(w.podtytul || '') : 'Nieodkryte'}</small></span></button>`; }).join('');
  $$('[data-kw]').forEach(b => b.onclick = () => { kronWpis = b.dataset.kw; rysujKronike(); });
  const w = wp.find(x => x.id === kronWpis), box = $('#kronOpis');
  if (!w) { box.innerHTML = `<h2>${esc(D.nazwa)}</h2>${akapity(D.opis)}<p class="lore">Nowe wpisy odkrywasz, przechodząc kolejne misje.</p>`; return; }
  if (!kronOdkryty(w)) { box.innerHTML = '<h2>???</h2><p class="lore">Ten fragment historii jest jeszcze ukryty. Graj dalej, aby go odkryć.</p>'; return; }
  box.innerHTML = `${!w.obraz && w.ikona ? `<img class="kronIkonaDuza" src="${esc(w.ikona)}" alt="">` : ''}<div class="znacznik">${esc(D.nazwa.toUpperCase())}</div><h2>${esc(w.nazwa)}</h2><div class="maly">${esc(w.podtytul || '')}</div>${w.obraz ? `<div class="bestObraz"><img src="${esc(w.obraz)}" alt=""></div>` : ''}${akapity(tekstWpisu(w))}`;
}

/* ---------- start ---------- */
muzPlik = MUZYKA_MENU; muz.src = MUZYKA_MENU;
wczytajMisje(() => {
  let u = null; try { u = sessionStorage.getItem('orthalis2_user'); } catch (_) {}
  if (u && DB.konta[u]) { USER = u; $('#kto').textContent = 'Zalogowano jako ' + DB.konta[u].login; pokaz('ekMenu'); } else pokaz('ekLogin');
});
}
