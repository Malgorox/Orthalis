// ============================================================
//  ORTHALIS — ROZWÓJ BOHATERÓW: poziomy, doświadczenie (PD), talenty
//
//  PD dają pokonani wrogowie (pole "doswiadczenie" w wrogowie.js i bossowie.js).
//  Misja ma "poziom" (zalecany). Gdy bohater ma o więcej niż "luzPoziomow"
//  poziomów więcej, każdy kolejny poziom zabiera "karaZaPoziom" PD,
//  aż w końcu misja nie daje nic — można farmić, ale tylko do pewnego momentu.
//  Każdy poziom daje punkt talentu. Punktów jest mniej niż talentów,
//  więc trzeba wybrać swój build.
// ============================================================

const ROZWOJ = {
  maxPoziom: 20,
  // PD potrzebne, żeby wejść z poziomu N na N+1 = baza × N^wzrost
  // (100, 283, 520, 800, 1118, ...)
  prog: { baza: 100, wzrost: 1.5 },
  luzPoziomow: 2,          // np. misja poziomu 1: pełne PD do poziomu 3 bohatera
  karaZaPoziom: 0.25,      // potem -25% PD za każdy poziom (75%, 50%, 25%, 0%)
  zaPoziom: { zdrowie: 0.06, obrazenia: 0.03 },   // każdy poziom: +6% zdrowia, +3% obrażeń
  punktyZaPoziom: 1
};

// ------------------------------------------------------------
//  DRZEWKA TALENTÓW — każdy bohater ma własne drzewko (TALENTY.redan, TALENTY.nowyBohater…)
//  Bohater wskazuje swoje drzewko polem  drzewko: 'redan'  w dane/bohaterowie.js.
//  rzad 1 jest dostępny od razu; rzad 2 wymaga 3 punktów w gałęzi; rzad 3 — 6 punktów
//  (progiRzedow). max = ile razy można wziąć talent.
//  ikona: obrazek 128×128 (puste = gra narysuje literę).
//
//  efekt — co robi JEDEN punkt talentu (gra mnoży przez liczbę punktów):
//    obrazenia    +X do obrażeń (0.04 = +4%)
//    kryt         +X szansy na trafienie krytyczne (0.05 = +5%)
//    egzekutor    +X obrażeń wobec wrogów poniżej 30% zdrowia
//    wir          +X obrotów umiejętności typu 'wir'
//    rozplatanie  +X obrażeń trzeciego ciosu kombo
//    gniew        +X zasobu (Szału) za każde trafienie kombo
//    odnowienia   -X czasu odnowienia umiejętności (0.06 = -6%)
//    krwawaFuria  przy zasobie ≥ 80%: +8% szybkości i +5% obrażeń za punkt
//    zadzaKrwi    zabicie wroga leczy X maksymalnego zdrowia (0.02 = 2%)
//    berserker    zasób nie opada, a umiejętności kosztują 20% mniej
//    zdrowie      +X maksymalnego zdrowia (0.06 = +6%)
//    pancerz      -X otrzymywanych obrażeń (0.04 = -4%)
//    odwet        +X zasobu, gdy bohater dostaje cios
//    ogluszenie   +X sekund ogłuszenia umiejętności typu 'tarcza'
//    bastion      raz na misję śmiertelny cios zostawia 1 zdrowia
//  (Łotrzyk) truciznaMn +X obrażeń trucizny, truciznaCzas +X s trucizny, energiaZaTrucizne +X Energii za tyknięcie trucizny,
//    cienTruje Krok w cień zatruwa wrogów wokół, noze +X noży w Rzucie, znikniecieCzas +X s Zniknięcia,
//    energiaRegen +X szybszego odnawiania Energii (0.15 = +15%), zaskoczenie +X obrażeń ciosu z ukrycia (i ogłuszenie),
//    zatruciBonus +X obrażeń wobec zatrutych, cienMn +X obrażeń Kroku w cień, zwinnosc +X szybkości Cięcia sztyletami,
//    energiaZaKryt +X Energii za kryt, przebijanie noże przebijają wrogów, znikniecieLeczy Zniknięcie leczy X zdrowia, unik X szansy na unik
//  (Czarodziejka wody) falaMn +X obrażeń Fali, kaluzaMn +X wielkości i czasu kałuż, glebia +X odnawiania Many w kałuży,
//    drugaFala Fala wraca i uderza drugi raz (X obrażeń pierwszej), tsunami co trzecia Fala jest ogromna,
//    roztrzaskanie +X obrażeń roztrzaskania, zamrozCzas +X s zamrożenia, odlamki roztrzaskany wróg rani lodem wrogów obok (X obrażeń),
//    wiezienieZasieg +X zasięgu Lodowego więzienia, zmarzlinaSlad ślad ślizgu zamraża wrogów, mglaLeczy +X leczenia mgły,
//    rosa +X Many za każde zamrożenie, mglaPudlo X szansy, że wróg w mgle chybi, para ślizg zostawia oślepiający obłok (X s),
//    skorupa mgła daje tarczę lodu, która pękając zamraża wrogów obok
//  (Szaman) grubaNic +X obrażeń przenoszonych nicią, nicCzas +X s nici, szpile +X związanych wrogów, uklucie ostatnie ukłucie (20% sumy nici), marionetka nić przeskakuje po śmierci,
//    totemCzas +X s totemu, totemTempo +X szybszego bicia, totemTwarz przyciąga i zatrzymuje wrogów, totemWybuch wybuch na koniec (30 obrażeń), dwaTotemy +X totemów naraz,
//    dlonZasieg +X zasięgu Widmowej dłoni, duszeMax +X miejsc na Dusze, sciezka raniący ślad po Wędrówce duszy, ostatniRozkaz zabici przez przodków walczą dla ciebie, olbrzym dodatkowy duch olbrzyma
// ------------------------------------------------------------

