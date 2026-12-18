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
//  staty: co pokazuje zakładka Bohater. Gotowe: 'zdrowie', 'obrazenia', 'kryt', 'odnowienia', 'pancerz', 'zasob'.
//    Własne: { nazwa, klucz (efekt talentu z rozwoj.js), baza (wartość bez talentów), format: '+%' | '%' | 's' | '' }.
//    Bez pola staty: zdrowie, obrażenia, kryt, odnowienia, redukcja obrażeń, zasób.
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
    ladowanie: 'assets/dzwieki/redan/ladowanie.ogg',          // lądowanie po skoku
    kroki: ['assets/dzwieki/redan/kroki-1.ogg', 'assets/dzwieki/redan/kroki-2.ogg', 'assets/dzwieki/redan/kroki-3.ogg', 'assets/dzwieki/redan/kroki-4.ogg'],   // kroki w zbroi przy biegu
    krokiTempo: 0.475                                         // dopasowane do klatek biegu (większa liczba = częściej)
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
  },
  // Redan jako towarzysz (Rozdział 12): walczy wręcz, 25% obrażeń, nie ma zdrowia
  towarzysz: {
    styl: 'wojownik', mnoznik: 0.25,
    atak:   { obrazenia: 24, odnowienie: 0.7 },                  // cięcie mieczem
    tarcza: { obrazenia: 12, ogluszenie: 0.6, odnowienie: 6 },   // uderzenie tarczą
    szarza: { obrazenia: 32, odnowienie: 9 }                     // szarża
  }
};

// Gdy Redan idzie jako towarzysz (walczy sam, 25% obrażeń)
BOHATEROWIE.redan.towarzysz = {
  styl: 'wojownik', mnoznik: 0.25,
  atak:   { obrazenia: 22, odnowienie: 0.7 },                 // cięcie mieczem
  tarcza: { obrazenia: 10, ogluszenie: 1.0, odnowienie: 6 },   // uderzenie tarczą
  szarza: { obrazenia: 30, odnowienie: 9 }                     // szarża przez wrogów
};

