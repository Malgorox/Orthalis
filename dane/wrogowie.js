// ============================================================
//  ORTHALIS — WROGOWIE (zwykłe moby)
//  Jeden blok = jeden typ wroga. Zmiana tutaj działa we wszystkich misjach.
//  Nazwę bloku (np. bandit) wpisujesz w falach w pliku misji.
//
//  typ:  'wrecz'   – podchodzi i tnie bronią
//        'dystans' – trzyma dystans i rzuca nożami (pole "predkoscPocisku")
//        'ciezki'  – wolny, uderza w ziemię z falą, nie da się go przewrócić ciosem
//        'wilk'    – zwierzę rzucające się na bohatera (skacze z pazurami, czasem wyje)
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