const TALENTY = {};

// Drzewko Redana (Wojownik). Nazwy, opisy i wartości możesz dowolnie zmieniać.
TALENTY.redan = {
  progiRzedow: [0, 3, 6],
  galezie: [
    { id: 'bron', nazwa: 'Broń', kolor: '#d8b04a', opis: 'Mistrzostwo miecza. Większe obrażenia i trafienia krytyczne.',
      talenty: [
        { id: 'weteran', nazwa: 'Ostrze weterana', rzad: 1, max: 3, efekt: { obrazenia: 0.04 }, ikona: 'assets/ikony/talenty/weteran.png',
          opis: '+4% obrażeń za każdy punkt.' },
        { id: 'rany', nazwa: 'Głębokie rany', rzad: 1, max: 3, efekt: { kryt: 0.05 }, ikona: 'assets/ikony/talenty/rany.png',
          opis: '+5% szansy na trafienie krytyczne za każdy punkt.' },
        { id: 'egzekutor', nazwa: 'Egzekutor', rzad: 2, max: 2, efekt: { egzekutor: 0.25 }, ikona: 'assets/ikony/talenty/egzekutor.png',
          opis: '+25% obrażeń wobec wrogów poniżej 30% zdrowia za każdy punkt.' },
        { id: 'mistrzWiru', nazwa: 'Mistrz wiru', rzad: 2, max: 2, efekt: { wir: 1 }, ikona: 'assets/ikony/talenty/mistrzWiru.png',
          opis: 'Wir ostrzy wykonuje o 1 obrót więcej za każdy punkt.' },
        { id: 'rozplatanie', nazwa: 'Rozpłatanie', rzad: 3, max: 1, efekt: { rozplatanie: 0.6 }, ikona: 'assets/ikony/talenty/rozplatanie.png',
          opis: 'Trzeci cios serii Cięcia zadaje +60% obrażeń.' }
      ] },
    { id: 'furia', nazwa: 'Furia', kolor: '#e0402e', opis: 'Gniew w czystej postaci. Więcej Szału i szybsze umiejętności.',
      talenty: [
        { id: 'gniew', nazwa: 'Gniew', rzad: 1, max: 3, efekt: { gniew: 1 }, ikona: 'assets/ikony/talenty/gniew.png',
          opis: '+1 Szału za każdy trafiony zamach Cięciem za każdy punkt.' },
        { id: 'nieustepliwosc', nazwa: 'Nieustępliwość', rzad: 1, max: 3, efekt: { odnowienia: 0.06 }, ikona: 'assets/ikony/talenty/nieustepliwosc.png',
          opis: 'Odnowienie umiejętności krótsze o 6% za każdy punkt.' },
        { id: 'krwawaFuria', nazwa: 'Krwawa furia', rzad: 2, max: 2, efekt: { krwawaFuria: 1 }, ikona: 'assets/ikony/talenty/krwawaFuria.png',
          opis: 'Przy Szale powyżej 80: +8% szybkości ruchu i +5% obrażeń za każdy punkt.' },
        { id: 'zadzaKrwi', nazwa: 'Żądza krwi', rzad: 2, max: 2, efekt: { zadzaKrwi: 0.02 }, ikona: 'assets/ikony/talenty/zadzaKrwi.png',
          opis: 'Każde zabicie wroga leczy 2% zdrowia za każdy punkt.' },
        { id: 'berserker', nazwa: 'Berserker', rzad: 3, max: 1, efekt: { berserker: 1 }, ikona: 'assets/ikony/talenty/berserker.png',
          opis: 'Szał nie opada poza walką, a umiejętności kosztują 20% mniej Szału.' }
      ] },
    { id: 'ochrona', nazwa: 'Ochrona', kolor: '#5a8fd8', opis: 'Tarcza i stal. Więcej zdrowia i mniejsze obrażenia.',
      talenty: [
        { id: 'zbroja', nazwa: 'Hartowana zbroja', rzad: 1, max: 3, efekt: { zdrowie: 0.06 }, ikona: 'assets/ikony/talenty/zbroja.png',
          opis: '+6% maksymalnego zdrowia za każdy punkt.' },
        { id: 'mur', nazwa: 'Mur tarcz', rzad: 1, max: 3, efekt: { pancerz: 0.04 }, ikona: 'assets/ikony/talenty/mur.png',
          opis: 'Otrzymujesz o 4% mniej obrażeń za każdy punkt.' },
        { id: 'odwet', nazwa: 'Odwet', rzad: 2, max: 2, efekt: { odwet: 5 }, ikona: 'assets/ikony/talenty/odwet.png',
          opis: '+5 Szału, gdy otrzymasz cios, za każdy punkt.' },
        { id: 'ogluszajacy', nazwa: 'Ogłuszający cios', rzad: 2, max: 2, efekt: { ogluszenie: 0.5 }, ikona: 'assets/ikony/talenty/ogluszajacy.png',
          opis: 'Uderzenie tarczą ogłusza o 0,5 s dłużej za każdy punkt.' },
        { id: 'bastion', nazwa: 'Ostatni bastion', rzad: 3, max: 1, efekt: { bastion: 1 }, ikona: 'assets/ikony/talenty/bastion.png',
          opis: 'Raz na misję śmiertelny cios zostawia cię z 1 zdrowia i daje 2 s nietykalności.' }
      ] }
  ]
};