// Matrox — łotrzyk z Bractwa Szarego Kruka (Łotrzyk, zasób: Energia — sama się odnawia, pole regen = ile na sekundę)
//  Nowe typy umiejętności: 'noze' (rzut kilkoma nożami: pole ile), 'cien' (teleport za plecy wroga, pewny kryt),
//  'trucizna' (przez "czas" s ciosy zatruwają: obrazeniaNaSek, czasTrucizny), 'znikniecie' (niewidzialność na "czas" s;
//  wrogowie tracą cel, pierwszy cios z ukrycia zadaje podwójne obrażenia)
BOHATEROWIE.matrox = {
  imie: 'Matrox',
  klasa: 'Łotrzyk',
  tytul: 'Cień Bractwa Szarego Kruka',
  bron: 'Dwa sztylety, noże do rzucania i fiolki z trucizną.',
  wyglad: 'Szczupły łotrzyk w czarnej skórzanej zbroi, z głębokim kapturem i maską zakrywającą dolną część twarzy.',
  opis: 'Członek Bractwa Szarego Kruka — tajnej służby króla Kaza. Kruki potrafią wtopić się w tłum i uderzyć z cienia, zanim ktokolwiek zauważy, że tam byli. Matrox został wysłany na szlak, by zbadać ataki wilkołaków, i trafił do klatki Vlada. Od kiedy Redan go uwolnił, ma u niego dług, który zamierza spłacić.',
  drzewko: 'matrox',
  odblokowanie: 'ludzie-2',   // pojawia się w menu Bohater dopiero po ukończeniu tej misji (uwolnienie z klatki)
  postac: 'matrox',
  skala: 0.56,
  zdrowie: 210,
  szybkosc: 275,
  skok: 760,
  zasob: { nazwa: 'Energia', max: 100, kolor: '#e8c84a', regen: 16, zaTrafienie: 0, zaObrazenia: 0 },
  staty: ['zdrowie', 'obrazenia', 'kryt', { nazwa: 'Obrażenia trucizny', klucz: 'truciznaMn', format: '+%' }, { nazwa: 'Unik', klucz: 'unik', format: '%' }, 'zasob'],
  dzwieki: {
    obrazenia: ['assets/dzwieki/matrox/obrazenia-1.ogg', 'assets/dzwieki/matrox/obrazenia-2.ogg'],
    smierc: 'assets/dzwieki/matrox/smierc.ogg',
    skok: ['assets/dzwieki/matrox/skok-1.ogg', 'assets/dzwieki/matrox/skok-2.ogg', 'assets/dzwieki/matrox/skok-3.ogg'],
    ladowanie: 'assets/dzwieki/matrox/ladowanie.ogg',
    kroki: ['assets/dzwieki/matrox/kroki-1.ogg', 'assets/dzwieki/matrox/kroki-2.ogg', 'assets/dzwieki/matrox/kroki-3.ogg', 'assets/dzwieki/matrox/kroki-4.ogg'],   // ciche, miękkie kroki w skórzanych butach
    krokiTempo: 0.475
  },
  umiejetnosci: {
    Q: { nazwa: 'Cięcie sztyletami', typ: 'kombo', obrazenia: 15, odnowienie: 0.28,
         opis: 'Szybka seria trzech ciosów sztyletami (trzymaj Q).', ikona: 'assets/ikony/Matrox/Q.png',
         dzwiek: ['assets/dzwieki/matrox/q-zamach-1.ogg', 'assets/dzwieki/matrox/q-zamach-2.ogg', 'assets/dzwieki/matrox/q-zamach-3.ogg'], dzwiekTrafienia: ['assets/dzwieki/matrox/q-trafienie-1.ogg', 'assets/dzwieki/matrox/q-trafienie-2.ogg', 'assets/dzwieki/matrox/q-trafienie-3.ogg'] },
    W: { nazwa: 'Rzut nożami', typ: 'noze', obrazenia: 14, ile: 3, predkosc: 950, odnowienie: 3, koszt: 25,
         opis: 'Wachlarz noży rzuconych przed siebie.', ikona: 'assets/ikony/Matrox/W.png',
         dzwiek: 'assets/dzwieki/matrox/w-noze.ogg', dzwiekTrafienia: 'assets/dzwieki/matrox/q-trafienie-2.ogg' },
    E: { nazwa: 'Krok w cień', typ: 'cien', obrazenia: 38, zasieg: 420, odnowienie: 7, koszt: 35,
         opis: 'Znika i pojawia się za plecami najbliższego wroga — pewny cios krytyczny.', ikona: 'assets/ikony/Matrox/E.png',
         dzwiek: 'assets/dzwieki/matrox/e-cien.ogg', dzwiekTrafienia: 'assets/dzwieki/matrox/q-trafienie-3.ogg' },
    R: { nazwa: 'Zatrute ostrza', typ: 'trucizna', czas: 8, obrazeniaNaSek: 10, czasTrucizny: 4, odnowienie: 18, koszt: 30,
         opis: 'Przez 8 s każdy cios zatruwa wroga (obrażenia co pół sekundy).', ikona: 'assets/ikony/Matrox/R.png',
         dzwiek: 'assets/dzwieki/matrox/r-trucizna.ogg' },
    Shift: { nazwa: 'Zniknięcie', typ: 'znikniecie', czas: 3, odnowienie: 15, koszt: 40,
         opis: 'Znika w cieniu na 3 s. Wrogowie tracą cel, a pierwszy cios z ukrycia zadaje podwójne obrażenia.', ikona: 'assets/ikony/Matrox/S.png',
         dzwiek: 'assets/dzwieki/matrox/s-znikniecie.ogg' }
  },
  towarzysz: {
    styl: 'lotrzyk', mnoznik: 0.25,
    atak:     { obrazenia: 16, odnowienie: 0.6 },               // cięcie sztyletami (2 ciosy)
    rzut:     { obrazenia: 14, ile: 2, odnowienie: 4 },          // rzut nożami
    cien:     { obrazenia: 40, odnowienie: 9 },                  // krok w cień + cios w plecy
    trucizna: { czas: 6, czasDot: 4, obrazeniaNaSek: 10, odnowienie: 16 }   // zatrute ostrza
  }
};

