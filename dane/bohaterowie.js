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
//  Kilka plików w nawiasie [ 'a.ogg', 'b.ogg' ] = gra losuje jeden (mniej monotonnie).
//
//  tytul, bron, wyglad, opis: tekst na ekranie Bohater (jak w Bestiariuszu)
//  klasa / drzewko: nazwa klasy i drzewko talentów z dane/rozwoj.js
//  zasob: pasek zasobu klasy (u Wojownika Szał). koszt w umiejętności = ile zasobu zużywa.
//    zaTrafienie – ile zasobu daje zamach umiejętnością typu 'kombo', który kogoś trafi (raz na zamach)
//    zaObrazenia – ile zasobu daje otrzymany cios
//    spadek      – ile zasobu ubywa na sekundę poza walką (po "opoznienie" sekundach)
// ============================================================

const BOHATEROWIE = {};

BOHATEROWIE.redan = {
  imie: 'Redan',
  klasa: 'Wojownik',
  tytul: 'Rekrut Królestwa Valdoru',
  bron: 'Długi miecz i tarcza z herbem złotego lwa Valdoru.',
  wyglad: 'Młody rycerz w lśniącej płytowej zbroi, z czerwonym pióropuszem na hełmie.',
  opis: 'Syn kowala z przygranicznej wsi Brenna. Gdy bandyci spalili kuźnię jego ojca, Redan przysiągł, że nikt więcej nie zostanie bez obrony. Wstąpił do królewskiej armii Valdoru jako zwykły rekrut, bez tytułu i majątku, z mieczem wykutym jeszcze ręką ojca. Nie jest najsilniejszy ani najbardziej doświadczony, ale nigdy się nie cofa.',
  drzewko: 'redan',         // drzewko talentów Redana z dane/rozwoj.js
  postac: 'redan_klatki',   // wygląd z dane/postacie.js ('redan' = stara wersja z części, skala 0.30)
  skala: 0.70,              // wielkość na ekranie
  zdrowie: 250,
  szybkosc: 240,            // szybkość chodzenia
  skok: 700,                // siła skoku
  zasob: { nazwa: 'Szał', max: 100, kolor: '#c0392b', zaTrafienie: 6, zaObrazenia: 5, spadek: 6, opoznienie: 3 },
  dzwieki: {
    obrazenia: ['assets/dzwieki/redan/obrazenia-1.ogg', 'assets/dzwieki/redan/obrazenia-2.ogg'],          // gdy Redan dostanie cios
    smierc: 'assets/dzwieki/redan/smierc.ogg',             // gdy Redan polegnie
    blok: 'assets/dzwieki/redan/blok.ogg',               // gdy tarcza zablokuje cios
    skok: ['assets/dzwieki/redan/skok-1.ogg', 'assets/dzwieki/redan/skok-2.ogg', 'assets/dzwieki/redan/skok-3.ogg'],               // skok Spacją
    ladowanie: 'assets/dzwieki/redan/ladowanie.ogg'           // lądowanie po skoku
  },
  umiejetnosci: {
    Q: { nazwa: 'Cięcie', typ: 'kombo', obrazenia: 20, odnowienie: 0.36,
         opis: 'Seria trzech cięć mieczem (trzymaj Q). Każde trafienie daje Szał.',
         ikona: 'assets/ikony/Redan/Q.png',
         dzwiek: ['assets/dzwieki/redan/q-zamach-1.ogg', 'assets/dzwieki/redan/q-zamach-2.ogg', 'assets/dzwieki/redan/q-zamach-3.ogg'],
         dzwiekTrafienia: ['assets/dzwieki/redan/q-trafienie-1.ogg', 'assets/dzwieki/redan/q-trafienie-2.ogg', 'assets/dzwieki/redan/q-trafienie-3.ogg'] },
    W: { nazwa: 'Uderzenie tarczą', typ: 'tarcza', obrazenia: 10, odnowienie: 5, koszt: 20, ogluszenie: 1.0,
         opis: 'Pchnięcie tarczą, ogłusza wrogów i blokuje ciosy z przodu.',
         ikona: 'assets/ikony/Redan/W.png',
         dzwiek: 'assets/dzwieki/redan/w-tarcza.ogg', dzwiekTrafienia: 'assets/dzwieki/redan/w-trafienie.ogg' },
    E: { nazwa: 'Szarża', typ: 'szarza', obrazenia: 30, odnowienie: 6, koszt: 25,
         opis: 'Rozpęd przez wrogów z tarczą przed sobą.',
         ikona: 'assets/ikony/Redan/E.png',
         dzwiek: 'assets/dzwieki/redan/e-szarza.ogg', dzwiekTrafienia: 'assets/dzwieki/redan/e-trafienie.ogg' },
    R: { nazwa: 'Wir ostrzy', typ: 'wir', obrazenia: 15, odnowienie: 10, koszt: 40, uderzenia: 3,
         opis: 'Seria obrotowych cięć wokół siebie.',
         ikona: 'assets/ikony/Redan/R.png',
         dzwiek: 'assets/dzwieki/redan/r-wir.ogg', dzwiekTrafienia: ['assets/dzwieki/redan/r-trafienie-1.ogg', 'assets/dzwieki/redan/r-trafienie-2.ogg'] },
    Shift: { nazwa: 'Skok bojowy', typ: 'skok', obrazenia: 25, odnowienie: 10, koszt: 50,
         opis: 'Wyskok i uderzenie w ziemię z falą uderzeniową.',
         ikona: 'assets/ikony/Redan/S.png',
         dzwiek: 'assets/dzwieki/redan/s-skok.ogg', dzwiekTrafienia: 'assets/dzwieki/redan/s-uderzenie.ogg' }
  }
};