// Drzewko Matroxa (Łotrzyk). Nazwy, opisy i wartości możesz dowolnie zmieniać.
TALENTY.matrox = {
  progiRzedow: [0, 3, 6],
  galezie: [
    { id: 'zabojstwo', nazwa: 'Zabójstwo', kolor: '#5fd84a', opis: 'Trucizny i dobijanie osłabionych.',
      talenty: [
        { id: 'jadowite', nazwa: 'Jadowite ostrza', rzad: 1, max: 3, efekt: { truciznaMn: 0.2 }, ikona: 'assets/ikony/talenty/matrox/jadowite.png',
          opis: 'Trucizna zadaje +20% obrażeń za każdy punkt.' },
        { id: 'smiertelnyJad', nazwa: 'Śmiertelny jad', rzad: 1, max: 3, efekt: { truciznaCzas: 1 }, ikona: 'assets/ikony/talenty/matrox/smiertelnyJad.png',
          opis: 'Trucizna działa o 1 s dłużej za każdy punkt.' },
        { id: 'egzekucja', nazwa: 'Egzekucja', rzad: 2, max: 2, efekt: { zatruciBonus: 0.12 }, ikona: 'assets/ikony/talenty/matrox/egzekucja.png',
          opis: 'Twoje ciosy zadają +12% obrażeń zatrutym wrogom za każdy punkt.' },
        { id: 'goraczka', nazwa: 'Gorączka krwi', rzad: 2, max: 2, efekt: { energiaZaTrucizne: 2 }, ikona: 'assets/ikony/talenty/matrox/goraczka.png',
          opis: 'Każde tyknięcie trucizny daje 2 Energii za każdy punkt.' },
        { id: 'zaraza', nazwa: 'Zaraza', rzad: 3, max: 1, efekt: { cienTruje: 1 }, ikona: 'assets/ikony/talenty/matrox/zaraza.png',
          opis: 'Krok w cień zatruwa wszystkich wrogów wokół miejsca, w którym się pojawisz.' }
      ] },
    { id: 'ostrza', nazwa: 'Ostrza', kolor: '#d8b04a', opis: 'Szybkie sztylety i trafienia krytyczne.',
      talenty: [
        { id: 'klingi', nazwa: 'Ostre klingi', rzad: 1, max: 3, efekt: { cienMn: 0.2 }, ikona: 'assets/ikony/talenty/matrox/klingi.png',
          opis: 'Krok w cień zadaje +20% obrażeń za każdy punkt.' },
        { id: 'szybkieRece', nazwa: 'Szybkie ręce', rzad: 1, max: 3, efekt: { zwinnosc: 0.08 }, ikona: 'assets/ikony/talenty/matrox/szybkieRece.png',
          opis: 'Cięcie sztyletami jest o 8% szybsze za każdy punkt.' },
        { id: 'wachlarz', nazwa: 'Wachlarz noży', rzad: 2, max: 2, efekt: { noze: 1 }, ikona: 'assets/ikony/talenty/matrox/wachlarz.png',
          opis: 'Rzut nożami wyrzuca o 1 nóż więcej za każdy punkt.' },
        { id: 'instynkt', nazwa: 'Instynkt zabójcy', rzad: 2, max: 2, efekt: { energiaZaKryt: 4 }, ikona: 'assets/ikony/talenty/matrox/instynkt.png',
          opis: 'Każde trafienie krytyczne zwraca 4 Energii za każdy punkt.' },
        { id: 'taniec', nazwa: 'Taniec ostrzy', rzad: 3, max: 1, efekt: { przebijanie: 1 }, ikona: 'assets/ikony/talenty/matrox/taniec.png',
          opis: 'Noże z Rzutu nożami przebijają wrogów i lecą dalej, raniąc wszystkich na swojej drodze.' }
      ] },
    { id: 'cien', nazwa: 'Cień', kolor: '#8a7ad8', opis: 'Ukrycie, uniki i ataki z zaskoczenia.',
      talenty: [
        { id: 'twardy', nazwa: 'Twardy jak cień', rzad: 1, max: 3, efekt: { znikniecieLeczy: 0.05 }, ikona: 'assets/ikony/talenty/matrox/twardy.png',
          opis: 'Zniknięcie leczy 5% maksymalnego zdrowia za każdy punkt.' },
        { id: 'unik', nazwa: 'Unik', rzad: 1, max: 3, efekt: { unik: 0.04 }, ikona: 'assets/ikony/talenty/matrox/unik.png',
          opis: '4% szansy na całkowite uniknięcie ciosu za każdy punkt.' },
        { id: 'gleboki', nazwa: 'Głęboki cień', rzad: 2, max: 2, efekt: { znikniecieCzas: 1 }, ikona: 'assets/ikony/talenty/matrox/gleboki.png',
          opis: 'Zniknięcie trwa o 1 s dłużej za każdy punkt.' },
        { id: 'oddech', nazwa: 'Oddech cienia', rzad: 2, max: 2, efekt: { energiaRegen: 0.15 }, ikona: 'assets/ikony/talenty/matrox/oddech.png',
          opis: 'Energia odnawia się o 15% szybciej za każdy punkt.' },
        { id: 'zaskoczenie', nazwa: 'Cios z ukrycia', rzad: 3, max: 1, efekt: { zaskoczenie: 0.5 }, ikona: 'assets/ikony/talenty/matrox/zaskoczenie.png',
          opis: 'Pierwszy cios z ukrycia zadaje dodatkowe +50% obrażeń i ogłusza wroga na 1,5 s.' }
      ] }
  ]
};

