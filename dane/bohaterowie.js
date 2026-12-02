// ============================================================
//  ORTHALIS — BOHATEROWIE
//  Każdy bohater to osobny blok. Nowego bohatera dodajesz, kopiując
//  blok Redana i zmieniając nazwę (np. BOHATEROWIE.lyra = { ... }).
//  W pliku misji wpisujesz, którym bohaterem się gra: bohater: 'redan'
//
//  TYPY UMIEJĘTNOŚCI (pole "typ") — gotowe ruchy, które możesz przypisać:
//    'kombo'  – seria 3 cięć bronią (trzymanie klawisza = kolejne ciosy)
//    'tarcza' – pchnięcie tarczą, ogłusza, blokuje ciosy i pociski z przodu
//    'szarza' – rozpęd do przodu przez wrogów
//    'wir'    – obrót z bronią, rani wszystko dookoła (pole "uderzenia" = ile razy)
//    'skok'   – wyskok i uderzenie w ziemię z falą uderzeniową
//    'pocisk' – rzut / strzał pociskiem przed siebie (pole "predkosc")
//
//  ikona:  obrazek na pasku umiejętności (PNG, najlepiej kwadrat 128×128),
//          np. 'assets/ikony/ciecie.png'. Puste = ikona rysowana przez grę.
//  dzwiek: odtwarzany przy użyciu umiejętności. dzwiekTrafienia: gdy trafi wroga.
//  Pliki dźwiękowe: .mp3, .ogg lub .wav w assets/dzwieki/
// ============================================================

const BOHATEROWIE = {};

BOHATEROWIE.redan = {
  imie: 'Redan',
  postac: 'redan',          // wygląd z dane/postacie.js
  skala: 0.30,              // wielkość na ekranie
  zdrowie: 260,
  szybkosc: 240,            // szybkość chodzenia
  skok: 760,                // siła skoku
  dzwieki: {
    obrazenia: '',          // gdy Redan dostanie cios
    smierc: '',             // gdy Redan polegnie
    blok: '',               // gdy tarcza zablokuje cios
    skok: '',               // skok Spacją
    ladowanie: ''           // lądowanie po skoku
  },
  umiejetnosci: {
    Q: { nazwa: 'Cięcie', typ: 'kombo', obrazenia: 22, odnowienie: 0.36,
         opis: 'Seria trzech cięć mieczem (trzymaj Q).',
         ikona: 'assets/ikony/Redan/Q.png', dzwiek: '', dzwiekTrafienia: '' },
    W: { nazwa: 'Uderzenie tarczą', typ: 'tarcza', obrazenia: 18, odnowienie: 4, ogluszenie: 1.5,
         opis: 'Pchnięcie tarczą, ogłusza wrogów i blokuje ciosy z przodu.',
         ikona: 'assets/ikony/Redan/W.png', dzwiek: '', dzwiekTrafienia: '' },
    E: { nazwa: 'Szarża', typ: 'szarza', obrazenia: 30, odnowienie: 6,
         opis: 'Rozpęd przez wrogów z tarczą przed sobą.',
         ikona: 'assets/ikony/Redan/E.png', dzwiek: '', dzwiekTrafienia: '' },
    R: { nazwa: 'Wir ostrzy', typ: 'wir', obrazenia: 20, odnowienie: 9, uderzenia: 3,
         opis: 'Seria obrotowych cięć wokół siebie.',
         ikona: 'assets/ikony/Redan/R.png', dzwiek: '', dzwiekTrafienia: '' },
    Shift: { nazwa: 'Skok bojowy', typ: 'skok', obrazenia: 45, odnowienie: 10,
         opis: 'Wyskok i uderzenie w ziemię z falą uderzeniową.',
         ikona: 'assets/ikony/Redan/S.png', dzwiek: '', dzwiekTrafienia: '' }
  }
};
