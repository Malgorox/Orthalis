// ============================================================
//  ORTHALIS — KAMPANIE (lista w zakładce Kampania)
//  Każda kampania ma listę misji. Misja z dostepna: true ma swój plik
//  w folderze dane/misje/ o tej samej nazwie co id (np. dane/misje/prolog-1.js).
//
//  dostepna: false        -> misja na szaro z napisem "Wkrótce"
//  wymaga: 'prolog-1'     -> misja odblokuje się dopiero po ukończeniu tamtej
//  herb: 'gwiazda' | 'lew' | 'mlot' | 'maska' | ścieżka do obrazka (np. 'assets/herby/orkowie.png')
//  tlo: obrazek tła ekranu kampanii, gdy ta kampania jest wybrana (bez pola = tło domyślne)
// ============================================================

const KAMPANIE = [
  {
    id: 'prolog',
    nazwa: 'Prolog',
    podtytul: 'Początek opowieści',
    herb: 'gwiazda',
    misje: [
      { id: 'prolog-1', nazwa: 'Czerwona Przełęcz', dostepna: true },
      { id: 'prolog-2', nazwa: 'W pogoni za Balkarem', dostepna: true, wymaga: 'prolog-1' },
      { id: 'prolog-3', nazwa: 'Ogień nad Valdorem', dostepna: true, wymaga: 'prolog-2' }
      // Kolejna misja Prologu: skopiuj linijkę wyżej, np.
      // { id: 'prolog-2', nazwa: 'Nazwa misji', dostepna: true, wymaga: 'prolog-1' }
      // i utwórz plik dane/misje/prolog-2.js (kopia prolog-1.js).
    ]
  },
  {
    id: 'ludzie',
    nazwa: 'Kampania Ludzi',
    podtytul: '12 rozdziałów',
    herb: 'lew',
    tlo: 'assets/ekrany/kampania-ludzi.jpg',
    misje: [
      { id: 'ludzie-1',  nazwa: 'Rozdział 1: Ostatnie chwile Valdoru', dostepna: true, wymaga: 'prolog-3' },
      { id: 'ludzie-2',  nazwa: 'Rozdział 2: Wycie na szlaku', dostepna: true, wymaga: 'ludzie-1' },
      { id: 'ludzie-3',  nazwa: 'Rozdział 3: Czarnobór', dostepna: true, wymaga: 'ludzie-2' },
      { id: 'ludzie-4',  nazwa: 'Rozdział 4: Próba Wortesa', dostepna: true, wymaga: 'ludzie-3' },
      { id: 'ludzie-5',  nazwa: 'Rozdział 5: Dzieci Ziemi', dostepna: true, wymaga: 'ludzie-4' },
      { id: 'ludzie-6',  nazwa: 'Rozdział 6: Gniew Aranshe', dostepna: true, wymaga: 'ludzie-5' },
      { id: 'ludzie-7',  nazwa: 'Rozdział 7: Przed obliczem Czterech', dostepna: true, wymaga: 'ludzie-6' },
      { id: 'ludzie-8',  nazwa: 'Rozdział 8: Godni Czterech', dostepna: true, wymaga: 'ludzie-7' },
      { id: 'ludzie-9',  nazwa: 'Rozdział 9: Łańcuchy żywiołów', dostepna: true, wymaga: 'ludzie-8' },
      { id: 'ludzie-10', nazwa: 'Rozdział 10: Marsz na Valdor', dostepna: true, wymaga: 'ludzie-9' },
      { id: 'ludzie-11', nazwa: 'Rozdział 11: Tron Valdoru', dostepna: true, wymaga: 'ludzie-10' },
      { id: 'ludzie-12', nazwa: 'Rozdział 12: Kraina Arkaniczna', dostepna: true, wymaga: 'ludzie-11' }
    ]
  },
  {
    id: 'krasnoludy',
    nazwa: 'Kampania Krasnoludów',
    podtytul: 'Śladami Malgoroxa',
    herb: 'mlot',
    tlo: 'assets/ekrany/kampania-krasnoludow.jpg',
    misje: [
      { id: 'krasnoludy-1', nazwa: 'Rozdział 1: Arcanon', dostepna: true, wymaga: 'ludzie-12' },
      { id: 'krasnoludy-2', nazwa: 'Rozdział 2: Terytorium trolli', dostepna: true, wymaga: 'krasnoludy-1' },
      { id: 'krasnoludy-3', nazwa: 'Rozdział 3: Krąg szamanów', dostepna: true, wymaga: 'krasnoludy-2' },
      { id: 'krasnoludy-4', nazwa: 'Rozdział 4: Lodowy Szczyt', dostepna: true, wymaga: 'krasnoludy-3' },
      { id: 'krasnoludy-5', nazwa: 'Rozdział 5: Ukryta rzeczywistość', dostepna: true, wymaga: 'krasnoludy-4' },
      { id: 'krasnoludy-6', nazwa: 'Rozdział 6: Puszcza Katurska', dostepna: true, wymaga: 'krasnoludy-5' },
      { id: 'krasnoludy-7', nazwa: 'Rozdział 7: Mur Barny\'ego', dostepna: true, wymaga: 'krasnoludy-6' },
      { id: 'krasnoludy-8', nazwa: 'Rozdział 8: Pęknięty mur', dostepna: true, wymaga: 'krasnoludy-7' },
      { id: 'krasnoludy-9', nazwa: 'Rozdział 9: Armia Arcanonu', dostepna: true, wymaga: 'krasnoludy-8' },
      { id: 'krasnoludy-10', nazwa: 'Rozdział 10: Kopuła voodoo', dostepna: true, wymaga: 'krasnoludy-9' },
      { id: 'krasnoludy-11', nazwa: 'Rozdział 11: Turniej Trzech Koron', dostepna: true, wymaga: 'krasnoludy-10' },
      { id: 'krasnoludy-12', nazwa: 'Rozdział 12: Ostatnia próba', dostepna: true, wymaga: 'krasnoludy-11' }
    ]
  },
  {
    id: 'trolle',
    nazwa: 'Kampania Trolli',
    podtytul: 'Imperium Hataxi',
    herb: 'maska',
    tlo: 'assets/ekrany/kampania-trolli.jpg',
    misje: [
      { id: 'trolle-1', nazwa: 'Rozdział 1: Wędrówka duszy', dostepna: true, wymaga: 'krasnoludy-12' },
      { id: 'trolle-2', nazwa: 'Rozdział 2', dostepna: false }
    ]
  }
  // Nowa kampania (np. Orków): skopiuj cały blok { id: 'ludzie', ... } i zmień nazwy.
];
