// ============================================================
//  ORTHALIS — USTAWIENIA OGÓLNE
//  Grafiki ekranów, muzyka menu, dźwięki interfejsu, sterowanie.
//  Pusty tekst '' = gra użyje wbudowanego dźwięku zastępczego.
//  Instrukcja: plik PORADNIK.txt
// ============================================================

const EKRANY = {
  logowanie: 'assets/ekrany/logowanie.jpg',   // tło ekranu logowania
  menu:      'assets/ekrany/menu.jpg',        // tło menu głównego (z napisem ORTHALIS)
  kampania:  'assets/ekrany/kampania.jpg'     // tło zakładki Kampania i Bestiariusza
};

// Muzyka grająca w menu (logowanie, menu, kampania, bestiariusz).
// Każda misja ma własną muzykę — ustawiasz ją w pliku misji.
const MUZYKA_MENU = 'assets/muzyka/glowna.mp3';

// Dźwięki interfejsu i wydarzeń w grze (wspólne dla wszystkich misji)
const DZWIEKI_OGOLNE = {
  klik:            'assets/dzwieki/ogolne/klik.ogg',   // kliknięcie przycisku w menu
  dalejDialog:     'assets/dzwieki/ogolne/dalej.ogg',   // przewinięcie linijki dialogu Spacją
  startFazy:       'assets/dzwieki/ogolne/start-fazy.ogg',   // zamknięcie areny, początek fazy
  fazaUkonczona:   'assets/dzwieki/ogolne/faza-ukonczona.ogg',   // wszystkie fale pokonane
  leczenie:        'assets/dzwieki/ogolne/leczenie.ogg',   // podniesienie kuli zdrowia
  zwyciestwo:      'assets/dzwieki/ogolne/zwyciestwo.ogg',   // misja ukończona
  porazka:         'assets/dzwieki/ogolne/porazka.ogg'    // śmierć bohatera
};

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
  pauza: 'Esc'
};

// Kto mówi w dialogach -> czyj portret pokazać w okienku rozmowy.
// Lewa strona = imię dokładnie tak, jak w dialogach. Prawa = postać z dane/postacie.js
// albo ścieżka do obrazka portretu (np. 'assets/portrety/kapitan.png').
const PORTRETY = {
  'Redan':   'redan',
  'Kapitan': 'kapitan',
  'Garros':  'garros',
  'Bandyta': 'bandyta'
};