// Nadina — krasnoludzka czarodziejka wody z Nerudii (grywalna od Rozdziału 10). Zasób: Mana — sama się odnawia,
//  a dużo szybciej, gdy Nadina stoi we własnej kałuży (regenKaluza = mnożnik).
//  Chłód: lodowe zaklęcia (pole chlod) dokładają wrogowi ładunki Chłodu (każdy spowalnia). Przy 3 ładunkach wróg zamarza
//  (czasZamrozenia z R). Boss nie zamarza — zamiast tego jest mocno spowolniony. Fala roztrzaskuje zamrożonych (podwójne obrażenia).
//  Nowe typy umiejętności: 'odlamek' (lodowy pocisk; trzymaj klawisz = seria), 'fala' (odpycha, zostawia kałużę),
//  'mgla' (lecząca mgła wokół Nadiny: leczy ją, spowalnia wrogów w środku), 'wiezienie' (wybuch mrozu: zamraża wszystkich w promieniu),
//  'slizg' (ślizg po lodzie przez wrogów, zostawia lodowy ślad)
BOHATEROWIE.nadina = {
  imie: 'Nadina',
  klasa: 'Czarodziejka wody',
  tytul: 'Najlepsza czarodziejka wody w Nerudii',
  bron: 'Woda w każdej postaci: strumień, lód i lecząca mgła.',
  wyglad: 'Niska, krępa krasnoludka o piegowatej, surowej twarzy i rudych warkoczach. Nosi spłowiałą granatową tunikę, stalowy naramiennik i skórzane karwasze z runami wody.',
  opis: 'Najzdolniejsza czarodziejka wody w królestwie Thorvalda. Czuje żywiołaki wody tak, jak inni czują wiatr na twarzy — wie, kiedy są szczęśliwe, a kiedy cierpią. Gdy w Brennie zobaczyła spętane żywiołaki, przysięgła, że nie spocznie, dopóki ostatni łańcuch nie pęknie. Mówi, co myśli, nie lubi, gdy ktoś się dziwi krasnoludce, która woli wodę od kamienia, i potrafi przemienić strumień w lód szybciej, niż wróg zdąży unieść broń.',
  drzewko: 'nadina',
  odblokowanie: 'ludzie-9',   // widoczna w menu Bohater po Rozdziale 9 (można rozdać talenty przed Rozdziałem 10)
  dolaczaZ: 'redan',          // pierwszy raz dołącza z takim doświadczeniem, jakie ma Redan (nie zaczyna od 1 poziomu)
  postac: 'nadina',
  skala: 1,
  zdrowie: 210,
  szybkosc: 228,
  skok: 690,
  zasob: { nazwa: 'Mana', max: 100, kolor: '#3fa9ff', regen: 9, regenKaluza: 2.4 },
  staty: ['zdrowie', 'obrazenia', { nazwa: 'Obrażenia fali', klucz: 'falaMn', format: '+%' }, { nazwa: 'Czas zamrożenia', klucz: 'zamrozCzas', baza: 3, format: 's' }, { nazwa: 'Leczenie mgły', klucz: 'mglaLeczy', format: '+%' }, 'zasob'],
  dzwieki: {
    obrazenia: ['assets/dzwieki/nadina/obrazenia-1.ogg', 'assets/dzwieki/nadina/obrazenia-2.ogg'],
    smierc: 'assets/dzwieki/nadina/smierc.ogg',
    skok: ['assets/dzwieki/nadina/skok-1.ogg', 'assets/dzwieki/nadina/skok-2.ogg'],
    ladowanie: 'assets/dzwieki/nadina/ladowanie.ogg',
    kroki: ['assets/dzwieki/nadina/kroki-1.ogg', 'assets/dzwieki/nadina/kroki-2.ogg', 'assets/dzwieki/nadina/kroki-3.ogg', 'assets/dzwieki/nadina/kroki-4.ogg'],   // przy chodzie i biegu
    roztrzaskanie: 'assets/dzwieki/nadina/r-roztrzaskanie.ogg'                                         // gdy zamrożony wróg pęka
  },
  umiejetnosci: {
    Q: { nazwa: 'Lodowy odłamek', typ: 'odlamek', obrazenia: 19, odnowienie: 0.4, predkosc: 820, chlod: 1, koszt: 6,
         opis: 'Szybki pocisk z lodu (trzymaj Q). Każde trafienie dokłada wrogowi 1 ładunek Chłodu. Kosztuje trochę Many — w kałuży Mana wraca szybciej.', ikona: 'assets/ikony/Nadina/Q.png',
         dzwiek: ['assets/dzwieki/nadina/q-odlamek-1.ogg', 'assets/dzwieki/nadina/q-odlamek-2.ogg'], dzwiekTrafienia: 'assets/dzwieki/nadina/q-trafienie.ogg' },
    W: { nazwa: 'Fala', typ: 'fala', obrazenia: 28, zasieg: 240, odrzut: 430, odnowienie: 5, koszt: 25, kaluza: { czas: 6, szer: 95 },
         opis: 'Fala odpycha wrogów przed Nadiną i roztrzaskuje zamrożonych (podwójne obrażenia). Zostawia kałużę, w której mana odnawia się szybciej.', ikona: 'assets/ikony/Nadina/W.png',
         dzwiek: 'assets/dzwieki/nadina/w-fala.ogg' },
    E: { nazwa: 'Lecząca mgła', typ: 'mgla', leczenie: 0.24, czas: 4, promien: 135, spowolnienie: 0.5, odnowienie: 14, koszt: 30,
         opis: 'Obłok mgły wokół Nadiny. Przez 4 s leczy ją (razem 24% zdrowia), a wrogów w środku spowalnia o połowę.', ikona: 'assets/ikony/Nadina/E.png',
         dzwiek: 'assets/dzwieki/nadina/e-mgla.ogg' },
    R: { nazwa: 'Lodowe więzienie', typ: 'wiezienie', obrazenia: 30, promien: 230, czasZamrozenia: 3, odnowienie: 18, koszt: 45,
         opis: 'Wybuch mrozu wokół Nadiny: zamraża wszystkich wrogów w zasięgu na 3 s. Bossa mocno spowalnia.', ikona: 'assets/ikony/Nadina/R.png',
         dzwiek: 'assets/dzwieki/nadina/r-wiezienie.ogg' },
    Shift: { nazwa: 'Lodowy ślizg', typ: 'slizg', obrazenia: 12, dystans: 300, chlod: 1, odnowienie: 7, koszt: 20, slad: { czas: 4 },
         opis: 'Nadina sunie do przodu po lodzie, który tworzy pod sobą. Wrogowie na trasie dostają Chłód i tracą równowagę.', ikona: 'assets/ikony/Nadina/S.png',
         dzwiek: 'assets/dzwieki/nadina/s-slizg.ogg' }
  },
  // Gdy Nadina idzie jako towarzyszka (walczy sama, nie ma życia): te same zaklęcia co sojuszniczka z Rozdziału 9
  sojuszniczka: { postac: 'nadina', obrazenia: 16, odnowienie: 1.8, chlod: 1,
                  fala: { co: 8, ile: 2, obrazenia: 26 }, leczenie: { co: 16, prog: 0.5, ile: 0.1 } }
};

