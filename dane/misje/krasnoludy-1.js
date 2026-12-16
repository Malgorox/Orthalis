// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 1: Arcanon
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Nowe w tej misji:
//   • grywalny tylko Harlan (zaczyna od 1 poziomu), Nadina idzie jako towarzyszka
//   • towarzyszPoziomGracza: true — towarzyszka walczy na poziomie bohatera, a nie na swoim
//   • boss Twór Arkaniczny (dane/bossowie.js, twor): promień dolny/górny, półki (wyglad 'arkana')
// ============================================================

MISJA('krasnoludy-1', {
  nazwa: 'Arcanon',
  ilustracja: 'assets/misje/krasnoludy-1.jpg',
  opis: 'Król Thorvald oddaje swojego syna, księcia Harlana, na nauki Nadinie. Chłopak ma ogień w dłoniach i jeszcze więcej w głowie.\n' +
        'Znak zostawiony przez zakapturzonego maga prowadzi do Arcanonu, miasta magów na dalekim kontynencie Katuras.\n' +
        'Pieczęć króla Nerudii otworzy bramy. Co czeka za nimi, tego nie wie nikt.',
  cele: ['Dotrzyj do Arcanonu i stań przed Radą', 'Przeszukaj komnaty Malgoroxa', 'Pokonaj strażnika komnat'],

  bohater: 'harlan',
  grywalni: ['harlan'],
  towarzysze: ['nadina'],
  towarzyszPoziomGracza: true,
  poziom: 1,
  poziomStatow: 1,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/Krasnoludy_1.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',

  tlo: { obraz: 'assets/tla/komnata-malgoroxa.jpg', kolorDrogi: '#3a3340', kolorTrawy: '#2c2633' },
  start: 320,

  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/tron-nerudii.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', x: -160, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -40, patrzy: 1, anim: 'stoi' }, { postac: 'thorvald', x: 220, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Thorvald', 'Nadino. Znak, który przywiozłaś z Krainy Arkanicznej, prowadzi do Arcanonu, miasta magów. Pojedziesz tam jako posłanka Nerudii.', { anim: { thorvald: 'rozkaz' } }],
          ['Nadina', 'Jestem gotowa, królu.'],
          ['Thorvald', 'Nie pojedziesz sama. To mój syn, Harlan. Ogień słucha go lepiej niż ojciec.', { anim: { thorvald: 'stoi' } }],
          ['Harlan', 'Ojcze, mam iść na nauki do... niej? Ona gasi ogień, a ja go rozpalam!', { anim: { harlan: 'zly' } }],
          ['Thorvald', 'Każdy w Nerudii, kto ma talent, trafia na nauki do Arcanonu. Doszły mnie słuchy o tym, co Nadina zrobiła w Valdorze. Będziesz jej słuchał.', { anim: { thorvald: 'rozkaz', harlan: 'stoi' } }],
          ['Nadina', 'Nauczenie ucznia to jeden z kroków do tytułu Arcymaga. Przyjmuję go, królu. Choć widzę, że będzie ciężko.', { anim: { nadina: 'mowi' } }],
          ['Harlan', 'Ciężko będzie tobie, nie mnie.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
          ['Thorvald', 'Oto moja pieczęć. Pokażcie ją strażnikom Arcanonu. A teraz idźcie, portal czeka.', { anim: { thorvald: 'toast', harlan: 'stoi' }, portal: true }]
        ] },
      { tlo: 'assets/tla/arcanon-brama.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', x: -200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -80, patrzy: 1, anim: 'stoi' }, { postac: 'straznik_arcanonu', x: 200, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Harlan', 'Wieże latają w powietrzu... Dobra. Przyznaję. Robi wrażenie.'],
          ['Strażnik Arcanonu', 'Stać! Do Arcanonu nie wchodzi nikt bez wezwania Rady.', { anim: { straznik_arcanonu: 'mowi' } }],
          ['Nadina', 'Jestem Nadina, posłanka Nerudii. To pieczęć króla Thorvalda. A to jego syn, książę Harlan.', { anim: { nadina: 'mowi', straznik_arcanonu: 'stoi' } }],
          ['Strażnik Arcanonu', 'Pieczęć Żelaznookiego... Wszystko w porządku. Rada przyjmie was w swojej sali.', { anim: { straznik_arcanonu: 'zaprasza', nadina: 'stoi' } }],
          ['Harlan', 'Książę Harlan. Słyszałaś? Mogłabyś się do tego przyzwyczaić.', { anim: { harlan: 'mowi' } }],
          ['Nadina', 'Idź przodem, książę. I niczego nie podpal.', { anim: { harlan: 'zly' } }]
        ] },
      { tlo: 'assets/tla/arcanon-rada.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', x: -230, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -110, patrzy: 1, anim: 'stoi' }, { postac: 'rada', x: 200, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Nadina', 'Czcigodna Rado. W Krainie Arkanicznej mag w kapturze wlał w Koraga moc pięciu żywiołów. Uciekając, zostawił ten znak.', { anim: { nadina: 'mowi' } }],
          ['Aldric', 'Oko w pięcioramiennej gwieździe. To pieczęć Piątki, najpotężniejszych magów Orthalis. Pięciu, którzy tworzą tę Radę.'],
          ['Harlan', 'Pięciu? Ja tu widzę czterech.', { anim: { nadina: 'stoi' } }],
          ['Seraphine', 'Spostrzegawczy chłopiec. Piąte miejsce jest puste od niedawna. Usunęliśmy z Rady Malgoroxa.'],
          ['Vael', 'Zaczął praktyki, o których w tej sali się nie mówi. Nic więcej nie musicie wiedzieć.'],
          ['Nadina', 'Czy to on? Ten mag z Krainy Arkanicznej?'],
          ['Brom', 'Tego nie wiemy. Malgorox jest mistrzem zaklęć ukrywających. Żadne zaklęcie nie potrafi go odnaleźć.'],
          ['Aldric', 'Ale jego komnaty wciąż stoją w Arcanonie. Zostały zapieczętowane, gdy odszedł. Przeszukajcie je. Może zostawił jakiś ślad.'],
          ['Harlan', 'W końcu jakaś robota. Myślałem, że będziemy tylko gadać.', { anim: { harlan: 'zly' } }],
          ['Seraphine', 'Uważajcie. Malgorox nie zostawiał swoich drzwi bez straży.']
        ] }
    ]
  },

  dialogStart: [['Nadina', 'Komnaty Malgoroxa. Czuję arkana w każdym kamieniu. Trzymaj się blisko, Harlanie.'],
                ['Harlan', 'Blisko? Ja idę pierwszy.']],

  fazy: [
    { x: 1400, nazwa: 'Zapieczętowany przedsionek', fale: [['pozeracz', 'echo'], ['echo', 'pozeracz', 'echo']],
      dialog: [['Nadina', 'Ta meduza wysysa manę! Nie stój przy niej, bo zostaniesz z pustymi rękami.'],
               ['Harlan', 'To niech spróbuje wyssać kulę ognia.']] },
    { x: 2900, nazwa: 'Laboratorium', fale: [['odbijacz', 'pozeracz'], ['echo', 'odbijacz', 'echo'], ['odbijacz', 'pozeracz', 'echo', 'echo']],
      dialog: [['Harlan', 'Moje kule odbiły się od niego! Prosto we mnie!'],
               ['Nadina', 'Lustrzana tarcza. Zajdź go od tyłu albo przeskocz. Ogień nie zawsze jest odpowiedzią.'],
               ['Harlan', 'Ogień zawsze jest odpowiedzią. Czasem trzeba tylko dobrze wycelować.']] },
    { x: 4300, nazwa: 'Biblioteka zakazanych ksiąg', fale: [['echo', 'echo', 'pozeracz'], ['odbijacz', 'odbijacz', 'echo'], ['pozeracz', 'odbijacz', 'echo', 'pozeracz', 'echo']],
      dialog: [['Nadina', 'Te księgi są przykute łańcuchami. Malgorox bał się, że ktoś je przeczyta... albo że one same uciekną.'],
               ['Harlan', 'Spalę je wszystkie i problem z głowy.'],
               ['Nadina', 'Nic nie spalisz. To mogą być jego notatki. Najpierw je przeczytamy.']] }
  ],
  wedrowcy: [],

  boss: { id: 'twor', x: 5700,
          platformy: [{ x: -270, wysokosc: 85, szerokosc: 130, wyglad: 'arkana' }, { x: 20, wysokosc: 160, szerokosc: 120, wyglad: 'arkana' }, { x: 300, wysokosc: 85, szerokosc: 130, wyglad: 'arkana' }],
          dialogStart: [['Harlan', 'Co to jest? Jedno wielkie oko na kamieniach?'],
                        ['Nadina', 'Strażnik komnat. Patrz na podłogę i na półki! Gdy świeci ziemia, skacz na półkę. Gdy świecą półki, zostań na dole!']],
          dialogFazy: { 2: [['Harlan', 'Pęka! Jeszcze trochę!'], ['Nadina', 'Uważaj, wzywa echa!']] } },

  scenaKoniec: {
    dialog: [
      ['Harlan', 'Ha! Widziałaś? Rozbiłem go na kawałki!'],
      ['Nadina', 'Widziałam też, jak trzy razy dostałeś własnym pociskiem. Ale tak, dobra robota.'],
      ['Nadina', 'Spójrz. Z jego wnętrza została tylko ta kula. Ona... nie gaśnie.'],
      ['Harlan', 'Rusza się. Jakby chciała, żebyśmy za nią poszli.']
    ],
    postacie: [{ postac: 'twor_fx', stoi: true, x: 170, patrzy: -1, anim: 'prowadzi', skala: 0.32, bezCienia: true }],
    sceny: [
      { tlo: 'assets/tla/arcanon-rada.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', x: -230, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -110, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 20, patrzy: 1, anim: 'prowadzi', skala: 0.28, bezCienia: true }, { postac: 'rada', x: 220, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Nadina', 'Komnat pilnował Twór Arkaniczny. Po jego zniszczeniu została ta kula mocy. Ona coś wskazuje.', { anim: { nadina: 'mowi' } }],
          ['Brom', 'Kula przewodnia. Malgorox tworzył je, by znaleźć drogę do swoich kryjówek. Zawsze prowadzi do tego, który ją stworzył.'],
          ['Aldric', 'Idźcie za nią. Rada ma teraz własne sprawy, których nie może zostawić. Ale damy wam znać, gdy będziemy potrzebni.'],
          ['Harlan', 'Własne sprawy. Jasne. Czyli my szukamy, a wy siedzicie na tronach.', { anim: { harlan: 'zly' } }],
          ['Nadina', 'Harlan!', { anim: { nadina: 'mowi' } }],
          ['Vael', 'Zostaw go, posłanko. Ogień musi się wypalić, zanim nauczy się grzać.'],
          ['Seraphine', 'Ruszajcie. I pamiętajcie: Malgorox wie więcej, niż mówi każdy z nas.'],
          ['Harlan', 'No to idziemy za świecącą kulą. Lepsze niż lekcje.', { anim: { harlan: 'mowi', nadina: 'stoi' } }]
        ] }
    ]
  }
});
