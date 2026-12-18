// ============================================================
//  ORTHALIS — USTAWIENIA OGÓLNE
//  Grafiki ekranów, muzyka menu, dźwięki interfejsu, sterowanie.
//  Pusty tekst '' = gra użyje wbudowanego dźwięku zastępczego.
//  Instrukcja: plik PORADNIK.txt
// ============================================================

const EKRANY = {
  logowanie: 'assets/ekrany/logowanie.jpg',   // tło ekranu logowania
  menu:      'assets/ekrany/menu.jpg',        // tło menu głównego (z napisem ORTHALIS)
  kampania:  'assets/ekrany/kampania.jpg',    // tło zakładki Kampania i Bestiariusza
  bohater:   'assets/ekrany/bohater.jpg'      // tło zakładki Bohater (gdy brak pliku – tło kampanii)
};

// Muzyka grająca w menu (logowanie, menu, kampania, bestiariusz).
// Każda misja ma własną muzykę — ustawiasz ją w pliku misji.
const MUZYKA_MENU = 'assets/muzyka/glowna.mp3';

// Dźwięki interfejsu i wydarzeń w grze (wspólne dla wszystkich misji)
const DZWIEKI_OGOLNE = {
  klik:            '',   // kliknięcie przycisku w menu
  dalejDialog:     '',   // przewinięcie linijki dialogu Spacją
  startFazy:       'assets/dzwieki/ogolne/start-fazy.ogg',   // zamknięcie areny, początek fazy
  fazaUkonczona:   'assets/dzwieki/ogolne/faza-ukonczona.ogg',   // wszystkie fale pokonane
  leczenie:        'assets/dzwieki/ogolne/leczenie.ogg',   // podniesienie kuli zdrowia
  zwyciestwo:      'assets/dzwieki/ogolne/zwyciestwo.ogg',   // misja ukończona
  porazka:         'assets/dzwieki/ogolne/porazka.ogg'    // śmierć bohatera
};

// Wygląd platform (w misji: platformy: [{ x, wysokosc, szerokosc, wyglad: 'drewno-male' }])
// gora = na jakiej wysokości obrazka (w pikselach od góry) jest powierzchnia, po której się chodzi
const PLATFORMY = {
  'drewno-male':  { obraz: 'assets/platformy/drewno-male.png',  gora: 12 },
  'drewno-duze':  { obraz: 'assets/platformy/drewno-duze.png',  gora: 19 },
  'drewno-kolce': { obraz: 'assets/platformy/drewno-kolce.png', gora: 33 },
  'kamien-maly':  { obraz: 'assets/platformy/kamien-maly.png',  gora: 55 },
  'kamien-flaga': { obraz: 'assets/platformy/kamien-flaga.png', gora: 80 },
  'skala':        { obraz: 'assets/platformy/skala.png',        gora: 26 },
  'lod':          { obraz: 'assets/platformy/lod.png',          gora: 22 },   // ośnieżona skała z soplami (Lodowy Szczyt)
  'galaz':        { obraz: 'assets/platformy/galaz.png',        gora: 20 },   // omszała gałąź z lianami (Puszcza Katurska)
  'ruiny':        { obraz: 'assets/platformy/ruiny.png',        gora: 6 },
  'arkana':       { obraz: 'assets/postacie/moc_fx/platforma.png', gora: 40 }   // lewitująca półka z Krainy Arkanicznej
};

// Pasek postępu misji u góry ekranu ('' = prosty pasek rysowany przez grę)
//  szerokosc = szerokość na ekranie (px); pasek = [x, y, szerokość, wysokość] toru w pikselach obrazka ramki;
//  napis = [x, y] środek tabliczki z nazwą, napisSzer = jej szerokość; procent = [x, y] środek kółka z procentem
const PASEK_POSTEPU = { ramka: 'assets/ekrany/pasek-postepu.png', wypelnienie: 'assets/ekrany/pasek-wypelnienie.png',
  szerokosc: 430, pasek: [194, 128, 2128, 66], napis: [1263, 46], napisSzer: 720, procent: [90, 163], tylkoMisja: false };

// Kula zdrowia — wypada czasem z pokonanych wrogów
const PRZEDMIOTY = {
  kulaZdrowia: {
    obraz: 'assets/przedmioty/kula-zdrowia.png',
    leczy: 0.18,     // ile zdrowia przywraca (0.18 = 18% maksymalnego)
    szansa: 0.18,    // szansa, że wypadnie z wroga (0.18 = 18%)
    wielkosc: 34     // średnica na ekranie (piksele)
  }
};

const STEROWANIE = {
  ruch: 'Strzałki ← →',
  skok: 'Spacja',
  zeskok: 'Strzałka ↓',
  umiejetnosci: ['Q', 'W', 'E', 'R', 'Shift'],
  pauza: 'P'
};

