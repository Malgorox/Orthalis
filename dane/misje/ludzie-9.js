// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 9: Łańcuchy żywiołów
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Nowe w tej misji:
//   • sojuszniczka: { postac, obrazenia, odnowienie, fala, leczenie } — postać, która przez całą misję walczy
//     u boku bohatera (sterowana przez grę, nieśmiertelna): wodne pociski, fala odpychająca wrogów,
//     lecząca mgła (gdy bohaterowi spadnie zdrowie poniżej progu), lodowa tarcza
//   • boss.dialogUwolnienie — kwestie, gdy Kolos wody zrywa łańcuchy (wszystkie kotwice rozbite)
// ============================================================

MISJA('ludzie-9', {
  nazwa: 'Łańcuchy żywiołów',
  ilustracja: 'assets/misje/ludzie-9.jpg',
  opis: 'Trzy korony zasiadają przy jednym stole w Kazoranie, by zaplanować odbicie Valdoru. Zwiadowca Tomir przynosi złe wieści: stolica stała się twierdzą, a ludzie Balkara zmuszają do pracy spętane żywiołaki.\n' +
        'Nerudiańska czarodziejka Nadina wyczuwa wielkie cierpienie nad północną zatoką, w Brennie, rodzinnej wsi Redana.\n' +
        'Trzeba się dowiedzieć, co okupanci budują nad morzem i kto nimi dowodzi, skoro Balkar nie żyje.',
  cele: ['Przedostań się przez okupowaną Brennę', 'Uwolnij spętane żywiołaki', 'Pokonaj Wiązacza i odkryj plany okupantów'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 15,
  mnoznikPD: 1.75,
  muzyka: 'assets/muzyka/Ludzie_9.mp3',
  muzykaBoss: '',

  // Nadina walczy u boku bohaterów przez całą misję
  sojuszniczka: { postac: 'nadina', obrazenia: 16, odnowienie: 1.8,
                  fala: { co: 8, ile: 2, obrazenia: 26 },
                  leczenie: { co: 16, prog: 0.5, ile: 0.1 } },

  tlo: { obraz: 'assets/tla/brenna.jpg', kolorDrogi: '#5a4632', kolorTrawy: '#3e4a2c' },
  start: 320,

  fazy: [
    { x: 1500, nazwa: 'Okupowana Brenna', fale: [['nadzorca', 'smolarz', 'smolarz'], ['zaklinacz', 'spetany', 'nadzorca'], ['spetany', 'zaklinacz', 'smolarz', 'nadzorca']],
      dialog: [['Redan', 'Brenna... Spalone domy, obce chorągwie na każdym dachu.'],
               ['Nadina', 'Każdy żywiołak jest przykuty do jednego maga. Zabijcie maga, a łańcuch pęknie.']] },
    { x: 3700, nazwa: 'Nabrzeże', fale: [['smolarz', 'smolarz', 'nadzorca'], ['zaklinacz', 'spetany', 'smolarz', 'nadzorca'], ['nadzorca', 'spetany', 'zaklinacz', 'smolarz', 'smolarz']],
      dialog: [['Matrox', 'Uważaj na tych z wiadrami. Najpierw smoła, potem pochodnia.'],
               ['Redan', 'A nadzorcy batami doprowadzają żywiołaki do szału. Ich bierzemy pierwszych.']] },
    { x: 5900, nazwa: 'Stocznia', fale: [['zaklinacz', 'spetany', 'nadzorca', 'smolarz'], ['zaklinacz', 'zaklinacz', 'spetany', 'spetany'], ['nadzorca', 'nadzorca', 'spetany', 'zaklinacz', 'smolarz']],
      dialog: [['Nadina', 'Tam, przy pochylniach... Oni budują okręty. Całą flotę.'],
               ['Matrox', 'Flota w Valdorze? Przecież nie mają z kim walczyć na morzu.'],
               ['Redan', 'Chyba że nie chodzi im tylko o Valdor.']] }
  ],

  wedrowcy: [[2400, 'nadzorca'], [2700, 'smolarz'], [4700, 'zaklinacz'], [4750, 'spetany'], [6900, 'smolarz']],

  boss: {
    id: 'wiazacz', x: 8100, platformy: [],
    dialogStart: [['Wiązacz', 'Rycerzyk z Valdoru, łotr i krasnoludzka wiedźma. Tylko tyle przysłały trzy korony?'],
                  ['Nadina', 'Uwolnij go! Nie widzisz, że on cierpi?'],
                  ['Wiązacz', 'Cierpi? On służy. Tak jak wkrótce wszystkie żywioły będą służyć ludziom.'],
                  ['@gracz', 'Kotwice! Trzymają łańcuchy olbrzyma i barierę tego maga. Rozbijmy je!']],
    dialogUwolnienie: [['Nadina', 'Spokojnie... Już jesteś wolny. Wracaj do domu.'],
                       ['Wiązacz', 'Nie! Na kolana, bestio! Na kolana!']],
    dialogFazy: { 2: [['Wiązacz', 'Myślicie, że to coś zmienia? Was też zwiążę!']] }
  },

  // ===== Scena otwarcia: narada trzech koron w Kazoranie =====
  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'nadina', x: 110, anim: 'stoi' }, { postac: 'thorvald', x: 205, anim: 'stoi' },
                   { postac: 'mael', x: 305 }, { postac: 'kaz', x: 405 }, { postac: 'czarodziejka', x: 505, anim: 'stoi' },
                   { postac: 'zwiadowca', x: 600, ukryty: true }],
        dialog: [
          ['Mael', 'Przyjaciele. Pierwszy raz od upadku Valdoru trzy korony zasiadają przy jednym stole.'],
          ['Kaz', 'Szlaki do Nerudii są znów bezpieczne. Kazoran dotrzyma słowa: ruszymy na Valdor.'],
          ['Thorvald', 'A Nerudia da stal, topory i ludzi. Mam dług wobec tych dwóch i zamierzam go spłacić.', { anim: { thorvald: 'rozkaz' } }],
          ['Redan', 'Zanim ruszymy, musimy wiedzieć, co czeka nas za murami.', { anim: { thorvald: 'stoi' } }],
          ['Kaz', 'Dlatego wysłałem Tomira. To najlepszy zwiadowca Bractwa.'],
          ['Matrox', 'Najlepszy po mnie.'],
          ['Tomir', 'Wasze Wysokości... Wróciłem.', { anim: { zwiadowca: 'kleka' } }],
          ['Tomir', 'Valdor nie jest już miastem. To twierdza. Nowe czarne mury, palisady, działa na każdej wieży.', { anim: { zwiadowca: 'mowi' } }]
        ] },
      { tlo: 'assets/tla/valdor-twierdza.jpg', bezBohatera: true,
        dialog: [
          ['Tomir', 'Ludzie Balkara pracują dniem i nocą. Ale to nie oni dźwigają kamienie.'],
          ['Tomir', 'Robią to żywiołaki. Ognia, wody, ziemi. Skute łańcuchami, z fioletowymi runami na kajdanach.'],
          ['Tomir', 'Wśród okupantów są też magowie. Widziałem, jak jeden z nich jednym gestem rzucił żywiołaka ognia na kolana.'],
          ['Mael', 'Moja stolica... Zrobili z niej kuźnię niewolników.']
        ] },
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'nadina', x: 110, anim: 'stoi' }, { postac: 'thorvald', x: 205, anim: 'stoi' },
                   { postac: 'mael', x: 305 }, { postac: 'kaz', x: 405 }, { postac: 'czarodziejka', x: 505, anim: 'stoi' },
                   { postac: 'zwiadowca', x: 600, anim: 'stoi' }],
        dialog: [
          ['Redan', 'Wazzum mówił prawdę. Ktoś po naszej stronie szarpie zasłonę i porywa żywiołaki.'],
          ['Czarodziejka', 'Fioletowe runy... Więc ktoś jeszcze zna tę sztukę.', { anim: { czarodziejka: 'czar' } }],
          ['Kaz', 'Mów jaśniej. Nawet ja nie znam twojego imienia, a służysz mi od lat.', { anim: { czarodziejka: 'stoi' } }],
          ['Czarodziejka', 'Czarodzieje znają pięć szkół magii. Cztery to żywioły: ziemia, woda, ogień i wiatr. Każdy z nas wybiera jeden, choć zna podstawy pozostałych.'],
          ['Czarodziejka', 'Piąta szkoła nie czerpie z żadnego żywiołu. To arkana, magia sama w sobie. Rzadka, trudna i niebezpieczna. I to właśnie nią władam ja.', { anim: { czarodziejka: 'czar' }, blysk: '200,140,255' }],
          ['Matrox', 'To dlatego nikt na dworze nie wiedział, z którego żywiołu czerpiesz.', { anim: { czarodziejka: 'stoi' } }],
          ['Czarodziejka', 'Arkana potrafią wiązać. Także żywiołaki. A bogowie żywiołów nie widzą jej źródła, bo nie pochodzi z ich świata. Dlatego Wazzum nie wiedział, kto to robi.'],
          ['Nadina', '...', { anim: { nadina: 'wyczuwa' } }],
          ['Nadina', 'Czuję je. Na północy, nad zatoką. Dużo wody i dużo bólu. Coś tam więzi żywiołaki wody.', { anim: { nadina: 'mowi' } }],
          ['Thorvald', 'Nadina to najlepsza czarodziejka wody w Nerudii. Skoro ona coś czuje, to tam jest.', { anim: { thorvald: 'mowi', nadina: 'stoi' } }],
          ['Tomir', 'Nad północną zatoką leży tylko jedna wieś. Brenna.', { anim: { zwiadowca: 'wskazuje', thorvald: 'stoi' } }],
          ['Redan', 'Brenna...? To moja rodzinna wieś. Tam stała kuźnia mojego ojca.', { anim: { zwiadowca: 'stoi' } }],
          ['Mael', 'Idźcie. Dowiedzcie się, czego ludzie Balkara szukają nad morzem. W tym czasie zbierzemy wojska.'],
          ['Nadina', 'Idę z wami. Woda mnie poprowadzi.', { anim: { nadina: 'mowi' } }],
          ['Matrox', 'Krasnoludka, która woli wodę od kamienia. Ta drużyna robi się coraz dziwniejsza.', { anim: { nadina: 'stoi' } }],
          ['Nadina', 'Krasnoludka, która utopi cię w kałuży, jeśli powiesz to jeszcze raz.', { anim: { nadina: 'mowi' } }]
        ] },
      // Brenna — wejście do wsi
      { postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'nadina', x: 80, patrzy: 1, anim: 'stoi' }],
        dialog: [
          ['Redan', 'Ostatni raz byłem tu, zanim wstąpiłem do armii. Kuźnia ojca stała tam, przy nabrzeżu.'],
          ['Nadina', 'Teraz stoi tam stocznia. I czuję łańcuchy... wszędzie.', { anim: { nadina: 'wyczuwa' } }],
          ['Matrox', 'To idziemy je rozerwać.', { anim: { nadina: 'stoi' } }]
        ] }
    ]
  },

  // ===== Po walce: ostatnie słowa Wiązacza, dziennik Balkara, płonąca flota =====
  scenaKoniec: {
    dialog: [
      ['Wiązacz', 'Głupcy... Myślicie, że to koniec?'],
      ['Redan', 'Kto wami dowodzi? Balkar nie żyje.'],
      ['Wiązacz', 'Balkar widział przyszłość. Ale to Korag... Korag dokończy jego dzieła.'],
      ['Wiązacz', 'Valdor był tylko początkiem...'],
      ['Matrox', 'Korag. Prawa ręka Balkara z Mroźnych Turni. W Bractwie mówiło się, że to on trzymał ludzi Balkara w ryzach.'],
      ['Nadina', 'Miał przy sobie dziennik. Stary, z pieczęcią w kształcie beczki z prochem.']
    ],
    sceny: [
      // 1. Dziennik Balkara (pełny ekran)
      { tlo: 'assets/tla/notatnik-balkara.jpg', bezBohatera: true,
        dialog: [
          ['Redan', '„Dziennik Balkara”. To jego pismo.'],
          ['Redan', '„Ludzie są panami tego świata. Żywioły mają nam służyć, nie my im. Kto klęka przed bogami, na zawsze zostanie sługą.”'],
          ['Matrox', '„Krasnoludy w swoich górach i wszystkie inne rasy... przyjdzie dzień, gdy uklękną przed człowiekiem. Przed takim człowiekiem, który myśli jak my.” Uroczy facet.'],
          ['Redan', '„Valdor to pierwszy krok. Gdy padnie, flota zbudowana rękami spętanych żywiołaków zaniesie naszą wolę do każdego królestwa nad morzem.”'],
          ['Redan', 'I ostatni wpis, innym pismem: „Mistrz nie żyje. Jego wola żyje we mnie. Flota wypłynie przed zimą. Korag.”'],
          ['Nadina', 'Przed zimą... To już niedługo.']
        ] },
      // 2. Brenna — płonąca stocznia
      { tlo: 'assets/tla/brenna.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'nadina', x: 120, patrzy: 1, anim: 'stoi' }],
        dialog: [
          ['Matrox', 'Mają tu dość smoły na całą flotę. Wystarczy jedna pochodnia.'],
          ['Redan', 'Niech płonie. Wszystko, co zbudowali rękami spętanych.', { blysk: '255,140,40', wstrzas: 14 }],
          ['Nadina', 'Uwolniłam resztę żywiołaków. Woda zaniesie je do domu.', { anim: { nadina: 'leczy' }, blysk: '120,200,255' }],
          ['Redan', 'Brenno... Wrócę tu, kiedy Valdor będzie wolny. Obiecuję.', { anim: { nadina: 'stoi' } }],
          ['Matrox', 'Korag nie puści nam tego płazem. Spaliliśmy mu flotę.'],
          ['Nadina', 'To znaczy wojnę.', { anim: { nadina: 'mowi' } }],
          ['@gracz', 'Wojna zaczęła się w dniu, w którym na Valdor spadł pierwszy pocisk. Teraz po prostu będziemy w niej walczyć razem.', { anim: { nadina: 'stoi' } }]
        ] }
    ]
  }
});