// Drzewko Nadiny (Czarodziejka wody): woda, lód i para. Nazwy, opisy i wartości możesz dowolnie zmieniać.
TALENTY.nadina = {
  progiRzedow: [0, 3, 6],
  galezie: [
    { id: 'przyplyw', nazwa: 'Przypływ', kolor: '#3fa9ff', opis: 'Woda, która odpycha i zalewa. Silniejsza Fala i większe kałuże.',
      talenty: [
        { id: 'rwacyNurt', nazwa: 'Rwący nurt', rzad: 1, max: 3, efekt: { falaMn: 0.2 }, ikona: 'assets/ikony/talenty/nadina/rwacyNurt.png',
          opis: 'Fala zadaje +20% obrażeń za każdy punkt.' },
        { id: 'rozlewisko', nazwa: 'Rozlewisko', rzad: 1, max: 3, efekt: { kaluzaMn: 0.3 }, ikona: 'assets/ikony/talenty/nadina/rozlewisko.png',
          opis: 'Kałuże są o 30% większe i trwają o 30% dłużej za każdy punkt.' },
        { id: 'glebia', nazwa: 'Głębia', rzad: 2, max: 2, efekt: { glebia: 0.5 }, ikona: 'assets/ikony/talenty/nadina/glebia.png',
          opis: 'W kałuży Mana odnawia się jeszcze o 50% szybciej za każdy punkt.' },
        { id: 'drugaFala', nazwa: 'Druga fala', rzad: 2, max: 2, efekt: { drugaFala: 0.35 }, ikona: 'assets/ikony/talenty/nadina/drugaFala.png',
          opis: 'Fala wraca i uderza drugi raz, zadając 35% obrażeń pierwszej za każdy punkt.' },
        { id: 'tsunami', nazwa: 'Tsunami', rzad: 3, max: 1, efekt: { tsunami: 1 }, ikona: 'assets/ikony/talenty/nadina/tsunami.png',
          opis: 'Co trzecia Fala to ogromne tsunami: dwa razy większy zasięg i podwójne obrażenia.' }
      ] },
    { id: 'szron', nazwa: 'Szron', kolor: '#9fe0ff', opis: 'Lód, który więzi i kruszy. Dłuższe zamrożenie i mocniejsze roztrzaskanie.',
      talenty: [
        { id: 'kruchyLod', nazwa: 'Kruchy lód', rzad: 1, max: 3, efekt: { roztrzaskanie: 0.25 }, ikona: 'assets/ikony/talenty/nadina/kruchyLod.png',
          opis: 'Roztrzaskanie zamrożonego wroga zadaje +25% obrażeń za każdy punkt.' },
        { id: 'zmarzlina', nazwa: 'Zmarzlina', rzad: 1, max: 3, efekt: { zamrozCzas: 0.5 }, ikona: 'assets/ikony/talenty/nadina/zmarzlina.png',
          opis: 'Zamrożenie trwa o 0,5 s dłużej za każdy punkt.' },
        { id: 'odlamki', nazwa: 'Odłamki', rzad: 2, max: 2, efekt: { odlamki: 0.3 }, ikona: 'assets/ikony/talenty/nadina/odlamki.png',
          opis: 'Roztrzaskany wróg rani lodem wrogów obok (30% obrażeń za każdy punkt) i dokłada im Chłód.' },
        { id: 'mrozneSerce', nazwa: 'Mroźne serce', rzad: 2, max: 2, efekt: { wiezienieZasieg: 0.2 }, ikona: 'assets/ikony/talenty/nadina/mrozneSerce.png',
          opis: 'Lodowe więzienie ma o 20% większy zasięg za każdy punkt.' },
        { id: 'wiecznaZmarzlina', nazwa: 'Wieczna zmarzlina', rzad: 3, max: 1, efekt: { zmarzlinaSlad: 1 }, ikona: 'assets/ikony/talenty/nadina/wiecznaZmarzlina.png',
          opis: 'Lodowy ślad po ślizgu zamraża wrogów, którzy na niego wejdą.' }
      ] },
    { id: 'mgla', nazwa: 'Mgła', kolor: '#7fe0c8', opis: 'Para, która leczy i zwodzi. Więcej leczenia i ochrony.',
      talenty: [
        { id: 'kojacaMgla', nazwa: 'Kojąca mgła', rzad: 1, max: 3, efekt: { mglaLeczy: 0.25 }, ikona: 'assets/ikony/talenty/nadina/kojacaMgla.png',
          opis: 'Lecząca mgła leczy o 25% więcej za każdy punkt.' },
        { id: 'rosa', nazwa: 'Rosa', rzad: 1, max: 3, efekt: { rosa: 3 }, ikona: 'assets/ikony/talenty/nadina/rosa.png',
          opis: 'Każde zamrożenie wroga zwraca 3 Many za każdy punkt.' },
        { id: 'gestaMgla', nazwa: 'Gęsta mgła', rzad: 2, max: 2, efekt: { mglaPudlo: 0.2 }, ikona: 'assets/ikony/talenty/nadina/gestaMgla.png',
          opis: 'Wrogowie w leczącej mgle chybiają: 20% szansy za każdy punkt.' },
        { id: 'para', nazwa: 'Para', rzad: 2, max: 2, efekt: { para: 1.5 }, ikona: 'assets/ikony/talenty/nadina/para.png',
          opis: 'Lodowy ślizg zostawia obłok pary, który oślepia wrogów w środku (1,5 s za każdy punkt).' },
        { id: 'lodowaSkorupa', nazwa: 'Lodowa skorupa', rzad: 3, max: 1, efekt: { skorupa: 1 }, ikona: 'assets/ikony/talenty/nadina/lodowaSkorupa.png',
          opis: 'Lecząca mgła otacza Nadinę tarczą lodu (15% zdrowia). Gdy tarcza pęknie, zamraża wrogów obok.' }
      ] }
  ]
};

