// ============================================================
//  ORTHALIS — BOSSOWIE
//  Jeden blok = jeden boss. W pliku misji wpisujesz: boss: { id: 'garros', ... }
//
//  fazy: lista faz walki. "od" = od ilu procent zdrowia faza się zaczyna
//        (1 = od początku, 0.5 = od połowy). Na pasku życia pojawi się znacznik.
//        ataki: których ataków boss używa w tej fazie (z listy poniżej)
//        poswiata: kolor aury w tej fazie ('' = brak)
//        przyspieszenie: o ile szybciej działa boss (1 = normalnie)
//
//  GOTOWE ATAKI (klucze w "ataki"):
//    podejscie   – idzie w stronę bohatera
//    ciecie      – zamach i cios bronią z bliska
//    rzut        – rzuca bronią przez całą arenę, broń wraca jak bumerang
//    tornado     – wiruje i goni bohatera; trzeba uciec albo wskoczyć na platformę
//    szarza      – rozpędza się przez arenę
//    przywolanie – woła pomocników (pole "wrog" i "ile")
//    ogon        – zamach i szeroki cios ogonem (trafia z przodu i z tyłu, pole "zasieg")
//    bomby       – rzuca bomby łukiem; leżą chwilę (lont) i wybuchają
//    uderzenie   – uderzenie w ziemię, fale w obie strony (trzeba przeskoczyć, inaczej ogłuszają)
//  dzialo: działo na arenie — w fazie z podpalaDzialo: true boss ogłusza bohatera i podpala lont,
//          a działo strzela, gdy boss umiera (strzalPoLinii = po której linijce sceny końcowej)
//    skok        – przyczajenie i skok na bohatera; trafienie = ogłuszenie + seria szybkich ciosów (ciosy, obrazeniaSzalu)
//    fala        – pazur po ziemi: czerwona fala w przód (trzeba przeskoczyć)
//    cien        – znika w czarnej mgle i wyskakuje za plecami bohatera
//    korzenie    – po kolei wyrastają kolce pod bohaterem (ile, co, dodatkoweWFazie2)
//    duchy       – widmowe wilki przebiegają przez arenę (trzeba przeskoczyć)
//    uscisk      – korzenie łapią bohatera i wysysają życie (leczenie = ile razy obrażeń boss odzyskuje)
//    mgla        – trujące plamy na ziemi (czas, promien, obrazenia co pół sekundy)
//  leczenieZaPomocnika: boss leczy się (część życia na sekundę za każdego żywego przywołańca)
//  klatka: klatka z więźniem na arenie (okrzyki w trakcie walki, otwiera się po linijce otworzPoLinii sceny końcowej)
//  zostajeCialo: true = ciało bossa zostaje po walce
//  faza → tint: kolor zabarwienia ekranu w tej fazie
//  aura: kolor ciemnej aury wokół bossa ('' = brak);  szerokoscCiala: szerokość ciała do trafień
//  Każdy atak ma swoje obrazenia i dzwiek. Nowy rodzaj ataku dopisuje Claude.
// ============================================================

const BOSSOWIE = {};

BOSSOWIE.garros = {
  nazwa: 'Garros',
  tytul: 'Pan Czerwonej Przełęczy',
  postac: 'garros_klatki',  // 'garros' = stara wersja z części (skala 0.39)
  skala: 0.73,
  zdrowie: 800,
  doswiadczenie: 150,     // PD za pokonanie
  szybkosc: 140,
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'],
             smierc: 'assets/dzwieki/garros/smierc.ogg' },   // ryk = start walki i zmiana fazy
  fazy: [
    { od: 1.0, nazwa: '',            ataki: ['ciecie', 'podejscie', 'rzut'],            poswiata: '',        przyspieszenie: 1 },
    { od: 0.5, nazwa: 'Krwawy szał', ataki: ['ciecie', 'podejscie', 'rzut', 'tornado'], poswiata: '#ff2a1e', przyspieszenie: 1.3 }
  ],
  ataki: {
    podejscie:   { },
    ciecie:      { obrazenia: 25, zasieg: 180, zamach: 0.5, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    rzut:        { obrazenia: 40, predkosc: 700, zamach: 0.6, dzwiek: 'assets/dzwieki/garros/rzut.ogg', dzwiekPowrotu: 'assets/dzwieki/garros/powrot.ogg' },
    tornado:     { obrazenia: 50, czas: 3.0, promien: 135, ostrzezenie: 0.9, dzwiek: 'assets/dzwieki/garros/tornado.ogg' },
    szarza:      { obrazenia: 30, predkosc: 760, zamach: 0.7, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    przywolanie: { wrog: 'bandit', ile: 2, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg' }
  }
};

// Nadu — boss misji „W pogoni za Balkarem”
BOSSOWIE.nadu = {
  nazwa: 'Nadu',
  tytul: 'Postrach Mroźnych Turni',
  postac: 'nadu',
  skala: 0.82,
  szerokoscCiala: 150,
  zdrowie: 900,
  doswiadczenie: 300,
  szybkosc: 200,
  aura: '#0a0406',                 // czarna, zła aura
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'szarza', 'ogon', 'podejscie'] },
    { od: 0.5, nazwa: 'Zew watahy', ataki: ['ciecie', 'szarza', 'ogon', 'przywolanie'], poswiata: '#b0101a', przyspieszenie: 1.25 }
  ],
  ataki: {
    ciecie:      { obrazenia: 30, zasieg: 170, zamach: 0.45, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },   // ugryzienie
    szarza:      { obrazenia: 50, predkosc: 820, zamach: 0.6, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    ogon:        { obrazenia: 50, zasieg: 210, zamach: 0.55, dzwiek: 'assets/dzwieki/nadu/ogon.ogg' },
    przywolanie: { wrog: 'alfa', ile: 1, dzwiek: 'assets/dzwieki/nadu/ryk.ogg' }
  }
};

