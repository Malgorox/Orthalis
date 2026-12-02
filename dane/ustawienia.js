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
  klik:            '',   // kliknięcie przycisku w menu
  dalejDialog:     '',   // przewinięcie linijki dialogu Spacją
  startFazy:       '',   // zamknięcie areny, początek fazy
  fazaUkonczona:   '',   // wszystkie fale pokonane
  leczenie:        '',   // podniesienie zielonej mikstury
  zwyciestwo:      '',   // misja ukończona
  porazka:         ''    // śmierć bohatera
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
