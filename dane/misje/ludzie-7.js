// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 7: Przed obliczem Czterech
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  NOWE: misja z ETAPAMI (pole etapy). Każdy etap ma własne: nazwaEtapu, tlo, muzyka, start,
//  fazy, wedrowcy, boss, scenaStart, scenaKoniec. Po bossie etapu i jego scenie końcowej
//  gra płynnie przechodzi do następnego etapu (bohater wraca do pełni zdrowia).
//  Każdy etap musi mieć te same pola (żeby nic nie zostało z poprzedniego etapu).
// ============================================================

MISJA('ludzie-7', {
  nazwa: 'Przed obliczem Czterech',
  ilustracja: 'assets/misje/ludzie-7.jpg',
  opis: 'Portal Aranshe wyrzucił Redana i Matroxa w samym Sercu Wymiaru Żywiołów, przed obliczem czterech władców: Matki Ziemi, Pana Wody, Władcy Wichrów i Bogini Ognia.\n' +
        'Bogowie uważają ich za wspólników sekty, która rozchwiała równowagę świata. Pozwolą im odejść tylko wtedy, gdy okażą się godni.\n' +
        'Cztery żywioły, cztery próby. Dziś czekają na nich dwie pierwsze: Próba Ziemi i Próba Wody.',
  cele: ['Stań przed czterema władcami żywiołów', 'Przejdź Próbę Ziemi i pokonaj Awatara Ziemi', 'Przejdź Próbę Wody i pokonaj Awatara Wody'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 13,
  mnoznikPD: 1.65,
  muzyka: 'assets/muzyka/Ludzie_7_Ziemia.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: PRÓBA ZIEMI =====================
    {
      nazwaEtapu: 'Próba Ziemi', podtytulEtapu: 'Przed obliczem Czterech',
      muzyka: 'assets/muzyka/Ludzie_7_Ziemia.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wymiar-ziemi.jpg', kolorDrogi: '#3a2e22', kolorTrawy: '#1c160f' },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Pękająca ścieżka', fale: [['toczyglaz', 'toczyglaz', 'toczyglaz'], ['magnetyt', 'toczyglaz', 'toczyglaz'], ['toczyglaz', 'magnetyt', 'toczyglaz', 'magnetyt']],
          dialog: [['Matrox', 'Te kamienie... one się ruszają.'], ['Redan', 'I toczą się prosto na nas! Skacz!']] },
        { x: 3700, nazwa: 'Żelazne pole', fale: [['magnetyt', 'magnetyt', 'toczyglaz'], ['toczyglaz', 'magnetyt', 'toczyglaz', 'magnetyt'], ['magnetyt', 'toczyglaz', 'magnetyt', 'toczyglaz']],
          dialog: [['Redan', 'Coś ciągnie moją zbroję!'], ['Matrox', 'Biegnij w drugą stronę, rycerzu. Albo skacz.']] },
        { x: 5900, nazwa: 'Serce góry', fale: [['toczyglaz', 'toczyglaz', 'magnetyt'], ['magnetyt', 'magnetyt', 'toczyglaz'], ['toczyglaz', 'toczyglaz', 'magnetyt', 'magnetyt']],
          dialog: [['Matrox', 'Ziemia drży coraz mocniej.'], ['Redan', 'Coś wielkiego na nas czeka.']] }
      ],
      wedrowcy: [[2400, 'toczyglaz'], [2700, 'magnetyt'], [4700, 'toczyglaz'], [6900, 'magnetyt']],
      boss: {
        id: 'awatar_ziemi', x: 8100, platformy: [],
        dialogStart: [['Aranshe', 'Oto mój Awatar. Skała, której nie skruszy żaden miecz.'],
                      ['Matrox', 'Skoro nie da się go przebić, niech sam się rozbije. Zwab go na filar!'],
                      ['@gracz', 'Chodź tu, kamienny olbrzymie!']]
      },
      // Scena otwarcia: Serce Wymiaru Żywiołów — czterej władcy pojawiają się naraz
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/serce-wymiaru.jpg', tloZapas: 'assets/tla/wymiar-natury.jpg', podloga: 488,
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true },
                       { postac: 'aranshe', x: 160, patrzy: -1, skala: 0.82, ukryty: true },
                       { postac: 'naquil', x: 285, patrzy: -1, skala: 0.82, ukryty: true },
                       { postac: 'wazzum', x: 410, patrzy: -1, skala: 0.82, ukryty: true },
                       { postac: 'ajris', x: 530, patrzy: -1, skala: 0.82, ukryty: true }],
            portal: { x: 80, kolor: 'bursztyn' },
            dialog: [
              ['Matrox', 'Gdzie... gdzie my jesteśmy?'],
              ['Redan', 'Niebo jest wszędzie. Nawet pod nami.'],
              ['Aranshe', 'W Sercu Wymiaru Żywiołów. Tam, gdzie żaden śmiertelnik nie powinien postawić stopy.', { anim: { aranshe: 'stoi', naquil: 'stoi', wazzum: 'stoi', ajris: 'stoi' }, wstrzas: 14, blysk: '255,240,220' }],
              ['Naquil', 'Więc to oni. Robaki, które pomogły rozedrzeć zasłonę.', { anim: { naquil: 'mowi' } }],
              ['Redan', 'Nie pomagaliśmy sekcie! Przyszliśmy ją zatrzymać!', { anim: { naquil: 'stoi' } }],
              ['Ajris', 'Milcz, śmiertelniku. Ogień nie słucha wymówek. Ogień spala.', { anim: { ajris: 'gniew' } }],
              ['Wazzum', 'Ha! Spójrzcie na nich, drżą jak liście na wietrze. Może pozwolimy im trochę polatać... z bardzo wysoka.', { anim: { wazzum: 'mowi', ajris: 'stoi' } }],
              ['Matrox', 'Wolałbym nie.', { anim: { wazzum: 'stoi' } }],
              ['Aranshe', 'Dość. Każde z nas czuło, jak drżała równowaga. Ale ja widziałam, że ci dwaj walczyli z moimi sługami, a nie u ich boku.', { anim: { aranshe: 'mowi' } }],
              ['Naquil', 'To niczego nie dowodzi, siostro.', { anim: { naquil: 'gniew', aranshe: 'stoi' } }],
              ['Aranshe', 'Dlatego dowiodą tego sami.', { anim: { aranshe: 'mowi', naquil: 'stoi' } }],
              ['Wazzum', 'Próby! Wreszcie coś ciekawego w tej wieczności.', { anim: { wazzum: 'moc', aranshe: 'stoi' } }],
              ['Ajris', 'Cztery żywioły. Cztery próby. Przejdźcie każdą, a pozwolimy wam odejść.', { anim: { ajris: 'moc', wazzum: 'stoi' } }],
              ['Naquil', 'Zawiedźcie choć raz, a zostaniecie tu na zawsze. Jako pył, piana, popiół i wiatr.', { anim: { naquil: 'moc', ajris: 'stoi' } }],
              ['@gracz', 'Zgoda. Nie mamy nic do ukrycia.', { anim: { naquil: 'stoi' } }],
              ['Aranshe', 'Pierwsza będzie ziemia. Pokażcie, że potraficie ustać, gdy grunt usuwa się spod nóg.', { anim: { aranshe: 'portal' }, portal: true, blysk: '255,190,90' }],
              ['Matrox', 'Dlaczego zawsze portale...', { znika: true, wstrzas: 10 }]
            ] }
        ]
      },
      // Po Awatarze Ziemi: Aranshe uznaje próbę i otwiera drogę do Naquila
      scenaKoniec: {
        postacie: [{ postac: 'aranshe', stoi: true, odKrawedzi: 300, patrzy: -1, skala: 0.9, ukryty: true }],
        portal: { odKrawedzi: 460, kolor: 'woda' },
        dialog: [
          ['Redan', 'Padł... naprawdę padł.'],
          ['Aranshe', 'Ziemia nie nagradza siły. Nagradza tych, którzy wiedzą, kiedy ustąpić, a kiedy stać.', { anim: { aranshe: 'wylania!' }, wstrzas: 12 }],
          ['Aranshe', 'Moja próba jest za wami. Ale Naquil nie jest tak cierpliwy jak ja.', { anim: { aranshe: 'mowi' } }],
          ['Matrox', 'Cierpliwy? To ty nas tu wrzuciłaś.'],
          ['Aranshe', 'I dlatego jeszcze żyjecie. Idźcie. Woda już czeka.', { anim: { aranshe: 'portal' }, portal: true, blysk: '150,220,255' }],
          ['@gracz', 'Ruszamy.', { znika: true }]
        ]
      }
    },
    // ===================== ETAP II: PRÓBA WODY =====================
    {
      nazwaEtapu: 'Próba Wody', podtytulEtapu: 'Przed obliczem Czterech',
      muzyka: 'assets/muzyka/Ludzie_7_Woda.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wymiar-wody.jpg', kolorDrogi: '#2a3a3a', kolorTrawy: '#10201f' },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Rafa meduz', fale: [['meduza', 'meduza'], ['krab', 'meduza'], ['meduza', 'krab', 'meduza']],
          dialog: [['Matrox', 'Nie dotykaj tych meduz. I omijaj kałuże, które po nich zostają.'], ['Redan', 'Brzmi jak rada z doświadczenia.']] },
        { x: 3700, nazwa: 'Pancerne płycizny', fale: [['krab', 'krab'], ['krab', 'meduza', 'topielica'], ['krab', 'krab', 'meduza']],
          dialog: [['Redan', 'Ten krab odbija każdy cios!'], ['Matrox', 'To nie bij w szczypce. Zajdź go od tyłu. To moja specjalność.']] },
        { x: 5900, nazwa: 'Głębia topielic', fale: [['topielica', 'topielica'], ['topielica', 'krab', 'meduza'], ['topielica', 'topielica', 'krab', 'meduza']],
          dialog: [['Matrox', 'Coś mignęło w kałuży... Za tobą!'], ['Redan', 'Patrz na zmarszczki na wodzie. Wychodzą tam, gdzie ich nie widzisz.']] }
      ],
      wedrowcy: [[2400, 'meduza'], [2700, 'krab'], [4700, 'topielica'], [6900, 'meduza']],
      boss: {
        id: 'awatar_wody', x: 8100, platformy: [],
        dialogStart: [['Naquil', 'Mój Awatar. Woda, która nigdy nie ma jednego kształtu.'],
                      ['Matrox', 'Uważaj, Redan. Woda nigdy nie jest tam, gdzie się jej spodziewasz.'],
                      ['Redan', 'Jeśli się rozdzieli, bij w tego, który lśni!']],
        dialogFazy: { 2: [['Naquil', 'Dość zabawy. Niech głębia was pochłonie!']] }
      },
      // Wejście do Wymiaru Wody: Naquil wita bohaterów (scena w świecie etapu, bez osobnego tła)
      scenaStart: {
        sceny: [
          { postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'naquil', x: 300, patrzy: -1, skala: 0.85, anim: 'stoi' }],
            dialog: [
              ['Naquil', 'Witajcie w moich głębinach, śmiertelnicy.'],
              ['Naquil', 'Woda przybiera każdy kształt. Zobaczymy, czy wy też potraficie się dostosować.', { anim: { naquil: 'mowi' } }],
              ['Redan', 'Nie prosimy o litość. Tylko o uczciwą próbę.', { anim: { naquil: 'stoi' } }],
              ['Naquil', 'Uczciwą? Morze jest uczciwe. Zabiera każdego po równo.', { anim: { naquil: 'moc' } }]
            ] }
        ]
      },
      // Po Awatarze Wody: powrót do Serca Wymiaru — dwie próby za nami, dwie przed nami (Rozdział 8)
      scenaKoniec: {
        dialog: [['Redan', 'Rozprysł się...'], ['Matrox', 'Dwa żywioły z głowy. Zostały jeszcze dwa.']],
        sceny: [
          { tlo: 'assets/tla/serce-wymiaru.jpg', tloZapas: 'assets/tla/wymiar-natury.jpg', podloga: 488,
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true },
                       { postac: 'aranshe', x: 160, patrzy: -1, skala: 0.82 }, { postac: 'naquil', x: 285, patrzy: -1, skala: 0.82 },
                       { postac: 'wazzum', x: 410, patrzy: -1, skala: 0.82 }, { postac: 'ajris', x: 530, patrzy: -1, skala: 0.82 }],
            dialog: [
              ['Naquil', 'Przeszli... przez moją głębię.', { anim: { naquil: 'gniew' } }],
              ['Wazzum', 'Ha! A mówiłeś, że nie dotrwają do drugiej fali.', { anim: { wazzum: 'mowi', naquil: 'stoi' } }],
              ['Aranshe', 'Dwie próby za wami, śmiertelnicy. Ziemia i woda uznały waszą wartość.', { anim: { aranshe: 'mowi', wazzum: 'stoi' } }],
              ['Ajris', 'Ale ogień i wiatr jeszcze nie przemówiły. A my nie jesteśmy tak łaskawi.', { anim: { ajris: 'gniew', aranshe: 'stoi' } }],
              ['Redan', 'Damy radę. Prowadźcie.', { anim: { ajris: 'stoi' } }],
              ['Wazzum', 'Odpocznijcie, póki możecie. Wiatr zawieje, kiedy najmniej się tego spodziewacie.', { anim: { wazzum: 'moc' } }],
              ['Matrox', 'Uwielbiam, jak bogowie dodają otuchy.']
            ] }
        ]
      }
    }
  ]
});
