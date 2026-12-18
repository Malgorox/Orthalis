// ============================================================
//  ORTHALIS — POSTACIE POCIĘTE NA CZĘŚCI (plik techniczny)
//  Te wpisy przygotowuje Claude, gdy przyślesz nową grafikę postaci.
//  Nie musisz tu nic zmieniać. Nazwy z tego pliku (np. 'bandyta')
//  wpisujesz w polu "postac" u bohatera, wroga albo bossa.
//
//  szkielet 'rycerz'  = części: tulow, noga1, noga2, miecz, tarcza, pioro
//  szkielet 'zbrojny' = części: tulow, noga1, noga2, miecz, reka2
//  jak: 'redan' = ta sama budowa co Redan, tylko inne obrazki (inny folder)
//  klatki = postać z osobnych obrazków-póz (bez cięcia na części):
//           wilk: stoi, bieg, szarza, atak, trafiony, smierc
//           ludzie: stoi, chod, zamach, atak, powrot, trafiony, smierc
//           Kilka plików w [ ] = animacja, klatki grają po kolei.
//  skalaObrazkow: 0.5 = obrazki są zapisane w podwójnej rozdzielczości (ostrzejsze)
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
    folder: 'assets/postacie/wilk2', skalaObrazkow: 0.57, patrzy: 'prawo',   // nowa grafika 16.12.2026 (stara: wilk)
    klatki: {
      stoi: ['stoi1.png'],
      bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      szarza: ['czai1.png', 'czai1.png', 'skok1.png'],          // przyczajenie i skok
      atak: ['stoi1.png', 'skok1.png', 'skok1.png'],            // ugryzienie
      smierc: ['lezy1.png']
    }
  },
  zbir:     { jak: 'bandyta', folder: 'assets/postacie/zbir' },

  // Czerwony bandyta z klatek (arkusz od Gemini). wysokosc = wzrost postaci na obrazku (px)
  czerwony_bandyta: {
    folder: 'assets/postacie/bandyta2', skalaObrazkow: 0.428, patrzy: 'prawo', wysokosc: 152,   // nowa grafika 16.12.2026 (stara: bandyta-klatki)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'stoi1.png'],
      smierc: ['lezy1.png']
    }
  },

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
  },

  // Nożownik z klatek. pocisk = obrazek rzucanego noża
  nozownik_klatki: {
    folder: 'assets/postacie/nozownik2', skalaObrazkow: 0.4, patrzy: 'prawo', wysokosc: 147, pocisk: 'noz.png',   // nowa grafika 16.12.2026 (stara: nozownik-klatki)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'stoi1.png'],
      smierc: ['lezy1.png']
    }
  },

  // Zbir z klatek (uderzenie w ziemię w klatkach ataku)
  zbir_klatki: {
    folder: 'assets/postacie/zbir2', skalaObrazkow: 0.35, patrzy: 'prawo', wysokosc: 150,   // nowa grafika 16.12.2026 (stara: zbir-klatki)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'stoi1.png'],
      smierc: ['lezy1.png']
    }
  },

  // Redan z klatek: ciecie = zamach + 3 ciosy kombo, tarcza, wir, unies/lot/przysiad = skok bojowy
  redan_klatki: {
    folder: 'assets/postacie/redan2', skalaObrazkow: 0.48, patrzy: 'prawo', wysokosc: 181,   // nowa grafika 16.12.2026 (stara: redan-klatki)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], chod: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      skok: ['skok1.png'], lot: ['spadanie1.png'], przysiad: ['przysiad1.png'], unies: ['unies1.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie2.png', 'ciecie3.png'],   // zamach + 3 ciosy kombo Q
      tarcza: ['tarcza1.png'], szarza: ['szarza1.png'], wir: ['wir1.png'],
      trafiony: ['trafiony1.png'], straz: ['straz1.png'],
      smierc: ['trafiony1.png', 'kleczy1.png', 'lezy1.png']
    }
  },

  // Garros z klatek. pocisk = rzucany tasak
  garros_klatki: {
    folder: 'assets/postacie/garros2', skalaObrazkow: 0.54, patrzy: 'prawo', wysokosc: 226, pocisk: 'tasak.png',   // nowa grafika 16.12.2026 (stara: garros-klatki)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'],
      rzut: ['rzut1.png', 'rzut2.png', 'rzut2.png'],
      tornado: ['rzut1.png', 'wir1.png', 'ciecie1.png'],
      szarza: ['zamach1.png', 'wir1.png'],
      ryk: ['ryk1.png'], smierc: ['kleczy1.png']
    }
  },

  // Wilk alfa (misja 2): szarza = przyczajenie, warknięcie, skok; atak = ugryzienie; wycie = przyzywa wilki
  alfa: {
    folder: 'assets/postacie/alfa2', skalaObrazkow: 1.1, patrzy: 'prawo', wysokosc: 219,   // nowa grafika 16.12.2026 (stara: alfa)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      szarza: ['stoi1.png', 'stoi1.png', 'skok1.png'], atak: ['stoi1.png', 'skok1.png', 'skok1.png'],
      wycie: ['wycie1.png'], smierc: ['lezy1.png']
    }
  },

  // Nadu, boss misji 2. Nazwy klatek = nazwy ataków z bossowie.js (ciecie = ugryzienie, ogon, szarza, przywolanie)
  nadu: {
    folder: 'assets/postacie/nadu2', skalaObrazkow: 0.68, patrzy: 'prawo', wysokosc: 216,   // nowa grafika 16.12.2026 (stara: nadu)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'gryzie1.png', 'gryzie1.png'], ogon: ['stoi1.png', 'stoi1.png', 'ogon1.png', 'ogon1.png'],
      szarza: ['stoi1.png', 'szarza1.png'], uderzenie: ['ryk1.png', 'ryk1.png', 'lapy1.png', 'lapy1.png'],
      przywolanie: ['zamach1.png', 'ryk1.png'], ryk: ['ryk1.png'], smierc: ['lezy1.png']
    }
  },

  // Balkar, boss misji 3. szarza = ciągnie młot (ciecie3) i biegnie (chod3)
  balkar: {
    folder: 'assets/postacie/balkar2', skalaObrazkow: 0.37, patrzy: 'prawo', wysokosc: 182, pocisk: 'bomba1.png', skalaPocisku: 0.5,   // nowa grafika 16.12.2026 (stara: balkar)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'mlot1.png', 'mlot1.png'], uderzenie: ['zamach1.png', 'zamach1.png', 'mlot1.png', 'mlot1.png'],
      rzut: ['rzut1.png', 'rzut1.png', 'rzut2.png'], podpalenie: ['podpala1.png'], szarza: ['stoi1.png', 'chod1.png'],
      ryk: ['zamach1.png'], smierc: ['kleczy1.png', 'kleczy1.png', 'lezy1.png']
    }
  },

  // Prochownik: wręcz = zamach/atak/powrot (toporek), rzut = garnek z prochem
  prochownik: {
    folder: 'assets/postacie/prochownik2', skalaObrazkow: 0.42, patrzy: 'prawo', wysokosc: 225, pocisk: 'garnek1.png', skalaPocisku: 0.5,   // nowa grafika 16.12.2026 (stara: prochownik)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      rzut: ['rzut1.png', 'rzut1.png', 'rzut2.png'],
      zamach: ['stoi1.png'], atak: ['rzut2.png'], powrot: ['rzut2.png', 'stoi1.png'], smierc: ['lezy1.png']
    }
  },

  // Działo Balkara (1 = stoi, 2 = pali się lont, 3 = strzał)
  dzialo: {
    folder: 'assets/postacie/dzialo', patrzy: 'lewo',
    klatki: { dzialo: ['dzialo1.png', 'dzialo2.png', 'dzialo3.png'] }
  },

  // Namalowane efekty walki (arkusze autora): wybuch, uderzenie w ziemię, uderzenie tarczą Redana
  efekty: {
    folder: 'assets/postacie/efekty',
    klatki: { wybuch: ['wybuch1.png', 'wybuch2.png', 'wybuch3.png', 'wybuch4.png'], uderz: ['uderz1.png', 'uderz2.png', 'uderz3.png', 'uderz4.png'], tarcza: ['tarcza1.png', 'tarcza2.png', 'tarcza3.png', 'tarcza4.png'],
      szarza: ['szarza1.png', 'szarza2.png', 'szarza3.png', 'szarza4.png'], wir: ['wir1.png', 'wir2.png', 'wir3.png', 'wir4.png'], tornado: ['tornado1.png', 'tornado2.png', 'tornado3.png', 'tornado4.png'],
      ciecie: ['ciecie_stal.png', 'zanik_stal.png', 'ciecie_fiolet.png', 'zanik_fiolet.png', 'ciecie_jad.png', 'zanik_jad.png', 'ciecie_ogien.png', 'zanik_ogien.png', 'ciecie_krew.png', 'zanik_krew.png', 'ciecie_kosc.png', 'zanik_kosc.png'],
      pchniecie: ['pchniecie_stal.png', 'pchniecie_fiolet.png', 'pchniecie_jad.png'], bestie: ['pazury.png', 'kly_gora.png', 'kly_dol.png', 'ogon.png'],
      dym: ['dym1.png', 'dym2.png', 'dym3.png', 'dym4.png'], matrox: ['blysk.png', 'iks1.png', 'iks2.png'],
      falak: ['falak1.png', 'falak2.png', 'falak3.png', 'falak4.png'], dymk: ['dymk1.png', 'dymk2.png', 'dymk3.png', 'dymk4.png'],
      korz: ['korz1.png', 'korz2.png', 'korz3.png', 'korz4.png'], mglaz: ['mglaz1.png', 'mglaz2.png', 'mglaz3.png', 'mglaz4.png'], ziemia: ['krater1.png', 'kolcek.png', 'promienz.png'], falaz: ['falaz1.png', 'falaz2.png', 'falaz3.png', 'falaz4.png'], oltarz: ['wyrwa1.png', 'slupz.png'], woda: ['rozprysk.png', 'ciecie_woda.png', 'zanik_woda.png'], dymw: ['dymw1.png', 'dymw2.png', 'dymw3.png', 'dymw4.png', '../chmurnik2/rozwiany1.png'], arkan: ['arkan1.png', 'arkan2.png', 'arkan3.png', 'arkan4.png'],
      portal: ['portal1_bursztyn.png', 'portal2_bursztyn.png', 'portalw_bursztyn.png', 'portal2_arkana.png', 'portalw_arkana.png', 'portal2_woda.png', 'portalw_woda.png', 'portal2_ogien.png', 'portalw_ogien.png', 'portal2_wiatr.png', 'portalw_wiatr.png', 'portal2_zielony.png', 'portalw_zielony.png'] }
  },

  // Wybuch bomb i garnków z prochem
  wybuch: {
    folder: 'assets/postacie/prochownik',
    klatki: { wybuch: ['wybuch1.png', 'wybuch2.png'] }
  },

  // Kapitan Lorat (NPC w scenach i sojusznik w obronie). skala = wielkość w grze
  lorat: {
    folder: 'assets/postacie/lorat2', skalaObrazkow: 0.59, patrzy: 'prawo', wysokosc: 243, skala: 0.545,   // nowa grafika 16.12.2026 (stara: lorat)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      atak: ['zamach1.png', 'atak1.png', 'atak1.png'], pchniecie: ['zamach1.png', 'pchniecie1.png'],
      tarcza: ['stoi1.png', 'tarcza1.png'], blok: ['tarcza1.png'], okrzyk: ['okrzyk1.png'], trafiony: ['atak1.png'],
      smierc: ['kleczy1.png', 'kleczy1.png', 'lezy1.png']
    }
  },

  // Wilkołak (Kampania Ludzi, rozdział 2). Klatki jak u wilka: szarza = przyczajenie, skok, lądowanie
  wilkolak: {
    folder: 'assets/postacie/wilkolak2', skalaObrazkow: 0.59, patrzy: 'prawo', wysokosc: 218,   // nowa grafika 17.12.2026 (stara: wilkolak)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      szarza: ['czai1.png', 'czai1.png', 'skok1.png'],       // przyczajenie i skok
      atak: ['stoi1.png', 'zamach1.png', 'cios1.png'],       // po skoku: zamach i cios pazurami
      wycie: ['wycie1.png'], trafiony: ['trafiony1.png'], smierc: ['trafiony1.png', 'lezy1.png', 'lezy1.png']
    }
  },

  // Vlad „Krwawy Kieł”, boss rozdziału 2. skok = przyczajenie/lot/lądowanie, szal = szybkie ciosy, fala = pazur po ziemi, mgla = znika w cieniu
  vlad: {
    folder: 'assets/postacie/vlad2', skalaObrazkow: 0.35, patrzy: 'prawo', wysokosc: 186,   // nowa grafika 17.12.2026 (stara: vlad)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], fala: ['zamach1.png', 'fala1.png'],
      skok: ['czai1.png', 'skok1.png', 'fala1.png'], szal: ['szal1.png', 'ciecie1.png'],
      mgla: ['plaszcz1.png'], przywolanie: ['stoi1.png', 'ryk1.png'], ryk: ['ryk1.png'],
      trafiony: ['trafiony1.png'], smierc: ['trafiony1.png', 'lezy1.png', 'lezy1.png']
    }
  },

  // Nieznajomy (zakapturzony łotrzyk z klatki). siedzi / krzyk = w klatce
  nieznajomy: {
    folder: 'assets/postacie/nieznajomy2', skalaObrazkow: 0.774, patrzy: 'prawo', wysokosc: 370, skala: 0.34,   // nowa grafika 17.12.2026 (stara: nieznajomy)
    klatki: {
      siedzi: ['siedzi1.png', 'siedzi1.png', 'siedzi1.png', 'siedzi2.png'], krzyk: ['krzyk1.png'], stoi: ['stoi1.png'],
      chod: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png']
    }
  },

  // Król Valdoru Mael (sceny)
  mael: {
    folder: 'assets/postacie/mael2', skalaObrazkow: 1.149, patrzy: 'prawo', wysokosc: 732, skala: 0.185, zywy: true,   // nowa grafika 17.12.2026 (stara: mael)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], rozkaz: ['rozkaz1.png'], slucha: ['slucha1.png']
    }
  },

  // Strażnik bramy Kazoranu (sceny)
  straznik_kazoranu: {
    folder: 'assets/postacie/straznik2', skalaObrazkow: 1.341, patrzy: 'prawo', wysokosc: 908, skala: 0.19, zywy: true,   // nowa grafika 17.12.2026 (stara: straznik)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], blok: ['blok1.png'], slucha: ['stoi1.png'], salut: ['salut1.png']
    }
  },

  // Klatka (1 = zamknięta, 2 = otwarta)
  klatka: {
    folder: 'assets/postacie/klatka',
    klatki: { klatka: ['klatka1.png', 'klatka2.png'] }
  },

  // Matrox — łotrzyk z Bractwa Szarego Kruka (towarzysz; później grywalny)
  matrox: {
    folder: 'assets/postacie/matrox2', skalaObrazkow: 0.47, patrzy: 'prawo', wysokosc: 218, skala: 0.56, pocisk: 'noz_lot.png', pociskSk: 0.19,   // nowa grafika 17.12.2026 (stara: matrox)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], chod: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      skok: ['skok1.png'], spadanie: ['spadanie1.png'], przysiad: ['przysiad1.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie2.png', 'ciecie3.png'],   // zamach + 3 ciosy kombo Q
      atak: ['zamach1.png', 'ciecie1.png', 'ciecie2.png'],                    // towarzysz
      zamach: ['zamach1.png'], cios: ['ciecie3.png'], rzut: ['rzut1.png', 'rzut2.png'],
      cien: ['cios1.png', 'znikniecie1.png', 'cios1.png'], znikniecie: ['znikniecie1.png'], trucizna: ['trucizna1.png'],
      trafiony: ['trafiony1.png'], kleczy: ['kleczy1.png'], smierc: ['kleczy1.png', 'kleczy1.png', 'lezy1.png']
    }
  },

  // Król Kazoranu Kaz (sceny)
  kaz: {
    folder: 'assets/postacie/kaz2', skalaObrazkow: 1.366, patrzy: 'prawo', wysokosc: 873, skala: 0.158, zywy: true,   // nowa grafika 17.12.2026 (stara: kaz)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], rozkaz: ['rozkaz1.png'], slucha: ['slucha1.png']
    }
  },

  // Królewska Czarodziejka Kazoranu (sceny). czar = rzuca zaklęcie na dziennik
  czarodziejka: {
    folder: 'assets/postacie/czarodziejka2', skalaObrazkow: 1.109, patrzy: 'prawo', wysokosc: 621, skala: 0.20, zywy: true, swiatlo: { czar: [88, -400, 60, '130,190,255', 1] },   // nowa grafika 17.12.2026 (stara: czarodziejka)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], czar: ['czar1.png'], slucha: ['czyta1.png']
    }
  },

  // Rozpruwacz (ciężki wilkołak). zamach/atak = uderzenie obiema łapami w ziemię
  rozpruwacz: {
    folder: 'assets/postacie/rozpruwacz2', skalaObrazkow: 0.78, patrzy: 'prawo', wysokosc: 282,   // nowa grafika 17.12.2026 (stara: rozpruwacz)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['uderz1.png'], powrot: ['uderz1.png', 'uderz1.png', 'stoi1.png'],
      trafiony: ['stoi1.png'], smierc: ['uderz1.png', 'lezy1.png', 'lezy1.png']
    }
  },

  // Morgrim, Szaman Czarnoboru (boss). korzen = kolce z ziemi (efekt)
  morgrim: {
    folder: 'assets/postacie/morgrim2', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 228,   // nowa grafika 17.12.2026 (stara: morgrim)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], korzenie: ['zamach1.png', 'korzenie1.png'],
      duchy: ['wycie1.png'], mgla: ['mgla1.png', 'stoi1.png'], uscisk: ['stoi1.png', 'uscisk1.png'],
      przywolanie: ['stoi1.png', 'wycie1.png'], ryk: ['wycie1.png'],
      trafiony: ['stoi1.png'], smierc: ['korzenie1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Broks — uczony zielarz z Czarnoboru (NPC). mowi = gestykuluje, wskaz = wskazuje drogę, lampa = unosi latarnię
  broks: {
    folder: 'assets/postacie/broks2', skalaObrazkow: 0.555, patrzy: 'prawo', wysokosc: 346, skala: 0.36, zywy: true, swiatlo: { stoi: [-100, -190, 34, '170,255,190'], mowi: [-12, -300, 34, '170,255,190'], wskaz: [-113, -190, 34, '170,255,190'], rozkaz: [-113, -190, 34, '170,255,190'], lampa: [140, -430, 70, '170,255,190'] },   // nowa grafika 17.12.2026 (stara: broks)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], wskaz: ['wskaz1.png'], rozkaz: ['wskaz1.png'], lampa: ['lampa1.png']
    }
  },
  // Wortes — bóg Natury w postaci wilka (NPC w scenach i obserwator walki). mowi, wycie, pojaw = wyłania się z mgły
  wortes: {
    folder: 'assets/postacie/wortes2', skalaObrazkow: 0.9, patrzy: 'prawo', wysokosc: 236, skala: 0.95, zywy: true, poswiata: 'rgba(130,205,255,.3)',   // nowa grafika 17.12.2026 (stara: wortes)
    klatki: {
      stoi: ['stoi1.png'], mowi: ['mowi1.png'], wycie: ['wycie1.png'], pojaw: ['idzie1.png', 'idzie1.png', 'stoi1.png'], slucha: ['stoi1.png']
    }
  },
  // Bestia Redana — wilkołacze odbicie Redana (boss rozdziału 4). tornado = wir pazurów, tarcza = uderzenie tarczą, skok = przyczajenie/lot/lądowanie
  bestia_redana: {
    folder: 'assets/postacie/bestia_redana2', skalaObrazkow: 0.345, patrzy: 'prawo', wysokosc: 117, skala: 1.25,   // nowa grafika 17.12.2026 (stara: bestia_redana)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], skok: ['czai1.png', 'skok1.png', 'czai1.png'], szal: ['zamach1.png', 'ciecie1.png'],
      szarza: ['czai1.png', 'taran1.png'], tarcza: ['stoi1.png', 'taran1.png'], tornado: ['zamach1.png', 'wir1.png', 'ciecie1.png'],
      trafiony: ['stoi1.png'], smierc: ['czai1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Bestia Matroxa — wilkołacze odbicie Matroxa (boss rozdziału 4). mgla = znika w cieniu, pazury = rzut pazurami, skok = przyczajenie/skok
  bestia_matroxa: {
    folder: 'assets/postacie/bestia_matroxa2', skalaObrazkow: 0.46, patrzy: 'prawo', wysokosc: 128, skala: 1.05,   // nowa grafika 17.12.2026 (stara: bestia_matroxa)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], skok: ['czai1.png', 'skok1.png', 'czai1.png'], szal: ['zamach1.png', 'ciecie1.png'],
      pazury: ['zamach1.png', 'rzut1.png'], mgla: ['znika1.png'], fala: ['zamach1.png', 'ciecie1.png'],
      trafiony: ['stoi1.png'], smierc: ['czai1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Pradawny dzik z Wymiaru Natury
  dzik: {
    folder: 'assets/postacie/dzik2', skalaObrazkow: 0.72, patrzy: 'prawo', wysokosc: 135, skala: 0.62,   // nowa grafika 17.12.2026 (stara: dzik)
    klatki: {
      stoi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      szarza: ['szykuje1.png', 'szykuje1.png', 'bieg4.png'], atak: ['stoi1.png', 'klami1.png', 'klami1.png'],
      trafiony: ['stoi1.png'], smierc: ['szykuje1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Pradawny niedźwiedź z Wymiaru Natury
  niedzwiedz: {
    folder: 'assets/postacie/niedzwiedz2', skalaObrazkow: 0.67, patrzy: 'prawo', wysokosc: 167, skala: 0.78,   // nowa grafika 17.12.2026 (stara: niedzwiedz)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['uderz1.png'], powrot: ['uderz1.png', 'stoi1.png'], ryk: ['zamach1.png'],
      trafiony: ['stoi1.png'], smierc: ['uderz1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Krasnoludzki strażnik bramy Nerudii (NPC). mowi = gestykuluje, salut = salutuje halabardą
  straznik_nerudii: {
    folder: 'assets/postacie/straznik_nerudii2', skalaObrazkow: 0.385, patrzy: 'prawo', wysokosc: 171, skala: 0.62, zywy: true,   // nowa grafika 18.12.2026 (stara: straznik_nerudii)
    klatki: {
      stoi: ['stoi1.png'], chod: ['stoi1.png'], mowi: ['mowi1.png'], salut: ['salut1.png'], rozkaz: ['blok1.png']
    }
  },
  // Ondar Kamienna Broda — stary krasnoludzki mędrzec (NPC). mowi, kostur = unosi kostur, tablica = unosi kamienną tablicę
  ondar: {
    folder: 'assets/postacie/ondar2', skalaObrazkow: 0.375, patrzy: 'prawo', wysokosc: 174, skala: 0.6, zywy: true,
    swiatlo: { mowi: [-82, -448, 70, '255,190,90'], kostur: [106, -540, 120, '255,190,90'], rozkaz: [106, -540, 100, '255,190,90'], tablica: [98, -335, 90, '255,200,110'] },   // nowa grafika 18.12.2026 (stara: ondar)
    klatki: {
      stoi: ['stoi1.png'], chod: ['stoi1.png'], mowi: ['mowi1.png'], rozkaz: ['kostur1.png'], kostur: ['kostur1.png'], tablica: ['tablica1.png']
    }
  },
  // Kultysta Dzieci Ziemi — krasnolud rzucający kamieniami
  kultysta: {
    folder: 'assets/postacie/kultysta2', skalaObrazkow: 0.386, patrzy: 'prawo', wysokosc: 191, skala: 0.57, pocisk: 'glaz.png',   // nowa grafika 18.12.2026 (stara: kultysta)
    klatki: {
      stoi: ['chod4.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['rzut1.png'], powrot: ['rzut1.png', 'chod4.png'], czar: ['czar1.png'],
      trafiony: ['chod4.png'], smierc: ['chod4.png', 'lezy1.png', 'lezy1.png'],
      oslona: ['oslona1.png', 'oslona2.png']      // osłona na sojuszniku (cała / pęknięta)
    }
  },
  // Nawrócony wędrowiec — człowiek z przedmieść, którego sekta przeciągnęła na swoją stronę
  wedrowiec: {
    folder: 'assets/postacie/wedrowiec2', skalaObrazkow: 0.3525, patrzy: 'prawo', wysokosc: 147, skala: 0.8, pocisk: 'glaz.png',   // nowa grafika 18.12.2026 (stara: wedrowiec)
    klatki: {
      stoi: ['bieg1.png'], chod: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
      zamach: ['zamach1.png'], atak: ['rzut1.png'], powrot: ['rzut1.png', 'bieg1.png'],
      bieg: ['bieg4.png'], podnosi: ['podnosi1.png'], ucieka: ['bieg4.png'],   // kradnie kulę zdrowia i ucieka
      trafiony: ['bieg1.png'], smierc: ['podnosi1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Odstępca — krasnoludzki górnik z kilofem, który przystał do sekty
  odstepca: {
    folder: 'assets/postacie/odstepca2', skalaObrazkow: 0.328, patrzy: 'prawo', wysokosc: 141, skala: 0.75,   // nowa grafika 18.12.2026 (stara: odstepca)
    klatki: {
      stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['cios1.png'], powrot: ['cios1.png', 'chod1.png'], zakopuje: ['cios1.png'],
      kopiec: ['kopiec1.png', 'kopiec2.png'], kopiec_wybuch: ['kopiec3.png'],   // sunie pod ziemią / ziemia wybucha
      wyskok: ['wyskok1.png', 'cios1.png'],
      trafiony: ['chod1.png'], smierc: ['cios1.png', 'lezy1.png', 'lezy1.png']
    }
  },
  // Mały żywiołak ziemi — sługa Matki Ziemi
  zywiolak: {
    folder: 'assets/postacie/zywiolak2', skalaObrazkow: 0.3175, patrzy: 'prawo', wysokosc: 127, skala: 0.95,   // nowa grafika 18.12.2026 (stara: zywiolak)
    klatki: {
      stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      zamach: ['zamach1.png'], atak: ['uderz1.png'], powrot: ['uderz1.png', 'chod2.png'],
      trafiony: ['peka1.png'], smierc: ['peka1.png', 'peka1.png', 'gruzy1.png', 'gruzy1.png']
    }
  },
  // Prorok Dzieci Ziemi (boss rozdziału 5). Faza 2: stoi_k = w kamiennym pancerzu, przemiana = zakładanie pancerza
  prorok: {
    folder: 'assets/postacie/prorok2', skalaObrazkow: 0.345, patrzy: 'prawo', wysokosc: 141, skala: 1.1,   // nowa grafika 18.12.2026 (stara: prorok)
    klatki: {
      stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'],
      ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], czar: ['zamach1.png'], promien: ['promien1.png'],
      strop: ['gora1.png', 'ciecie1.png'], przywolanie: ['stoi1.png', 'gora1.png'],
      przemiana: ['przem1.png', 'przem1.png', 'przem2.png'],
      stoi_k: ['kam1.png'], uderzenie: ['kzamach1.png', 'kzamach1.png', 'kuderz1.png', 'kkleczy1.png'], zmeczony: ['kkleczy1.png'],   // Kamienny Pancerz
      trafiony: ['stoi1.png'], smierc: ['kkleczy1.png', 'kkleczy1.png', 'lezy1.png', 'lezy1.png'],
      stalaktyt: ['stalaktyt.png'], gruz: ['gruz.png']
    }
  },
  // Odłamek żywiołaka — mały, szybki kawałek skały
  odlamek: {
    folder: 'assets/postacie/odlamek2', skalaObrazkow: 0.3185, patrzy: 'prawo', wysokosc: 79, skala: 0.75,   // nowa grafika 18.12.2026 (stara: odlamek)
    klatki: {
      stoi: ['bieg1.png'], chod: ['bieg1.png', 'bieg2.png'],
      zamach: ['bieg2.png'], atak: ['skok1.png'], smierc: ['gruzy1.png']
    }
  },
  // Bursztynowy kryształ Proroka
  krysztal: {
    folder: 'assets/postacie/krysztal2', skalaObrazkow: 0.3, patrzy: 'prawo', wysokosc: 118, skala: 0.8,   // nowa grafika 18.12.2026 (stara: krysztal)
    klatki: {
      stoi: ['stoi1.png'], pekniety: ['pekniety1.png'], smierc: ['pekniety1.png']
    }
  }
  ,
  // Thorvald Żelaznooki — król Nerudii (żelazna opaska na lewym oku)
  thorvald: {
    folder: 'assets/postacie/thorvald2', skalaObrazkow: 0.378, patrzy: 'prawo', wysokosc: 172, skala: 0.66, zywy: true,   // nowa grafika 18.12.2026 (stara: thorvald)
    klatki: { stoi: ['stoi1.png'], chod: ['stoi1.png'], mowi: ['mowi1.png'], wita: ['mowi1.png'], toast: ['toast1.png'], rozkaz: ['rozkaz1.png'] }
  },
  // Ołtarz Matki Ziemi (rekwizyt w obronie Rozdziału 6): uśpiony → budzi się → aktywny
  oltarz: {
    folder: 'assets/postacie/oltarz2', skalaObrazkow: 0.6, patrzy: 'prawo', wysokosc: 232, skala: 1,   // nowa grafika 18.12.2026 (stara: oltarz)
    klatki: { uspiony: ['uspiony1.png'], budzi: ['budzi1.png'], aktywny: ['aktywny1.png'], puls: ['puls1.png'], stoi: ['aktywny1.png'] }
  },
  // Aranshe — Matka Ziemia (scena końcowa Rozdziału 6). wylania = wyłania się z ziemi (grane raz: 'wylania!')
  aranshe: {
    folder: 'assets/postacie/aranshe2', skalaObrazkow: 0.465, patrzy: 'prawo', wysokosc: 326, skala: 1, zywy: true, tempoRaz: 2.5, cienSkala: 2, poswiata: 'rgba(255,170,60,.22)',
    swiatlo: { gniew: [10, -330, 190, '255,175,70'], portal: [170, -480, 90, '255,190,90'] },   // nowa grafika 18.12.2026 (stara: aranshe)
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], gniew: ['gniew1.png'], portal: ['portal1.png'],
      wylania: ['wylania1.png', 'wylania2.png', 'wylania3.png', 'wylania4.png'] }
  }
  ,
  // ===== Rozdział 7: Wymiar Żywiołów =====
  // Władcy żywiołów (sceny): Naquil (woda), Wazzum (wiatr), Ajris (ogień) — Aranshe jest wyżej
  naquil: { folder: 'assets/postacie/naquil2', skalaObrazkow: 0.575, patrzy: 'prawo', wysokosc: 314, skala: 1, zywy: true, cienSkala: 2, poswiata: 'rgba(90,200,255,.2)',   // nowa grafika 18.12.2026 (stara: naquil)
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], gniew: ['gniew1.png'], moc: ['moc1.png'] } },
  wazzum: { folder: 'assets/postacie/wazzum2', skalaObrazkow: 0.585, patrzy: 'prawo', wysokosc: 322, skala: 1, zywy: true, cienSkala: 1.2, poswiata: 'rgba(220,230,255,.18)',   // nowa grafika 18.12.2026 (stara: wazzum)
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], gniew: ['gniew1.png'], moc: ['moc1.png'] } },
  ajris: { folder: 'assets/postacie/ajris2', skalaObrazkow: 0.465, patrzy: 'prawo', wysokosc: 320, skala: 1, zywy: true, cienSkala: 2, poswiata: 'rgba(255,120,40,.25)',
    swiatlo: { moc: [174, -568, 120, '255,150,60'] },   // nowa grafika 18.12.2026 (stara: ajris)
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], gniew: ['gniew1.png'], moc: ['moc1.png'] } },
  // Moby prób
  toczyglaz: { folder: 'assets/postacie/toczyglaz2', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 100, skala: 1,   // nowa grafika 18.12.2026 (stara: toczyglaz)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zwija1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod1.png'], zwija: ['zwija1.png', 'kula1.png'], kula: ['kula1.png'], oszolom: ['zwija1.png'], smierc: ['lezy1.png'] } },
  magnetyt: { folder: 'assets/postacie/magnetyt2', skalaObrazkow: 0.37, patrzy: 'prawo', wysokosc: 143, skala: 1,   // nowa grafika 18.12.2026 (stara: magnetyt)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], przyciaga: ['przyciaga1.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod1.png'], smierc: ['lezy1.png'] } },
  meduza: { folder: 'assets/postacie/meduza2', skalaObrazkow: 0.295, patrzy: 'prawo', wysokosc: 122, skala: 1,   // nowa grafika 18.12.2026 (stara: meduza)
    klatki: { stoi: ['stoi1.png', 'stoi1.png', 'stoi2.png', 'stoi2.png'], chod: ['stoi1.png', 'stoi2.png'], atak: ['atak1.png'], smierc: ['lezy1.png'], kaluza: ['../rekwizyty2/kaluza.png'] } },
  krab: { folder: 'assets/postacie/krab2', skalaObrazkow: 0.34, patrzy: 'prawo', wysokosc: 67, skala: 1,   // nowa grafika 18.12.2026 (stara: krab)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], blok: ['blok1.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod1.png'], smierc: ['lezy1.png'] } },
  topielica: { folder: 'assets/postacie/topielica2', skalaObrazkow: 0.3, patrzy: 'prawo', wysokosc: 145, skala: 1,   // nowa grafika 18.12.2026 (stara: topielica)
    klatki: { stoi: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod1.png'], zanurza: ['wynurza1.png'], wynurza: ['wynurza1.png'], smierc: ['lezy1.png'] } },
  // Bossowie prób
  awatar_ziemi: { folder: 'assets/postacie/awatar_ziemi2', skalaObrazkow: 0.71, patrzy: 'prawo', wysokosc: 277, skala: 1,   // nowa grafika 18.12.2026 (stara: awatar_ziemi)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], trafiony: ['chod1.png'], zamach: ['zamach1.png'], szarza: ['szarza1.png'], oszolom: ['oszolom1.png'],
              filary: ['filary1.png'], podnosi: ['podnosi1.png'], rzut: ['rzut1.png'], uderzenie: ['zamach1.png', 'zamach1.png', 'uderz1.png', 'chod1.png'], smierc: ['oszolom1.png', 'oszolom1.png', 'lezy1.png', 'lezy1.png'] } },
  awatar_wody: { folder: 'assets/postacie/awatar_wody2', skalaObrazkow: 0.47, patrzy: 'prawo', wysokosc: 238, skala: 1.1,   // nowa grafika 18.12.2026 (stara: awatar_wody)
    klatki: { stoi: ['chod1.png', 'chod4.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], trafiony: ['chod3.png'], zamach: ['zamach1.png'], ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'],
              rozdziela: ['rozdziela1.png'], przemiana: ['przem1.png'], wir: ['wir1.png', 'wir2.png'], banki: ['banki1.png'], zmeczony: ['przem1.png'], smierc: ['przem1.png', 'lezy1.png', 'lezy1.png'] } },
  // Rekwizyty walk z awatarami (filary, głaz, bańka, kałuża, fala przypływu)
  rekwizyty: { folder: 'assets/postacie/rekwizyty', patrzy: 'prawo', wysokosc: 195, skala: 1,
    klatki: { filar: ['../rekwizyty2/filar.png'], filar_peka: ['../rekwizyty2/filar_peka.png'], rumosz: ['../rekwizyty2/rumosz.png'], glaz: ['../rekwizyty2/glaz.png'], banka: ['../rekwizyty2/banka.png'], kaluza: ['../rekwizyty2/kaluza.png'], fala: ['../rekwizyty2/fala.png'], tafla: ['../rekwizyty2/tafla.png'], stoi: ['../rekwizyty2/filar.png'],
              // Rozdział 8: ogień i wiatr
              slup_ognia: ['../rekwizyty2/slup1.png', '../rekwizyty2/slup2.png'], szczelina: ['../rekwizyty2/szczelina.png'], lawa: ['../rekwizyty2/lawa1.png', '../rekwizyty2/lawa2.png'], kula_ognia: ['../rekwizyty2/kula_ognia.png'], plomienie: ['../rekwizyty2/plomienie.png'],
              tornado: ['../rekwizyty2/tornado1.png', '../rekwizyty2/tornado2.png'], sciana_burzy: ['../rekwizyty2/sciana1.png', '../rekwizyty2/sciana2.png'], strzala_wiatru: ['../rekwizyty2/smuga.png'], piorun: ['../rekwizyty2/piorun.png'],
              // Rozdział 9: stocznia w Brennie
              wiadro: ['../rekwizyty2/wiadro.png'], smola: ['../rekwizyty2/smola.png'], smola_plonie: ['../rekwizyty2/smola_plonie1.png', '../rekwizyty2/smola_plonie2.png'], pochodnia: ['../rekwizyty2/pochodnia.png'], lancuch: ['../rekwizyty2/lancuch.png'], runa: ['../rekwizyty2/runa.png'],
              bariera: ['../rekwizyty2/bariera1.png', '../rekwizyty2/bariera2.png', '../rekwizyty2/bariera3.png', '../rekwizyty2/bariera4.png'], klatka: ['../rekwizyty2/klatka1.png', '../rekwizyty2/klatka2.png', '../rekwizyty2/klatka3.png', '../rekwizyty2/klatka4.png'], strumien: ['../rekwizyty2/strumien1.png', '../rekwizyty2/strumien2.png'], bicz: ['../rekwizyty2/bicz1.png', '../rekwizyty2/bicz2.png'],
              fala_morska: ['../rekwizyty2/fala.png'], pocisk_arkan: ['../rekwizyty2/pocisk_arkan.png', '../rekwizyty2/pocisk_arkan2.png'],
              // Rozdział 10: marsz na Valdor
              sztandar: ['sztandar1.png', 'sztandar2.png'], sztandar_aura: ['sztandar_aura.png'], sztandar_sciety: ['sztandar_sciety.png'], sztandar_zlamany: ['sztandar_zlamany.png'],
              dzialo_znacznik: ['dzialo_znacznik.png'], dzialo_kula: ['dzialo_kula.png'], dzialo_wybuch: ['dzialo_wybuch1.png', 'dzialo_wybuch2.png', 'dzialo_wybuch3.png'], dzialo_lej: ['dzialo_lej.png'],
              siec_lot: ['siec_lot.png'], siec_kokon: ['siec_kokon.png'], siec_rozcieta: ['siec_rozcieta.png'], pieczec: ['pieczec.png'], pieczec_gasnie: ['pieczec_gasnie.png'] } }
  ,
  // ===== Rozdział 8: Próby Ognia i Wiatru =====
  salamandra: { folder: 'assets/postacie/salamandra2', skalaObrazkow: 0.72, patrzy: 'prawo', wysokosc: 100, skala: 1, cienSkala: 1.6,   // nowa grafika 18.12.2026 (stara: salamandra)
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'stoi1.png'], smierc: ['lezy1.png'] } },
  iskrzak: { folder: 'assets/postacie/iskrzak2', skalaObrazkow: 0.27, patrzy: 'prawo', wysokosc: 70, skala: 1, poswiata: 'rgba(255,150,40,.25)',   // nowa grafika 18.12.2026 (stara: iskrzak)
    klatki: { stoi: ['bieg1.png'], chod: ['bieg1.png', 'bieg2.png'], bieg: ['bieg1.png', 'bieg2.png'], zar: ['zar1.png'], smierc: ['lezy1.png'] } },
  zarowiec: { folder: 'assets/postacie/zarowiec2', skalaObrazkow: 0.335, patrzy: 'prawo', wysokosc: 159, skala: 1,   // nowa grafika 18.12.2026 (stara: zarowiec)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod1.png'], rozgrzany: ['zar1.png'], wybuch: ['zar1.png'], smierc: ['lezy1.png'] } },
  wichrzyk: { folder: 'assets/postacie/wichrzyk2', skalaObrazkow: 0.31, patrzy: 'prawo', wysokosc: 106, skala: 1,   // nowa grafika 18.12.2026 (stara: wichrzyk)
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['stoi1.png', 'stoi2.png'], zamach: ['wdech1.png'], atak: ['podmuch1.png'], powrot: ['podmuch1.png', 'stoi1.png'], wdech: ['wdech1.png'], podmuch: ['podmuch1.png'] } },
  harpia: { folder: 'assets/postacie/harpia2', skalaObrazkow: 0.34, patrzy: 'prawo', wysokosc: 86, skala: 1,   // nowa grafika 18.12.2026 (stara: harpia)
    klatki: { stoi: ['siedzi1.png'], chod: ['lot1.png', 'lot2.png'], lot: ['lot1.png', 'lot2.png'], nurkuje: ['nurk1.png'], laduje: ['siedzi1.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'siedzi1.png'], smierc: ['lezy1.png'] } },
  chmurnik: { folder: 'assets/postacie/chmurnik2', skalaObrazkow: 0.35, patrzy: 'prawo', wysokosc: 74, skala: 1, cienSkala: .6,   // nowa grafika 18.12.2026 (stara: chmurnik)
    klatki: { stoi: ['stoi1.png'], chod: ['stoi1.png'], laduje: ['laduje1.png'], piorun: ['piorun1.png'], trafiony: ['laduje1.png'] } },
  // Awatar Ognia: feniks = lot w III fazie, jajo = jajo z popiołu (odrodzenie)
  awatar_ognia: { folder: 'assets/postacie/awatar_ognia2', skalaObrazkow: 0.56, patrzy: 'prawo', wysokosc: 262, skala: 1, poswiata: 'rgba(255,120,40,.18)',   // nowa grafika 18.12.2026 (stara: awatar_ognia)
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], trafiony: ['chod1.png'], zamach: ['zamach1.png'], ciecie: ['zamach1.png', 'ciecie1.png', 'ciecie1.png'], rzut: ['rzut1.png'],
              kule: ['zamach1.png', 'rzut1.png'], slupy: ['zamach1.png', 'uderz1.png'], lawa: ['zamach1.png', 'uderz1.png'], uderzenie: ['uderz1.png'],
              przemiana: ['przem1.png'], feniks: ['feniks1.png', 'feniks2.png'], nurkuje: ['nurk1.png'], zmeczony: ['przem1.png'], jajo: ['jajo1.png', 'jajo2.png'], smierc: ['jajo2.png', 'popiol1.png', 'popiol1.png'] } },
  // Awatar Wiatru: znika/pojawia = teleport w podmuchu, oko = oko burzy (II faza)
  awatar_wiatru: { folder: 'assets/postacie/awatar_wiatru2', skalaObrazkow: 0.56, patrzy: 'prawo', wysokosc: 251, skala: 1, poswiata: 'rgba(210,230,255,.15)',   // nowa grafika 18.12.2026 (stara: awatar_wiatru)
    klatki: { stoi: ['chod1.png', 'chod2.png', 'chod3.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png'], trafiony: ['zmeczony1.png'], zamach: ['zamach1.png'], ciecie: ['zamach1.png', 'pchniecie1.png', 'pchniecie1.png'],
              znika: ['znika1.png'], pojawia: ['pojawia1.png'], pchniecie: ['pchniecie1.png'], wiatr: ['czaruje1.png'], tornada: ['czaruje1.png'], pioruny: ['czaruje1.png'],
              oko: ['oko1.png'], zmeczony: ['zmeczony1.png'], smierc: ['znika1.png', 'lezy1.png', 'lezy1.png'] } },
  // ===== Rozdział 9: Łańcuchy żywiołów =====
  // Nadina — krasnoludzka czarodziejka wody (sojuszniczka; klatki przygotowane pod przyszłą grywalną postać)
  // Rozdział 10: grywalna — bieg (4 klatki), skok, spadanie, śmierć, Lodowy odłamek, Lodowe więzienie, Lodowy ślizg, Lecząca mgła
  nadina: { folder: 'assets/postacie/nadina2', skalaObrazkow: 0.385, patrzy: 'prawo', wysokosc: 108, skala: 1, zywy: true,   // nowa grafika 18.12.2026 (stara: nadina)
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], mowi: ['mowi1.png'], czar: ['odlamek1.png'], pocisk: ['odlamek2.png'],
              fala: ['fala1.png', 'fala2.png'], leczy: ['mgla1.png'], tarcza: ['wiezienie1.png'], wyczuwa: ['wyczuwa1.png'], trafiona: ['trafiona1.png'], trafiony: ['trafiona1.png'], kleczy: ['kleczy1.png'],
              skok: ['skok1.png'], spadanie: ['spadanie1.png'], smierc: ['trafiona1.png', 'kleczy1.png', 'lezy1.png'],
              odlamek: ['odlamek1.png', 'odlamek2.png'], wiezienie: ['wiezienie1.png', 'wiezienie2.png'], slizg: ['slizg1.png', 'slizg1.png'], mgla: ['mgla1.png'] } },
  // efekty zaklęć Nadiny (rysowane przez silnik)
  nadina_fx: { folder: 'assets/postacie/nadina2/efekty', patrzy: 'prawo', wysokosc: 100, skala: 1,
    klatki: { stoi: ['blok.png'], odlamek: ['odlamek1.png', 'odlamek2.png'], roztrzaskanie: ['blok_peka.png'], blok: ['blok.png'], mroz: ['mroz1.png', 'mroz2.png', 'mroz3.png', 'mroz4.png'], skorupa: ['skorupa.png'],
              kaluza: ['../../rekwizyty2/kaluza.png'], lod: ['lod.png'], mgla: ['mgla.png'], para: ['para.png'], tsunami: ['fala1.png', 'fala2.png', 'fala3.png', 'fala4.png'] } },
  zwiadowca: { folder: 'assets/postacie/zwiadowca2', skalaObrazkow: 0.285, patrzy: 'prawo', wysokosc: 132, skala: 1, zywy: true,   // nowa grafika 18.12.2026 (stara: zwiadowca)
    klatki: { stoi: ['stoi1.png'], chod: ['stoi1.png'], mowi: ['mowi1.png'], kleka: ['kleka1.png'], wskazuje: ['wskazuje1.png'], bieg: ['stoi1.png'] } },
  zaklinacz: { folder: 'assets/postacie/zaklinacz2', skalaObrazkow: 0.3, patrzy: 'prawo', wysokosc: 126, skala: 1, pocisk: '../rekwizyty2/pocisk_arkan.png',   // nowa grafika 18.12.2026 (stara: zaklinacz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod2.png'], znika: ['znika1.png'], pojawia: ['znika1.png'], smierc: ['lezy1.png'] } },
  spetany: { folder: 'assets/postacie/spetany2', skalaObrazkow: 0.285, patrzy: 'prawo', wysokosc: 125, skala: 1,   // nowa grafika 18.12.2026 (stara: spetany)
    klatki: { stoi: ['chod4.png', 'chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod4.png'], szal: ['szal1.png'], zrywa: ['szal1.png'], wolny: ['wolny1.png'] } },
  nadzorca: { folder: 'assets/postacie/nadzorca2', skalaObrazkow: 0.238, patrzy: 'prawo', wysokosc: 122, skala: 1,   // nowa grafika 18.12.2026 (stara: nadzorca)
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'stoi1.png'], bicz: ['zamach1.png', 'atak1.png'], smierc: ['lezy1.png'] } },
  smolarz: { folder: 'assets/postacie/smolarz2', skalaObrazkow: 0.28, patrzy: 'prawo', wysokosc: 122, skala: 1,   // nowa grafika 18.12.2026 (stara: smolarz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['zamach1.png'], atak: ['rzut1.png'], powrot: ['rzut1.png', 'chod2.png'], rzut: ['rzut1.png', 'rzut1.png'], pochodnia: ['pochodnia1.png'], smierc: ['lezy1.png'] } },
  kotwica: { folder: 'assets/postacie/kotwica2', skalaObrazkow: 0.385, patrzy: 'prawo', wysokosc: 149, skala: 1,   // nowa grafika 18.12.2026 (stara: rekwizyty)
    klatki: { stoi: ['stoi1.png'], swieci: ['swieci1.png'], peka: ['peka1.png'], trafiony: ['peka1.png'], smierc: ['zniszczona1.png'] } },
  // Wiązacz: bariera = w kopule (gdy trzymają ją kotwice), zatacza = bariera pęka
  wiazacz: { folder: 'assets/postacie/wiazacz2', skalaObrazkow: 0.228, patrzy: 'prawo', wysokosc: 128, skala: 1, poswiata: 'rgba(200,140,255,.15)',   // nowa grafika 18.12.2026 (stara: wiazacz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['czar1.png'], czar: ['czar1.png'], salwa: ['czar1.png', 'salwa1.png'], runa: ['runa1.png'], klatka: ['klatka1.png'], znika: ['znika1.png'], pojawia: ['znika1.png'],
              bariera: ['klatka1.png'], zatacza: ['zatacza1.png'], zmeczony: ['zatacza1.png'], smierc: ['zatacza1.png', 'kleczy1.png', 'lezy1.png'] } },
  // Kolos wody — spętany olbrzym przy nabrzeżu (rysowany przez silnik, nie walczy jak zwykły boss)
  kolos: { folder: 'assets/postacie/kolos2', skalaObrazkow: 0.9, patrzy: 'prawo', wysokosc: 301, skala: 1,   // nowa grafika 18.12.2026 (stara: kolos)
    klatki: { stoi: ['stoi1.png'], zamach: ['zamach1.png'], uderzenie: ['uderz1.png'], strumien: ['pluje1.png'], szarpie: ['szarpie1.png'], peka: ['szarpie1.png'],
              zrywa: ['zrywa1.png'], spokoj: ['wolny1.png'], chwyta: ['cios1.png'], odchodzi: ['wolny1.png'] } },
  // ===== Rozdział 10: Marsz na Valdor =====
  // Dobosz: bebni = gra na bębnie (wzmacnia sojuszników), ucieka = biegnie z bębnem
  dobosz: { folder: 'assets/postacie/dobosz2', skalaObrazkow: 0.234, patrzy: 'prawo', wysokosc: 122, skala: 1,   // nowa grafika 18.12.2026 (stara: dobosz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], bebni: ['bebni1.png', 'bebni2.png'], ucieka: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], zamach: ['bebni1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod2.png'], smierc: ['lezy1.png'] } },
  // Sieciarz: siecZamach / siecRzut = rzut siecią, atak = pchnięcie trójzębem
  sieciarz: { folder: 'assets/postacie/sieciarz2', skalaObrazkow: 0.234, patrzy: 'prawo', wysokosc: 122, skala: 1,   // nowa grafika 18.12.2026 (stara: sieciarz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], siecZamach: ['zamach1.png'], siecRzut: ['rzut1.png'], zamach: ['chod2.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod2.png'], smierc: ['lezy1.png'] } },
  // Pieczętnik: pieczec = klęka i kładzie pieczęć ciszy, zamach/atak = arkaniczny pocisk
  pieczetnik: { folder: 'assets/postacie/pieczetnik2', skalaObrazkow: 0.236, patrzy: 'prawo', wysokosc: 122, skala: 1, pocisk: '../rekwizyty2/pocisk_arkan.png',   // nowa grafika 18.12.2026 (stara: pieczetnik)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], pieczec: ['pieczec1.png'], zamach: ['czar1.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod2.png'], smierc: ['lezy1.png'] } },
  // Psiarz z Mroźnych Turni: gwizd = rozkaz skoku dla ogarów, wypuszcza = spuszcza ogary ze smyczy
  psiarz: { folder: 'assets/postacie/psiarz2', skalaObrazkow: 0.252, patrzy: 'prawo', wysokosc: 131, skala: 1,   // nowa grafika 18.12.2026 (stara: psiarz)
    klatki: { stoi: ['chod2.png'], chod: ['chod1.png', 'chod2.png', 'chod3.png', 'chod4.png'], gwizd: ['gwizd1.png'], wypuszcza: ['wypuszcza1.png'], zamach: ['chod2.png'], atak: ['atak1.png'], powrot: ['atak1.png', 'chod2.png'], smierc: ['lezy1.png'] } },
  ogar: { folder: 'assets/postacie/ogar2', skalaObrazkow: 0.47, patrzy: 'prawo', wysokosc: 75, skala: 1,   // nowa grafika 18.12.2026 (stara: ogar)
    klatki: { stoi: ['stoi1.png'], chod: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], szarza: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], skok: ['skok1.png'], zamach: ['stoi1.png'], atak: ['atak1.png'], ucieka: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], smierc: ['lezy1.png'] } },
  // Generał Koraga: I faza ze sztandarem (wbij = wbija sztandar, czuwa = trzyma wbity sztandar, rogG = dmie w róg, wyrywa, cios),
  //  II faza z drzewcem (drzewiec, szarza, uderzenie = wbicie grotu), rogKleczy = ostatni róg przed śmiercią
  general: { folder: 'assets/postacie/general', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1, poswiata: 'rgba(180,120,255,.12)',
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], trafiony: ['trafiony1.png'], wbij: ['wbija1.png'], czuwa: ['wbija1.png'], rogG: ['rog1.png'], wyrywa: ['wyrywa1.png'],
              cios: ['stoi2.png', 'cios1.png', 'cios1.png'], lamie: ['trafiony1.png'], drzewiec: ['drzewiec1.png'], drzewiecChod: ['szarza1.png', 'drzewiec1.png'], szarza: ['szarza1.png', 'szarza2.png'],
              uderzenie: ['unosi1.png', 'unosi1.png', 'wbicie1.png', 'wbicie1.png'], pazury: ['szarza1.png', 'szarza2.png'], zmeczony: ['zmeczony1.png'],
              smierc: ['rogKleczy1.png', 'rogKleczy1.png', 'rogKleczy1.png', 'rogKleczy1.png', 'rogKleczy1.png', 'smierc1.png'] } },
  // Królowie w boju (scena ratunku) i Korag
  mael_boj: { folder: 'assets/postacie/mael_boj', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 135, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['szarza1.png'], szarza: ['szarza1.png'], cios: ['cios1.png', 'cios2.png'], zwyciestwo: ['zwyciestwo1.png'] } },
  kaz_boj: { folder: 'assets/postacie/kaz_boj', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 138, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['szarza1.png', 'szarza2.png'], szarza: ['szarza1.png', 'szarza2.png'], cios: ['cios1.png'], zwyciestwo: ['zwyciestwo1.png'] } },
  thorvald_boj: { folder: 'assets/postacie/thorvald_boj', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 112, skala: 1,
    klatki: { stoi: ['zwyciestwo1.png'], chod: ['szarza1.png', 'szarza2.png'], szarza: ['szarza1.png', 'szarza2.png'], cios: ['cios1.png'], zwyciestwo: ['zwyciestwo1.png'] } },
  korag: { folder: 'assets/postacie/korag', skalaObrazkow: 0.75, patrzy: 'prawo', wysokosc: 150, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['mowi1.png'], grozi: ['grozi1.png'], odchodzi: ['odchodzi1.png'] } },
  // Korag w walce (Rozdział 11): nowe klatki w tym samym folderze, inna skala obrazków
  korag_boj: { folder: 'assets/postacie/korag', skalaObrazkow: 0.75, patrzy: 'prawo', wysokosc: 150, skala: 1, poswiata: 'rgba(180,120,255,.10)',
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], zamach: ['zamach1.png'], uderzenie: ['uderzenie1.png'], ciecie: ['ciecie1.png'], szarza: ['szarza1.png'],
              runa: ['runa1.png'], trafiony: ['trafiony1.png'], czar: ['czar1.png'], iluzje: ['iluzje1.png'], znika: ['znika1.png'], rozdziera: ['rozdziera1.png'],
              kleczy: ['kleczy1.png'], smierc: ['kleczy1.png'], mowi: ['mowi1.png'], grozi: ['grozi1.png'], odchodzi: ['odchodzi1.png'] } },
  // Elita Koraga (Rozdział 11)
  gwardzista: { folder: 'assets/postacie/gwardzista', skalaObrazkow: 0.6, patrzy: 'prawo', wysokosc: 128, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], zamach: ['tarcza1.png'], atak: ['pchniecie1.png'], blok: ['blok1.png'], trafiony: ['trafiony1.png'], smierc: ['trafiony1.png', 'smierc1.png'] } },
  lowca: { folder: 'assets/postacie/lowca', skalaObrazkow: 0.52, patrzy: 'prawo', wysokosc: 122, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], zamach: ['stoi1.png'], atak: ['ciecie1.png'], pietno: ['pietno1.png'], przyciaga: ['przyciaga1.png'], trafiony: ['trafiony1.png'], smierc: ['trafiony1.png', 'smierc1.png'] } },
  // efekty Koraga: runa odwetu, piętno, łańcuch, szczelina, wybuch, portal
  korag_fx: { folder: 'assets/postacie/korag_fx', patrzy: 'prawo', wysokosc: 100, skala: 1,
    klatki: { stoi: ['portal.png'], runa_odwetu: ['runa_odwetu.png'], pietno: ['pietno.png'], lancuch: ['lancuch.png'], szczelina: ['szczelina.png'], impuls: ['impuls.png'], portal: ['portal.png'] } },
  // Żołnierze trzech koron (scena ratunku) — te same obrazki rysuje też bitwa w tle
  // Rozdział 12: Korag Nasycony (pięć żywiołów), zakapturzony mag, efekty mocy
  korag_moc: { folder: 'assets/postacie/korag_moc', skalaObrazkow: 0.75, patrzy: 'prawo', wysokosc: 150, skala: 1, poswiata: 'rgba(200,140,255,.14)',
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png'], ziemia: ['ziemia1.png'], woda: ['woda1.png'], ogien: ['ogien1.png'], wiatr: ['wiatr1.png'], kula: ['kula1.png'],
              kleczy: ['kleczy1.png'], smierc: ['kleczy1.png'], mowi: ['stoi1.png'], trafiony: ['stoi1.png'] } },
  mag: { folder: 'assets/postacie/mag', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 200, skala: 1,
    // walka z Malgoroxem (Kampania Krasnoludów 5): lewituje, tarcza, laska, czar, smiech, teleport, trafiony, nici
    klatki: { stoi: ['stoi1.png'], laduje: ['laduje1.png'], mowi: ['mowi1.png'], znika: ['znika1.png'],
              lewituje: ['lewituje1.png'], tarcza: ['tarcza1.png'], laska: ['laska1.png'], czar: ['czar1.png'], smiech: ['smiech1.png'],
              teleport: ['teleport1.png'], trafiony: ['trafiony1.png'], nici: ['nici1.png'] } },
  moc_fx: { folder: 'assets/postacie/moc_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['znak.png'], znak: ['znak.png'], platforma: ['platforma.png'], wiazka: ['wiazka.png'], kula: ['kula.png'], aura: ['aura.png'] } },
  // Harlan — czarodziej ognia (Kampania Krasnoludów)
  harlan: { folder: 'assets/postacie/harlan', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 108, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
              skok: ['skok1.png'], spadanie: ['spadanie1.png'], mowi: ['mowi1.png'], zly: ['zly1.png'], trafiony: ['trafiony1.png'], trafiona: ['trafiony1.png'],
              kleczy: ['kleczy1.png'], smierc: ['kleczy1.png', 'smierc1.png', 'smierc2.png'],
              pocisk: ['pocisk1.png', 'pocisk2.png'], sciana: ['sciana1.png', 'sciana2.png'], wybuch: ['wybuch1.png', 'wybuch2.png'], teleport: ['teleport1.png', 'teleport2.png'],
              meteor: ['meteor1.png', 'meteor2.png'], czar: ['czar1.png'], przegrzanie: ['przegrzanie1.png'], wypalenie: ['wypalenie1.png'] } },
  harlan_fx: { folder: 'assets/postacie/harlan_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['pocisk.png'], pocisk: ['pocisk.png'], sciana: ['sciana.png'], wybuch: ['wybuch.png'], meteor: ['meteor.png'], teleport: ['teleport.png'] } },
  // Kampania Krasnoludów 1: Arcanon i komnaty Malgoroxa
  straznik_arcanonu: { folder: 'assets/postacie/straznik_arcanonu', skalaObrazkow: 0.32, patrzy: 'lewo', wysokosc: 178, skala: 1,
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], zaprasza: ['zaprasza1.png'] } },
  rada: { folder: 'assets/postacie/rada', skalaObrazkow: 0.25, patrzy: 'lewo', wysokosc: 187, skala: 1, klatki: { stoi: ['stoi1.png'], mowi: ['stoi1.png'] } },
  pozeracz: { folder: 'assets/postacie/pozeracz', skalaObrazkow: 0.38, patrzy: 'prawo', wysokosc: 120, skala: 1,
    klatki: { stoi: ['lot1.png', 'lot2.png'], chod: ['lot1.png', 'lot2.png'], zamach: ['lot1.png'], atak: ['lot2.png'], wysysa: ['wysysa1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  odbijacz: { folder: 'assets/postacie/odbijacz', skalaObrazkow: 0.42, patrzy: 'prawo', wysokosc: 134, skala: 1,
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png'], zamach: ['chod2.png'], atak: ['atak1.png'], blok: ['tarcza1.png'], trafiony: ['trafiony1.png', 'trafiony2.png'], smierc: ['trafiony2.png', 'smierc1.png'] } },
  echo: { folder: 'assets/postacie/echo', skalaObrazkow: 0.4, patrzy: 'prawo', wysokosc: 135, skala: 1,
    klatki: { stoi: ['chod1.png'], chod: ['chod1.png', 'chod2.png'], zanurza: ['znika1.png'], wynurza: ['pojawia1.png'], zamach: ['chod2.png'], atak: ['atak1.png'], trafiony: ['chod2.png'], smierc: ['smierc1.png'] } },
  twor: { folder: 'assets/postacie/twor', skalaObrazkow: 0.7, patrzy: 'prawo', wysokosc: 195, skala: 1,
    klatki: { stoi: ['lot1.png', 'lot2.png'], chod: ['lot1.png', 'lot2.png'], kule: ['kule1.png', 'kule2.png'], promien: ['promien1.png'], trafiony: ['trafiony1.png', 'trafiony2.png'], smierc: ['smierc1.png'], kleczy: ['smierc1.png'] } },
  // Kampania Krasnoludów 4: Miedziany Oręż i lodowe trolle
  wladca_oreza: { folder: 'assets/postacie/wladca_oreza', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 111, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['mowi1.png'], wskazuje: ['wskazuje1.png'], chod: ['stoi1.png', 'stoi2.png'] } },
  drakiks: { folder: 'assets/postacie/drakiks', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 140, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['mowi1.png'], chod: ['stoi1.png', 'stoi2.png'], zamach: ['zamach1.png'], atak: ['zamach1.png', 'atak1.png', 'atak1.png'], pchniecie: ['zamach1.png', 'atak1.png'], tarcza: ['zamach1.png', 'atak1.png'],
              trafiony: ['trafiony1.png'], kleczy: ['kleczy1.png'], smierc: ['kleczy1.png'] } },
  volatox: { folder: 'assets/postacie/volatox', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['stoi1.png'], bieg: ['bieg1.png', 'bieg2.png'], chod: ['bieg1.png', 'bieg2.png'], zamach: ['zamach1.png'], ciecie: ['ciecie1.png'], skok: ['skok1.png'],
              ladowanie: ['ladowanie1.png'], ryk: ['ryk1.png'], trafiony: ['trafiony1.png'], kleczy: ['ladowanie1.png'], smierc: ['ladowanie1.png'] } },
  lodowy_berserker: { folder: 'assets/postacie/lodowy_berserker', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 145, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], bieg: ['bieg1.png', 'bieg2.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], szal: ['szal1.png'], unik: ['bieg2.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  miotacz_lodu: { folder: 'assets/postacie/miotacz_lodu', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 140, skala: 1, pocisk: '../lod_fx/bryla.png',
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], rzut: ['zamach1.png', 'zamach1.png', 'rzut1.png'], zamach: ['zamach1.png'], atak: ['rzut1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  sniezny_nurek: { folder: 'assets/postacie/sniezny_nurek', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 125, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'stoi1.png'], kopanie: ['kopanie1.png'], wyskok: ['wyskok1.png', 'zamach1.png'], kopiec: ['../lod_fx/kopiec.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  // Kampania Krasnoludów 7: Trzy plemiona
  barykada: { folder: 'assets/postacie/barykada', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 110, skala: 1,
    klatki: { stoi: ['cala.png'], cala: ['cala.png'], uszkodzona: ['uszkodzona.png'], rozbita: ['rozbita.png'] } },
  zulin: { folder: 'assets/postacie/zulin', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 180, skala: 1,
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], smiech: ['smiech1.png'], znika: ['znika1.png'],
              // walka (Rozdział 10): zbiera moc, rzuca czaszkę, promień, nekromancja
              zbiera: ['zbiera1.png'], rzut: ['rzut1.png'], promien: ['promien1.png'], nekro: ['nekro1.png'] } },
  rakali: { folder: 'assets/postacie/rakali', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 170, skala: 1,
    klatki: { stoi: ['walka1.png'], mowi: ['mowi1.png'], ryk: ['ryk1.png'], smiech: ['smiech1.png'], naRamieniu: ['stoi1.png'],
              // walka (Rozdział 8): pusty = bez topora (topór leci), lezy/smierc = martwy, wstaje = podnosi się po wskrzeszeniu
              bieg: ['walka2.png', 'stoi1.png'], chod: ['walka2.png', 'stoi1.png'], zamach: ['zamach1.png'], ciecie: ['ciecie1.png'], skok: ['zamach1.png'], ladowanie: ['ciecie1.png'],
              trafiony: ['walka1.png'], kleczy: ['ciecie1.png'], pusty: ['pusty1.png'], lezy: ['lezy1.png'], smierc: ['lezy1.png'], wstaje: ['ciecie1.png'],
              topor: ['topor1.png', 'topor2.png', 'topor3.png', 'topor4.png'] } },
  zywy_trup: { folder: 'assets/postacie/zywy_trup', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['chod1.png', 'chod2.png'], zamach: ['chod2.png'], atak: ['atak1.png'], trafiony: ['trafiony1.png'],
              kleczy: ['kleczy1.png'], lezy: ['lezy1.png'], wstaje: ['wstaje1.png'], smierc: ['kleczy1.png', 'lezy1.png'] } },
  // Kampania Krasnoludów 7: Mur Barny'ego
  barny: { folder: 'assets/postacie/barny', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 120, skala: 1, tempoAnim: 4,
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], wskazuje: ['mowi2.png'], czar: ['czar1.png'], medytuje: ['medytuje1.png', 'medytuje2.png', 'medytuje3.png', 'medytuje4.png'] , zmeczony: ['zmeczony1.png'], kleczy: ['kleczy1.png'], podtrzymuje: ['podtrzymuje1.png'], lezy: ['lezy1.png'] } },
  // Kampania Krasnoludów 9: Durgan w walce i krasnoludzki obrońca (sojusznicy w boss.mur)
  durgan: { folder: 'assets/postacie/durgan', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 106, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['chod1.png', 'chod2.png'], zamach: ['zamach1.png'], cios: ['cios1.png'],
              trafiony: ['trafiony1.png'], kleczy: ['kleczy1.png'], okrzyk: ['okrzyk1.png'], mowi: ['okrzyk1.png'],
              // jako boss (klatkiVO, Rozdział 10)
              ciecie: ['cios1.png'], skok: ['zamach1.png'], ladowanie: ['cios1.png'], ryk: ['okrzyk1.png'], smierc: ['kleczy1.png'] } },
  obronca: { folder: 'assets/postacie/obronca', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 100, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['chod1.png', 'chod2.png'], zamach: ['zamach1.png'], cios: ['cios1.png'],
              blok: ['blok1.png'], trafiony: ['blok1.png'], kleczy: ['kleczy1.png'], lezy: ['lezy1.png'], smierc: ['kleczy1.png', 'lezy1.png'] } },
  // Kampania Krasnoludów 8: Magister Corvin, dowódca armii magów Arcanonu
  corvin: { folder: 'assets/postacie/corvin', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 178, skala: 1,
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], wskazuje: ['wskazuje1.png'], czar: ['czar1.png'] } },
  trup_krasnoluda: { folder: 'assets/postacie/trup_krasnoluda', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 111, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['chod1.png', 'chod2.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], trafiony: ['stoi1.png'],
              kleczy: ['wstaje1.png'], lezy: ['lezy1.png'], wstaje: ['wstaje1.png'], smierc: ['smierc1.png'] } },
  mur_fx: { folder: 'assets/postacie/mur_fx', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 320, skala: 1,
    klatki: { mur: ['mur1.png', 'mur2.png', 'mur3.png', 'mur4.png'] } },
  // Kampania Krasnoludów 6: Puszcza Katurska (Hataxi)
  hataxi_wartownik: { folder: 'assets/postacie/hataxi_wartownik', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], rozglada: ['rozglada1.png'], alarm: ['alarm1.png'], lapie: ['lapie1.png'], rog: ['rog1.png'], trafiony: ['alarm1.png'], smierc: ['stoi1.png'] } },
  hataxi_szaman: { folder: 'assets/postacie/hataxi_szaman', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 145, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png'], czar: ['czar1.png'], oko: ['oko1.png'], mowi: ['stoi1.png'], trafiony: ['czar1.png'], smierc: ['stoi1.png'] } },
  // Kampania Krasnoludów 9: Mo'zuka, Głos Zulina — arcyszaman Hataxi (te same klatki co szaman Hataxi, większy, klatkiVO)
  // Rozdział 12: Golem Trzech Koron (16 klatek, patrzy w prawo; podnosi = ręce nad głową bez głazu — głaz rysuje gra)
  golem: { folder: 'assets/postacie/golem', patrzy: 'prawo', wysokosc: 300, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], blok: ['blok1.png'], kontra: ['kontra1.png'], zamach: ['zamach1.png'], szarza: ['szarza1.png'],
              podnosi: ['podnosi1.png'], piesc: ['piesc1.png'], rzut: ['rzut1.png'], kolce: ['kolce1.png'], promien: ['promien1.png'], ryk: ['ryk1.png'], oszolom: ['oszolom1.png'],
              smierc: ['smierc1.png'], trafiony: ['stoi1.png'], kleczy: ['oszolom1.png'] } },
  arcyszaman: { folder: 'assets/postacie/hataxi_szaman', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 145, skala: 1,
    klatki: { stoi: ['stoi1.png'], mowi: ['stoi1.png'], bieg: ['chod1.png', 'stoi1.png'], chod: ['chod1.png', 'stoi1.png'], zamach: ['czar1.png'], ciecie: ['czar1.png'],
              skok: ['czar1.png'], ladowanie: ['czar1.png'], ryk: ['oko1.png'], trafiony: ['czar1.png'], kleczy: ['czar1.png'], smierc: ['stoi1.png'], czar: ['czar1.png'], oko: ['oko1.png'] } },
  // Kampania Trolli 1: Darkas (Szaman), Talan, wymiar duchów, Ume'zar
  darkas: { folder: 'assets/postacie/darkas', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 120, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['mowi1.png'], kleczy: ['kleczy1.png'], chod: ['chod1.png', 'bieg2.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'],
              skok: ['skok1.png'], spadanie: ['spadanie1.png'], trafiony: ['trafiony1.png'], smierc: ['kleczy1.png', 'smierc1.png', 'smierc2.png'],
              dlon: ['dlon1.png', 'dlon2.png', 'dlon3.png'], totem: ['totem1.png', 'totem2.png'], laleczka: ['laleczka1.png', 'laleczka2.png'], wezwanie: ['wezwanie1.png', 'wezwanie2.png'],
              dusza: ['dusza1.png'], powrot: ['powrot1.png'], trans: ['trans1.png'], oddech: ['trans2.png'] } },
  darkas_dusza: { folder: 'assets/postacie/darkas', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 120, skala: 1, cien: false, poswiata: 'rgba(140,240,232,.3)',
    klatki: { stoi: ['dusza1.png'] } },
  darkas_fx: { folder: 'assets/postacie/darkas_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['dusza.png'], dlon: ['dlon.png'], ciecie: ['ciecie.png'], laleczka: ['laleczka.png'], totem: ['totem.png', 'totem_bije.png'], wojownik: ['wojownik.png'], olbrzym: ['olbrzym.png'] } },
  talan: { folder: 'assets/postacie/talan', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 165, skala: 1,
    klatki: { stoi: ['stoi1.png'], mowi: ['mowi1.png'], czar: ['czar1.png'], moc: ['moc1.png'] } },
  zagubiona_dusza: { folder: 'assets/postacie/zagubiona_dusza', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 108, skala: 1,
    klatki: { stoi: ['stoi1.png'], leci: ['leci1.png'], czepia: ['czepia1.png'], wolna: ['wolna1.png'], trafiony: ['czepia1.png'] } },
  cien_darkasa: { folder: 'assets/postacie/cien_darkasa', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 120, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], skok: ['skok1.png'], spadanie: ['spadanie1.png'], dlon: ['dlon1.png', 'dlon2.png', 'dlon3.png'], trafiony: ['trafiony1.png'] } },
  waz_przodkow: { folder: 'assets/postacie/waz_przodkow', patrzy: 'prawo', wysokosc: 76, skala: 1, cien: false,
    klatki: { stoi: ['glowa.png'], atak: ['glowa_atak.png'], segment: ['segment.png'] } },
  umezar: { folder: 'assets/postacie/umezar', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 226, skala: 1,
    klatki: { stoi: ['rys_stoi.png'], rys_stoi: ['rys_stoi.png'], rys_czai: ['rys_czai.png'], rys_skok: ['rys_skok.png'], rys_pazur: ['rys_pazur.png'],
              waz_stoi: ['waz_stoi.png'], waz_wdech: ['waz_wdech.png'], waz_pluje: ['waz_pluje.png'], waz_wzywa: ['waz_wzywa.png'],
              przodek_stoi: ['przodek_stoi.png'], przodek_ciagnie: ['przodek_ciagnie.png'], przodek_beben: ['przodek_beben.png'], mowi: ['przodek_stoi.png'], kleczy: ['kleczy.png'], smierc: ['kleczy.png'] } },
  umezar_fx: { folder: 'assets/postacie/umezar_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['mgla.png'], mgla: ['mgla.png'], jad: ['jad.png'], kaluza: ['kaluza.png'], waz: ['waz.png'] } },
  hataxi_duch: { folder: 'assets/postacie/hataxi_duch', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 125, skala: 1,
    klatki: { stoi: ['duch1.png', 'duch2.png'], duch: ['duch1.png', 'duch2.png'], chod: ['duch1.png', 'duch2.png'], krzyk: ['krzyk1.png'], kolo: ['kolo.png'], trafiony: ['krzyk1.png'], smierc: ['duch1.png'] } },
  // Kampania Krasnoludów 5: Ukryta rzeczywistość
  zniewolony: { folder: 'assets/postacie/zniewolony', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 170, skala: 1,
    klatki: { stoi: ['stoi1.png'], chod: ['chod1.png', 'chod2.png'], bieg: ['chod1.png', 'chod2.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png'] },
    // nici: gdzie nici wychodzą z górnej krawędzi klatki (część szerokości, skos) — gra przedłuża je w górę albo do dłoni Malgoroxa
    nici: { 'stoi1.png': [[0.3049, -0.062], [0.4512, 0.0], [0.8171, 0.042]], 'chod1.png': [[0.3458, 0.104], [0.5271, 0.0], [0.8521, -0.104]], 'chod2.png': [[0.1891, 0.167], [0.4022, 0.0], [0.7609, -0.167]], 'zamach1.png': [[0.4707, 0.25], [0.7573, 0.25]], 'atak1.png': [[0.2304, -0.25], [0.315, -0.083], [0.605, -0.229]], 'trafiony1.png': [[0.1265, -0.208], [0.251, -0.167], [0.6245, 0.25], [0.6996, -0.25]] } },
  malgorox_fx: { folder: 'assets/postacie/malgorox_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['kula.png'], pole: ['pole.png'], pole_on: ['pole_on.png'], wybuch: ['wybuch.png'], kula: ['kula.png'], nic: ['nic.png'] } },
  lod_fx: { folder: 'assets/postacie/lod_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['bryla.png'], lawina: ['lawina.png'], bryla: ['bryla.png'], kolce: ['kolce.png'], sopel: ['sopel.png'], kopiec: ['kopiec.png'], plama: ['plama.png'] } },
  // Kampania Krasnoludów 3: Krąg szamanów
  makako: { folder: 'assets/postacie/makako', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], mowi: ['mowi1.png'], wysysa: ['wysysa1.png'], przelewa: ['przelewa1.png'], odchodzi: ['odchodzi1.png'], chod: ['odchodzi1.png', 'stoi1.png'] } },
  troll_tropiciel: { folder: 'assets/postacie/troll_tropiciel', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 131, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], rozglada: ['rozglada1.png'], alarm: ['alarm1.png'], zamach: ['zamach1.png'], atak: ['atak1.png'], trafiony: ['trafiony1.png'], smierc: ['trafiony1.png', 'smierc1.png'] } },
  nadina_opetana: { folder: 'assets/postacie/nadina_opetana', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 115, skala: 1,
    klatki: { stoi: ['lewituje1.png', 'lewituje2.png'], lewituje: ['lewituje1.png', 'lewituje2.png'], chod: ['lewituje1.png', 'lewituje2.png'], czar: ['czar1.png'], fala: ['fala1.png'], wiezienie: ['wiezienie1.png'], promien: ['promien1.png'],
              trafiona: ['trafiona1.png'], trafiony: ['trafiona1.png'], kleczy: ['kleczy1.png'], smierc: ['kleczy1.png'] } },
  rytual_fx: { folder: 'assets/postacie/rytual_fx', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 220, skala: 1, cien: false,
    klatki: { stoi: ['pal.png'], pal: ['pal.png'], pal_przeciety: ['pal_przeciety.png'], krag: ['krag.png'] } },
  // Kampania Krasnoludów 2: leśne trolle z puszczy Katuras
  troll_lowca: { folder: 'assets/postacie/troll_lowca', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 135, skala: 1, pocisk: '../trolle_fx/strzala.png',
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], zamach: ['napina1.png'], atak: ['strzal1.png'], odskok: ['odskok1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  rys: { folder: 'assets/postacie/rys', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 75, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], bieg: ['bieg1.png', 'bieg2.png', 'bieg3.png', 'bieg4.png'], szarza: ['czai1.png', 'bieg4.png', 'skok1.png'], skok: ['skok1.png'], czai: ['czai1.png'],
              atak: ['skok1.png'], ucieka: ['bieg1.png', 'bieg2.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png'] } },
  troll_wojownik: { folder: 'assets/postacie/troll_wojownik', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 135, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], bieg: ['bieg1.png', 'bieg2.png'], zamach: ['zamach1.png'], atak: ['pchniecie1.png'], unik: ['unik1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  troll_szaman: { folder: 'assets/postacie/troll_szaman', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 140, skala: 1,
    klatki: { stoi: ['stoi1.png', 'stoi2.png'], chod: ['chod1.png', 'chod2.png'], czar: ['czar1.png'], totem: ['totem1.png'], laleczka: ['laleczka1.png'], trafiony: ['trafiony1.png'], smierc: ['smierc1.png', 'smierc2.png'] } },
  totem_troll: { folder: 'assets/postacie/trolle_fx', skalaObrazkow: 0.5, patrzy: 'prawo', wysokosc: 150, skala: 1, cien: false,
    klatki: { stoi: ['totem.png'], smierc: ['totem_zlamany.png'] } },
  trolle_fx: { folder: 'assets/postacie/trolle_fx', patrzy: 'prawo', wysokosc: 80, skala: 1,
    klatki: { stoi: ['krzak.png'], krzak: ['krzak.png'], laleczka: ['laleczka.png'], strzala: ['strzala.png'], wlocznia: ['wlocznia.png'], totem: ['totem.png'], totem_zlamany: ['totem_zlamany.png'] } },
  twor_fx: { folder: 'assets/postacie/twor_fx', patrzy: 'prawo', wysokosc: 80, skala: 1, klatki: { stoi: ['prowadzi.png'], prowadzi: ['prowadzi.png'], kula: ['kula.png'], promien: ['promien.png'] } },
  zolnierz_valdor: { folder: 'assets/postacie/oddzialy', skalaObrazkow: 0.7, patrzy: 'prawo', wysokosc: 119, skala: 1,
    klatki: { stoi: ['valdor1.png'], chod: ['valdor1.png', 'valdor2.png'], cios: ['valdor2.png'] } },
  zolnierz_kazoran: { folder: 'assets/postacie/oddzialy', skalaObrazkow: 0.7, patrzy: 'prawo', wysokosc: 111, skala: 1,
    klatki: { stoi: ['kazoran1.png'], chod: ['kazoran1.png', 'kazoran2.png'], cios: ['kazoran2.png'] } },
  zolnierz_nerudia: { folder: 'assets/postacie/oddzialy', skalaObrazkow: 0.7, patrzy: 'prawo', wysokosc: 111, skala: 1,
    klatki: { stoi: ['nerudia1.png'], chod: ['nerudia1.png', 'nerudia2.png'], cios: ['nerudia2.png'] } },
  oddzialy: { folder: 'assets/postacie/oddzialy', patrzy: 'prawo', wysokosc: 170, skala: 1,
    klatki: { stoi: ['valdor1.png'], valdor: ['valdor1.png', 'valdor2.png'], kazoran: ['kazoran1.png', 'kazoran2.png'], nerudia: ['nerudia1.png', 'nerudia2.png'],
              wrog: ['wrog1.png', 'wrog2.png'], halabardnik: ['halabardnik1.png', 'halabardnik2.png'], pada: ['pada1.png', 'pada2.png'] } }
};