// Kto mówi w dialogach -> czyj portret pokazać w okienku rozmowy.
// Lewa strona = imię dokładnie tak, jak w dialogach. Prawa = postać z dane/postacie.js
// albo ścieżka do obrazka portretu (np. 'assets/portrety/kapitan.png').
const PORTRETY = {
  'Redan':   'assets/portrety/redan.png',
  'Kapitan': 'assets/portrety/lorat.png',
  'Lorat':   'assets/portrety/lorat.png',
  'Mael':    'assets/portrety/mael.png',
  'Strażnik': 'assets/portrety/straznik-kazoranu.png',
  'Nieznajomy': 'assets/portrety/nieznajomy.png',
  'Vlad':    'assets/portrety/vlad.png',
  'Matrox':  'assets/portrety/nieznajomy.png',
  'Kaz':     'assets/portrety/kaz.png',
  'Czarodziejka': 'assets/portrety/czarodziejka.png',
  'Morgrim': 'assets/portrety/morgrim.png',
  'Broks':   'assets/portrety/broks.png',
  'Wortes':  'assets/portrety/wortes.png',
  'Ondar':   'assets/portrety/ondar.png',
  'Strażnik Nerudii': 'assets/portrety/straznik-nerudii.png',
  'Prorok':  'assets/portrety/prorok.png',
  'Thorvald': 'assets/portrety/thorvald.png',
  'Aranshe': 'assets/portrety/aranshe.png',
  'Naquil': 'assets/portrety/naquil.png',
  'Wazzum': 'assets/portrety/wazzum.png',
  'Ajris': 'assets/portrety/ajris.png',
  'Nadina': 'assets/portrety/nadina.png',
  'Tomir': 'assets/portrety/tomir.png',
  'Wiązacz': 'assets/portrety/wiazacz.png',
  'Generał Koraga': 'assets/portrety/general.png',
  'Korag':   'assets/portrety/korag.png',
  'Zakapturzony mag': 'assets/portrety/mag.png',
  'Harlan':  'assets/portrety/harlan.png',
  'Strażnik Arcanonu': 'assets/portrety/straznik-arcanonu.png',
  'Troll': 'assets/portrety/troll.png',
  'Makako': 'assets/portrety/makako.png',
  'Durgan': 'assets/portrety/wladca_oreza.png',
  'Strażnik bramy': 'assets/portrety/wladca_oreza.png',
  "Dra'kiks": 'assets/portrety/drakiks.png',
  'Volatox': 'assets/portrety/volatox.png',
  'Lodowy troll': 'assets/portrety/drakiks.png',
  'Malgorox': 'assets/portrety/mag.png',
  'Posłaniec': 'assets/portrety/straznik-arcanonu.png',
  'Zulin': 'assets/portrety/zulin.png',
  'Darkas': 'assets/portrety/darkas.png',
  'Talan': 'assets/portrety/talan.png',
  "Ume'zar": 'assets/portrety/umezar.png',
  'Uczeń': 'assets/portrety/mozuka.png',
  'Głos przodków': 'assets/bestiariusz/ikony/hataxi_duch.png',
  'Opowieść': 'assets/kronika/ikony/ksiega.png',
  'Barny': 'assets/portrety/barny.png',
  'Corvin': 'assets/portrety/corvin.png',
  'Herold': 'assets/portrety/straznik-kazoranu.png',
  "Mo'zuka": 'assets/portrety/mozuka.png',
  "Ra'kali": 'assets/portrety/rakali.png',
  'Derakti': 'assets/portrety/drakiks.png',
  "Na'kari": 'assets/portrety/troll.png',
  'Zwiadowca': 'assets/portrety/straznik-nerudii.png',
  'Zniewolony': 'assets/portrety/troll.png',
  'Tropiciel': 'assets/portrety/troll.png',
  'Wojownik trolli': 'assets/portrety/troll.png',
  'Łowca trolli': 'assets/portrety/troll.png',
  'Aldric':  'assets/portrety/aldric.png',
  'Seraphine': 'assets/portrety/seraphine.png',
  'Vael':    'assets/portrety/vael.png',
  'Brom':    'assets/portrety/brom.png',
  'Kapłan Dzieci Ziemi': 'assets/bestiariusz/ikony/kultysta.png',
  'Bestia Redana':  'assets/portrety/bestia_redana.png',
  'Bestia Matroxa': 'assets/portrety/bestia_matroxa.png',
  'Garros':  'assets/portrety/garros.png',
  'Bandyta': 'assets/portrety/bandyta.png',
  'Nadu':    'assets/bestiariusz/ikony/nadu.png',
  'Balkar':  'assets/bestiariusz/ikony/balkar.png'
};

// Wersja gry w prawym dolnym rogu: numer i krótka nazwa tego, co się zmieniło.
// Claude podnosi numer przy każdej zmianie (0.4.5 -> 0.4.6), a środkową liczbę przy nowym rozdziale (0.5.0).
const WERSJA_GRY = { numer: '0.5.9', nazwa: 'Przed obliczem Czterech' };