// Drzewko Harlana (Czarodziej ognia, Kampania Krasnoludów): pożoga, popiół i feniks. Nazwy, opisy i wartości możesz dowolnie zmieniać.
TALENTY.harlan = {
  progiRzedow: [0, 3, 6],
  galezie: [
    { id: 'pozoga', nazwa: 'Pożoga', kolor: '#ff6a2a', opis: 'Ogień, który pali coraz mocniej. Silniejszy pocisk, podpalenia i dłuższe Przegrzanie.',
      talenty: [
        { id: 'goracaKrew', nazwa: 'Gorąca krew', rzad: 1, max: 3, efekt: { goracaKrew: 0.15 }, ikona: 'assets/ikony/talenty/harlan/goracaKrew.png',
          opis: 'Ognisty pocisk zadaje +15% obrażeń za każdy punkt.' },
        { id: 'przebicie', nazwa: 'Przebicie', rzad: 1, max: 1, efekt: { przebicie: 1 }, ikona: 'assets/ikony/talenty/harlan/przebicie.png',
          opis: 'Ognisty pocisk przelatuje przez wrogów i trafia każdego na swojej drodze.' },
        { id: 'iskra', nazwa: 'Iskra', rzad: 2, max: 2, efekt: { iskra: 1 }, ikona: 'assets/ikony/talenty/harlan/iskra.png',
          opis: 'Ognisty pocisk podpala: wróg płonie 3 s (30% obrażeń pocisku na sekundę za każdy punkt).' },
        { id: 'pozar', nazwa: 'Pożar', rzad: 2, max: 2, efekt: { pozar: 1 }, ikona: 'assets/ikony/talenty/harlan/pozar.png',
          opis: 'Płonący wróg zaraża ogniem wrogów obok (co 0,5 s, zasięg 90 za każdy punkt).' },
        { id: 'gniewOgnia', nazwa: 'Gniew ognia', rzad: 3, max: 1, efekt: { gniewOgnia: 1 }, ikona: 'assets/ikony/talenty/harlan/gniewOgnia.png',
          opis: 'Przegrzanie trwa dwa razy dłużej, a po nim Harlan się nie wypala.' }
      ] },
    { id: 'popiol', nazwa: 'Popiół', kolor: '#9a8a7a', opis: 'Dym i zgliszcza. Dłuższa ściana ognia, spowolnienie i wybuchający popiół.',
      talenty: [
        { id: 'dym', nazwa: 'Dym', rzad: 1, max: 3, efekt: { dym: 1 }, ikona: 'assets/ikony/talenty/harlan/dym.png',
          opis: 'Ściana ognia płonie o 1 s dłużej za każdy punkt.' },
        { id: 'slad', nazwa: 'Płonące ślady', rzad: 1, max: 3, efekt: { slad: 1 }, ikona: 'assets/ikony/talenty/harlan/slad.png',
          opis: 'Płomienny skok rani wrogów także w miejscu startu i zadaje +20 obrażeń za każdy punkt.' },
        { id: 'popiolWOczach', nazwa: 'Popiół w oczach', rzad: 2, max: 2, efekt: { popiolWOczach: 1 }, ikona: 'assets/ikony/talenty/harlan/popiolWOczach.png',
          opis: 'Wybuch żaru spowalnia trafionych wrogów o 25% za każdy punkt na 2 s.' },
        { id: 'spopielenie', nazwa: 'Spopielenie', rzad: 2, max: 2, efekt: { spopielenie: 1 }, ikona: 'assets/ikony/talenty/harlan/spopielenie.png',
          opis: 'Wróg, który spłonie, rozpada się w popiół i rani wrogów obok (25 obrażeń za każdy punkt).' },
        { id: 'wypalonaZiemia', nazwa: 'Wypalona ziemia', rzad: 3, max: 1, efekt: { wypalonaZiemia: 1 }, ikona: 'assets/ikony/talenty/harlan/wypalonaZiemia.png',
          opis: 'Meteory zostawiają na ziemi ogień, który pali wrogów przez 4 s.' }
      ] },
    { id: 'feniks', nazwa: 'Feniks', kolor: '#ffc040', opis: 'Ogień, który leczy i odradza. Przetrwanie w samym środku walki.',
      talenty: [
        { id: 'ognisko', nazwa: 'Ognisko', rzad: 1, max: 3, efekt: { ognisko: 1 }, ikona: 'assets/ikony/talenty/harlan/ognisko.png',
          opis: 'Wybuch żaru leczy Harlana o 4% zdrowia za każdego trafionego wroga (najwyżej 4) za każdy punkt.' },
        { id: 'pioro', nazwa: 'Pióro feniksa', rzad: 1, max: 3, efekt: { pioro: 1 }, ikona: 'assets/ikony/talenty/harlan/pioro.png',
          opis: 'Gdy Harlan się przegrzewa, odzyskuje 10 Many za każdy punkt.' },
        { id: 'plomiennaTarcza', nazwa: 'Płomienna tarcza', rzad: 2, max: 2, efekt: { plomiennaTarcza: 1 }, ikona: 'assets/ikony/talenty/harlan/plomiennaTarcza.png',
          opis: 'W czasie Przegrzania Harlan otrzymuje o 15% mniej obrażeń za każdy punkt.' },
        { id: 'odrodzonyZar', nazwa: 'Odrodzony żar', rzad: 2, max: 2, efekt: { odrodzonyZar: 1 }, ikona: 'assets/ikony/talenty/harlan/odrodzonyZar.png',
          opis: 'Po Przegrzaniu zostaje 30% Żaru za każdy punkt, więc następne Przegrzanie przychodzi szybciej.' },
        { id: 'feniks', nazwa: 'Feniks', rzad: 3, max: 1, efekt: { feniks: 1 }, ikona: 'assets/ikony/talenty/harlan/feniks.png',
          opis: 'Raz na życie, gdy Harlan miałby zginąć, odradza się z 40% zdrowia w wybuchu ognia.' }
      ] }
  ]
};

