// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 2: Wycie na szlaku
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  scenaStart.sceny = kilka scen po kolei, każda z własnym tłem (tlo; tloZapas = gdy brak obrazka tlo)
// ============================================================

MISJA('ludzie-2', {
  nazwa: 'Wycie na szlaku',
  ilustracja: 'assets/misje/ludzie-2.jpg',
  opis: 'Redan doprowadził ocalałych z Valdoru do bram Kazoranu. Tam czeka na niego król Mael i wieść, że Kazoran pomoże odzyskać utracone królestwo.\n' +
        'Najpierw jednak trzeba zdobyć przychylność króla Kazoranu. Na szlakach handlowych do krasnoludzkiej Nerudii grasują wilkołaki, a z ich polowań nie wraca nikt.\n' +
        'Pod osłoną nocy Redan rusza na szlak, by sprawdzić, co poluje na kupców.',
  cele: ['Dotrzyj do króla Maela', 'Oczyść szlak handlowy z wilkołaków', 'Pokonaj Vlada, Krwawego Kła'],

  bohater: 'redan',
  poziom: 8,                  // zalecany poziom bohatera
  mnoznikPD: 1.2,            // wrogowie + boss dają ok. 1700 PD, z mnożnikiem ok. 2050 (plan: 8 → 9 poziom)
  muzyka: 'assets/muzyka/ludzie_2.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/ludzie-2.jpg',
    kolorDrogi: '#3b3328',    // błotnisty trakt nocą
    kolorTrawy: '#1f2420'
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Rozbite karawany', fale: [['wolf', 'wolf', 'wolf'], ['wilkolak', 'wolf', 'wolf'], ['wilkolak', 'wilkolak']],
      dialog: [['Redan', 'Wilki krążą wokół wozów... a za nimi coś większego.']] },
    { x: 3700, nazwa: 'Las szponów', fale: [['wilkolak', 'wolf', 'wolf', 'wolf'], ['alfa', 'wilkolak'], ['wilkolak', 'wilkolak', 'wolf', 'wolf']],
      dialog: [['Redan', 'Ślady pazurów na każdym drzewie. To ich teren łowiecki.']] },
    { x: 5900, nazwa: 'Krzyżówka szlaków', fale: [['wilkolak', 'wilkolak', 'wolf'], ['alfa', 'wolf', 'wolf', 'wolf'], ['wilkolak', 'wilkolak', 'wilkolak']],
      dialog: [['Redan', 'Drogowskaz na Nerudię... ktoś go przeorał pazurami.']] },
    { x: 8100, nazwa: 'Leże watahy', fale: [['wilkolak', 'wilkolak', 'alfa', 'wolf'], ['wilkolak', 'wilkolak', 'wolf', 'wolf'], ['alfa', 'wilkolak', 'wilkolak', 'wilkolak']],
      dialog: [['Redan', 'Ktoś woła o pomoc! Głos dochodzi spod skał!']] }
  ],
  wedrowcy: [[2400, 'wolf'], [2600, 'wilkolak'], [4600, 'wolf'], [4800, 'wolf'], [6800, 'wilkolak'], [7000, 'wolf'], [9000, 'wilkolak'], [9200, 'wolf']],

  boss: {
    id: 'vlad',
    x: 10400,
    platformy: [],
    dialogStart: [['Nieznajomy', 'Ktoś tu jest?! Pomocy! Uważaj, on jest za tobą!'],
                  ['Vlad', 'Kolejny rycerzyk z królewskiego dworu... Twoja krew będzie słodsza niż krew kupców.'],
                  ['Redan', 'Zamknij paszczę, bestio. Ten szlak należy do ludzi.']],
    dialogFazy: { 2: [['Vlad', 'Krwawa Pełnia wschodzi! Wataho, do mnie!'], ['Nieznajomy', 'Pełnia... Zabij go, zanim wezwie resztę!']] }
  },

  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'straznik_kazoranu', x: 210 }],
        dialog: [
          ['Strażnik', 'Stój! Kto idzie? Po zmroku brama Kazoranu jest zamknięta.'],
          ['Redan', 'Redan, żołnierz straży Valdoru. Prowadzę ocalałych ze stolicy. Kapitan Lorat kazał nam szukać u was schronienia.'],
          ['Strażnik', 'Valdor... Słyszeliśmy o ogniu. Twoi ludzie mogą wejść, zajmą się nimi przy koszarach.'],
          ['Strażnik', 'A ty idź do zamku. Twój król, Mael, dotarł tu przed dwoma dniami. Czeka w komnacie na górze.'],
          ['Redan', 'Król żyje... Dziękuję, żołnierzu.']
        ] },
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'mael', x: 210 }],
        dialog: [
          ['Mael', 'Redan. Kapitan Lorat wspominał o tobie w ostatnim liście. Pisał, że z rekruta wyrośnie kiedyś prawdziwy rycerz.'],
          ['Redan', 'Wasza Wysokość... Kapitan Lorat nie żyje.'],
          ['Redan', 'Bronił ostatniej barykady przy katedrze, żeby cywile mogli uciec. Kazał mi ich wyprowadzić, a sam został przeciw całej hordzie.'],
          ['Mael', '...Lorat służył mojemu ojcu i mnie przez trzydzieści lat. Nie umiałby odejść inaczej.'],
          ['Mael', 'Jego ofiara nie pójdzie na marne. Król Kazoranu dał schronienie naszym ludziom i obiecał pomóc odzyskać Valdor.'],
          ['Mael', 'Ale Kazoran ma własny kłopot. Na szlakach handlowych do krasnoludzkiej Nerudii grasują wilkołaki. Z ich polowań nikt nie wraca.'],
          ['Mael', 'Dopóki szlaki nie będą bezpieczne, Kazoran nie ruszy nam z pomocą. Zbadaj tę sprawę, Redanie. Zdobądź dla nas przychylność ich króla.'],
          ['Redan', 'Zrobię to, panie. Dla Valdoru. I dla kapitana.']
        ] },
      { postacie: [],
        dialog: [
          ['Redan', 'Szlak do Nerudii. Rozbite wozy, rozrzucone skrzynie... i ślady pazurów na drzewach.'],
          ['Redan', 'Księżyc w pełni. Jeśli mają się pokazać, to właśnie dziś.']
        ] }
    ]
  },
  // Po walce: Redan wyłamuje kłódkę (klatka otwiera się po linijce nr 2, patrz BOSSOWIE.vlad.klatka.otworzPoLinii)
  scenaKoniec: {
    postacie: [],
    dialog: [
      ['Redan', 'Leż, bestio. Twoje polowania się skończyły.'],
      ['Redan', 'Trzymaj się, wyłamię tę kłódkę!'],
      ['Redan', 'Jesteś cały?'],
      ['Nieznajomy', 'Żyję... dzięki tobie. Siedziałem w tej klatce od trzech nocy.'],
      ['Redan', 'Kim jesteś? Co robiłeś sam na tym szlaku?'],
      ['Nieznajomy', 'Nie tutaj. Wytłumaczę ci wszystko, gdy wrócimy do miasta.'],
      ['Redan', 'Dobrze. Wracamy do Kazoranu.']
    ]
  }
});
