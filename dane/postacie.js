// ============================================================
//  ORTHALIS — POSTACIE POCIĘTE NA CZĘŚCI (plik techniczny)
//  Te wpisy przygotowuje Claude, gdy przyślesz nową grafikę postaci.
//  Nie musisz tu nic zmieniać. Nazwy z tego pliku (np. 'bandyta')
//  wpisujesz w polu "postac" u bohatera, wroga albo bossa.
//
//  szkielet 'rycerz'  = części: tulow, noga1, noga2, miecz, tarcza, pioro
//  szkielet 'zbrojny' = części: tulow, noga1, noga2, miecz, reka2
//  jak: 'redan' = ta sama budowa co Redan, tylko inne obrazki (inny folder)
//  klatki = postać z osobnych obrazków-póz (bez cięcia na części), np. wilk:
//           stoi, bieg, szarza, atak, trafiony, smierc (opcjonalnie wycie).
//           Kilka plików w [ ] = animacja, klatki grają po kolei.
//           patrzy: 'prawo' albo 'lewo' — w którą stronę patrzy na obrazkach
// ============================================================

const POSTACIE = {
  redan: {
    folder: 'assets/postacie/redan', szkielet: 'rycerz', srodek: 238, portret: [75, 82],
    kolejnosc: ['pioro', 'tulow', 'noga2', 'noga1', 'tarcza', 'miecz'],
    czesci: {
      miecz:  { x: 0,     y: 157.7, w: 215, h: 197, px: 188.7, py: 184.2 },
      tarcza: { x: 265.9, y: 141.9, w: 141, h: 208, px: 296.5, py: 193.2 },
      pioro:  { x: 225.5, y: 0,     w: 212, h: 117, px: 260.5, py: 68.3 },
      noga1:  { x: 141.5, y: 288.4, w: 83,  h: 114, px: 190.9, py: 292 },
      noga2:  { x: 282.1, y: 310.8, w: 71,  h: 109, px: 312.2, py: 312.2 },
      tulow:  { x: 158.6, y: 56.1,  w: 181, h: 340, px: 238.1, py: 251.6 }
    }
  },
  kapitan: { jak: 'redan', folder: 'assets/postacie/kapitan' },

  bandyta: {
    folder: 'assets/postacie/bandyta', szkielet: 'zbrojny', srodek: 240, portret: [73, 66],
    kolejnosc: ['noga2', 'tulow', 'reka2', 'noga1', 'miecz'],
    czesci: {
      miecz: { x: 0,     y: 147.2, w: 183, h: 132, px: 170.5, py: 153 },
      reka2: { x: 310.4, y: 137.5, w: 58,  h: 117, px: 327.4, py: 145.3 },
      noga1: { x: 112,   y: 242.5, w: 105, h: 152, px: 186,   py: 248 },
      noga2: { x: 273.2, y: 248,   w: 104, h: 172, px: 296.4, py: 253.8 },
      tulow: { x: 155,   y: 0,     w: 194, h: 324, px: 240.2, py: 232.5 }
    }
  },
  nozownik: { jak: 'bandyta', folder: 'assets/postacie/nozownik' },

  wilk: {
    folder: 'assets/postacie/wilk', patrzy: 'prawo',
    klatki: {
      stoi:     'stoi.png',                                   // spoczynek
      bieg:     ['bieg1.png', 'bieg2.png', 'bieg3.png'],      // ruch
      szarza:   ['szarza1.png', 'szarza2.png', 'szarza3.png'],// przygotowanie i wybicie do skoku
      atak:     ['atak1.png', 'atak2.png', 'atak3.png'],      // ugryzienie
      trafiony: ['trafiony1.png', 'trafiony2.png', 'trafiony3.png'],
      smierc:   ['smierc1.png', 'smierc2.png', 'smierc3.png']
    }
  },
  zbir:     { jak: 'bandyta', folder: 'assets/postacie/zbir' },

  garros: {
    folder: 'assets/postacie/garros', szkielet: 'zbrojny', srodek: 250, portret: [124, 50],
    kolejnosc: ['noga2', 'tulow', 'reka2', 'noga1', 'miecz'],
    czesci: {
      miecz: { x: 0,     y: 143.4, w: 203, h: 175, px: 187,   py: 150 },
      reka2: { x: 287.5, y: 146.1, w: 51,  h: 112, px: 309.7, py: 151.9 },
      noga1: { x: 146.1, y: 272.7, w: 88,  h: 130, px: 198.7, py: 280.5 },
      noga2: { x: 281.3, y: 296.1, w: 76,  h: 124, px: 307.8, py: 298.1 },
      tulow: { x: 105.6, y: 0,     w: 266, h: 376, px: 249.4, py: 218.2 }
    }
  }
};