// Drzewko Darkasa (Szaman, Kampania Trolli): klątwa, totemy i przodkowie. Nazwy, opisy i wartości możesz dowolnie zmieniać.
TALENTY.darkas = {
  progiRzedow: [0, 3, 6],
  galezie: [
    { id: 'klatwa', nazwa: 'Klątwa', kolor: '#c77dff', opis: 'Nici i szpile. Laleczka, która wiąże więcej wrogów i boli mocniej.',
      talenty: [
        { id: 'grubaNic', nazwa: 'Grubsza nić', rzad: 1, max: 3, efekt: { grubaNic: 0.1 }, ikona: 'assets/ikony/talenty/darkas/grubaNic.png',
          opis: 'Nić przenosi na pozostałych związanych o 10 punktów procentowych obrażeń więcej za każdy punkt.' },
        { id: 'dlugaNic', nazwa: 'Długa nić', rzad: 1, max: 3, efekt: { nicCzas: 1 }, ikona: 'assets/ikony/talenty/darkas/dlugaNic.png',
          opis: 'Laleczka voodoo działa o 1 s dłużej za każdy punkt.' },
        { id: 'dodatkowaSzpila', nazwa: 'Dodatkowa szpila', rzad: 2, max: 2, efekt: { szpile: 1 }, ikona: 'assets/ikony/talenty/darkas/dodatkowaSzpila.png',
          opis: 'Laleczka wiąże o 1 wroga więcej za każdy punkt.' },
        { id: 'ostatnieUklucie', nazwa: 'Ostatnie ukłucie', rzad: 2, max: 2, efekt: { uklucie: 1 }, ikona: 'assets/ikony/talenty/darkas/ostatnieUklucie.png',
          opis: 'Gdy nić się kończy, ofiara dostaje jeszcze raz 20% obrażeń z nici i szpil za każdy punkt.' },
        { id: 'marionetka', nazwa: 'Marionetka', rzad: 3, max: 1, efekt: { marionetka: 1 }, ikona: 'assets/ikony/talenty/darkas/marionetka.png',
          opis: 'Gdy związany wróg ginie, jego nić przeskakuje na najbliższego wolnego wroga.' }
      ] },
    { id: 'totemy', nazwa: 'Totemy', kolor: '#e0a04a', opis: 'Drewno, kość i bęben. Silniejszy totem, który trzyma pole walki.',
      talenty: [
        { id: 'staryDab', nazwa: 'Stary dąb', rzad: 1, max: 3, efekt: { totemCzas: 1.5 }, ikona: 'assets/ikony/talenty/darkas/staryDab.png',
          opis: 'Totem stoi o 1,5 s dłużej za każdy punkt.' },
        { id: 'szybkiBeben', nazwa: 'Szybki bęben', rzad: 1, max: 3, efekt: { totemTempo: 0.12 }, ikona: 'assets/ikony/talenty/darkas/szybkiBeben.png',
          opis: 'Totem bije o 12% szybciej za każdy punkt.' },
        { id: 'twarzStraznika', nazwa: 'Twarz strażnika', rzad: 2, max: 2, efekt: { totemTwarz: 1 }, ikona: 'assets/ikony/talenty/darkas/twarzStraznika.png',
          opis: 'Wbijany totem przyciąga lżejszych wrogów z okolicy i zatrzymuje ich na 0,6 s za każdy punkt.' },
        { id: 'pozegnalnyKrzyk', nazwa: 'Pożegnalny krzyk', rzad: 2, max: 2, efekt: { totemWybuch: 1 }, ikona: 'assets/ikony/talenty/darkas/pozegnalnyKrzyk.png',
          opis: 'Gdy totem znika, wybucha i zadaje 30 obrażeń dookoła za każdy punkt.' },
        { id: 'dwieTwarze', nazwa: 'Dwie twarze', rzad: 3, max: 1, efekt: { dwaTotemy: 1 }, ikona: 'assets/ikony/talenty/darkas/dwieTwarze.png',
          opis: 'Mogą stać dwa totemy naraz.' }
      ] },
    { id: 'przodkowie', nazwa: 'Przodkowie', kolor: '#7fe8de', opis: 'Duchy, które walczą po twojej stronie. Dłuższe ręce i więcej Dusz.',
      talenty: [
        { id: 'chciweDlonie', nazwa: 'Chciwe dłonie', rzad: 1, max: 3, efekt: { dlonZasieg: 0.1 }, ikona: 'assets/ikony/talenty/darkas/chciweDlonie.png',
          opis: 'Widmowa dłoń sięga o 10% dalej za każdy punkt.' },
        { id: 'pojemnaDusza', nazwa: 'Pojemna dusza', rzad: 1, max: 2, efekt: { duszeMax: 1 }, ikona: 'assets/ikony/talenty/darkas/pojemnaDusza.png',
          opis: 'Darkas może nosić o 1 Duszę więcej za każdy punkt.' },
        { id: 'sciezkaDuchow', nazwa: 'Ścieżka duchów', rzad: 2, max: 2, efekt: { sciezka: 1 }, ikona: 'assets/ikony/talenty/darkas/sciezkaDuchow.png',
          opis: 'Wędrówka duszy zostawia na 3 s świetlisty ślad, który rani wrogów (8 obrażeń co pół sekundy za każdy punkt).' },
        { id: 'ostatniRozkaz', nazwa: 'Ostatni rozkaz', rzad: 2, max: 1, efekt: { ostatniRozkaz: 1 }, ikona: 'assets/ikony/talenty/darkas/ostatniRozkaz.png',
          opis: 'Wróg zabity przez wezwanych przodków wstaje jako duch i przez 6 s walczy dla ciebie (najwyżej 3 naraz).' },
        { id: 'olbrzym', nazwa: 'Olbrzym', rzad: 3, max: 1, efekt: { olbrzym: 1 }, ikona: 'assets/ikony/talenty/darkas/olbrzym.png',
          opis: 'Za wojownikami z Wezwania przodków biegnie duch olbrzyma: zadaje ponad dwa razy więcej obrażeń i ogłusza.' }
      ] }
  ]
};