// Balkar — boss misji „Ogień nad Valdorem”, finał Prologu
BOSSOWIE.balkar = {
  nazwa: 'Balkar',
  tytul: 'Mistrz Prochu',
  postac: 'balkar',
  skala: 0.90,
  szerokoscCiala: 80,
  zdrowie: 1000,
  doswiadczenie: 500,
  szybkosc: 150,
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' },
  dzialo: { skala: 0.42, odKrawedzi: 150, lontX: 79, lontY: 132, wylotX: 96, wylotY: 133, stoiX: 25,
            strzalPoLinii: 1, upadaPoLinii: 3, dzwiek: 'assets/dzwieki/balkar/dzialo.ogg' },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'bomby', 'szarza', 'uderzenie', 'podejscie'] },
    { od: 0.5, nazwa: 'Lont się pali', ataki: ['ciecie', 'bomby', 'szarza', 'uderzenie', 'przywolanie'], poswiata: '#ff6a1a', przyspieszenie: 1.2, podpalaDzialo: true }
  ],
  ataki: {
    ciecie:      { obrazenia: 35, zasieg: 150, zamach: 0.55, dzwiek: 'assets/dzwieki/balkar/mlot.ogg' },
    bomby:       { obrazenia: 50, ile: 1, dodatkoweWFazie2: 1, rozrzut: 130, lont: 0.9, promien: 85, zamach: 0.6,
                   dzwiek: 'assets/dzwieki/balkar/rzut.ogg', dzwiekWybuchu: 'assets/dzwieki/balkar/wybuch.ogg' },
    szarza:      { obrazenia: 50, predkosc: 700, zamach: 0.7, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    uderzenie:   { obrazenia: 25, ogluszenie: 1.0, predkoscFali: 520, zamach: 0.8, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    przywolanie: { wrog: 'prochownik', ile: 1, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg' },
    lont:        { obrazenia: 10, ogluszenie: 3.0, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg', dzwiekLontu: 'assets/dzwieki/balkar/lont.ogg' }
  }
};

// Vlad „Krwawy Kieł” — boss rozdziału 2 (Wycie na szlaku)
BOSSOWIE.vlad = {
  nazwa: 'Vlad',
  tytul: 'Krwawy Kieł',
  postac: 'vlad',
  skala: 0.9,
  szerokoscCiala: 90,
  zdrowie: 1200,
  doswiadczenie: 700,
  szybkosc: 190,
  zostajeCialo: true,
  leczenieZaPomocnika: 0.006,        // w fazie 2: 0,6% życia na sekundę za każdego żywego wilkołaka z wycia
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  klatka: {
    odKrawedzi: 95, skala: 0.24, wiezien: 'nieznajomy', imie: 'Nieznajomy', podest: 18,
    otworzPoLinii: 2, wyjscie: 120,
    coIle: 14, pierwszyOkrzyk: 7,
    okrzyki: ['Pomóż mi! Wyciągnij mnie stąd!', 'Uważaj, kiedy się przyczai — skacze!', 'Nie stój w miejscu, on poluje!', 'Klucz... nie, kłódkę trzeba wyłamać!']
  },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'skok', 'fala', 'podejscie'] },
    { od: 0.5, nazwa: 'Krwawa Pełnia', ataki: ['ciecie', 'skok', 'cien', 'przywolanie', 'fala'], poswiata: '#c0101a', przyspieszenie: 1.25, tint: 'rgba(140,0,10,.13)' }
  ],
  ataki: {
    ciecie:      { obrazenia: 40, zasieg: 175, zamach: 0.45, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    skok:        { obrazenia: 20, ogluszenie: 1.6, ciosy: 3, obrazeniaSzalu: 10, zamach: 0.75, lot: 0.55, zasieg: 95, podwojnyWFazie2: 0.5,
                   dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekSzalu: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    fala:        { obrazenia: 25, predkosc: 600, zamach: 0.55, dzwiek: 'assets/dzwieki/nadu/ogon.ogg' },
    cien:        { obrazenia: 25, ukrycie: 0.80, zamach: 0.32, zasieg: 160, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    przywolanie: { wrog: 'wilkolak', ile: 2, dzwiek: 'assets/dzwieki/wilk/wycie.ogg' }
  }
};

// Morgrim, Szaman Czarnoboru — boss rozdziału 3
BOSSOWIE.morgrim = {
  nazwa: 'Morgrim',
  tytul: 'Szaman Czarnoboru',
  postac: 'morgrim',
  skala: 1.0,
  szerokoscCiala: 80,
  zdrowie: 1500,
  doswiadczenie: 700,
  szybkosc: 150,
  zostajeCialo: true,
  aura: '#0c1a08',
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'korzenie', 'duchy', 'podejscie'] },
    { od: 0.5, nazwa: 'Gniew Czarnoboru', ataki: ['ciecie', 'korzenie', 'uscisk', 'mgla', 'duchy'], poswiata: '#4aff3a', przyspieszenie: 1.2, tint: 'rgba(30,90,10,.12)' }
  ],
  ataki: {
    ciecie:   { obrazenia: 28, zasieg: 170, zamach: 0.5, dzwiek: 'assets/dzwieki/balkar/mlot.ogg' },
    korzenie: { obrazenia: 20, ile: 3, co: 0.45, dodatkoweWFazie2: 2, coWFazie2: 0.32, ostrzezenie: 0.6, zamach: 0.6, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    duchy:    { obrazenia: 20, ile: 2, predkosc: 620, zamach: 0.8, dzwiek: 'assets/dzwieki/wilk/wycie.ogg' },
    uscisk:   { obrazenia: 8, ticki: 4, czas: 1.8, leczenie: 3, zasieg: 60, ostrzezenie: 0.55, zamach: 0.5, dzwiek: '' },
    mgla:     { obrazenia: 6, ile: 3, odstep: 140, promien: 70, czas: 5, zamach: 0.7, dzwiek: 'assets/dzwieki/nadu/ogon.ogg' }
  }
};

// ============================================================
//  Rozdział 4: Próba Wortesa — bestie ukryte w bohaterach.
//  W misji walczysz z bestią swojego bohatera; z towarzyszem wychodzą obie naraz (boss.wgBohatera w pliku misji).
// ============================================================

// Bestia Redana — wilkołacze odbicie Redana: pazury, tarcza, szarża, wir i skok
BOSSOWIE.bestia_redana = {
  nazwa: 'Bestia Redana',
  tytul: 'Odbicie z Wymiaru Natury',
  postac: 'bestia_redana',
  skala: 1.25,
  szerokoscCiala: 85,
  zdrowie: 1400,
  doswiadczenie: 650,
  szybkosc: 175,
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'tarcza', 'szarza', 'podejscie'] },
    { od: 0.5, nazwa: 'Furia Bestii', ataki: ['ciecie', 'tarcza', 'szarza', 'tornado', 'skok'], poswiata: '#c0101a', przyspieszenie: 1.25, tint: 'rgba(140,0,10,.12)' }
  ],
  ataki: {
    ciecie:  { obrazenia: 36, zasieg: 175, zamach: 0.45, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    tarcza:  { obrazenia: 22, ogluszenie: 1.0, zamach: 0.45, doskok: 520, zasieg: 130, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    szarza:  { obrazenia: 34, zamach: 0.7, predkosc: 780, dzwiek: 'assets/dzwieki/nadu/ryk.ogg' },
    tornado: { obrazenia: 20, ostrzezenie: 0.8, czas: 2.2, promien: 135, dzwiek: 'assets/dzwieki/nadu/ogon.ogg' },
    skok:    { obrazenia: 28, ogluszenie: 0.8, ciosy: 2, obrazeniaSzalu: 8, zamach: 0.7, lot: 0.55, zasieg: 95,
               dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekSzalu: 'assets/dzwieki/nadu/ugryzienie.ogg' }
  }
};

// Bestia Matroxa — wilkołacze odbicie Matroxa: szybkie pazury, rzut pazurami, krok w cień, skok
BOSSOWIE.bestia_matroxa = {
  nazwa: 'Bestia Matroxa',
  tytul: 'Odbicie z Wymiaru Natury',
  postac: 'bestia_matroxa',
  skala: 1.05,
  szerokoscCiala: 75,
  zdrowie: 1150,
  doswiadczenie: 650,
  szybkosc: 230,
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  fazy: [
    { od: 1.0, ataki: ['ciecie', 'pazury', 'cien', 'podejscie'] },
    { od: 0.5, nazwa: 'Głód Cienia', ataki: ['ciecie', 'pazury', 'cien', 'skok'], poswiata: '#1a6a40', przyspieszenie: 1.3, tint: 'rgba(0,40,20,.14)' }
  ],
  ataki: {
    ciecie: { obrazenia: 30, zasieg: 165, zamach: 0.32, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    pazury: { obrazenia: 16, ile: 3, predkosc: 640, zamach: 0.45, dzwiek: 'assets/dzwieki/balkar/rzut.ogg' },
    cien:   { obrazenia: 28, ukrycie: 0.7, zamach: 0.3, zasieg: 160, dzwiek: 'assets/dzwieki/nadu/ugryzienie.ogg' },
    skok:   { obrazenia: 24, ogluszenie: 0.6, ciosy: 3, obrazeniaSzalu: 7, zamach: 0.55, lot: 0.45, zasieg: 95,
              dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekSzalu: 'assets/dzwieki/nadu/ugryzienie.ogg' }
  }
};

// Prorok Dzieci Ziemi — krasnoludzki fanatyk Matki Ziemi (Rozdział 5). Trzy fazy:
//  I  Kaznodzieja      — wznosi dwa bursztynowe kryształy (dopóki stoją, prawie nie odnosi obrażeń), przywołuje kultystów
//  II Gniew Ziemi      — ze stropu spadają stalaktyty (cień ostrzega), kamienne kolce, przywołuje żywiołaka
//  III Kamienny Pancerz — przemiana (animacja 'przemiana'), tupnięcia z falą, gęstsze stalaktyty; jest wolniejszy,
//                        a po każdym tupnięciu odpoczywa (odpoczynek) i przyjmuje więcej obrażeń (bonusObrazen)
BOSSOWIE.prorok = {
  nazwa: 'Prorok',
  tytul: 'Głos Matki Ziemi',
  postac: 'prorok',
  skala: 1.1,
  szerokoscCiala: 70,
  zdrowie: 1800,
  doswiadczenie: 800,
  szybkosc: 120,
  aura: '#e0a040',
  krysztaly: { redukcja: 0.85 },
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: 'assets/dzwieki/garros/trafiony-1.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Kaznodzieja', ataki: ['krysztaly', 'ciecie', 'promien', 'przywolanie', 'podejscie'] },
    { od: 0.66, nazwa: 'Gniew Ziemi', ataki: ['stalaktyty', 'korzenie', 'ciecie', 'promien', 'przywolanie'], poswiata: '#e0a040', przyspieszenie: 1.1 },
    { od: 0.33, nazwa: 'Kamienny Pancerz', animacja: 'przemiana', czasAnimacji: 1.8,
      klatki: { stoi: 'stoi_k', chod: 'stoi_k', ciecie: 'uderzenie', trafiony: 'stoi_k', czar: 'stoi_k', strop: 'uderzenie' },
      ataki: ['uderzenie', 'stalaktyty', 'ciecie'], poswiata: '#c08030', przyspieszenie: 0.85, tint: 'rgba(90,60,10,.12)' }
  ],
  ataki: {
    krysztaly:   { ile: 2, odleglosc: 200, zamach: 0.9, odnowienie: 11, wrog: 'krysztal', dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    ciecie:      { obrazenia: 30, zasieg: 150, zamach: 0.5, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    korzenie:    { kamien: true, obrazenia: 22, ile: 4, co: 0.4, ostrzezenie: 0.7, zamach: 0.6, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    promien:     { obrazenia: 28, zamach: 1.0, czas: 0.6, wysokosc: 40, dzwiek: 'assets/dzwieki/balkar/dzialo.ogg' },
    przywolanie: { wrog: 'kultysta', ile: 2, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg' },
    stalaktyty:  { ile: 5, co: 0.22, ostrzezenie: 0.9, obrazenia: 20, promien: 42, zamach: 0.7, dodatkoweWFazie3: 3, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    uderzenie:   { obrazenia: 26, zamach: 0.9, predkoscFali: 480, ogluszenie: 1.0, odpoczynek: 1.6, bonusObrazen: 1.5, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' }
  }
};

// ===================== Rozdział 7: Wymiar Żywiołów =====================
// Awatar Ziemi — jedna faza, wiele mechanik. Okryty skałą (pancerzSkaly = ile obrażeń pochłania).
// Wznosi filary; jego taran rozbija filar i wtedy stoi ogłuszony — tylko wtedy dostaje pełne obrażenia.
// Rzuca głazy, które toczą się po arenie, i tupie, posyłając fale.
BOSSOWIE.awatar_ziemi = {
  nazwa: 'Awatar Ziemi',
  tytul: 'Próba Matki Ziemi',
  postac: 'awatar_ziemi',
  skala: 1,
  szerokoscCiala: 110,
  zdrowie: 2600,
  doswiadczenie: 850,
  szybkosc: 85,
  aura: '#e0a040',
  pancerzSkaly: 0.75,
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' },
  fazy: [
    { od: 1.0, ataki: ['filary', 'taran', 'glaz', 'uderzenie', 'podejscie'] }
  ],
  ataki: {
    filary:    { zamach: 0.9, maks: 3, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    taran:     { zamach: 0.9, predkosc: 580, obrazenia: 40, ogluszenie: 3.2, czas: 2.2, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekFilar: 'assets/dzwieki/balkar/wybuch.ogg' },
    glaz:      { zamach: 0.9, predkosc: 360, obrazenia: 30, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    uderzenie: { obrazenia: 30, zamach: 0.9, predkoscFali: 480, ogluszenie: 0.8, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' }
  }
};

// Awatar Wody — dwie fazy:
//  I  Przypływ — woda zalewa połowę areny, odbicia (trzy kopie, tylko prawdziwy lśni), bańki, cięcie
//  II Wir      — staje się wirem, wciąga bohatera i ostrzeliwuje bańkami; po wirze słabnie (odpoczynek = okno na kontrę)
BOSSOWIE.awatar_wody = {
  nazwa: 'Awatar Wody',
  tytul: 'Próba Pana Wody',
  postac: 'awatar_wody',
  skala: 1.1,
  szerokoscCiala: 80,
  zdrowie: 2600,
  doswiadczenie: 850,
  szybkosc: 140,
  aura: '#7fe0ff',
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/nadu/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Przypływ', ataki: ['ciecie', 'przyplyw', 'odbicia', 'banki', 'podejscie'] },
    { od: 0.5, nazwa: 'Wir', animacja: 'przemiana', czasAnimacji: 1.2,
      klatki: { stoi: 'wir', chod: 'wir', trafiony: 'wir', banki: 'wir', zamach: 'wir', ciecie: 'wir', rozdziela: 'wir' },
      ataki: ['wir', 'banki', 'przyplyw'], poswiata: '#7fe0ff', przyspieszenie: 1.1 }
  ],
  ataki: {
    ciecie:   { obrazenia: 34, zasieg: 170, zamach: 0.5, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    przyplyw: { zamach: 0.8, ostrzezenie: 1.6, czas: 4.5, obrazenia: 13, co: 0.6, spowolnienie: 0.55 },
    odbicia:  { zamach: 0.9, wrog: 'odbicie_wody' },
    banki:    { ile: 5, co: 0.25, obrazenia: 16 },
    wir:      { czas: 4, sila: 180, banki: 0.8, obrazenia: 18, obrazeniaBanki: 14, odpoczynek: 2.5, bonusObrazen: 1.5 }
  }
};

// Awatar Ognia — trzy fazy:
//  I   Żar     — słupy ognia ze świecących szczelin, kule ognia łukiem (zostawiają płomienie), cięcie
//  II  Lawa    — część areny zalewa lawa (parzy i spowalnia), bezpiecznego miejsca ubywa
//  III Feniks  — lata poza zasięgiem miecza i pikuje (czerwony krąg); po uderzeniu siedzi na ziemi = okno na kontrę.
//      Gdy życie spadnie do zera, zamienia się w JAJO Z POPIOŁU (pole jajo): rozbij je w czasie, inaczej odrodzi się.
//  fazy[].lot = na jakiej wysokości lata w danej fazie
BOSSOWIE.awatar_ognia = {
  nazwa: 'Awatar Ognia',
  tytul: 'Próba Bogini Ognia',
  postac: 'awatar_ognia',
  skala: 1,
  szerokoscCiala: 90,
  zdrowie: 2900,
  doswiadczenie: 900,
  szybkosc: 100,
  aura: '#ff7a30',
  jajo: { odFazy: 3, zdrowie: 0.1, czas: 6, odrodzenie: 0.25 },
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Żar', ataki: ['ciecie', 'slupy', 'kule', 'podejscie'] },
    { od: 0.66, nazwa: 'Lawa', animacja: 'uderzenie', czasAnimacji: 1.2, ataki: ['ciecie', 'lawa', 'slupy', 'kule'], poswiata: '#ff6a20', przyspieszenie: 1.05 },
    { od: 0.33, nazwa: 'Feniks', animacja: 'przemiana', czasAnimacji: 1.4, lot: 200, poswiata: '#ffb030', przyspieszenie: 1.1,
      klatki: { stoi: 'feniks', chod: 'feniks', trafiony: 'feniks', zamach: 'feniks', ciecie: 'feniks', kule: 'feniks', slupy: 'feniks' },
      ataki: ['pikowanie', 'kule', 'slupy'] }
  ],
  ataki: {
    ciecie:    { obrazenia: 36, zasieg: 180, zamach: 0.5, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    slupy:     { zamach: 0.8, ile: 4, co: 0.2, odstep: 150, ostrzezenie: 0.9, czas: 0.7, obrazenia: 32, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    kule:      { zamach: 0.6, ile: 3, dodatkoweWFazie3: 1, rozrzut: 140, promien: 70, obrazenia: 26, ogien: { czas: 3, obrazenia: 8 }, dzwiek: 'assets/dzwieki/balkar/rzut.ogg', dzwiekWybuchu: 'assets/dzwieki/balkar/wybuch.ogg' },
    lawa:      { zamach: 0.9, maks: 2, szerokosc: 190, ostrzezenie: 1.2, czas: 10, obrazenia: 12, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    pikowanie: { zamach: 0.9, lot: 0.4, promien: 120, obrazenia: 38, odpoczynek: 2.2, ogien: { czas: 2.5, obrazenia: 8 }, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekUderzenia: 'assets/dzwieki/balkar/wybuch.ogg' }
  }
};

// Awatar Wiatru — dwie fazy:
//  I  Wichura    — wiatr spycha bohatera i co chwilę zmienia kierunek (strzałki), trąby powietrzne wędrują po arenie,
//                  znika w podmuchu i wyłania się za plecami (cien), pchnięcie włócznią
//  II Oko burzy  — staje na środku, ściany burzy zaciskają się z obu stron (rani każdego poza okiem), pioruny;
//                  po oku burzy słabnie (odpoczynek = okno na kontrę)
BOSSOWIE.awatar_wiatru = {
  nazwa: 'Awatar Wiatru',
  tytul: 'Próba Władcy Wichrów',
  postac: 'awatar_wiatru',
  skala: 1,
  szerokoscCiala: 80,
  zdrowie: 2900,
  doswiadczenie: 900,
  szybkosc: 150,
  aura: '#cfe6ff',
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/garros/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Wichura', ataki: ['ciecie', 'wiatr', 'tornada', 'cien', 'podejscie'] },
    { od: 0.45, nazwa: 'Oko burzy', animacja: 'oko', czasAnimacji: 1.2, ataki: ['burza', 'pioruny', 'tornada', 'cien', 'ciecie'], poswiata: '#bcd8ff', przyspieszenie: 1.1 }
  ],
  ataki: {
    ciecie:  { obrazenia: 34, zasieg: 230, zamach: 0.55, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    wiatr:   { zamach: 0.7, czas: 7, co: 2.4, sila: 175, dzwiek: 'assets/dzwieki/garros/tornado.ogg' },
    tornada: { zamach: 0.8, ile: 2, predkosc: 150, czas: 8, obrazenia: 22, dzwiek: 'assets/dzwieki/garros/tornado.ogg' },
    cien:    { ukrycie: 0.5, zamach: 0.35, zasieg: 190, obrazenia: 30, kolor: '#eef6ff', kolor2: '#9fb8d8', dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    pioruny: { zamach: 0.7, ile: 5, co: 0.4, ostrzezenie: 0.85, obrazenia: 24, promien: 48 },
    burza:   { zbiega: 3.5, trzyma: 3, cofa: 1.2, szczelina: 170, obrazenia: 12, piorunCo: 1.2, obrazeniaPioruna: 24, odpoczynek: 2.5, dzwiek: 'assets/dzwieki/garros/tornado.ogg' }
  }
};

// Wiązacz — arkaniczny mag, pan stoczni w Brennie. Walka w dwóch fazach:
//  I  Pęta     — Wiązacz stoi w arkanicznej barierze, którą trzymają runiczne kotwice (pole kotwice). Spętany Kolos wody
//               (pole kolos) atakuje falą (przeskocz) i strumieniem (spycha). Każda rozbita kotwica zrywa jeden łańcuch.
//               Gdy padną wszystkie, Kolos się uwalnia, uderza w Wiązacza (zdrowie spada do zdrowiePo) i odchodzi.
//  II Gniew Wiązacza — bez bariery: salwy, runiczne pułapki, odskoki i arkaniczna klatka (rozbij ją ciosami, zanim wystrzeli).
BOSSOWIE.wiazacz = {
  nazwa: 'Wiązacz',
  tytul: 'Pan stoczni w Brennie',
  postac: 'wiazacz',
  skala: 1.1,
  szerokoscCiala: 60,
  zdrowie: 3000,
  doswiadczenie: 950,
  szybkosc: 110,
  aura: '#b67cff',
  dzwieki: { ryk: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' },
  zostajeCialo: true,
  kotwice: { wrog: 'kotwica', pozycje: [0.14, 0.36, 0.58] },
  kolos: { odKrawedzi: 70, skala: 1,
           fala: { pierwsza: 4, co: 6, predkosc: 440, obrazenia: 30, ogluszenie: 0.6 },
           strumien: { pierwszy: 8, co: 10, czas: 2.4, sila: 380, obrazenia: 9, zasieg: 700 } },
  fazy: [
    { od: 1.0, nazwa: 'Pęta', ataki: ['salwa', 'runa', 'odskok'] },
    { od: 0.7, nazwa: 'Gniew Wiązacza', animacja: 'zatacza', czasAnimacji: 1.0, ataki: ['salwa', 'runa', 'klatka', 'odskok'], poswiata: '#c89bff', przyspieszenie: 1.25 }
  ],
  ataki: {
    salwa:      { zamach: 0.5, ile: 4, co: 0.15, predkosc: 580, obrazenia: 26 },
    runa:       { zamach: 0.5, ile: 3, odstep: 120, ostrzezenie: 0.9, obrazenia: 30, promien: 52, zwiazanie: 0.9 },
    odskok:     { dystans: 420 },
    klatka:     { zamach: 0.5, wytrzymalosc: 4, ladowanie: 2.2, obrazenia: 48, odpoczynek: 2.2 },
    uwolnienie: { zdrowiePo: 0.68, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' }
  }
};

// ===== Rozdział 10: Generał Koraga — obrońca mostu zamkowego w Valdorze =====
//  I faza (Sztandar): wbija sztandar i stoi przy nim. Dopóki sztandar stoi, Generał i wrogowie obok dostają mniej obrażeń,
//   a róg wzywa posiłki. Zetnij sztandar (Sztandar Koraga w wrogowie.js) — Generał musi go wyrwać i jest wtedy odsłonięty.
//  II faza (Drzewiec): sztandar pęka, Generał walczy złamanym drzewcem jak lancą: szarże, pchnięcia i wbicie grotu (fale do przeskoczenia).
//  Gdy padnie, dmie w róg ostatni raz — zaczyna się obrona "Bez odwrotu" (boss.potem w pliku misji).
BOSSOWIE.general = {
  nazwa: 'Generał Koraga',
  tytul: 'Obrońca mostu zamkowego',
  postac: 'general',
  skala: 1,
  szerokoscCiala: 60,
  zdrowie: 3600,
  doswiadczenie: 1100,
  szybkosc: 120,
  aura: '',
  dzwieki: { ryk: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-1.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' },
  zostajeCialo: true,
  sztandar: { wrog: 'sztandar', przesuniecie: 40, ponownie: 9 },   // ponownie: po ilu sekundach od ścięcia Generał wbija nowy sztandar
  fazy: [
    { od: 1.0, nazwa: 'Sztandar', ataki: ['wbij', 'rogG', 'cios', 'podejscie'] },
    { od: 0.5, nazwa: 'Drzewiec', animacja: 'lamie', czasAnimacji: 1.1, ataki: ['szarza', 'pazury', 'uderzenie', 'podejscie'], poswiata: '#b67cff', przyspieszenie: 1.15,
      klatki: { stoi: 'drzewiec', chod: 'drzewiecChod', trafiony: 'drzewiec' } }
  ],
  ataki: {
    wbij:      { zamach: 0.7 },
    rogG:      { zamach: 0.6, ile: 2, limit: 3, wrogowie: ['sieciarz', 'dobosz', 'psiarz', 'pieczetnik'], dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    cios:      { zamach: 0.5, obrazenia: 34, zasieg: 150 },
    czuwa:     { czas: 1.4 },
    wyrywa:    { czas: 2.2, bonusObrazen: 1.6 },
    szarza:    { zamach: 0.7, predkosc: 820, obrazenia: 36 },
    pazury:    { zamach: 0.45, ile: 1, predkosc: 760, obrazenia: 30, kolor: '#c89bff', rozrzut: 0 },
    uderzenie: { zamach: 0.9, predkoscFali: 520, obrazenia: 26, ogluszenie: 1.0, odpoczynek: 1.6, bonusObrazen: 1.5 }
  }
};

// ===================== Rozdział 11: Korag =====================
// Walka w dwóch etapach misji. Sala tronowa (korag): faza I gra Redan, faza II Matrox (pole bohater + dialogZmiany
//  w fazie = zmiana bohatera w trakcie walki; po zmianie śmierć wraca do początku tej fazy). Na koniec Korag ucieka (ucieka: true).
// Najwyższa sala (korag_szczyt): gra Nadina. Korag wiąże żywiołaki wody (wiaz: ile), które go osłaniają (tarczaZywiolakow),
//  rozdziera zasłonę (szczeliny), a arena się zwęża (zwezenie: o ile z każdej strony).
// Nowe ataki: odwet (runa odwetu — odbija ciosy), iluzje, lancuchy (gorne = trzeba zostać na ziemi), szczeliny, wiazanie.
// klatki11: true = klatki i wybór ataków Koraga z silnika (rozdział 11); przerwa = odpoczynek między atakami (domyślnie 0.75 s)
BOSSOWIE.korag = {
  nazwa: 'Korag', tytul: 'Pan okupowanego Valdoru', postac: 'korag_boj', skala: 1, szerokoscCiala: 64,
  zdrowie: 4000, doswiadczenie: 900, szybkosc: 125, aura: '', klatki11: true, ucieka: true, przerwa: 0.4,
  dzwieki: { ryk: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Rzeźnik z Turni', ataki: ['ciecie', 'uderzenie', 'szarza', 'odwet', 'podejscie'] },
    { od: 0.5, nazwa: 'Cień arkanów', bohater: 'matrox', poswiata: '#b67cff', przyspieszenie: 1.1, ataki: ['ciecie', 'szarza', 'iluzje', 'lancuchy', 'odwet', 'podejscie'],
      dialogZmiany: [
        ['Korag', 'Na kolana, rycerzu. Twój kapitan też klęczał, zanim zginął.'],
        ['Redan', 'Nie... jeszcze... nie...'],
        ['Matrox', 'Redan, odsuń się! Teraz moja kolej.'],
        ['Korag', 'Kruk z Kazoranu. Lubisz cienie? To pokażę ci, co w nich mieszka.'],
        ['Matrox', 'Iluzje i łańcuchy... Prawdziwy rzuca cień. Kopie nie.']
      ] }
  ],
  ataki: {
    ciecie:    { zamach: 0.55, obrazenia: 34, zasieg: 200 },
    uderzenie: { zamach: 0.85, predkoscFali: 500, obrazenia: 26, ogluszenie: 1.0, odpoczynek: 1.2, bonusObrazen: 1.4 },
    szarza:    { zamach: 0.7, predkosc: 800, obrazenia: 34 },
    odwet:     { dzwiek: 'assets/dzwieki/korag/runa.ogg', zamach: 0.6, czas: 2.6, odbicie: 0.8, maks: 40, odnowienie: 10 },
    iluzje:    { dzwiek: 'assets/dzwieki/korag/iluzje.ogg', zamach: 0.8, czas: 6, odnowienie: 11, obrazenia: 18, predkosc: 520, wrog: 'iluzja' },
    lancuchy:  { dzwiek: 'assets/dzwieki/korag/lancuch.ogg', zamach: 0.7, ile: 3, predkosc: 430, odstep: 1.2, obrazenia: 22 }
  }
};
BOSSOWIE.korag_szczyt = {
  nazwa: 'Korag', tytul: 'Ten, który rozdziera zasłonę', postac: 'korag_boj', skala: 1, szerokoscCiala: 64,
  zdrowie: 2600, doswiadczenie: 1300, szybkosc: 130, aura: '', klatki11: true, zostajeCialo: true, tarczaZywiolakow: 0.85, przerwa: 0.4,
  dzwieki: { ryk: 'assets/dzwieki/balkar/uderzenie.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Spętane żywiołaki', wiaz: 2, ataki: ['ciecie', 'uderzenie', 'szczeliny', 'podejscie'] },
    { od: 0.66, nazwa: 'Rozdarta zasłona', wiaz: 2, zwezenie: 110, poswiata: '#b67cff', przyspieszenie: 1.1, ataki: ['ciecie', 'szarza', 'szczeliny', 'odwet', 'podejscie'] },
    { od: 0.33, nazwa: 'Ostatni szew', wiaz: 3, zwezenie: 190, poswiata: '#d08cff', przyspieszenie: 1.2, ataki: ['ciecie', 'uderzenie', 'szarza', 'szczeliny', 'odwet', 'lancuchy', 'podejscie'] }
  ],
  ataki: {
    ciecie:    { zamach: 0.55, obrazenia: 32, zasieg: 200 },
    uderzenie: { zamach: 0.85, predkoscFali: 500, obrazenia: 24, ogluszenie: 1.0, odpoczynek: 1.2, bonusObrazen: 1.4 },
    szarza:    { zamach: 0.7, predkosc: 800, obrazenia: 32 },
    odwet:     { dzwiek: 'assets/dzwieki/korag/runa.ogg', zamach: 0.6, czas: 2.4, odbicie: 0.8, maks: 36, odnowienie: 11 },
    lancuchy:  { dzwiek: 'assets/dzwieki/korag/lancuch.ogg', zamach: 0.7, ile: 2, predkosc: 400, odstep: 1.3, obrazenia: 20, gorne: false },
    szczeliny: { dzwiek: 'assets/dzwieki/korag/szczelina.ogg', zamach: 0.8, ile: 3, ostrzezenie: 1.1, czas: 6, co: 2, obrazenia: 26 },
    wiazanie:  { dzwiek: 'assets/dzwieki/korag/wiazanie.ogg', zamach: 0.9, wrog: 'skuty' }
  }
};


// ===== Rozdział 12: Korag Nasycony (Kraina Arkaniczna) =====
// Zakapturzony mag wlewa w Koraga pięć żywiołów. Pięć faz, każda to inny żywioł (ataki z awatarów z Rozdziałów 7–8):
//  Ziemia (filary + taran: Korag wbity w filar jest ogłuszony), Woda (przypływ — na półkach jesteś bezpieczny),
//  Ogień, Wiatr (lot: Korag lewituje; zejscie = opada na ziemię i można go bić), Arkana (wszystko naraz).
// Nowe ataki: kula12 (kula pięciu żywiołów — fala po całej ziemi, bezpiecznie tylko na półce),
//             zejscie (w fazie lotu Korag opada na czas 'czas' sekund).
// klatki12: true = klatki Koraga Nasyconego i wybór ataków z silnika (rozdział 12). Półki: platformy w pliku misji (wyglad 'arkana').
BOSSOWIE.korag_moc = {
  nazwa: 'Korag Nasycony', tytul: 'Naczynie pięciu żywiołów', postac: 'korag_moc', skala: 1, szerokoscCiala: 64,
  zdrowie: 15000, doswiadczenie: 2200, szybkosc: 135, aura: '', klatki11: true, klatki12: true, zostajeCialo: true, przerwa: 0.3,
  dzwieki: { ryk: 'assets/dzwieki/korag/zywioly.ogg', trafiony: 'assets/dzwieki/wrogowie/trafiony-2.ogg', smierc: 'assets/dzwieki/wrogowie/smierc.ogg' },
  fazy: [
    { od: 1.0,  nazwa: 'Ziemia', poswiata: '#c9a26a', ataki: ['ciecie', 'filary', 'taran', 'glaz', 'stalaktyty', 'podejscie'] },
    { od: 0.8,  nazwa: 'Woda', poswiata: '#7fd4ff', ataki: ['ciecie', 'przyplyw', 'banki', 'wir', 'kula12', 'podejscie'] },
    { od: 0.6,  nazwa: 'Ogień', poswiata: '#ff8a3a', przyspieszenie: 1.05, ataki: ['ciecie', 'slupy', 'kule', 'lawa', 'kula12', 'podejscie'] },
    { od: 0.4,  nazwa: 'Wiatr', poswiata: '#d8ecff', lot: 150, przyspieszenie: 1.1, ataki: ['pioruny', 'tornada', 'wiatr', 'zejscie', 'kula12'] },
    { od: 0.2,  nazwa: 'Arkana', poswiata: '#c38bff', przyspieszenie: 1.15, ataki: ['ciecie', 'odwet', 'iluzje', 'szczeliny', 'slupy', 'przyplyw', 'kula12', 'szarza', 'podejscie'] }
  ],
  ataki: {
    ciecie:     { zamach: 0.55, obrazenia: 44, zasieg: 200, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    szarza:     { zamach: 0.7, predkosc: 820, obrazenia: 44 },
    // Ziemia
    filary:     { zamach: 0.9, maks: 2, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    taran:      { zamach: 0.9, predkosc: 600, obrazenia: 48, ogluszenie: 3.0, czas: 2.2, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekFilar: 'assets/dzwieki/balkar/wybuch.ogg' },
    glaz:       { zamach: 0.9, predkosc: 380, obrazenia: 40, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    stalaktyty: { zamach: 0.7, ile: 5, co: 0.22, ostrzezenie: 0.9, obrazenia: 32, promien: 42, odnowienie: 4, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    // Woda
    przyplyw:   { zamach: 0.8, ostrzezenie: 1.6, czas: 4.5, obrazenia: 19, co: 0.6, spowolnienie: 0.55, odnowienie: 5 },
    banki:      { ile: 5, co: 0.25, obrazenia: 26 },
    wir:        { czas: 3.5, sila: 170, banki: 0.8, obrazenia: 28, obrazeniaBanki: 24, odpoczynek: 2.2, bonusObrazen: 1.5, odnowienie: 7 },
    // Ogień
    slupy:      { zamach: 0.8, ile: 4, co: 0.2, odstep: 150, ostrzezenie: 0.9, czas: 0.7, obrazenia: 40, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    kule:       { zamach: 0.6, ile: 3, rozrzut: 140, promien: 70, obrazenia: 36, ogien: { czas: 3, obrazenia: 12 }, dzwiek: 'assets/dzwieki/balkar/rzut.ogg', dzwiekWybuchu: 'assets/dzwieki/balkar/wybuch.ogg' },
    lawa:       { zamach: 0.9, maks: 2, szerokosc: 180, ostrzezenie: 1.2, czas: 8, obrazenia: 17, odnowienie: 6, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    // Wiatr
    wiatr:      { zamach: 0.7, czas: 6, co: 2.4, sila: 170, dzwiek: 'assets/dzwieki/garros/tornado.ogg' },
    tornada:    { zamach: 0.8, ile: 2, predkosc: 150, czas: 7, obrazenia: 32, dzwiek: 'assets/dzwieki/garros/tornado.ogg' },
    pioruny:    { zamach: 0.7, ile: 5, co: 0.4, ostrzezenie: 0.85, obrazenia: 34, promien: 48 },
    zejscie:    { czas: 4.5 },
    // Arkana
    odwet:      { dzwiek: 'assets/dzwieki/korag/runa.ogg', zamach: 0.6, czas: 2.4, odbicie: 0.8, maks: 38, odnowienie: 7 },
    iluzje:     { dzwiek: 'assets/dzwieki/korag/iluzje.ogg', zamach: 0.8, czas: 6, odnowienie: 7, obrazenia: 28, predkosc: 520, wrog: 'iluzja12' },
    szczeliny:  { dzwiek: 'assets/dzwieki/korag/szczelina.ogg', zamach: 0.8, ile: 3, ostrzezenie: 1.1, czas: 6, co: 2, obrazenia: 36 },
    // kula pięciu żywiołów — ładuje się zamach sekund, potem fala po całej ziemi (bezpiecznie na półce)
    kula12:     { zamach: 2.4, obrazenia: 65, odnowienie: 11, dzwiek: 'assets/dzwieki/korag/kula.ogg', dzwiekWybuchu: 'assets/dzwieki/balkar/wybuch.ogg' }
  }
};

// =====================================================================
//  POZIOM TRUDNY — pole trudny u bossa (działa tylko na poziomie trudnym)
//  Najpierw silnik sam przelicza każdego bossa: zdrowie ×1,4, obrażenia ×1,25, odnowienia ×0,75, przerwa ×0,6.
//  Potem nadpisuje to, co jest w polu trudny:
//    zdrowie: 1500               — własne zdrowie (zamiast przeliczonego)
//    przerwa: 0.4                — własna przerwa między atakami
//    ataki: { nazwa: { ... } }   — zmienione pola ataku albo nowy atak (nowy atak wpisz w całości)
//    fazy: { 1: { dodaj: ['atak'] }, 2: { ... } } — ataki dodane do fazy (1 = pierwsza faza)
//    mechanika: '...'            — opis nowej mechaniki (dla autora i Bestiariusza)
// =====================================================================
BOSSOWIE.garros.trudny = {
  mechanika: 'Wzywa bandytów już w pierwszej fazie, a w Krwawym szale strąca kamienie ze zboczy Czerwonej Przełęczy.',
  ataki: { przywolanie: { wrog: 'bandit', ile: 2, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg' }, tornado: { czas: 4 },
           stalaktyty: { ile: 6, co: 0.25, ostrzezenie: 0.9, obrazenia: 28, promien: 42, zamach: 0.7, odnowienie: 7, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' } },
  fazy: { 1: { dodaj: ['przywolanie', 'szarza'] }, 2: { dodaj: ['stalaktyty', 'szarza'] } }
};
BOSSOWIE.nadu.trudny = {
  mechanika: 'Tąpnięcie łapą: fala po ziemi, którą trzeba przeskoczyć. W Zewie watahy wzywa dwa wilki alfa naraz.',
  ataki: { uderzenie: { obrazenia: 30, ogluszenie: 1.0, predkoscFali: 560, zamach: 0.75, dzwiek: 'assets/dzwieki/nadu/ryk.ogg' }, przywolanie: { ile: 2 } },
  fazy: { 1: { dodaj: ['uderzenie'] }, 2: { dodaj: ['uderzenie'] } }
};
BOSSOWIE.balkar.trudny = {
  mechanika: 'Rzuca po dwie bomby, a gdy lont się pali, pod ziemią wybuchają prochowe miny (słupy ognia).',
  ataki: { bomby: { ile: 2, dodatkoweWFazie2: 2 }, przywolanie: { ile: 2 },
           slupy: { zamach: 0.8, ile: 4, co: 0.22, odstep: 150, ostrzezenie: 1.0, czas: 0.7, obrazenia: 36, odnowienie: 6, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' } },
  fazy: { 2: { dodaj: ['slupy'] } }
};
BOSSOWIE.vlad.trudny = {
  mechanika: 'Znika w cieniu już w pierwszej fazie. W Krwawej Pełni ciska pazurami krwi i wzywa trzy wilkołaki.',
  ataki: { pazury: { obrazenia: 24, ile: 3, predkosc: 660, zamach: 0.45, kolor: '#c0303a', dzwiek: 'assets/dzwieki/balkar/rzut.ogg' }, przywolanie: { ile: 3 }, skok: { podwojnyWFazie2: 1 } },
  fazy: { 1: { dodaj: ['cien'] }, 2: { dodaj: ['pazury'] } }
};
BOSSOWIE.morgrim.trudny = {
  mechanika: 'Mgła Czarnoboru od początku walki, więcej korzeni i duchów. W Gniewie Czarnoboru las przysyła mu rozpruwaczy.',
  ataki: { korzenie: { ile: 5, dodatkoweWFazie2: 2 }, duchy: { ile: 3 }, przywolanie: { wrog: 'rozpruwacz', ile: 2, dzwiek: 'assets/dzwieki/wilk/wycie.ogg' } },
  fazy: { 1: { dodaj: ['mgla'] }, 2: { dodaj: ['przywolanie'] } }
};
BOSSOWIE.bestia_redana.trudny = {
  mechanika: 'Wir od pierwszej fazy. W Furii uderza w ziemię falą do przeskoczenia, a skok ma trzy ciosy.',
  ataki: { skok: { ciosy: 3 }, uderzenie: { obrazenia: 30, ogluszenie: 0.9, predkoscFali: 520, zamach: 0.8, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' } },
  fazy: { 1: { dodaj: ['tornado'] }, 2: { dodaj: ['uderzenie'] } }
};
BOSSOWIE.bestia_matroxa.trudny = {
  mechanika: 'Skacze na bohatera już w pierwszej fazie. W Głodzie Cienia rzuca pięcioma pazurami i ciągnie za sobą falę cienia.',
  ataki: { pazury: { ile: 5 }, fala: { obrazenia: 30, predkosc: 620, zamach: 0.5, dzwiek: 'assets/dzwieki/nadu/ogon.ogg' } },
  fazy: { 1: { dodaj: ['skok'] }, 2: { dodaj: ['fala'] } }
};
BOSSOWIE.prorok.trudny = {
  mechanika: 'Stawia trzy kryształy osłony. W Gniewie Ziemi tupie falą do przeskoczenia, a w Kamiennym Pancerzu wzywa kultystów i wypuszcza kamienne kolce.',
  ataki: { krysztaly: { ile: 3 }, przywolanie: { ile: 2 }, korzenie: { ile: 5 } },
  fazy: { 2: { dodaj: ['uderzenie'] }, 3: { dodaj: ['przywolanie', 'korzenie'] } }
};
BOSSOWIE.awatar_ziemi.trudny = {
  mechanika: 'Sklepienie wymiaru sypie się stalaktytami, a filarów może stać naraz cztery.',
  ataki: { filary: { maks: 4 }, stalaktyty: { ile: 6, co: 0.22, ostrzezenie: 0.9, obrazenia: 26, promien: 42, zamach: 0.7, odnowienie: 7, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' } },
  fazy: { 1: { dodaj: ['stalaktyty'] } }
};
BOSSOWIE.awatar_wody.trudny = {
  mechanika: 'Więcej baniek, a w fazie Wiru przywołuje odbicia wody i tnie z bliska.',
  ataki: { banki: { ile: 7 }, wir: { czas: 5 } },
  fazy: { 2: { dodaj: ['odbicia', 'ciecie'] } }
};
BOSSOWIE.awatar_ognia.trudny = {
  mechanika: 'Lawa płynie już w fazie Żaru, kul ognia jest więcej, a Feniks zostawia kałuże lawy.',
  ataki: { kule: { ile: 4 }, lawa: { maks: 3 } },
  fazy: { 1: { dodaj: ['lawa'] }, 3: { dodaj: ['lawa'] } }
};
BOSSOWIE.awatar_wiatru.trudny = {
  mechanika: 'Pioruny biją już w czasie Wichury, a w Oku burzy krążą trzy trąby powietrzne.',
  ataki: { tornada: { ile: 3 }, pioruny: { ile: 6 } },
  fazy: { 1: { dodaj: ['pioruny'] } }
};
BOSSOWIE.wiazacz.trudny = {
  mechanika: 'Salwy mają sześć pocisków, a w Gniewie Wiązacza wzywa nadzorców z biczami.',
  ataki: { salwa: { ile: 6 }, przywolanie: { wrog: 'nadzorca', ile: 1, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg' } },
  fazy: { 2: { dodaj: ['przywolanie'] } }
};
BOSSOWIE.general.trudny = {
  mechanika: 'Nowy sztandar wbija już po 4 sekundach, róg wzywa trzech żołnierzy, a jako Drzewiec dalej dmie w róg.',
  sztandar: { wrog: 'sztandar', przesuniecie: 40, ponownie: 4 },
  ataki: { rogG: { ile: 3, limit: 4 } },
  fazy: { 2: { dodaj: ['rogG'] } }
};
BOSSOWIE.korag.trudny = {
  mechanika: 'Łańcuchy arkanów już w walce z Redanem. W Cieniu arkanów iluzje wracają szybciej, a runa odwetu odbija każdy cios w całości.',
  ataki: { lancuchy: { ile: 2 }, iluzje: { odnowienie: 7 }, odwet: { odbicie: 1.0 } },
  fazy: { 1: { dodaj: ['lancuchy'] } }
};
BOSSOWIE.korag_szczyt.trudny = {
  mechanika: 'Runa odwetu od początku walki, a w każdej fazie przykuwa o jednego żywiołaka więcej.',
  ataki: { lancuchy: { ile: 3 } },
  fazy: { 1: { dodaj: ['odwet'], wiaz: 3 }, 2: { wiaz: 3 }, 3: { wiaz: 4 } }
};
BOSSOWIE.korag_moc.trudny = {
  mechanika: 'Kula pięciu żywiołów wraca częściej, w fazie wiatru Korag krócej leży na ziemi, a w fazie arkanów miota też piorunami i trąbami powietrznymi.',
  zdrowie: 21000,
  ataki: { kula12: { odnowienie: 8 }, zejscie: { czas: 3.2 } },
  fazy: { 5: { dodaj: ['pioruny', 'tornada'] } }
};

// ===== Kampania Krasnoludów 1: Twór Arkaniczny (komnaty Malgoroxa) =====
// Lewitujący konstrukt z kamienia, brązu i arkanicznego kryształu. Strzela kulami arkanów (salwa) i ładuje promień przez całą arenę:
//  promień dolny (ziemia świeci) — wskocz na półkę; promień górny (półki świecą) — zostań na ziemi. Promienie idą na zmianę.
//  klatkiTwor: true = klatki Tworu (lot, kule, promien). promienT: zamach (czas ładowania), obrazenia, podwojny (oba promienie pod rząd).
BOSSOWIE.twor = {
  nazwa: 'Twór Arkaniczny', tytul: 'Strażnik komnat Malgoroxa', postac: 'twor', skala: 1, szerokoscCiala: 90,
  zdrowie: 1700, doswiadczenie: 220, szybkosc: 90, klatkiTwor: true, przerwa: 0.9,
  dzwieki: { ryk: 'assets/dzwieki/korag/zywioly.ogg', trafiony: 'assets/dzwieki/balkar/uderzenie.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Oko Tworu', lot: 60, ataki: ['salwa', 'promienT', 'salwa', 'podejscie'] },
    { od: 0.5, nazwa: 'Przeciążenie', lot: 60, przyspieszenie: 1.15, poswiata: '#c38bff', ataki: ['salwa', 'promienT', 'przywolanie', 'podejscie'] }
  ],
  ataki: {
    podejscie: {},
    salwa: { zamach: 0.6, ile: 3, co: 0.25, predkosc: 460, obrazenia: 14, obraz: 'assets/postacie/twor_fx/kula.png', sc: 0.2, promienPocisku: 12, dzwiek: 'assets/dzwieki/korag/runa.ogg' },
    promienT: { zamach: 1.5, obrazenia: 30, dzwiek: 'assets/dzwieki/korag/kula.ogg', odnowienie: 6 },
    przywolanie: { wrog: 'echo', ile: 2, dzwiek: 'assets/dzwieki/korag/iluzje.ogg' }
  },
  trudny: {
    mechanika: 'Promienie idą parami: dolny i górny jeden po drugim. Już w pierwszej fazie wzywa Pożeraczy many.',
    ataki: { promienT: { podwojny: true }, przywolanie: { wrog: 'pozeracz', ile: 2, dzwiek: 'assets/dzwieki/korag/iluzje.ogg' } },
    fazy: { 1: { dodaj: ['przywolanie'] } }
  }
};

// ===================== Kampania Krasnoludów 3: Nadina opętana =====================
// Makako przelał w Nadinę arkana wyssane z szamanów. Walczy czarami wody obróconymi przeciwko Harlanowi.
//  klatkiNO: klatki z assets/postacie/nadina_opetana. kapituluje: 0.1 — przy 10% zdrowia walka się kończy (Nadina opada na kolana).
//  Atak mglaNO { czas, leczy, odnowienie } — lecząca mgła: co pół sekundy leczy Nadinę, chyba że płonie.
BOSSOWIE.nadina_opetana = {
  nazwa: 'Nadina opętana', tytul: 'Pod klątwą Makako', postac: 'nadina_opetana', skala: 1, szerokoscCiala: 50,
  zdrowie: 2300, doswiadczenie: 320, szybkosc: 120, klatkiNO: true, kapituluje: 0.1, przerwa: 0.8,
  dzwieki: { ryk: 'assets/dzwieki/korag/zywioly.ogg', trafiony: ['assets/dzwieki/nadina/obrazenia-1.ogg', 'assets/dzwieki/nadina/obrazenia-2.ogg'], smierc: 'assets/dzwieki/nadina/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Lodowa klątwa', ataki: ['salwa', 'fala', 'banki', 'runa', 'podejscie', 'mglaNO'] },
    { od: 0.5, nazwa: 'Arkana Makako', lot: 55, przyspieszenie: 1.15, poswiata: '#c38bff', ataki: ['salwa', 'promien', 'wir', 'runa', 'odskok', 'mglaNO'] }
  ],
  ataki: {
    podejscie: {},
    salwa: { zamach: 0.5, ile: 3, co: 0.2, predkosc: 540, obrazenia: 13, obraz: 'assets/postacie/nadina/efekty/odlamek_lot.png', sc: 0.35, promienPocisku: 10, dzwiek: 'assets/dzwieki/nadina/q-odlamek-1.ogg' },
    fala: { zamach: 0.55, predkosc: 520, obrazenia: 18, kolor: '#7fd4ff', dzwiek: 'assets/dzwieki/nadina/w-fala.ogg' },
    banki: { ile: 4, co: 0.25, obrazenia: 12, dzwiek: 'assets/dzwieki/nadina/w-fala.ogg' },
    runa: { zamach: 0.5, ile: 3, odstep: 130, ostrzezenie: 1.0, obrazenia: 18, promien: 52, zwiazanie: 0.8, dzwiek: 'assets/dzwieki/nadina/r-wiezienie.ogg' },
    mglaNO: { czas: 4, leczy: 0.008, odnowienie: 12, dzwiek: 'assets/dzwieki/nadina/e-mgla.ogg' },
    promien: { zamach: 1.25, czas: 0.55, obrazenia: 22, dzwiek: 'assets/dzwieki/korag/kula.ogg' },
    wir: { czas: 3.2, sila: 160, obrazenia: 12, obrazeniaBanki: 10, banki: 1.0, dzwiek: 'assets/dzwieki/korag/zywioly.ogg' },
    odskok: { dzwiek: 'assets/dzwieki/korag/iluzje.ogg' }
  },
  trudny: {
    mechanika: 'Promień arkanów i wir już w pierwszej fazie, krótsze przerwy, a mgła leczy mocniej.',
    zdrowie: 6500, przerwa: 0.55,
    ataki: { mglaNO: { czas: 4.5, leczy: 0.009, odnowienie: 11, dzwiek: 'assets/dzwieki/nadina/e-mgla.ogg' } },
    fazy: { 1: { dodaj: ['promien', 'wir'] } }
  }
};

// ===================== Kampania Krasnoludów 4: Volatox =====================
// Prawa ręka Dra'kiksa, zdrajca napojony arkanami Malgoroxa. Szybki i zwinny, walczy dwoma lodowymi ostrzami.
//  klatkiVO: klatki z assets/postacie/volatox. Ataki: ciecie, szarza, skok (z ogłuszeniem i serią ciosów), kolceL (rząd lodowych
//  kolców od bossa w stronę bohatera), lawina (przez całą arenę — schowaj się na skalnej półce), sople (spadają z nieba),
//  przywolanie (opętane lodowe trolle).
BOSSOWIE.volatox = {
  nazwa: 'Volatox', tytul: "Zdrajca plemienia Dra'kiksa", postac: 'volatox', skala: 1, szerokoscCiala: 60,
  zdrowie: 2700, doswiadczenie: 380, szybkosc: 175, klatkiVO: true, przerwa: 0.65,
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Lodowy łowca', ataki: ['ciecie', 'szarza', 'skok', 'kolceL', 'lawina', 'podejscie'] },
    { od: 0.5, nazwa: 'Arkana Malgoroxa', przyspieszenie: 1.2, poswiata: '#c38bff', ataki: ['ciecie', 'szarza', 'skok', 'sople', 'lawina', 'kolceL', 'przywolanie'] }
  ],
  ataki: {
    podejscie: {},
    ciecie: { zamach: 0.4, obrazenia: 22, zasieg: 150, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    szarza: { zamach: 0.55, predkosc: 820, obrazenia: 24, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    skok: { zamach: 0.6, lot: 0.55, wysokosc: 190, obrazenia: 24, zasieg: 100, ogluszenie: 1.0, ciosy: 2, obrazeniaSzalu: 8, coSzal: 0.3, dzwiek: 'assets/dzwieki/garros/ryk.ogg' },
    kolceL: { zamach: 0.55, ile: 6, odstep: 85, co: 0.11, ostrzezenie: 0.45, obrazenia: 22, dzwiek: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg' },
    lawina: { zamach: 1.8, predkosc: 760, obrazenia: 32, wysokosc: 70, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', odnowienie: 11 },
    sople: { zamach: 0.6, ile: 6, co: 0.2, ostrzezenie: 0.9, obrazenia: 22, promien: 42, dzwiek: 'assets/dzwieki/nadina/r-wiezienie.ogg' },
    przywolanie: { wrog: 'lodowy_berserker', ile: 1, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg', odnowienie: 16 }
  },
  trudny: {
    mechanika: 'Sople spadają już w pierwszej fazie, lawina schodzi częściej, a w drugiej fazie przywołuje też Śnieżnych nurków.',
    zdrowie: 7000, przerwa: 0.45,
    ataki: { lawina: { zamach: 1.6, predkosc: 820, obrazenia: 34, wysokosc: 70, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', odnowienie: 8 },
             przywolanie: { wrog: 'sniezny_nurek', ile: 2, dzwiek: 'assets/dzwieki/garros/przywolanie.ogg', odnowienie: 14 } },
    fazy: { 1: { dodaj: ['sople'] } }
  }
};

// ===================== Kampania Krasnoludów 5: Malgorox =====================
//  klatkiMG: klatki z assets/postacie/mag. Malgorox bawi się z Harlanem: tarcza5 (łapie i odsyła pociski), szachownica
//  (runiczne pola wybuchają), laska (kolor kryształu zapowiada żywioł: ziemia, woda, ogień — kradnie ogień Harlana, wiatr, arkana),
//  kula5 (fioletowe kule), marionetki (unosi się i spuszcza Zniewolonych; po ich uwolnieniu spada odsłonięty).
//  Sam teleportuje się, gdy bohater trafi go 3 razy pod rząd albo stanie przy nim. kapituluje: przy 15% walka się kończy.
BOSSOWIE.malgorox = {
  nazwa: 'Malgorox', tytul: 'Wygnany z Piątki', postac: 'mag', skala: 1, szerokoscCiala: 50,
  zdrowie: 3000, doswiadczenie: 450, szybkosc: 120, klatkiMG: true, przerwa: 0.7, kapituluje: 0.15, wysokoscLotu: 140,
  dzwieki: { ryk: 'assets/dzwieki/korag/iluzje.ogg', trafiony: ['assets/dzwieki/korag/runa.ogg'], smierc: 'assets/dzwieki/korag/iluzje.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Lekcja', ataki: ['kula5', 'tarcza5', 'szachownica'] },
    { od: 0.6, nazwa: 'Laska', przyspieszenie: 1.1, poswiata: '#c38bff', ataki: ['laska', 'szachownica', 'tarcza5', 'kula5'] },
    { od: 0.3, nazwa: 'Marionetki', przyspieszenie: 1.15, poswiata: '#c38bff', ataki: ['marionetki', 'laska', 'kula5'] }
  ],
  ataki: {
    kula5: { zamach: 0.5, ile: 3, co: 0.25, obrazenia: 16, predkosc: 520, dzwiek: 'assets/dzwieki/korag/pietno.ogg' },
    tarcza5: { czas: 2.8, obrazenia: 22, predkosc: 560, odnowienie: 7, dzwiek: 'assets/dzwieki/korag/wiazanie.ogg', dzwiekOdbicia: 'assets/dzwieki/korag/pietno.ogg' },
    szachownica: { zamach: 0.6, szer: 120, ostrzezenie: 1.1, obrazenia: 26, odnowienie: 6, dzwiek: 'assets/dzwieki/korag/runa.ogg' },
    laska: { zapowiedz: 1.0, odnowienie: 3, dzwiek: 'assets/dzwieki/korag/zywioly.ogg', zywioly: ['ziemia', 'woda', 'ogien', 'wiatr', 'arkana'],
      ziemia: { zamach: 0.2, ile: 5, co: 0.22, ostrzezenie: 0.9, obrazenia: 24, promien: 42, dzwiek: 'assets/dzwieki/korag/szczelina.ogg' },
      woda: { zamach: 0.1, predkosc: 560, obrazenia: 22, kolor: '#4aa8ff', dzwiek: 'assets/dzwieki/nadina/w-fala.ogg' },
      ogien: { zamach: 0.2, ile: 4, co: 0.2, odstep: 150, ostrzezenie: 0.9, czas: 0.7, obrazenia: 28, obrazeniaOgnia: 10, dzwiek: 'assets/dzwieki/harlan/r-uderzenie.ogg' },
      wiatr: { zamach: 0.1, czas: 4, co: 2, sila: 170, dzwiek: 'assets/dzwieki/korag/zywioly.ogg' },
      arkana: { zamach: 1.4, obrazenia: 36, dzwiek: 'assets/dzwieki/korag/kula.ogg' } },
    marionetki: { ile: 3, wrog: 'zniewolony', czas: 30, odsloniecie: 4.5, kulaCo: 3, obrazeniaKuli: 14, odnowienie: 5, dzwiek: 'assets/dzwieki/korag/lancuch.ogg' },
    odskok: { dystans: 380, dzwiek: 'assets/dzwieki/korag/iluzje.ogg' }
  },
  trudny: {
    mechanika: 'Szachownica wybucha dwa razy pod rząd (drugi raz odwrotnym wzorem), laska działa już w pierwszej fazie, kule odbite z tarczy lecą szybciej, a marionetek są cztery.',
    zdrowie: 4200, przerwa: 0.5,
    ataki: { szachownica: { zamach: 0.6, szer: 120, ostrzezenie: 1.0, obrazenia: 28, odnowienie: 5, druga: true, dzwiek: 'assets/dzwieki/korag/runa.ogg' },
             tarcza5: { czas: 2.6, obrazenia: 26, predkosc: 700, odnowienie: 6, dzwiek: 'assets/dzwieki/korag/wiazanie.ogg', dzwiekOdbicia: 'assets/dzwieki/korag/pietno.ogg' },
             marionetki: { ile: 4, wrog: 'zniewolony', czas: 35, odsloniecie: 4.5, kulaCo: 2.4, obrazeniaKuli: 16, odnowienie: 5, dzwiek: 'assets/dzwieki/korag/lancuch.ogg' } },
    fazy: { 1: { dodaj: ['laska'] } }
  }
};

// ===================== Kampania Krasnoludów 8: Ra'kali =====================
// Wódz Derakti, syn Dra'kiksa. klatkiVO (klatki z assets/postacie/rakali). Ataki jak u Volatoxa (ciecie, szarza, skok, kolceL)
//  i toporRk: rzuca lodowym toporem, który wraca jak bumerang — przeskocz go w tę i z powrotem (razy: ile razy leci).
//  wskrzeszenie: gdy padnie, Zulin podnosi go z częścią zdrowia (czas w sekundach, faza po wskrzeszeniu).
//  auraVoodoo: w fazie po wskrzeszeniu wysysa zdrowie bohatera, który stoi blisko (promien, obrazenia, co ile s, leczy = ile razy więcej leczy siebie).
BOSSOWIE.rakali = {
  nazwa: "Ra'kali", tytul: 'Wódz Derakti, syn Dra\'kiksa', postac: 'rakali', skala: 1, szerokoscCiala: 64,
  zdrowie: 2700, doswiadczenie: 500, szybkosc: 165, klatkiVO: true, przerwa: 0.6, klatkaPokonany: 'smierc', zostajeCialo: true,
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' },
  wskrzeszenie: { czas: 8, zdrowie: 0.6, faza: 2, tytul: "Ra'kali pada...", podtytul: 'Zulin!' },
  auraVoodoo: { promien: 150, obrazenia: 7, co: 1, leczy: 2 },
  fazy: [
    { od: 1.0, nazwa: 'Syn Dra\'kiksa', ataki: ['ciecie', 'szarza', 'skok', 'kolceL', 'toporRk', 'podejscie'] },
    { od: 0, nazwa: 'Wskrzeszony', przyspieszenie: 0.85, poswiata: '#7dffa0', ataki: ['ciecie', 'toporRk', 'kolceL', 'skok', 'przywolanie', 'podejscie'] }
  ],
  ataki: {
    podejscie: {},
    ciecie: { zamach: 0.45, obrazenia: 26, zasieg: 160, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    szarza: { zamach: 0.6, predkosc: 780, obrazenia: 26, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    skok: { zamach: 0.6, lot: 0.6, wysokosc: 200, obrazenia: 28, zasieg: 110, ogluszenie: 0.8, ciosy: 1, obrazeniaSzalu: 8, coSzal: 0.3, dzwiek: 'assets/dzwieki/garros/ryk.ogg' },
    kolceL: { zamach: 0.55, ile: 7, odstep: 85, co: 0.1, ostrzezenie: 0.45, obrazenia: 24, dzwiek: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg' },
    toporRk: { zamach: 0.5, predkosc: 640, zasieg: 560, wys: 62, obrazenia: 24, razy: 1, dzwiek: 'assets/dzwieki/garros/rzut.ogg', odnowienie: 5 },
    przywolanie: { wrog: 'zywy_trup', ile: 2, dzwiek: 'assets/dzwieki/korag/pietno.ogg', odnowienie: 14 }
  },
  trudny: {
    mechanika: 'Topór od razu leci dwa razy (w tę i z powrotem, dwa razy pod rząd), aura wysysa mocniej, a po wskrzeszeniu przyzywa też Martwych obrońców.',
    zdrowie: 6500, przerwa: 0.45,
    auraVoodoo: { promien: 170, obrazenia: 10, co: 0.9, leczy: 3 },
    ataki: { toporRk: { zamach: 0.45, predkosc: 700, zasieg: 600, wys: 62, obrazenia: 26, razy: 2, dzwiek: 'assets/dzwieki/garros/rzut.ogg', odnowienie: 5 },
             przywolanie: { wrog: 'trup_krasnoluda', ile: 2, dzwiek: 'assets/dzwieki/korag/pietno.ogg', odnowienie: 12 } }
  }
};

// ===================== Kampania Krasnoludów 9: Mo'zuka, Głos Zulina =====================
// Arcyszaman Hataxi, który osłania odwrót trolli. Nie walczy bronią: zalewa pole umarłymi.
//  falaUm { ile, max, typy, zamach } — podnosi ciała z pola i `ile` nowych trupów spod ziemi (najwyżej `max` wrogów naraz).
//  mglaNO — lecząca mgła (podpal ją, żeby przestała leczyć). salwa z zielonym pociskiem voodoo.
BOSSOWIE.mozuka = {
  nazwa: "Mo'zuka", tytul: 'Głos Zulina, arcyszaman Hataxi', postac: 'arcyszaman', skala: 1.35, szerokoscCiala: 60,
  zdrowie: 2800, doswiadczenie: 550, szybkosc: 120, klatkiVO: true, przerwa: 0.7, aura: '#7dffa0',
  dzwieki: { ryk: 'assets/dzwieki/korag/pietno.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Głos Zulina', ataki: ['salwa', 'falaUm', 'salwa', 'odskok'] },
    { od: 0.5, nazwa: 'Zalew umarłych', przyspieszenie: 1.15, poswiata: '#7dffa0', ataki: ['salwa', 'falaUm', 'mglaNO', 'salwa', 'odskok'] }
  ],
  ataki: {
    salwa: { zamach: 0.55, ile: 4, co: 0.18, predkosc: 520, obrazenia: 17, obraz: 'assets/postacie/rekwizyty/pocisk_voodoo.png', sc: 0.75, dzwiek: 'assets/dzwieki/korag/pietno.ogg' },
    falaUm: { zamach: 0.9, ile: 3, max: 5, typy: ['zywy_trup', 'trup_krasnoluda'], napis: 'Wstańcie, umarli!', dzwiek: 'assets/dzwieki/korag/zywioly.ogg', odnowienie: 12 },
    mglaNO: { czas: 4, leczy: 0.012, dzwiek: 'assets/dzwieki/nadina/e-mgla.ogg', odnowienie: 14 },
    odskok: { dystans: 260 }
  },
  trudny: {
    mechanika: 'Fala umarłych podnosi po 5 trupów, salwy mają 6 pocisków, a lecząca mgła jest od początku.',
    zdrowie: 5500, przerwa: 0.5,
    fazy: { 1: { dodaj: ['mglaNO'] } },
    ataki: { falaUm: { zamach: 0.8, ile: 5, max: 8, typy: ['zywy_trup', 'trup_krasnoluda'], napis: 'Wstańcie, umarli!', dzwiek: 'assets/dzwieki/korag/zywioly.ogg', odnowienie: 10 },
             salwa: { zamach: 0.5, ile: 6, co: 0.15, predkosc: 560, obrazenia: 19, obraz: 'assets/postacie/rekwizyty/pocisk_voodoo.png', sc: 0.75, dzwiek: 'assets/dzwieki/korag/pietno.ogg' } }
  }
};

// ===================== Kampania Krasnoludów 10: Durgan zniewolony =====================
// Władca Miedzianego Oręża w niewoli voodoo Zulina. klatkiVO (klatki z assets/postacie/durgan), świecące oczy (oczy).
//  kapituluje: 0.05 — przy 5% zdrowia Zulin traci nad nim panowanie i walka się kończy.
//  zulin: co kilka sekund pojawia się Zulin (od fazy kopieOd z dwiema kopiami) — salwa czaszek, promień (dolny/górny), kręgi nekromancji.
BOSSOWIE.durgan_zniewolony = {
  nazwa: 'Durgan', tytul: 'Zniewolony władca Miedzianego Oręża', postac: 'durgan', skala: 1.2, szerokoscCiala: 56,
  zdrowie: 3600, doswiadczenie: 650, szybkosc: 150, klatkiVO: true, przerwa: 0.65, kapituluje: 0.05, klatkaPokonany: 'kleczy', zostajeCialo: true,
  aura: '#7dffa0', oczy: '#7dffa0',
  dzwieki: { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' },
  zulin: { co: [10, 7.5, 6.5], kopieOd: 2, salwa: { ile: 3, obrazenia: 15 }, promien: { obrazenia: 30, ostrzezenie: 1.0 }, nekro: { ile: 3, obrazenia: 9, czas: 4, promien: 75 } },
  fazy: [
    { od: 1.0, nazwa: 'Zniewolony król', ataki: ['ciecie', 'szarza', 'uderzenie', 'skok', 'podejscie'] },
    { od: 0.6, nazwa: 'Taniec Zulina', przyspieszenie: 1.1, poswiata: '#7dffa0', ataki: ['ciecie', 'szarza', 'uderzenie', 'skok', 'podejscie'] },
    { od: 0.3, nazwa: 'Nekromancja', przyspieszenie: 1.15, poswiata: '#7dffa0', ataki: ['ciecie', 'uderzenie', 'przywolanie', 'skok', 'szarza', 'podejscie'] }
  ],
  ataki: {
    podejscie: {},
    ciecie: { zamach: 0.5, obrazenia: 26, zasieg: 150, dzwiek: 'assets/dzwieki/balkar/mlot.ogg' },
    szarza: { zamach: 0.6, predkosc: 720, obrazenia: 24, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    uderzenie: { zamach: 0.85, predkoscFali: 500, obrazenia: 24, ogluszenie: 0.8, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg', odnowienie: 4 },
    skok: { zamach: 0.6, lot: 0.6, wysokosc: 190, obrazenia: 26, zasieg: 110, ogluszenie: 0.7, ciosy: 1, obrazeniaSzalu: 8, coSzal: 0.3, dzwiek: 'assets/dzwieki/garros/ryk.ogg' },
    przywolanie: { wrog: 'trup_krasnoluda', ile: 2, dzwiek: 'assets/dzwieki/korag/pietno.ogg', odnowienie: 12 }
  },
  trudny: {
    mechanika: 'Zulin od początku przychodzi z dwiema kopiami i częściej, promienie lecą po dwa, a Durgan podnosi po trzech martwych obrońców.',
    zdrowie: 7500, przerwa: 0.5,
    zulin: { co: [8, 6.5, 5.5], kopieOd: 1, salwa: { ile: 4, obrazenia: 17 }, promien: { obrazenia: 34, ostrzezenie: 0.9 }, nekro: { ile: 4, obrazenia: 11, czas: 4.5, promien: 80 } },
    ataki: { przywolanie: { wrog: 'trup_krasnoluda', ile: 3, dzwiek: 'assets/dzwieki/korag/pietno.ogg', odnowienie: 11 } }
  }
};

// ===================== Kampania Krasnoludów 11: Turniej Trzech Koron — championi =====================
// Przeciwnicy z klatek bohaterów (klatkiMapa: który atak = która klatka). kapituluje: 0.1 — walka kończy się przy 10% zdrowia.
// Ataki specjalne: postawa, wirCH (Redan), nozeCH, truciznaCH, znikCH (Matrox), wybuchCH, przegrzanie (Harlan) — opis w PORADNIKU, sekcja 48.
const _DZW_M = { ryk: 'assets/dzwieki/garros/ryk.ogg', trafiony: ['assets/dzwieki/garros/trafiony-1.ogg', 'assets/dzwieki/garros/trafiony-2.ogg'], smierc: 'assets/dzwieki/garros/smierc.ogg' };
BOSSOWIE.champion_redan = {
  nazwa: 'Sir Redan', tytul: 'Kapitan straży Valdoru', postac: 'redan_klatki', skala: 1, szerokoscCiala: 60,
  zdrowie: 3000, doswiadczenie: 400, szybkosc: 175, przerwa: 0.6, kapituluje: 0.1, dzwieki: _DZW_M,
  klatkiMapa: { stoi: 'stoi', chod: 'chod', pokonany: 'przysiad',
    akty: { ciecie: ['unies', 'ciecie'], tarcza: ['przysiad', 'tarcza'], szarza: ['przysiad', 'szarza'], skok: ['przysiad', 'skok'], postawa: ['straz', 'straz'], wirCH: ['wir', 'wir'] },
    poza: { zamach: 'unies', tarcza: 'tarcza' } },
  fazy: [
    { od: 1.0, nazwa: 'Kapitan straży', ataki: ['ciecie', 'tarcza', 'szarza', 'postawa', 'skok', 'podejscie'] },
    { od: 0.5, nazwa: 'Wir ostrzy', przyspieszenie: 1.15, ataki: ['ciecie', 'tarcza', 'wirCH', 'postawa', 'szarza', 'podejscie'] }
  ],
  ataki: {
    podejscie: {},
    ciecie: { zamach: 0.42, obrazenia: 24, zasieg: 150, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    tarcza: { zamach: 0.4, doskok: 520, obrazenia: 18, ogluszenie: 0.9, zasieg: 130, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    szarza: { zamach: 0.5, predkosc: 760, obrazenia: 22, dzwiek: 'assets/dzwieki/garros/szarza.ogg' },
    skok: { zamach: 0.5, lot: 0.55, wysokosc: 180, obrazenia: 24, zasieg: 110, ogluszenie: 0.6, ciosy: 1, obrazeniaSzalu: 6, coSzal: 0.3, dzwiek: 'assets/dzwieki/garros/ryk.ogg' },
    postawa: { czas: 2.4, odnowienie: 7, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    wirCH: { czas: 1.8, predkosc: 130, obrazenia: 9, zasieg: 115, sila: 120, odnowienie: 8, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' }
  },
  trudny: { mechanika: 'Wir ostrzy od początku walki, postawa obronna trwa dłużej, a uderzenie tarczą ogłusza mocniej.', zdrowie: 5400, przerwa: 0.45,
    fazy: { 1: { dodaj: ['wirCH'] } }, ataki: { postawa: { czas: 3, odnowienie: 6 }, tarcza: { zamach: 0.35, doskok: 560, obrazenia: 20, ogluszenie: 1.2, zasieg: 130, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' } } }
};
BOSSOWIE.champion_matrox = {
  nazwa: 'Matrox', tytul: 'Cień Bractwa Szarego Kruka', postac: 'matrox', skala: 0.56, szerokoscCiala: 44,   // ta sama wielkość co Matrox gracza
  zdrowie: 2650, doswiadczenie: 400, szybkosc: 210, przerwa: 0.5, kapituluje: 0.1, dzwieki: _DZW_M,
  klatkiMapa: { stoi: 'stoi', chod: 'chod', pokonany: 'trafiony',
    akty: { ciecie: ['zamach', 'cios'], nozeCH: ['rzut', 'rzut'], truciznaCH: ['trucizna', 'cios'], cien: ['cien', 'cios'], znikCH: ['znikniecie', 'cien'] },
    poza: { mgla: 'znikniecie', zamach: 'zamach', ciecie: 'cios' } },
  fazy: [
    { od: 1.0, nazwa: 'Ostrza w mroku', ataki: ['ciecie', 'nozeCH', 'truciznaCH', 'cien', 'podejscie'] },
    { od: 0.5, nazwa: 'Zniknięcie', przyspieszenie: 1.15, ataki: ['ciecie', 'nozeCH', 'znikCH', 'truciznaCH', 'cien', 'podejscie'] }
  ],
  ataki: {
    podejscie: {},
    ciecie: { zamach: 0.3, obrazenia: 18, zasieg: 130, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    nozeCH: { zamach: 0.4, ile: 4, co: 0.12, predkosc: 640, obrazenia: 11, dzwiek: 'assets/dzwieki/balkar/rzut.ogg', odnowienie: 4 },
    truciznaCH: { zamach: 0.35, obrazenia: 14, trucizna: 3, czasTrucizny: 4, odnowienie: 6, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    cien: { ukrycie: 0.5, zamach: 0.3, obrazenia: 22, zasieg: 150, kolor: '#0b0b10', kolor2: '#20202a', odnowienie: 6, dzwiek: 'assets/dzwieki/garros/ciecie.ogg' },
    znikCH: { czekaj: 0.9, obrazenia: 26, odnowienie: 9, dzwiek: 'assets/dzwieki/korag/iluzje.ogg' }
  },
  trudny: { mechanika: 'Cienie od początku walki, a noże lecą po sześć.', zdrowie: 4800, przerwa: 0.4,
    fazy: { 1: { dodaj: ['znikCH'] } }, ataki: { nozeCH: { zamach: 0.35, ile: 6, co: 0.1, predkosc: 680, obrazenia: 12, dzwiek: 'assets/dzwieki/balkar/rzut.ogg', odnowienie: 4 } } }
};
BOSSOWIE.champion_nadina = {
  nazwa: 'Nadina', tytul: 'Czarodziejka wody z Nerudii', postac: 'nadina', skala: 1, szerokoscCiala: 50,
  zdrowie: 2650, doswiadczenie: 400, szybkosc: 150, przerwa: 0.6, kapituluje: 0.1,
  dzwieki: { ryk: 'assets/dzwieki/nadina/w-fala.ogg', trafiony: ['assets/dzwieki/nadina/obrazenia-1.ogg', 'assets/dzwieki/nadina/obrazenia-2.ogg'], smierc: 'assets/dzwieki/nadina/smierc.ogg' },
  klatkiMapa: { stoi: 'stoi', chod: 'chod', pokonany: 'kleczy',
    akty: { salwa: ['czar', 'odlamek'], fala: ['czar', 'fala'], runa: ['czar', 'wiezienie'], mglaNO: ['mgla', 'mgla'], odskok: ['slizg', 'slizg'], banki: ['czar', 'fala'] } },
  fazy: [
    { od: 1.0, nazwa: 'Przypływ', ataki: ['salwa', 'fala', 'runa', 'odskok', 'podejscie'] },
    { od: 0.5, nazwa: 'Szron i mgła', przyspieszenie: 1.15, ataki: ['salwa', 'fala', 'runa', 'mglaNO', 'banki', 'odskok'] }
  ],
  ataki: {
    podejscie: {},
    salwa: { zamach: 0.45, ile: 3, co: 0.18, predkosc: 560, obrazenia: 13, obraz: 'assets/postacie/nadina/efekty/odlamek_lot.png', sc: 0.35, promienPocisku: 10, dzwiek: 'assets/dzwieki/nadina/q-odlamek-1.ogg' },
    fala: { zamach: 0.5, predkosc: 540, obrazenia: 18, kolor: '#7fd4ff', dzwiek: 'assets/dzwieki/nadina/w-fala.ogg' },
    runa: { zamach: 0.45, ile: 3, odstep: 130, ostrzezenie: 1.0, obrazenia: 18, promien: 52, zwiazanie: 0.8, dzwiek: 'assets/dzwieki/nadina/r-wiezienie.ogg', odnowienie: 6 },
    mglaNO: { czas: 4, leczy: 0.008, odnowienie: 12, dzwiek: 'assets/dzwieki/nadina/e-mgla.ogg' },
    banki: { ile: 4, co: 0.25, obrazenia: 11, dzwiek: 'assets/dzwieki/nadina/w-fala.ogg', odnowienie: 8 },
    odskok: { dzwiek: 'assets/dzwieki/nadina/s-slizg.ogg' }
  },
  trudny: { mechanika: 'Lecząca mgła od początku walki, salwy po pięć odłamków.', zdrowie: 4800, przerwa: 0.45,
    fazy: { 1: { dodaj: ['mglaNO'] } }, ataki: { salwa: { zamach: 0.4, ile: 5, co: 0.15, predkosc: 600, obrazenia: 14, obraz: 'assets/postacie/nadina/efekty/odlamek_lot.png', sc: 0.35, promienPocisku: 10, dzwiek: 'assets/dzwieki/nadina/q-odlamek-1.ogg' } } }
};
BOSSOWIE.champion_harlan = {
  nazwa: 'Harlan', tytul: 'Książę Nerudii, czarodziej ognia', postac: 'harlan', skala: 1, szerokoscCiala: 50,
  zdrowie: 2650, doswiadczenie: 400, szybkosc: 150, przerwa: 0.6, kapituluje: 0.1, dzwieki: _DZW_M,
  przegrzanie: { co: 5, ile: 8, odstep: 0.3, obrazenia: 13, wypalenie: 2.6 },
  klatkiMapa: { stoi: 'stoi', chod: 'chod', pokonany: 'kleczy', przegrzanie: 'przegrzanie', wypalenie: 'wypalenie',
    akty: { salwa: ['czar', 'pocisk'], slupy: ['czar', 'sciana'], wybuchCH: ['czar', 'wybuch'], skok: ['teleport', 'teleport'], kule: ['meteor', 'meteor'] } },
  fazy: [
    { od: 1.0, nazwa: 'Ogień Nerudii', ataki: ['salwa', 'slupy', 'wybuchCH', 'skok', 'podejscie'] },
    { od: 0.5, nazwa: 'Pożoga', przyspieszenie: 1.15, poswiata: '#ff9a3a', ataki: ['salwa', 'slupy', 'wybuchCH', 'kule', 'skok'] }
  ],
  ataki: {
    podejscie: {},
    salwa: { zamach: 0.45, ile: 3, co: 0.18, predkosc: 560, obrazenia: 15, obraz: 'assets/postacie/rekwizyty/kula_ognia.png', sc: 0.32, promienPocisku: 10, dzwiek: 'assets/dzwieki/harlan/q-pocisk-1.ogg' },
    slupy: { zamach: 0.7, ile: 3, co: 0.22, odstep: 150, ostrzezenie: 1.0, czas: 0.7, obrazenia: 28, odnowienie: 6, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' },
    wybuchCH: { zamach: 0.7, promien: 170, obrazenia: 26, odnowienie: 5, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' },
    skok: { zamach: 0.45, lot: 0.5, wysokosc: 170, obrazenia: 20, zasieg: 110, ogluszenie: 0.5, ciosy: 1, obrazeniaSzalu: 6, coSzal: 0.3, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' },
    kule: { zamach: 0.6, ile: 3, obrazenia: 22, promien: 70, rozrzut: 140, odnowienie: 8, ogien: { czas: 2, obrazenia: 6 }, dzwiek: 'assets/dzwieki/balkar/rzut.ogg' }
  },
  trudny: { mechanika: 'Meteory od początku walki, przegrzanie przychodzi szybciej, a wypalenie trwa krócej.', zdrowie: 4800, przerwa: 0.45,
    przegrzanie: { co: 4, ile: 10, odstep: 0.26, obrazenia: 14, wypalenie: 2 }, fazy: { 1: { dodaj: ['kule'] } } }
};


// ===== Rozdział 12: Ostatnia próba =====
// Golem Trzech Koron — wykuty przez krasnoludów z Nerudii, nasycony magią ziemi i ognia. klatkiGL: ataki blokGL, szarzaGL, piescGL, kamienGL, kolceGL, promienGL (opis w PORADNIKU, sekcja 49).
//  I   Strażnik Koron — tarcza, szarża (trafi = ogłusza i dobija pięściami; chybi = golem uderza w mur i stoi ogłuszony), głazy
//  II  Runy ognia     — dochodzą ognisty promień z rdzenia (podąża za bohaterem, pod samym golemem nie sięga) i kamienne kolce z nieba
//  III Rozżarzony rdzeń — podwójna szarża, dwa głazy naraz, kolce spadają same co kilka sekund; po promieniu rdzeń się przegrzewa (+50% obrażeń)
BOSSOWIE.golem = {
  nazwa: 'Golem Trzech Koron', tytul: 'Ostatnia próba Championa', postac: 'golem', skala: 1, szerokoscCiala: 130, klatkiGL: true, zostajeCialo: true,
  zdrowie: 5200, doswiadczenie: 1200, szybkosc: 105, przerwa: 0.75,
  dzwieki: { ryk: 'assets/dzwieki/nadu/ryk.ogg', trafiony: 'assets/dzwieki/nadu/trafiony.ogg', smierc: 'assets/dzwieki/balkar/wybuch.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Strażnik Koron', ataki: ['blokGL', 'szarzaGL', 'piescGL', 'kamienGL', 'podejscie'] },
    { od: 0.66, nazwa: 'Runy ognia', animacja: 'ryk', czasAnimacji: 1.4, zar: true, przyspieszenie: 1.08,
      ataki: ['blokGL', 'szarzaGL', 'piescGL', 'kamienGL', 'promienGL', 'kolceGL', 'podejscie'] },
    { od: 0.33, nazwa: 'Rozżarzony rdzeń', animacja: 'ryk', czasAnimacji: 1.6, zar: true, przyspieszenie: 1.18, deszczGL: { co: 7, ile: 3, obrazenia: 18 },
      ataki: ['blokGL', 'szarzaGL', 'piescGL', 'kamienGL', 'promienGL', 'kolceGL'] }
  ],
  ataki: {
    podejscie: {},
    blokGL:    { czas: 2.2, obrot: 0.45, progKontry: 3, zamachKontry: 0.25, doskok: 420, zasieg: 170, obrazenia: 26, ogluszenie: 0.6, odnowienie: 5, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    szarzaGL:  { zamach: 0.6, zamachKolejny: 0.35, predkosc: 1250, obrazenia: 30, ogluszenie: 1.3, oszolomMur: 2.2, razy: 1, razyWFazie3: 1, odnowienie: 4, dzwiek: 'assets/dzwieki/nadu/ryk.ogg', dzwiekMur: 'assets/dzwieki/balkar/wybuch.ogg' },
    piescGL:   { zamach: 0.55, zasieg: 210, obrazenia: 32, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    kamienGL:  { zamach: 0.85, lot: 0.95, ile: 1, dodatkoweWFazie3: 1, obrazenia: 28, odnowienie: 4, dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
    kolceGL:   { zamach: 0.7, ile: 6, co: 0.2, ostrzezenie: 0.9, obrazenia: 22, promien: 42, odnowienie: 6, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' },
    promienGL: { zamach: 1.0, czas: 3, sledzenie: 300, martwaStrefa: 120, obrazenia: 11, obrazeniaOgnia: 5, ogienCzas: 2.2, dluzejWFazie3: 1.35, przegrzanie: 2.4, odnowienie: 9, dzwiek: 'assets/dzwieki/balkar/wybuch.ogg' }
  },
  trudny: { mechanika: 'Promień i kolce już od pierwszej fazy, promień szybciej podąża za bohaterem, szarża w III fazie jest potrójna, a kontra tarczą przychodzi po dwóch sparowanych ciosach.', zdrowie: 9000, przerwa: 0.55,
    fazy: { 1: { dodaj: ['promienGL', 'kolceGL'] }, 3: { deszczGL: { co: 5, ile: 4, obrazenia: 22 } } },
    ataki: { promienGL: { sledzenie: 420, czas: 3.4 }, blokGL: { progKontry: 2, obrot: 0.3 }, kolceGL: { ile: 8 }, szarzaGL: { predkosc: 1400, zamach: 0.5, razyWFazie3: 2 } } }
};

// ===== Kampania Trolli, Rozdział 1 =====
// Ume'zar, Strażnik Progu — sprawdza młodych szamanów Hataxi. Trzy fazy = trzy maski. klatkiUM, ataki opisane w PORADNIKU, sekcja 51.
//  I   Maska Rysia    — znika we mgle (prawdziwe oczy świecą do końca, fałszywe gasną) i skacze, doskakuje z pazurami
//  II  Maska Węża     — pluje jadem (kałuże), woła węże spod ziemi, zaciska krąg węży (bezpieczny tylko słup światła)
//  III Maska Przodka  — bije w bęben (fale po ziemi) i wyrywa duszę z ciała: kto zdąży wrócić, zastaje bossa odsłoniętego
//  Walka kończy się przy 10% zdrowia (kapituluje).
BOSSOWIE.umezar = {
  nazwa: "Ume'zar", tytul: 'Strażnik Progu', postac: 'umezar', skala: 1, szerokoscCiala: 92, klatkiUM: true, zostajeCialo: true, kapituluje: 0.1,
  zdrowie: 1850, doswiadczenie: 160, szybkosc: 120, przerwa: 0.8,
  dzwieki: { ryk: 'assets/dzwieki/umezar/ryk.ogg', trafiony: ['assets/dzwieki/umezar/trafiony-1.ogg', 'assets/dzwieki/umezar/trafiony-2.ogg'], smierc: 'assets/dzwieki/umezar/ryk.ogg' },
  fazy: [
    { od: 1.0, nazwa: 'Maska Rysia', pierwszy: 'skokUM', ataki: ['skokUM', 'pazurUM', 'podejscie'] },
    { od: 0.68, nazwa: 'Maska Węża', pierwszy: 'kragUM', animacja: 'waz_wzywa', czasAnimacji: 1.5, ataki: ['plucieUM', 'wezeUM', 'kragUM', 'podejscie'] },
    { od: 0.38, nazwa: 'Maska Przodka', pierwszy: 'wyrwanieUM', animacja: 'przodek_stoi', czasAnimacji: 1.6, przyspieszenie: 1.06, ataki: ['bebenUM', 'wyrwanieUM', 'skokUM', 'plucieUM'] }
  ],
  ataki: {
    podejscie:  {},
    skokUM:     { ile: 2, dodatkoweWFazie3: 0, zamach: 1.0, lot: 0.52, odslona: 1.3, obrazenia: 15, odnowienie: 7, dzwiek: 'assets/dzwieki/umezar/pazur.ogg', dzwiekMgly: 'assets/dzwieki/umezar/mgla.ogg' },
    pazurUM:    { zamach: 0.55, doskok: 520, zasieg: 165, obrazenia: 14, dzwiek: 'assets/dzwieki/umezar/pazur.ogg' },
    plucieUM:   { zamach: 0.7, ile: 3, rozrzut: 150, obrazenia: 10, czas: 5, odnowienie: 4, dzwiek: 'assets/dzwieki/umezar/jad.ogg' },
    wezeUM:     { zamach: 0.5, ile: 5, co: 0.45, ostrzezenie: 0.65, obrazenia: 12, odnowienie: 3, dzwiek: 'assets/dzwieki/umezar/waz.ogg' },
    kragUM:     { zamach: 1.5, promien: 80, obrazenia: 20, odnowienie: 9, dzwiek: 'assets/dzwieki/umezar/waz.ogg', dzwiekOstrz: 'assets/dzwieki/umezar/syk.ogg' },
    bebenUM:    { zamach: 0.6, ile: 3, co: 0.85, predkosc: 460, obrazenia: 11, odnowienie: 3, dzwiek: 'assets/dzwieki/umezar/beben.ogg' },
    wyrwanieUM: { zamach: 1.1, czas: 6.5, coFala: 1.5, odslona: 2.8, bonusObrazen: 1.4, obrazenia: 36, odnowienie: 15, dzwiek: 'assets/dzwieki/umezar/krzyk.ogg' }
  },
  trudny: { mechanika: "Ume'zar nosi dwie maski naraz: pluje jadem już jako Ryś, skacze z mgły jako Wąż, a w ostatniej fazie używa wszystkiego. Na powrót do ciała jest mniej czasu.", zdrowie: 5200, przerwa: 0.55,
    fazy: { 1: { dodaj: ['plucieUM'] }, 2: { dodaj: ['skokUM'] }, 3: { dodaj: ['wezeUM', 'kragUM'] } },
    ataki: { skokUM: { ile: 2, zamach: 0.85, odslona: 1.1 }, wyrwanieUM: { czas: 4.6, coFala: 1.15 }, bebenUM: { ile: 4 }, kragUM: { zamach: 1.25, promien: 68 } } }
};