// Harlan — młody krasnoludzki książę, syn króla Thorvalda, czarodziej ognia (Kampania Krasnoludów).
//  Nowe typy umiejętności: 'ognisty' (pocisk ognia; trzymaj klawisz), 'sciana' (ściana ognia przed Harlanem, pali co 0,5 s),
//  'wybuch' (fala ognia wokół Harlana, odrzuca i podpala), 'meteory' (deszcz meteorów przed Harlanem), 'plomien' (krótki teleport w płomieniach).
//  zar: pasek Żaru. Każdy czar dokłada zar z umiejętności. Pełny Żar = Przegrzanie (przegrzanie s: czary +35% obrażeń i bez kosztu Many),
//  potem Wypalenie (wypalenie s bez czarów). Gdy Harlan nie czaruje 1,5 s, Żar spada o spadek na sekundę.
BOHATEROWIE.harlan = {
  imie: 'Harlan',
  klasa: 'Czarodziej ognia',
  tytul: 'Książę Nerudii, uczeń Nadiny',
  bron: 'Ogień z gołych dłoni: pociski, ściany ognia i meteory.',
  wyglad: 'Młody, krępy krasnolud o zmierzwionych jasnych włosach i krótkim jasnym zaroście. Nosi elegancką czerwoną szatę maga z zielonymi haftami, skórzany pas z sakwami i ciężkie buty. Między palcami zawsze tańczy mu płomyk.',
  opis: 'Syn króla Thorvalda i książę Nerudii. W Nerudii każdy, kto ma talent do magii, trafia na nauki do Arcanonu, a Harlan ma go aż za dużo: ogień słucha go, zanim on sam zdąży pomyśleć. Jest porywczy, dumny i nie lubi, gdy ktoś mu rozkazuje. Ojciec oddał go pod opiekę Nadiny, bo w Nerudii doszły słuchy o jej umiejętnościach. Harlan uważa, że woda nie ma czego uczyć ognia, i nie przepuszcza okazji, żeby jej to powiedzieć.',
  drzewko: 'harlan',
  odblokowanie: 'ludzie-12',   // pojawia się w menu Bohater po ukończeniu Kampanii Ludzi
  postac: 'harlan',
  skala: 1,
  zdrowie: 200,
  szybkosc: 232,
  skok: 700,
  zasob: { nazwa: 'Mana', max: 100, kolor: '#e8622a', regen: 10 },
  zar: { przegrzanie: 4, wypalenie: 1.5, spadek: 8, dzwiek: 'assets/dzwieki/harlan/przegrzanie.ogg' },
  staty: ['zdrowie', 'obrazenia', { nazwa: 'Obrażenia pocisku', klucz: 'goracaKrew', format: '+%' }, { nazwa: 'Czas ściany ognia', klucz: 'dym', baza: 4, format: 's' }, 'zasob'],
  dzwieki: {
    obrazenia: ['assets/dzwieki/harlan/obrazenia-1.ogg', 'assets/dzwieki/harlan/obrazenia-2.ogg'],
    smierc: 'assets/dzwieki/harlan/smierc.ogg',
    skok: ['assets/dzwieki/harlan/skok-1.ogg', 'assets/dzwieki/harlan/skok-2.ogg'],
    ladowanie: 'assets/dzwieki/harlan/ladowanie.ogg',
    kroki: ['assets/dzwieki/harlan/kroki-1.ogg', 'assets/dzwieki/harlan/kroki-2.ogg', 'assets/dzwieki/harlan/kroki-3.ogg', 'assets/dzwieki/harlan/kroki-4.ogg']
  },
  umiejetnosci: {
    Q: { nazwa: 'Ognisty pocisk', typ: 'ognisty', obrazenia: 18, odnowienie: 0.45, predkosc: 760, zar: 7, koszt: 5,
         opis: 'Kula ognia leci przed Harlana (trzymaj Q). Każdy pocisk dokłada Żaru i kosztuje trochę Many (w Przegrzaniu nic).', ikona: 'assets/ikony/Harlan/Q.png',
         dzwiek: ['assets/dzwieki/harlan/q-pocisk-1.ogg', 'assets/dzwieki/harlan/q-pocisk-2.ogg'], dzwiekTrafienia: 'assets/dzwieki/harlan/q-trafienie.ogg' },
    W: { nazwa: 'Ściana ognia', typ: 'sciana', obrazenia: 20, czas: 4, odleglosc: 130, szerokosc: 70, odnowienie: 8, koszt: 25, zar: 18,
         opis: 'Przed Harlanem wyrasta ściana ognia. Przez 4 s pali i podpala wrogów, którzy w nią wejdą.', ikona: 'assets/ikony/Harlan/W.png',
         dzwiek: 'assets/dzwieki/harlan/w-sciana.ogg' },
    E: { nazwa: 'Wybuch żaru', typ: 'wybuch', obrazenia: 34, promien: 170, odrzut: 380, odnowienie: 7, koszt: 25, zar: 18,
         opis: 'Fala ognia wokół Harlana: odrzuca i podpala wszystkich wrogów w zasięgu.', ikona: 'assets/ikony/Harlan/E.png',
         dzwiek: 'assets/dzwieki/harlan/e-wybuch.ogg' },
    R: { nazwa: 'Deszcz meteorów', typ: 'meteory', obrazenia: 40, ile: 6, promien: 75, zasieg: 520, odnowienie: 20, koszt: 45, zar: 30,
         opis: 'Z nieba spada 6 płonących meteorów przed Harlanem. Każdy wybucha i podpala wrogów.', ikona: 'assets/ikony/Harlan/R.png',
         dzwiek: 'assets/dzwieki/harlan/r-meteory.ogg', dzwiekTrafienia: 'assets/dzwieki/harlan/r-uderzenie.ogg' },
    Shift: { nazwa: 'Płomienny skok', typ: 'plomien', obrazenia: 16, dystans: 240, odnowienie: 6, koszt: 15, zar: 10,
         opis: 'Harlan znika w słupie ognia i pojawia się kawałek dalej, raniąc wrogów w miejscu, w którym wyląduje.', ikona: 'assets/ikony/Harlan/S.png',
         dzwiek: 'assets/dzwieki/harlan/s-plomien.ogg' }
  }
};
// Gdy Harlan idzie jako towarzysz (walczy sam, nie ma życia): pociski ognia i wybuch żaru, podpala wrogów (Rozdział 7 Kampanii Krasnoludów)
BOHATEROWIE.harlan.sojuszniczka = { postac: 'harlan', obrazenia: 16, odnowienie: 1.6, ogien: 1, dzwiek: 'assets/dzwieki/harlan/q-pocisk-1.ogg',
  fala: { co: 9, ile: 2, obrazenia: 26 } };

