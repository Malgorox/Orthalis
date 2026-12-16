// ============================================================
//  ORTHALIS — WROGOWIE (zwykłe moby)
//  Jeden blok = jeden typ wroga. Zmiana tutaj działa we wszystkich misjach.
//  Nazwę bloku (np. bandit) wpisujesz w falach w pliku misji.
//
//  typ:  'wrecz'   – podchodzi i tnie bronią
//        'dystans' – trzyma dystans i rzuca nożami (pole "predkoscPocisku")
//                    pocisk: 'bomba' = rzuca łukiem garnkiem z prochem (promienWybuchu)
//                    wrecz: { zasieg, obrazenia } = z bliska bije bronią zamiast rzucać
//        'ciezki'  – wolny, uderza w ziemię z falą, nie da się go przewrócić ciosem
//        'wilk'    – zwierzę rzucające się na bohatera (skacze z pazurami, czasem wyje)
//  ciezki: true (przy typie 'wrecz') = ciosy go nie przewracają ani nie odrzucają, ale walczy zwykłą bronią
//  skala:      wielkość na ekranie;  szerokosc: zwężenie postaci (1 = bez zmian, 0.8 = węższa)
//  doswiadczenie: ile PD daje pokonanie wroga
//  zasieg:     z jakiej odległości atakuje
//  zamach:     ile sekund trwa zamach przed ciosem (czas na reakcję gracza)
//  odnowienie: przerwa między atakami (sekundy)
//  dzwieki:    atak (zamach/rzut), trafiony (gdy oberwie), smierc
//              kilka plików w [ ] = gra losuje jeden
// ============================================================

const WROGOWIE = {};

