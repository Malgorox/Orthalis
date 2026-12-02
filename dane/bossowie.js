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