// Darkas — młody troll Hataxi, szaman voodoo (Kampania Trolli). Zaczyna od 1 poziomu.
//  zasob.dusze: true — zasób to ogniki (Dusze). Nie odnawiają się same: daje je co trzeci celny cios Q i każdy pokonany wróg. start = ile ma na początku.
//  Nowe typy umiejętności: 'widmo' (cios dłonią ducha; trzymaj klawisz), 'totemS' (totem bije co tempo s), 'lalka' (nić: część obrażeń — nic — przechodzi na pozostałych związanych),
//  'przodkowie' (duchy szarżują przez arenę), 'dusza' (lot duszy; drugie naciśnięcie w ciągu powrot s = powrót). Opis: PORADNIK, sekcja 51.
BOHATEROWIE.darkas = {
  imie: 'Darkas',
  klasa: 'Szaman',
  tytul: 'Uczeń Talana z Imperium Hataxi',
  bron: 'Krzywy kostur z ogniem duchów, laleczka voodoo i przodkowie, którzy przychodzą na wezwanie.',
  wyglad: 'Młody, żylasty troll o skórze szarej jak popiół, z krótkimi białymi dredami i małymi kłami. Na piersi ma odcisk białej dłoni, na głowie prostą, niedokończoną maskę, a przy kościanym pasie laleczkę voodoo.',
  opis: 'Darkas jest jednym z uczniów Talana, Najwyższego Szamana Voodoo. Wychował się w Puszczy Katurskiej, w cieniu wojny z krasnoludami, i pamięta czasy, gdy trzy plemiona trolli biły się także między sobą. Zjednoczenie pod wodzą Zulina zmieniło wszystko: Hataxi, Na\'kari i Derakti stoją dziś przy jednym ogniu. Darkas jest cichy, uparty i uważny. Maski nie skończył rzeźbić celowo, bo szaman Hataxi kończy ją dopiero wtedy, gdy uznają go przodkowie.',
  drzewko: 'darkas',
  odblokowanie: 'krasnoludy-12',   // pojawia się w menu Bohater po ukończeniu Kampanii Krasnoludów
  postac: 'darkas',
  skala: 1,
  zdrowie: 220,
  szybkosc: 240,
  skok: 715,
  zasob: { nazwa: 'Dusze', max: 6, start: 2, kolor: '#7fe8de', dusze: true, zaTrafienie: 0, zaObrazenia: 0 },
  staty: ['zdrowie', 'obrazenia', { nazwa: 'Zasięg dłoni', klucz: 'dlonZasieg', format: '+%' }, { nazwa: 'Siła nici', klucz: 'grubaNic', baza: 0.4, format: '%' }, { nazwa: 'Czas totemu', klucz: 'totemCzas', baza: 8, format: 's' }, 'zasob'],
  dzwieki: {
    obrazenia: ['assets/dzwieki/darkas/obrazenia-1.ogg', 'assets/dzwieki/darkas/obrazenia-2.ogg'],
    smierc: 'assets/dzwieki/darkas/smierc.ogg',
    skok: ['assets/dzwieki/darkas/skok-1.ogg', 'assets/dzwieki/darkas/skok-2.ogg'],
    ladowanie: 'assets/dzwieki/darkas/ladowanie.ogg',
    kroki: ['assets/dzwieki/darkas/kroki-1.ogg', 'assets/dzwieki/darkas/kroki-2.ogg', 'assets/dzwieki/darkas/kroki-3.ogg', 'assets/dzwieki/darkas/kroki-4.ogg'],
    dusza: 'assets/dzwieki/darkas/dusza.ogg', powrot: 'assets/dzwieki/darkas/s-powrot.ogg', beben: 'assets/dzwieki/darkas/w-beben.ogg', uklucie: 'assets/dzwieki/darkas/e-uklucie.ogg'
  },
  umiejetnosci: {
    Q: { nazwa: 'Widmowa dłoń', typ: 'widmo', obrazenia: 19, odnowienie: 0.42, zasieg: 165,
         opis: 'Wielka dłoń ducha tnie wszystkich przed Darkasem (trzymaj Q). Co trzecie celne cięcie wyrywa z wroga Duszę.', ikona: 'assets/ikony/Darkas/Q.png',
         dzwiek: ['assets/dzwieki/darkas/q-dlon-1.ogg', 'assets/dzwieki/darkas/q-dlon-2.ogg'], dzwiekTrafienia: 'assets/dzwieki/darkas/q-trafienie.ogg' },
    W: { nazwa: 'Totem przodków', typ: 'totemS', obrazenia: 14, czas: 8, tempo: 1.2, promien: 170, odnowienie: 10, koszt: 2,
         opis: 'Darkas wbija w ziemię totem. Przez 8 s bęben totemu bije falą duchów we wszystkich wrogów dookoła.', ikona: 'assets/ikony/Darkas/W.png',
         dzwiek: 'assets/dzwieki/darkas/w-totem.ogg' },
    E: { nazwa: 'Laleczka voodoo', typ: 'lalka', obrazenia: 8, ile: 3, czas: 6, nic: 0.4, zasieg: 460, odnowienie: 11, koszt: 1,
         opis: 'Związuje nicią do 3 wrogów na 6 s. Laleczka kłuje każdego z nich co sekundę, a 40% obrażeń zadanych jednemu dostają też pozostali.', ikona: 'assets/ikony/Darkas/E.png',
         dzwiek: 'assets/dzwieki/darkas/e-lalka.ogg' },
    R: { nazwa: 'Wezwanie przodków', typ: 'przodkowie', obrazenia: 38, ile: 3, odnowienie: 18, koszt: 4,
         opis: 'Trzej duchowi wojownicy szarżują przez całą arenę i przebijają każdego wroga na swojej drodze.', ikona: 'assets/ikony/Darkas/R.png',
         dzwiek: 'assets/dzwieki/darkas/r-przodkowie.ogg' },
    Shift: { nazwa: 'Wędrówka duszy', typ: 'dusza', obrazenia: 14, dystans: 260, powrot: 2.5, odnowienie: 7,
         opis: 'Dusza Darkasa przelatuje przez wrogów. Naciśnij drugi raz w ciągu 2,5 s, żeby wrócić tam, skąd ruszyła.', ikona: 'assets/ikony/Darkas/S.png',
         dzwiek: 'assets/dzwieki/darkas/s-dusza.ogg' }
  }
};