WROGOWIE.bandit = {
  nazwa: 'Bandyta', typ: 'wrecz', postac: 'czerwony_bandyta', skala: 0.72, szerokosc: 0.82,
  doswiadczenie: 10, zdrowie: 100, obrazenia: 13, szybkosc: 100, zasieg: 85, zamach: 0.45, odnowienie: 1.2,
  dzwieki: { atak: 'assets/dzwieki/wrogowie/miecz-zamach.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

WROGOWIE.nozownik = {
  nazwa: 'Nożownik', typ: 'dystans', postac: 'nozownik_klatki', skala: 0.76, szerokosc: 0.82,
  doswiadczenie: 12, zdrowie: 100, obrazenia: 14, szybkosc: 150, zasieg: 560, zamach: 0.55, odnowienie: 2,
  dystans: 320, predkoscPocisku: 800,
  dzwieki: { atak: 'assets/dzwieki/wrogowie/noz-rzut.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

WROGOWIE.zbir = {
  nazwa: 'Zbir', typ: 'ciezki', postac: 'zbir_klatki', skala: 1.0, szerokosc: 0.82,
  doswiadczenie: 25, zdrowie: 200, obrazenia: 25, szybkosc: 60, zasieg: 115, zamach: 0.85, odnowienie: 2.1,
  dzwieki: { atak: 'assets/dzwieki/wrogowie/zbir-zamach.ogg',
             trafiony: 'assets/dzwieki/wrogowie/zbir-trafiony.ogg',
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

WROGOWIE.wolf = {
  nazwa: 'Wilk górski', typ: 'wilk', postac: 'wilk', skala: 0.64,
  doswiadczenie: 12, zdrowie: 125, obrazenia: 20, szybkosc: 175, zasieg: 75, zamach: 0.4, odnowienie: 1.1,
  szansaWycia: 0.25,        // jak często wilk zawyje przed atakiem (0 = nigdy, 1 = zawsze)
  dzwieki: { atak: 'assets/dzwieki/wilk/atak.ogg', trafiony: 'assets/dzwieki/wilk/trafiony.ogg',
             smierc: 'assets/dzwieki/wilk/smierc.ogg', wycie: 'assets/dzwieki/wilk/wycie.ogg' }
};

// Wilk alfa — elitarna bestia górskich turni. Wyciem przyzywa zwykłe wilki górskie.
WROGOWIE.alfa = {
  nazwa: 'Wilk alfa', typ: 'wilk', postac: 'alfa', skala: 0.5,
  doswiadczenie: 35, zdrowie: 260, obrazenia: 24, szybkosc: 190, zasieg: 85, zamach: 0.45, odnowienie: 1.3,
  szansaWycia: 0.7,                                  // szansa, że zawyje (co ok. 9 s, gdy bohater jest blisko)
  przyzywa: { wrog: 'wolf', ile: 1, limit: 6 },      // wycie przyzywa wilka (limit = maks. wrogów naraz)
  dzwieki: { atak: 'assets/dzwieki/wilk/atak.ogg', trafiony: 'assets/dzwieki/wilk/trafiony.ogg',
             smierc: 'assets/dzwieki/wilk/smierc.ogg', wycie: 'assets/dzwieki/wilk/wycie.ogg' }
};

// Prochownik — sługus Balkara. Z daleka rzuca garnki z prochem, z bliska tnie toporkiem.
WROGOWIE.prochownik = {
  nazwa: 'Prochownik', typ: 'dystans', postac: 'prochownik', skala: 0.56, szerokosc: 0.82,
  doswiadczenie: 18, zdrowie: 110, obrazenia: 20, szybkosc: 130, zasieg: 520, zamach: 0.6, odnowienie: 2.3,
  dystans: 300, pocisk: 'bomba', promienWybuchu: 75,
  wrecz: { zasieg: 85, obrazenia: 14 },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg', wybuch: 'assets/dzwieki/balkar/wybuch.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// Wilkołak — atakuje na szlakach między Kazoranem a Nerudią. Rzuca się skokiem jak wilk, ale jest dużo groźniejszy.
WROGOWIE.wilkolak = {
  nazwa: 'Wilkołak', typ: 'wilk', postac: 'wilkolak', skala: 0.68,
  doswiadczenie: 30, zdrowie: 240, obrazenia: 26, szybkosc: 200, zasieg: 95, zamach: 0.45, odnowienie: 1.3,
  szansaWycia: 0.3,
  dzwieki: { atak: 'assets/dzwieki/nadu/ugryzienie.ogg', trafiony: 'assets/dzwieki/wilk/trafiony.ogg',
             smierc: 'assets/dzwieki/wilk/smierc.ogg', wycie: 'assets/dzwieki/wilk/wycie.ogg' }
};

// Rozpruwacz — ogromny wilkołak, który przyjął zbyt wiele ugryzień. Powolny, wytrzymały, wali obiema łapami w ziemię.
WROGOWIE.rozpruwacz = {
  nazwa: 'Rozpruwacz', typ: 'ciezki', postac: 'rozpruwacz', skala: 0.62, szerokosc: 0.85,
  doswiadczenie: 45, zdrowie: 420, obrazenia: 34, szybkosc: 70, zasieg: 120, zamach: 0.9, odnowienie: 2.2,
  dzwieki: { atak: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' }
};

// Pradawny dzik — zwierzę z Wymiaru Natury. Szarżuje na kłach z rozpędu (zachowanie jak wilk: skok do celu).
WROGOWIE.dzik = {
  nazwa: 'Pradawny dzik', typ: 'wilk', postac: 'dzik', skala: 0.62,
  doswiadczenie: 32, zdrowie: 270, obrazenia: 26, szybkosc: 230, zasieg: 100, zamach: 0.5, odnowienie: 1.4,
  dzwieki: { atak: 'assets/dzwieki/nadu/ugryzienie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wilk/smierc.ogg' }
};

// Pradawny niedźwiedź — olbrzym z Wymiaru Natury, porośnięty mchem i gałęziami. Powolny i bardzo wytrzymały.
WROGOWIE.niedzwiedz = {
  nazwa: 'Pradawny niedźwiedź', typ: 'ciezki', postac: 'niedzwiedz', skala: 0.78, szerokosc: 0.9,
  doswiadczenie: 50, zdrowie: 520, obrazenia: 38, szybkosc: 75, zasieg: 130, zamach: 0.9, odnowienie: 2.2,
  dzwieki: { atak: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' }
};

// ============================================================
//  Rozdział 5: Dzieci Ziemi — sekta Matki Ziemi w kopalniach Nerudii
// ============================================================

// Kultysta Dzieci Ziemi — krasnoludzki kapłan-wspierający: okrywa najbliższego sojusznika bursztynową
// kamienną osłoną (pochłania obrażenia), trzyma się z dala i cofa, gdy podejdziesz; kamieniem rzuca rzadko.
//  specjalne.oslona: co ile sekund, wytrzymalosc = ile obrażeń pochłonie, czas = ile trwa, zasieg = jak daleko sięga
WROGOWIE.kultysta = {
  nazwa: 'Kultysta Dzieci Ziemi', typ: 'dystans', postac: 'kultysta', skala: 0.57,
  doswiadczenie: 30, zdrowie: 170, obrazenia: 22, szybkosc: 150, zasieg: 560, zamach: 0.7, odnowienie: 4.8,
  dystans: 400, predkoscPocisku: 500,
  specjalne: { oslona: { co: 7, wytrzymalosc: 120, czas: 9, zasieg: 650, zamach: 0.7 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// Nawrócony wędrowiec — człowiek z przedmieść, przeciągnięty przez proroków. Zwinny złodziej:
// gdy na ziemi leży kula zdrowia, biegnie ją ukraść, zanim ją podniesiesz. Zabity — oddaje łup.
//  specjalne.zlodziej: zasieg = z jak daleka widzi kulę, predkosc = jak szybko po nią biegnie
WROGOWIE.wedrowiec = {
  nazwa: 'Nawrócony wędrowiec', typ: 'dystans', postac: 'wedrowiec', skala: 0.8,
  doswiadczenie: 26, zdrowie: 150, obrazenia: 20, szybkosc: 170, zasieg: 480, zamach: 0.65, odnowienie: 2.6,
  dystans: 280, predkoscPocisku: 500,
  specjalne: { zlodziej: { zasieg: 750, predkosc: 270 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// Odstępca — krasnoludzki górnik z kilofem, który przystał do sekty. Kopie się pod ziemię, sunie
// jako ruchomy kopiec i wyskakuje spod nóg bohatera (pękająca ziemia ostrzega o miejscu wyskoku).
//  specjalne.kopanie: co = co ile sekund się zakopuje, predkosc pod ziemią, ostrzezenie = czas pękania ziemi,
//                     obrazenia / zasieg wyskoku, odleglosc = kopie się tylko, gdy bohater jest dalej niż tyle
WROGOWIE.odstepca = {
  nazwa: 'Odstępca', typ: 'wrecz', postac: 'odstepca', skala: 0.75,
  doswiadczenie: 38, zdrowie: 280, obrazenia: 28, szybkosc: 135, zasieg: 110, zamach: 0.55, odnowienie: 1.5,
  specjalne: { kopanie: { co: 6, predkosc: 240, ostrzezenie: 0.65, obrazenia: 28, zasieg: 62, odleglosc: 170, podrzut: 650 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', kopanie: 'assets/dzwieki/balkar/uderzenie.ogg',
             trafiony: ['assets/dzwieki/wrogowie/trafiony-1.ogg', 'assets/dzwieki/wrogowie/trafiony-2.ogg', 'assets/dzwieki/wrogowie/trafiony-3.ogg'],
             smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// Mały żywiołak ziemi — sługa Matki Ziemi; uderza pięściami w ziemię (fala wokół).
// Po śmierci rozpada się na dwa małe, szybkie odłamki.  specjalne.rozpad: wrog = kto powstaje, ile
WROGOWIE.zywiolak = {
  nazwa: 'Żywiołak ziemi', typ: 'ciezki', postac: 'zywiolak', skala: 0.95,
  doswiadczenie: 46, zdrowie: 440, obrazenia: 36, szybkosc: 80, zasieg: 120, zamach: 0.8, odnowienie: 2.0,
  specjalne: { rozpad: { wrog: 'odlamek', ile: 2 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' }
};

// Odłamek żywiołaka — mały kawałek skały, który zostaje po rozbitym żywiołaku; szybki i nerwowy
WROGOWIE.odlamek = {
  nazwa: 'Odłamek żywiołaka', typ: 'wrecz', postac: 'odlamek', skala: 0.75,
  doswiadczenie: 12, zdrowie: 100, obrazenia: 14, szybkosc: 250, zasieg: 70, zamach: 0.3, odnowienie: 0.9,
  dzwieki: { atak: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// Bursztynowy kryształ — przywoływany przez Proroka w fazie I; nie rusza się, ale dopóki stoi,
// Prorok prawie nie odnosi obrażeń (BOSSOWIE.prorok.krysztaly.redukcja)
WROGOWIE.krysztal = {
  nazwa: 'Bursztynowy kryształ', typ: 'ciezki', postac: 'krysztal', skala: 0.8, wysokoscCiala: 92, szerokoscCiala: 44,
  doswiadczenie: 0, zdrowie: 220, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 99,
  specjalne: { krysztal: true },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg' }
};

// Kapłan ołtarza — kultysta, który podtrzymuje ołtarz Matki Ziemi (obrona w Rozdziale 6).
// Bursztynowa tarcza czyni go nietykalnym; nie atakuje, tylko trwa w modlitwie.
WROGOWIE.kaplan_oltarza = {
  nazwa: 'Kapłan Dzieci Ziemi', typ: 'dystans', postac: 'kultysta', skala: 0.57,
  doswiadczenie: 0, zdrowie: 999, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 99,
  specjalne: { nietykalny: { napis: 'Tarcza ołtarza' } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg' }
};

// ===================== Rozdział 7: Wymiar Żywiołów =====================
// Toczygłaz (Próba Ziemi) — zwija się w kamienną kulę i toczy przez arenę, odbijając się od krawędzi.
// Przeskocz go; gdy się zatrzyma, jest oszołomiony i dostaje podwójne obrażenia (podczas toczenia prawie nie).
//  specjalne.toczenie: co, predkosc, obrazenia, odbicia (ile razy odbije się od krawędzi), czas, oszolomienie, bonusObrazen
WROGOWIE.toczyglaz = {
  nazwa: 'Toczygłaz', typ: 'wrecz', postac: 'toczyglaz', skala: 1,
  doswiadczenie: 42, zdrowie: 380, obrazenia: 28, szybkosc: 110, zasieg: 100, zamach: 0.5, odnowienie: 1.6,
  specjalne: { toczenie: { co: 5, predkosc: 460, obrazenia: 36, odbicia: 2, czas: 3.5, oszolomienie: 2, bonusObrazen: 2 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/uderzenie.ogg', toczenie: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' }
};
// Magnetyt (Próba Ziemi) — przyciąga bohatera magnetyzmem i uderza; wyrwiesz się biegiem w drugą stronę albo skokiem.
//  specjalne.magnes: co, sila (jak mocno ciągnie), czas, zasieg
WROGOWIE.magnetyt = {
  nazwa: 'Magnetyt', typ: 'wrecz', postac: 'magnetyt', skala: 1,
  doswiadczenie: 50, zdrowie: 480, obrazenia: 38, szybkosc: 90, zasieg: 115, zamach: 0.6, odnowienie: 1.8,
  specjalne: { magnes: { co: 6, sila: 210, czas: 1.8, zasieg: 480 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' }
};
// Meduza (Próba Wody) — unosi się w powietrzu i parzy; po śmierci zostawia kałużę, która spowalnia.
//  specjalne.lot: wysokosc, predkosc, obrazenia, zasiegAtaku, odnowienie, kaluza { czas, szerokosc, spowolnienie }
WROGOWIE.meduza = {
  nazwa: 'Meduza', typ: 'wrecz', postac: 'meduza', skala: 1,
  doswiadczenie: 30, zdrowie: 140, obrazenia: 18, szybkosc: 100, zasieg: 80, zamach: 0.3, odnowienie: 1.6,
  specjalne: { lot: { wysokosc: 70, predkosc: 100, obrazenia: 18, zasiegAtaku: 80, odnowienie: 1.6, kaluza: { czas: 7, szerokosc: 55, spowolnienie: 0.55 } } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Krab pancerny (Próba Wody) — od przodu zasłania się szczypcami (ciosy z przodu prawie nie ranią); obraca się powoli.
//  specjalne.pancerz: redukcja (ile obrażeń z przodu pochłania), obrot (ile sekund potrzebuje, by się odwrócić)
WROGOWIE.krab = {
  nazwa: 'Krab pancerny', typ: 'wrecz', postac: 'krab', skala: 1,
  doswiadczenie: 36, zdrowie: 260, obrazenia: 26, szybkosc: 80, zasieg: 95, zamach: 0.55, odnowienie: 1.4,
  specjalne: { pancerz: { redukcja: 0.85, obrot: 1.0 } },
  dzwieki: { atak: 'assets/dzwieki/nadu/ugryzienie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Topielica (Próba Wody) — znika w kałuży i wyłania się za plecami bohatera (zmarszczka na wodzie ostrzega).
//  specjalne.nurkowanie: co, pod (ile sekund pod wodą), za (jak daleko za plecami się wynurza)
WROGOWIE.topielica = {
  nazwa: 'Topielica', typ: 'wrecz', postac: 'topielica', skala: 1,
  doswiadczenie: 34, zdrowie: 200, obrazenia: 26, szybkosc: 120, zasieg: 95, zamach: 0.35, odnowienie: 1.2,
  specjalne: { nurkowanie: { co: 5, pod: 1.0, za: 85 } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Odbicie Awatara Wody — fałszywa kopia bossa; trafiona rozpryskuje się i rani stojących blisko
WROGOWIE.odbicie_wody = {
  nazwa: 'Wodne odbicie', typ: 'ciezki', postac: 'awatar_wody', skala: 1.1,
  doswiadczenie: 0, zdrowie: 60, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 99,
  specjalne: { odbicie: { obrazenia: 22, zasieg: 130, czas: 9 } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg' }
};

// ===================== Rozdział 8: Próby Ognia i Wiatru =====================
// Salamandra (Próba Ognia) — szybka; biegnąc, zostawia za sobą płonący ślad, który parzy.
//  specjalne.slad: co (co ile sekund płomień), czas (ile płonie), obrazenia (co ok. 0,8 s), szer
WROGOWIE.salamandra = {
  nazwa: 'Salamandra', typ: 'wrecz', postac: 'salamandra', skala: 1,
  doswiadczenie: 40, zdrowie: 300, obrazenia: 28, szybkosc: 190, zasieg: 115, zamach: 0.45, odnowienie: 1.5,
  wysokoscCiala: 80, szerokoscCiala: 110,
  specjalne: { slad: { co: 0.13, czas: 2.2, obrazenia: 8, szer: 26 } },
  dzwieki: { atak: 'assets/dzwieki/nadu/ugryzienie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Iskrzak (Próba Ognia) — mały ognik; dobiega, rozżarza się i wybucha. Zabity wcześniej gaśnie.
//  specjalne.wybuch: zasieg (z jakiej odległości zaczyna się żarzyć), zar (ile sekund do wybuchu), promien, obrazenia
WROGOWIE.iskrzak = {
  nazwa: 'Iskrzak', typ: 'wrecz', postac: 'iskrzak', skala: 1,
  doswiadczenie: 20, zdrowie: 90, obrazenia: 0, szybkosc: 230, zasieg: 40, zamach: 0.5, odnowienie: 99,
  specjalne: { wybuch: { zasieg: 70, zar: 0.8, promien: 100, obrazenia: 36 } },
  dzwieki: { wybuch: 'assets/dzwieki/balkar/wybuch.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Żarowiec (Próba Ognia) — obsydianowy strażnik; każdy cios go rozgrzewa (pasek żaru),
// przegrzany wybucha falą ognia wokół siebie. Bij seriami i odskakuj.
//  specjalne.zar: max (ile ciosów do przegrzania), ostrzezenie, promien, obrazenia, stygniecie (co ile s spada o 1)
WROGOWIE.zarowiec = {
  nazwa: 'Żarowiec', typ: 'wrecz', postac: 'zarowiec', skala: 1,
  doswiadczenie: 58, zdrowie: 560, obrazenia: 40, szybkosc: 80, zasieg: 120, zamach: 0.7, odnowienie: 1.9,
  specjalne: { zar: { max: 6, ostrzezenie: 0.9, promien: 155, obrazenia: 34, stygniecie: 2.5 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', wybuch: 'assets/dzwieki/balkar/wybuch.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' }
};
// Wichrzyk (Próba Wiatru) — duch wiru; nabiera powietrza i zdmuchuje bohatera do tyłu.
//  specjalne.podmuch: co, wdech (ostrzeżenie), czas, sila (jak mocno spycha), zasieg, obrazenia
WROGOWIE.wichrzyk = {
  nazwa: 'Wichrzyk', typ: 'wrecz', postac: 'wichrzyk', skala: 1,
  doswiadczenie: 30, zdrowie: 180, obrazenia: 16, szybkosc: 120, zasieg: 80, zamach: 0.4, odnowienie: 1.6,
  specjalne: { podmuch: { co: 4.5, wdech: 0.7, czas: 0.6, sila: 620, zasieg: 420, obrazenia: 10 } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Harpia burzy (Próba Wiatru) — krąży wysoko (poza zasięgiem miecza), pikuje na bohatera;
// po ataku ląduje na chwilę i wtedy można ją bić. Jasny krąg pokazuje, gdzie spadnie.
//  specjalne.pikowanie: wysokosc, co, celowanie, predkosc, obrazenia, ladowanie (ile s siedzi na ziemi), dystans
WROGOWIE.harpia = {
  nazwa: 'Harpia burzy', typ: 'wrecz', postac: 'harpia', skala: 1,
  doswiadczenie: 38, zdrowie: 220, obrazenia: 28, szybkosc: 220, zasieg: 100, zamach: 0.35, odnowienie: 1.0,
  specjalne: { pikowanie: { wysokosc: 190, co: 3.2, celowanie: 0.65, predkosc: 720, obrazenia: 30, ladowanie: 1.9, dystans: 170 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Chmurnik (Próba Wiatru) — burzowa chmurka; dryfuje nad areną, zaznacza miejsce na ziemi i uderza tam piorunem.
//  specjalne.burza: wysokosc, co, ostrzezenie, promien, obrazenia, dystans
WROGOWIE.chmurnik = {
  nazwa: 'Chmurnik', typ: 'wrecz', postac: 'chmurnik', skala: 1,
  doswiadczenie: 30, zdrowie: 160, obrazenia: 0, szybkosc: 110, zasieg: 40, zamach: 0.5, odnowienie: 99,
  specjalne: { burza: { wysokosc: 80, co: 3.6, ostrzezenie: 1.0, promien: 48, obrazenia: 30, dystans: 170 } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};

// ===================== Rozdział 9: okupanci Brenny =====================
// Zaklinacz — renegat-mag arkaniczny; trzyma dystans i ciska arkanicznymi pociskami. Gdy bohater podejdzie,
// znika w runach i pojawia się dalej. Trzyma na łańcuchu Spętanego żywiołaka — zabity uwalnia go.
//  specjalne.wiez: zasieg (z jak bliska ucieka), dystans (jak daleko się przenosi), co
WROGOWIE.zaklinacz = {
  nazwa: 'Zaklinacz', typ: 'dystans', postac: 'zaklinacz', skala: 1,
  doswiadczenie: 42, zdrowie: 300, obrazenia: 32, szybkosc: 130, zasieg: 560, zamach: 0.6, odnowienie: 2.0,
  dystans: 380, predkoscPocisku: 520,
  specjalne: { wiez: { zasieg: 140, dystans: 380, co: 4.5 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Spętany żywiołak wody — walczy w kajdanach, smaga wodnym biczem. Gdy jego Zaklinacz zginie, kajdany pękają
// i żywiołak wraca do swojego wymiaru. Nadzorca może go doprowadzić do szału (szybsze ataki).
WROGOWIE.spetany = {
  nazwa: 'Spętany żywiołak wody', typ: 'wrecz', postac: 'spetany', skala: 1,
  doswiadczenie: 34, zdrowie: 380, obrazenia: 34, szybkosc: 135, zasieg: 150, zamach: 0.55, odnowienie: 1.5,
  specjalne: { spetany: {} },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Nadzorca — okupant z biczem i pałką; smaga spętane żywiołaki, wpędzając je w szał. Zabij go pierwszego.
//  specjalne.bicz: co, zasieg, czas (jak długo trwa szał)
WROGOWIE.nadzorca = {
  nazwa: 'Nadzorca', typ: 'wrecz', postac: 'nadzorca', skala: 1,
  doswiadczenie: 36, zdrowie: 420, obrazenia: 40, szybkosc: 130, zasieg: 110, zamach: 0.6, odnowienie: 1.6,
  specjalne: { bicz: { co: 6, zasieg: 320, czas: 5 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Smolarz — szkutnik ze stoczni; rzuca wiadro smoły (lepka plama spowalnia), a potem pochodnię, która ją podpala.
//  specjalne.smola: co, zasieg, minZasieg, zapalenie (ile czeka z pochodnią), czas (ile leży smoła), plonie (ile płonie),
//                   obrazenia (od ognia co ok. 0,8 s), szer, spowolnienie
WROGOWIE.smolarz = {
  nazwa: 'Smolarz', typ: 'wrecz', postac: 'smolarz', skala: 1,
  doswiadczenie: 34, zdrowie: 320, obrazenia: 28, szybkosc: 120, zasieg: 100, zamach: 0.5, odnowienie: 1.8,
  specjalne: { smola: { co: 5, zasieg: 420, minZasieg: 90, zapalenie: 0.7, czas: 7, plonie: 3.5, obrazenia: 16, szer: 75, spowolnienie: 0.55 } },
  dzwieki: { rzut: 'assets/dzwieki/balkar/rzut.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Runiczna kotwica — trzyma łańcuch Kolosa wody i arkaniczną barierę Wiązacza (walka z bossem). Nie atakuje.
WROGOWIE.kotwica = {
  nazwa: 'Runiczna kotwica', typ: 'ciezki', postac: 'kotwica', skala: 1,
  doswiadczenie: 0, zdrowie: 520, obrazenia: 0, szybkosc: 0, zasieg: 10, zamach: 1, odnowienie: 99,
  specjalne: { kotwica: {} },
  dzwieki: { trafiony: 'assets/dzwieki/balkar/mlot.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' }
};

// ===== Rozdział 10: Marsz na Valdor — żołnierze Koraga =====
// Dobosz wojenny — póki bębni, wrogowie wokół niego są szybsi i częściej atakują. Trzyma się z tyłu; gdy go dopadniesz, ucieka z bębnem.
//  specjalne.beben: zasieg (kogo wzmacnia), przyspieszenie (o ile szybsi), dystans (jak daleko od bohatera stoi), ucieczka (ile s ucieka)
WROGOWIE.dobosz = {
  nazwa: 'Dobosz wojenny', typ: 'wrecz', postac: 'dobosz', skala: 1,
  doswiadczenie: 40, zdrowie: 300, obrazenia: 24, szybkosc: 150, zasieg: 100, zamach: 0.5, odnowienie: 1.8,
  specjalne: { beben: { zasieg: 380, przyspieszenie: 1.35, dystans: 330, ucieczka: 1.6, predkoscUcieczki: 270 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Sieciarz — rzuca obciążoną sieć: bohater nie może chodzić ani skakać, dopóki jej nie przetnie (ciosy = ile uderzeń Q).
//  Z bliska kłuje trójzębem.  specjalne.siec: co, zasieg, minZasieg, czas (po ilu s sieć sama się rozplącze), ciosy, obrazenia
WROGOWIE.sieciarz = {
  nazwa: 'Sieciarz', typ: 'wrecz', postac: 'sieciarz', skala: 1,
  doswiadczenie: 44, zdrowie: 400, obrazenia: 38, szybkosc: 130, zasieg: 125, zamach: 0.55, odnowienie: 1.7,
  specjalne: { siec: { co: 6.5, zasieg: 440, minZasieg: 130, czas: 3.5, ciosy: 4, obrazenia: 10, predkosc: 620 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Pieczętnik — mag arkaniczny: kładzie na ziemi fioletową pieczęć ciszy. W jej kręgu bohater może tylko podstawowy atak (Q).
//  Pieczęć gaśnie, gdy Pieczętnik zginie.  specjalne.pieczec: co, czas, promien, zasieg
WROGOWIE.pieczetnik = {
  nazwa: 'Pieczętnik', typ: 'dystans', postac: 'pieczetnik', skala: 1,
  doswiadczenie: 46, zdrowie: 320, obrazenia: 30, szybkosc: 120, zasieg: 560, zamach: 0.6, odnowienie: 2.2,
  dystans: 400, predkoscPocisku: 520,
  specjalne: { pieczec: { co: 9, czas: 6, promien: 115, zasieg: 520 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Psiarz z Mroźnych Turni — spuszcza ogary ze smyczy, a gwizdem każe im skoczyć na bohatera. Gdy padnie, ogary uciekają.
//  specjalne.psy: wrog, ile (ile ogarów naraz), gwizd (co ile s)
WROGOWIE.psiarz = {
  nazwa: 'Psiarz z Mroźnych Turni', typ: 'wrecz', postac: 'psiarz', skala: 1,
  doswiadczenie: 48, zdrowie: 440, obrazenia: 40, szybkosc: 125, zasieg: 115, zamach: 0.55, odnowienie: 1.7,
  specjalne: { psy: { wrog: 'ogar', ile: 2, gwizd: 7 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Ogar wojenny — pies Psiarza. Na gwizd skacze na bohatera (specjalne.ogar.skok).
WROGOWIE.ogar = {
  nazwa: 'Ogar wojenny', typ: 'wilk', postac: 'ogar', skala: 1,
  doswiadczenie: 14, zdrowie: 170, obrazenia: 22, szybkosc: 245, zasieg: 90, zamach: 0.35, odnowienie: 1.3,
  specjalne: { ogar: { skok: { obrazenia: 26, predkosc: 600 } } },
  dzwieki: { atak: 'assets/dzwieki/wilk/atak.ogg', trafiony: 'assets/dzwieki/wilk/trafiony.ogg', smierc: 'assets/dzwieki/wilk/smierc.ogg' }
};
// Sztandar Koraga — wbity w ziemię przez Generała (nie ma własnego wyglądu: sztandar trzyma Generał na obrazku).
//  Dopóki stoi, Generał i wrogowie w pobliżu dostają mniej obrażeń. specjalne.sztandar: zasieg, redukcja, redukcjaGenerala
WROGOWIE.sztandar = {
  nazwa: 'Sztandar Koraga', typ: 'ciezki', postac: 'rekwizyty', skala: 1, wysokoscCiala: 250, szerokoscCiala: 44,
  doswiadczenie: 0, zdrowie: 420, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 9,
  specjalne: { sztandar: { zasieg: 300, redukcja: 0.5, redukcjaGenerala: 0.75 } },
  dzwieki: { trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg' }
};

// ===================== Rozdział 11: elita Koraga =====================
// Czarny Gwardzista — wieżowa tarcza blokuje ciosy z przodu (pancerz). Trzeba zajść od tyłu, przeskoczyć go,
//  ogłuszyć (np. Uderzenie tarczą Redana) albo zamrozić. Dwóch obok siebie tworzy mur tarcz: blok jest pełny, a mur spycha bohatera.
//  specjalne.gwardia: mur (odległość, przy której dwóch tworzy mur), pchniecie (obrażenia od muru)
WROGOWIE.gwardzista = {
  nazwa: 'Czarny Gwardzista', typ: 'wrecz', postac: 'gwardzista', skala: 1, ciezki: true,
  doswiadczenie: 60, zdrowie: 460, obrazenia: 28, szybkosc: 95, zasieg: 130, zamach: 0.65, odnowienie: 1.9,
  specjalne: { pancerz: { redukcja: 0.85, ogluszalny: true, tekst: 'Tarcza! Zajdź od tyłu, ogłusz albo zamroź' }, gwardia: { mur: 150, pchniecie: 10 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Łowca magów — nakłada piętno; po 3 s przyciąga bohatera łańcuchem, rani i kradnie zasób (Szał, Energię, Manę).
//  Przed piętnem: uciec poza zasięg albo zabić Łowcę.  specjalne.pietno: co, zasieg, czas, kradnie, obrazenia
WROGOWIE.lowca = {
  nazwa: 'Łowca magów', typ: 'wrecz', postac: 'lowca', skala: 1,
  doswiadczenie: 52, zdrowie: 320, obrazenia: 22, szybkosc: 150, zasieg: 120, zamach: 0.45, odnowienie: 1.4,
  specjalne: { pietno: { co: 8, zasieg: 520, czas: 3, kradnie: 35, obrazenia: 12, dzwiek: 'assets/dzwieki/korag/pietno.ogg' } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Iluzja Koraga — kopia z arkanów. Trafiona wybucha (obrażenia w promieniu). Znika, gdy oberwie prawdziwy Korag.
WROGOWIE.iluzja = {
  nazwa: 'Iluzja Koraga', typ: 'wrecz', postac: 'korag_boj', skala: 1, ciezki: true, bezBestiariusza: true,
  doswiadczenie: 0, zdrowie: 1, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 9,
  specjalne: { iluzja: { czas: 7, promien: 140, obrazenia: 22 } },
  dzwieki: {}
};
// Iluzja Koraga Nasyconego (Rozdział 12) — to samo co iluzja, inny wygląd
WROGOWIE.iluzja12 = Object.assign({}, WROGOWIE.iluzja, { nazwa: 'Iluzja Koraga', postac: 'korag_moc' });
// Spętany żywiołak (najwyższa sala) — przykuty do Koraga, osłania go. Zwykłe ciosy nic mu nie robią:
//  trzeba go zamrozić (Chłód) i trafić — łańcuch pęka, a uwolniony żywiołak uderza w Koraga.
WROGOWIE.skuty = {
  nazwa: 'Spętany żywiołak', typ: 'wrecz', postac: 'spetany', skala: 1, ciezki: true, bezBestiariusza: true,
  doswiadczenie: 0, zdrowie: 999, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 9,
  specjalne: { skuty: { co: 3.2, obrazenia: 14, predkosc: 430, cios: 160, ogluszenie: 1.3, pd: 40 } },
  dzwieki: { atak: 'assets/dzwieki/nadina/w-fala.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg' }
};


// ===================== Kampania Krasnoludów 1: komnaty Malgoroxa (Arcanon) =====================
// Pożeracz many — unosząca się arkaniczna meduza. Z bliska (zasieg) łapie bohatera wiązką i przez czas sekund wysysa many Many na sekundę
//  (co sekundę trochę rani). Wiązka zrywa się, gdy bohater odejdzie dalej. specjalne.wysysa: many, zasieg, czas, odnowienie, obrazenia
WROGOWIE.pozeracz = {
  nazwa: 'Pożeracz many', typ: 'wrecz', postac: 'pozeracz', skala: 1,
  doswiadczenie: 14, zdrowie: 110, obrazenia: 11, szybkosc: 80, zasieg: 75, zamach: 0.4, odnowienie: 1.6,
  specjalne: { wysysa: { many: 14, zasieg: 300, czas: 2.2, odnowienie: 4, obrazenia: 5, dzwiek: 'assets/dzwieki/korag/runa.ogg' } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Odbijacz — kryształowy golem z lustrzaną tarczą. Od przodu tarcza zatrzymuje ciosy, a pociski odbija z powrotem w bohatera.
//  Trzeba go obejść, przeskoczyć albo ogłuszyć. specjalne.pancerz: redukcja, obrot, odbijaPociski
WROGOWIE.odbijacz = {
  nazwa: 'Odbijacz', typ: 'wrecz', postac: 'odbijacz', skala: 1,
  doswiadczenie: 18, zdrowie: 190, obrazenia: 16, szybkosc: 70, zasieg: 95, zamach: 0.55, odnowienie: 1.5,
  specjalne: { pancerz: { redukcja: 0.8, obrot: 1.0, odbijaPociski: true } },
  dzwieki: { trafiony: 'assets/dzwieki/balkar/uderzenie.ogg', smierc: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg' }
};
// Echo — postać z dymu i światła. Znika i pojawia się za plecami bohatera; po śmierci zostawia runę, która po chwili wybucha.
//  specjalne.nurkowanie: co, pod, za (jak u Topielicy); specjalne.runa: czas, promien, obrazenia
WROGOWIE.echo = {
  nazwa: 'Echo', typ: 'wrecz', postac: 'echo', skala: 1,
  doswiadczenie: 14, zdrowie: 100, obrazenia: 14, szybkosc: 120, zasieg: 90, zamach: 0.35, odnowienie: 1.3,
  specjalne: { nurkowanie: { co: 5, pod: 0.9, za: 85 }, runa: { czas: 1.3, promien: 85, obrazenia: 18 } },
  dzwieki: { trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/korag/iluzje.ogg' }
};

// ===================== Kampania Krasnoludów 2: leśne trolle z puszczy Katuras =====================
// Wszystkie trolle mają specjalne.troll: regen (część zdrowia na sekundę), po (ile sekund od ostatniego ciosu zaczynają się leczyć).
//  Podpalony troll się nie leczy — ogień Harlana tamuje regenerację. nasycony: true = troll napojony arkanami (fioletowa poświata).
// Łowca trolli — strzela z łuku i trzyma dystans; gdy bohater podejdzie, odskakuje w tył (specjalne.odskok: zasieg, co).
//  Swojego rysia (specjalne.pet) chowa w krzakach między sobą a bohaterem. Gdy łowca padnie, ryś wpada w szał.
WROGOWIE.troll_lowca = {
  nazwa: 'Łowca trolli', typ: 'dystans', postac: 'troll_lowca', skala: 1,
  doswiadczenie: 18, zdrowie: 120, obrazenia: 12, szybkosc: 140, zasieg: 620, zamach: 0.7, odnowienie: 2.0,
  dystans: 420, predkoscPocisku: 760,
  specjalne: { troll: { regen: 0.035, po: 1.8 }, odskok: { zasieg: 170, co: 3.5 }, pet: { wrog: 'rys' } },
  dzwieki: { atak: 'assets/dzwieki/wrogowie/noz-rzut.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Ryś — zwierzę łowcy. Czai się w krzaku (nie da się go trafić, widać tylko oczy) i skacze, gdy bohater podejdzie.
//  Potem co kilka sekund rzuca się z pazurami. specjalne.zasadzka: zasieg, skok;  specjalne.ogar.skok: obrazenia, predkosc
WROGOWIE.rys = {
  nazwa: 'Ryś łowcy', typ: 'wilk', postac: 'rys', skala: 1,
  doswiadczenie: 10, zdrowie: 75, obrazenia: 10, szybkosc: 250, zasieg: 85, zamach: 0.35, odnowienie: 1.3,
  specjalne: { zasadzka: { zasieg: 240, skok: 4 }, ogar: { skok: { obrazenia: 15, predkosc: 620 } } },
  dzwieki: { atak: 'assets/dzwieki/wilk/atak.ogg', trafiony: 'assets/dzwieki/wilk/trafiony.ogg', smierc: 'assets/dzwieki/wilk/smierc.ogg' }
};
// Wojownik trolli — smukły i szybki. Bierze zamach i doskakuje z pchnięciem włócznią (daleki zasięg), potem odskakuje w bok.
//  Czasem uskakuje przed pociskiem. specjalne.wlocznia: zasieg, zamach, predkosc, unik (szansa po ataku), unikPocisk, unikCo
WROGOWIE.troll_wojownik = {
  nazwa: 'Wojownik trolli', typ: 'wrecz', postac: 'troll_wojownik', skala: 1,
  doswiadczenie: 20, zdrowie: 170, obrazenia: 16, szybkosc: 175, zasieg: 0, zamach: 0.45, odnowienie: 1.6,
  specjalne: { troll: { regen: 0.04, po: 1.6 }, wlocznia: { zasieg: 270, zamach: 0.45, predkosc: 760, unik: 0.45, unikPocisk: 0.35, unikCo: 3 } },
  dzwieki: { atak: 'assets/dzwieki/garros/rzut.ogg', trafiony: 'assets/dzwieki/garros/trafiony-2.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Szaman voodoo — trzyma dystans. Wbija totem, który leczy trolle wokół (rozbij go!), i kłuje laleczkę voodoo:
//  bohater traci zdrowie, dopóki szaman nie oberwie albo nie zapłonie. specjalne.szaman: totem, totemCo, co, czas, obrazenia, zasieg
WROGOWIE.troll_szaman = {
  nazwa: 'Szaman voodoo', typ: 'dystans', postac: 'troll_szaman', skala: 1,
  doswiadczenie: 22, zdrowie: 130, obrazenia: 0, szybkosc: 110, zasieg: 0, zamach: 1, odnowienie: 99,
  dystans: 400,
  specjalne: { troll: { regen: 0.03, po: 1.8 }, szaman: { totem: 'totem_troll', totemCo: 11, co: 9, czas: 3.5, obrazenia: 7, zasieg: 560, dzwiek: 'assets/dzwieki/korag/pietno.ogg' } },
  dzwieki: { trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Totem voodoo — wbity przez szamana. Co pół sekundy leczy trolle w promieniu (podpalonych nie). Po czasie sam się rozpada.
WROGOWIE.totem_troll = {
  nazwa: 'Totem voodoo', typ: 'ciezki', postac: 'totem_troll', skala: 1, bezBestiariusza: true, wysokoscCiala: 150, szerokoscCiala: 50,
  doswiadczenie: 4, zdrowie: 60, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 9, odnowienie: 99,
  specjalne: { totemT: { leczy: 0.025, promien: 280, czas: 14 } },
  dzwieki: { trafiony: 'assets/dzwieki/balkar/mlot.ogg', smierc: 'assets/dzwieki/balkar/uderzenie.ogg' }
};
// Trolle nasycone arkanami (głąb puszczy) — silniejsze, szybciej się leczą, fioletowa poświata. W Bestiariuszu jako zwykłe trolle.
WROGOWIE.troll_lowca_n = Object.assign({}, WROGOWIE.troll_lowca, { nazwa: 'Nasycony łowca', bezBestiariusza: true, doswiadczenie: 24, zdrowie: 155, obrazenia: 15,
  specjalne: { troll: { regen: 0.06, po: 1.4, nasycony: true }, odskok: { zasieg: 180, co: 3 }, pet: { wrog: 'rys' } } });
WROGOWIE.troll_wojownik_n = Object.assign({}, WROGOWIE.troll_wojownik, { nazwa: 'Nasycony wojownik', bezBestiariusza: true, doswiadczenie: 26, zdrowie: 220, obrazenia: 20,
  specjalne: { troll: { regen: 0.065, po: 1.3, nasycony: true }, wlocznia: { zasieg: 290, zamach: 0.4, predkosc: 820, unik: 0.5, unikPocisk: 0.4, unikCo: 2.6 } } });
WROGOWIE.troll_szaman_n = Object.assign({}, WROGOWIE.troll_szaman, { nazwa: 'Nasycony szaman', bezBestiariusza: true, doswiadczenie: 28, zdrowie: 170,
  specjalne: { troll: { regen: 0.05, po: 1.5, nasycony: true }, szaman: { totem: 'totem_troll', totemCo: 10, co: 8, czas: 3.5, obrazenia: 9, zasieg: 580, dzwiek: 'assets/dzwieki/korag/pietno.ogg' } } });

// ===================== Kampania Krasnoludów 3: Krąg szamanów =====================
// Tropiciel z pochodnią — nocny zwiadowca trolli. Światło pochodni (specjalne.pochodnia.promien) odsłania niewidzialnego
//  bohatera: Tropiciel dmie w róg i trolle wokół atakują. Co jakiś czas (co) unosi pochodnię i węszy — wtedy światło sięga dalej.
//  Trzeba go obejść albo zabić z ukrycia. Z bliska bije kościaną pałką.
WROGOWIE.troll_tropiciel = {
  nazwa: 'Tropiciel z pochodnią', typ: 'wrecz', postac: 'troll_tropiciel', skala: 1,
  doswiadczenie: 22, zdrowie: 150, obrazenia: 16, szybkosc: 150, zasieg: 110, zamach: 0.5, odnowienie: 1.6,
  specjalne: { troll: { regen: 0.035, po: 1.8 }, pochodnia: { promien: 170, co: 5, dzwiek: 'assets/dzwieki/ogolne/start-fazy.ogg' } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/garros/trafiony-2.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};

// ===================== Kampania Krasnoludów 4: lodowe trolle opętane arkanami =====================
// Wszyscy wrogowie z gór to lodowe trolle Volatoxa napojone arkanami (troll.nasycony = fioletowa poświata, regeneracja).
// Lodowy berserker — bierze zamach i szarżuje z dwoma toporami (specjalne.wlocznia bez uników = szarża);
//  gdy zdrowie spadnie poniżej 40%, ryczy i wpada w szał (specjalne.szal: prog, mn).
WROGOWIE.lodowy_berserker = {
  nazwa: 'Lodowy berserker', typ: 'wrecz', postac: 'lodowy_berserker', skala: 1,
  doswiadczenie: 30, zdrowie: 240, obrazenia: 20, szybkosc: 150, zasieg: 0, zamach: 0.5, odnowienie: 1.8,
  specjalne: { troll: { regen: 0.035, po: 1.8, nasycony: true }, wlocznia: { zasieg: 300, min: 0, zamach: 0.55, predkosc: 640, unik: 0, unikPocisk: 0 }, szal: { prog: 0.4, mn: 1.4 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', szal: 'assets/dzwieki/garros/ryk.ogg', trafiony: 'assets/dzwieki/garros/trafiony-2.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Miotacz lodu — trzyma dystans i rzuca łukiem bryły lodu. Bryła zostawia na ziemi plamę lodu, która spowalnia (specjalne.lod).
WROGOWIE.miotacz_lodu = {
  nazwa: 'Miotacz lodu', typ: 'dystans', postac: 'miotacz_lodu', skala: 1, pocisk: 'bomba', promienWybuchu: 70,
  doswiadczenie: 28, zdrowie: 180, obrazenia: 18, szybkosc: 120, zasieg: 560, zamach: 0.8, odnowienie: 2.4, dystans: 380,
  specjalne: { troll: { regen: 0.03, po: 1.8, nasycony: true }, lod: { czas: 6, szer: 70, spowolnienie: 0.5 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/rzut.ogg', wybuch: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Śnieżny nurek — zakopuje się w śniegu, sunie pod nim jako kopiec (nie da się go trafić) i wyskakuje pod bohaterem.
WROGOWIE.sniezny_nurek = {
  nazwa: 'Śnieżny nurek', typ: 'wrecz', postac: 'sniezny_nurek', skala: 1,
  doswiadczenie: 28, zdrowie: 170, obrazenia: 18, szybkosc: 140, zasieg: 110, zamach: 0.45, odnowienie: 1.5,
  specjalne: { troll: { regen: 0.035, po: 1.8, nasycony: true }, kopanie: { co: 5.5, predkosc: 260, ostrzezenie: 0.65, obrazenia: 22, zasieg: 62, odleglosc: 170, podrzut: 620 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', kopanie: 'assets/dzwieki/nadina/s-slizg.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};

// ===================== Kampania Krasnoludów 5: Ukryta rzeczywistość =====================
// Zniewolony — troll zawieszony na arkanicznych niciach Malgoroxa. Rusza się jak marionetka. Gdy padnie, nici pękają
// i troll jest wolny (specjalne.nic: nici rysowane w górę; w walce z Malgoroxem prowadzą do jego dłoni).
WROGOWIE.zniewolony = {
  nazwa: 'Zniewolony', typ: 'wrecz', postac: 'zniewolony', skala: 1,
  doswiadczenie: 28, zdrowie: 230, obrazenia: 19, szybkosc: 120, zasieg: 0, zamach: 0.6, odnowienie: 1.6,
  specjalne: { nic: true },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/korag/lancuch.ogg' }
};

// ===================== Kampania Krasnoludów 6: Puszcza Katurska — Hataxi (skradanka, nie walczą) =====================
// specjalne.straznik: wróg tylko pilnuje. straznikOpcje.typ: 'latarnia' (stożek światła), 'oko' (krąg oka duchów), 'duch' (lata, widzi wokół)
// Wartości można nadpisać przy każdym strażniku w pliku misji (straznicy: [{ wrog, x, zakres, zasieg, promien, ... }]).
WROGOWIE.hataxi_wartownik = {
  nazwa: 'Wartownik Hataxi', typ: 'wrecz', postac: 'hataxi_wartownik', skala: 1,
  doswiadczenie: 0, zdrowie: 999, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 1, odnowienie: 9,
  specjalne: { straznik: true, straznikOpcje: { typ: 'latarnia', szybkosc: 55, zasieg: 240, postoj: 2.2 } },
  dzwieki: {}
};
WROGOWIE.hataxi_szaman = {
  nazwa: 'Szaman Hataxi', typ: 'wrecz', postac: 'hataxi_szaman', skala: 1,
  doswiadczenie: 0, zdrowie: 999, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 1, odnowienie: 9,
  specjalne: { straznik: true, straznikOpcje: { typ: 'oko', co: 4.5, zapowiedz: 1.2, czas: 1.8, promien: 190 } },
  dzwieki: {}
};
WROGOWIE.hataxi_duch = {
  nazwa: 'Duch-strażnik', typ: 'wrecz', postac: 'hataxi_duch', skala: 1,
  doswiadczenie: 0, zdrowie: 999, obrazenia: 0, szybkosc: 0, zasieg: 0, zamach: 1, odnowienie: 9,
  specjalne: { straznik: true, straznikOpcje: { typ: 'duch', wys: 110, szybkosc: 70, promien: 90 } },
  dzwieki: {}
};

// ===================== Kampania Krasnoludów 7: Trzy plemiona =====================
// Żywy trup — poległy troll podniesiony voodoo Hataxi. specjalne.trup: po „śmierci” leży i po `wstaje` s wstaje z częścią zdrowia
// (zdrowie, najwyżej `razy` razy). Ginie na dobre, gdy płonie (ogień Harlana), jest zamrożony albo dostanie, gdy leży.
WROGOWIE.zywy_trup = {
  nazwa: 'Żywy trup', typ: 'wrecz', postac: 'zywy_trup', skala: 1,
  doswiadczenie: 22, zdrowie: 190, obrazenia: 17, szybkosc: 80, zasieg: 0, zamach: 0.6, odnowienie: 1.5,
  specjalne: { trup: { wstaje: 4, razy: 2, zdrowie: 0.5 } },
  dzwieki: { atak: 'assets/dzwieki/garros/ciecie.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};

// ===================== Kampania Krasnoludów 7: Mur Barny'ego =====================
// Szaman Hataxi w walce — trzyma się z tyłu i podnosi poległych (specjalne.wskrzesza: zasieg, czas rzucania, co ile sekund).
//  Krasnolud wstaje jako Martwy obrońca, troll jako Żywy trup. Trzeba go zabić pierwszego. Spalony albo zamrożony troll nie zostawia ciała.
WROGOWIE.hataxi_wskrzesiciel = {
  nazwa: 'Wskrzesiciel Hataxi', typ: 'dystans', postac: 'hataxi_szaman', skala: 1,
  doswiadczenie: 30, zdrowie: 170, obrazenia: 0, szybkosc: 105, zasieg: 0, zamach: 1, odnowienie: 99, dystans: 430,
  specjalne: { troll: { regen: 0.03, po: 1.8 }, wskrzesza: { zasieg: 520, czas: 2.2, co: 5 } },
  dzwieki: { trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};
// Martwy obrońca — krasnolud z Miedzianego Oręża podniesiony voodoo. Wolny, ciężki cios toporem. Jak Żywy trup: po „śmierci”
//  jeszcze raz wstaje, chyba że płonie, jest zamrożony albo dostanie, gdy leży.
WROGOWIE.trup_krasnoluda = {
  nazwa: 'Martwy obrońca', typ: 'wrecz', postac: 'trup_krasnoluda', skala: 1,
  doswiadczenie: 24, zdrowie: 210, obrazenia: 19, szybkosc: 75, zasieg: 0, zamach: 0.7, odnowienie: 1.6,
  specjalne: { trup: { wstaje: 4, razy: 2, zdrowie: 0.5 } },
  dzwieki: { atak: 'assets/dzwieki/balkar/mlot.ogg', trafiony: 'assets/dzwieki/garros/trafiony-2.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' }
};

// ===== Kampania Trolli, Rozdział 1: wymiar duchów (specjalne: dusza, przodek, cien, waz; duchS = sam wlatuje na arenę) — PORADNIK, sekcja 51 =====
// Zagubiona dusza — uczeń, któremu próba się nie udała. Rzuca się na bohatera, czepia się go, spowalnia i wysysa Dusze. Strząsa ją Wędrówka duszy.
WROGOWIE.zagubiona_dusza = {
  nazwa: 'Zagubiona dusza', typ: 'wrecz', postac: 'zagubiona_dusza', skala: 1,
  doswiadczenie: 13, zdrowie: 72, obrazenia: 7, szybkosc: 82, zasieg: 60, zamach: 0.4, odnowienie: 2.4,
  specjalne: { duchS: 1, dusza: { zasieg: 190, zamach: 0.55, predkosc: 430, trzyma: 5 } },
  dzwieki: { krzyk: 'assets/dzwieki/umezar/mgla.ogg', trafiony: 'assets/dzwieki/darkas/q-trafienie.ogg', smierc: 'assets/dzwieki/darkas/dusza.ogg' }
};
// Gniewny przodek — krąży wysoko, potem krzyczy w zaznaczony krąg na ziemi. Po krzyku opada zmęczony i wtedy najłatwiej go bić.
WROGOWIE.gniewny_przodek = {
  nazwa: 'Gniewny przodek', typ: 'wrecz', postac: 'hataxi_duch', skala: 1,
  doswiadczenie: 16, zdrowie: 105, obrazenia: 15, szybkosc: 120, zasieg: 60, zamach: 0.4, odnowienie: 2.2,
  specjalne: { duchS: 1, przodek: { zamach: 0.9, promien: 125, zmeczony: 1.8 } },
  dzwieki: { krzyk: 'assets/dzwieki/umezar/krzyk.ogg', trafiony: 'assets/dzwieki/darkas/q-trafienie.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' }
};
// Cień Darkasa — powtarza ruchy i ciosy gracza z opóźnieniem. Nie stój tam, gdzie przed chwilą biłeś.
WROGOWIE.cien_darkasa = {
  nazwa: 'Cień Darkasa', typ: 'wrecz', postac: 'cien_darkasa', skala: 1,
  doswiadczenie: 20, zdrowie: 140, obrazenia: 10, szybkosc: 240, zasieg: 125, zamach: 0.45, odnowienie: 2.2,
  specjalne: { duchS: 1, cien: { opoznienie: 1.15 } },
  dzwieki: { atak: 'assets/dzwieki/umezar/pazur.ogg', trafiony: 'assets/dzwieki/darkas/q-trafienie.ogg', smierc: 'assets/dzwieki/umezar/mgla.ogg' }
};
// Wąż przodków — leci falą przez arenę; ranić można tylko głowę, a tułów też parzy. Przed atakiem zwalnia i celuje.
WROGOWIE.waz_przodkow = {
  nazwa: 'Wąż przodków', typ: 'wrecz', postac: 'waz_przodkow', skala: 1, ciezki: true, wysokoscCiala: 74, szerokoscCiala: 66,
  doswiadczenie: 26, zdrowie: 210, obrazenia: 16, szybkosc: 215, zasieg: 60, zamach: 0.4, odnowienie: 4,
  specjalne: { duchS: 1, waz: { dlugosc: 10, zamach: 0.65, predkoscAtaku: 640 } },
  dzwieki: { syk: 'assets/dzwieki/umezar/syk.ogg', trafiony: 'assets/dzwieki/umezar/waz.ogg', smierc: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg' }
};
