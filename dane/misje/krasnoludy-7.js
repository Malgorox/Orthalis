// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 7: Mur Barny'ego
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Obrona placu za główną bramą Miedzianego Oręża przez 3 minuty, aż Barny skończy zaklęcie (PORADNIK, sekcja 44).
//  boss.mur: czas, wrogowie, obrońcy, brama, dialogi; polegli wstają, gdy obok stoi Wskrzesiciel Hataxi.
//  Gra ten, kogo wybierzesz (Harlan albo Nadina), drugi idzie jako towarzysz.
// ============================================================

MISJA('krasnoludy-7', {
  nazwa: 'Mur Barny\'ego',
  ilustracja: 'assets/misje/krasnoludy-7.jpg',
  opis: 'Tylne wyjście zasypała lawina, ale przy głównej bramie Miedzianego Oręża trwa rzeź.\n' +
        'Trzy plemiona trolli walą w bramę, a każdy, kto padnie, wstaje i walczy po ich stronie.\n' +
        'Barny, Najwyższy Mag Miedzianego Oręża, szykuje zaklęcie, jakiego nie widziano od stu lat. Potrzebuje czasu.',
  cele: ['Utrzymaj plac za bramą, aż Barny skończy zaklęcie', 'Zabijaj szamanów Hataxi, zanim podniosą poległych'],

  bohater: 'harlan',
  grywalni: ['harlan', 'nadina'],
  towarzysze: ['harlan', 'nadina'],
  towarzyszPoziomGracza: true,
  skalujDoBohatera: true,
  pdTez: 'harlan',
  poziom: 13,
  poziomStatow: 13,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  pdZaUkonczenie: 1050,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 1.5,
  muzyka: 'assets/muzyka/Krasnoludy_7.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_7.mp3',
  tlo: { obraz: 'assets/tla/oreza-plac.jpg', kolorDrogi: '#9aa2aa', kolorTrawy: '#7d868e' },
  start: 320,

  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 150, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 250, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 560, patrzy: -1, anim: 'stoi' }, { postac: 'barny', ekranX: 700, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Harlan', 'Nadina! Tylne wyjście zasypane. Lawina zabrała całą przełęcz razem z Derakti!', { gracz: 'harlan', anim: { harlan: 'mowi' } }],
          ['Nadina', 'Dobrze, że jesteś. Tu jest gorzej. Szare trolle walą w bramę od świtu, a każdy krasnolud, który padnie...', { gracz: 'harlan', anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Harlan', '...wstaje. Wiem. Ra\'kali chwalił się tym przy barykadzie.', { gracz: 'harlan', anim: { nadina: 'stoi', harlan: 'zly' } }],
          ['Nadina', 'Harlan! Tylne wyjście zasypane. Lawina zabrała całą przełęcz razem z Derakti!', { gracz: 'nadina', anim: { nadina: 'mowi' } }],
          ['Harlan', 'Żyjesz! Tu jest gorzej. Szare trolle walą w bramę od świtu, a każdy krasnolud, który padnie...', { gracz: 'nadina', anim: { nadina: 'stoi', harlan: 'mowi' } }],
          ['Nadina', '...wstaje. Wiem. Ra\'kali chwalił się tym przy barykadzie.', { gracz: 'nadina', anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Durgan', 'Brama długo nie wytrzyma. Barny! Teraz albo nigdy!', { anim: { harlan: 'stoi', nadina: 'stoi', wladca_oreza: 'mowi' } }],
          ['Barny', 'Nie krzycz tak, Durganie. Stare kości potrzebują ciszy, a nie wrzasków.', { anim: { wladca_oreza: 'stoi', barny: 'mowi' } }],
          ['Barny', 'Potrzebuję trzech minut. Trzech minut, w których nikt i nic mi nie przeszkodzi.', { anim: { barny: 'wskazuje' } }],
          ['Harlan', 'Kto to jest? I co on chce zrobić?', { anim: { barny: 'stoi', harlan: 'mowi' } }],
          ['Durgan', 'To Barny, Najwyższy Mag Miedzianego Oręża. A zrobi coś, czego te góry nie widziały od stu lat. Na plac, oboje! Trzymajcie go, aż skończy!', { anim: { harlan: 'stoi', wladca_oreza: 'wskazuje' } }],
          ['Barny', 'Skało... słuchaj mnie.', { anim: { wladca_oreza: 'stoi', barny: 'czar' }, wstrzas: 4 }]
        ] }
    ]
  },
  fazy: [],
  wedrowcy: [],

  boss: {
    x: 900, platformy: [],
    mur: {
      czas: 180,
      tytul: 'Główna brama', podtytul: 'Trzymaj plac, aż Barny skończy zaklęcie',
      barny: { x: -60, wys: 150 },
      wrogowie: ['troll_wojownik', 'troll_lowca', 'troll_szaman', 'lodowy_berserker', 'miotacz_lodu', 'hataxi_wskrzesiciel', 'zywy_trup', 'troll_wojownik'],
      wrogowieBrama: ['troll_wojownik', 'lodowy_berserker', 'hataxi_wskrzesiciel', 'zywy_trup', 'zywy_trup', 'troll_lowca'],
      co: 2.6, coKoniec: 1.2, limit: 6, limitKoniec: 10,
      obroncy: { postac: 'obronca', ile: 5, zdrowie: 150, obrazenia: 12, odnowienie: 1.2, posilki: [{ t: 60, ile: 2 }, { t: 110, ile: 2 }] },
      brama: { t: 150, tTrudny: 120, wrogowie: ['lodowy_berserker', 'troll_wojownik', 'hataxi_wskrzesiciel', 'zywy_trup', 'zywy_trup'],
               dialog: [['Durgan', 'Brama! Brama puściła! Wszyscy na plac!'], ['@gracz', 'Nie oddamy placu! Jeszcze tylko chwila!']] },
      doswiadczenie: 600,
      dialog: [['@gracz', 'Idą! Trzymać się blisko obrońców!']],
      dialogi: {
        16: [['@tow', 'Ten szary szaman! Patrz, podnosi poległych!'], ['@gracz', 'Najpierw szamani. Inaczej będziemy walczyć z własnymi ludźmi.']],
        60: [['Durgan', 'Posiłki z dolnych sztolni! Do placu, chłopcy!']],
        95: [['@tow', 'Ich jest coraz więcej!'], ['@gracz', 'A nas coraz mniej... Barny, pospiesz się!']],
        130: [['Barny', 'Jeszcze chwila... Kamień słucha... Kamień pamięta...']],
        168: [['@gracz', 'Barny! Teraz albo nigdy!']]
      },
      murTytul: 'Kamienny mur!',
      murDialog: [['Barny', 'GÓRO! OBEJMIJ SWOJE DZIECI!']]
    }
  },

  scenaKoniec: {
    sceny: [
      { tlo: 'assets/tla/mur-oreza.jpg', bezBohatera: true,
        postacie: [{ postac: 'troll_wojownik', ekranX: 120, patrzy: 1, anim: 'stoi' }, { postac: 'hataxi_szaman', ekranX: 220, patrzy: 1, anim: 'stoi' },
                   { postac: 'zywy_trup', ekranX: 320, patrzy: 1, anim: 'stoi' }, { postac: 'troll_lowca', ekranX: 410, patrzy: 1, anim: 'stoi' },
                   { postac: 'zulin', ekranX: 640, ekranY: 440, patrzy: -1, anim: 'stoi', ukryty: true, bezCienia: true },
                   { postac: 'rakali', ekranX: 820, patrzy: -1, anim: 'stoi', ukryty: true }],
        dialog: [
          ['Na\'kari', 'Kamień! Cała góra zamknęła się przed nami!'],
          ['Zulin', 'Cisza.', { anim: { zulin: 'stoi' }, blysk: '120,255,160', wstrzas: 4 }],
          ['Zulin', 'Krasnoludy schowały się w swojej skale jak żółwie w skorupie. Niech siedzą. Skorupa kiedyś pęknie.', { anim: { zulin: 'mowi' } }],
          ['Zulin', 'Nasz czas jeszcze przyjdzie. Każdy, kto dziś padł, wstanie jutro. Każdy zmarły zasila armię trzech plemion.', { anim: { zulin: 'smiech' } }],
          ["Ra'kali", 'Zulin! Przełęcz zasypana. Krasnoludy zrzuciły na nas pół góry. Musiałem obejść cały grzbiet.', { anim: { zulin: 'stoi', rakali: 'ryk' } }],
          ['Zulin', 'Ra\'kali, synu Dra\'kiksa. Spóźniłeś się na bitwę. Ale nie na wojnę.', { anim: { rakali: 'stoi', zulin: 'mowi' } }],
          ["Ra'kali", 'Ten mur nie będzie stał wiecznie. Ich czas się kończy. Nasz czas na atak jeszcze nadejdzie.', { anim: { zulin: 'stoi', rakali: 'smiech' } }],
          ['Zulin', 'Nadejdzie. Rozbijcie obóz. Szamani, zbierzcie poległych. Wszystkich.', { anim: { rakali: 'stoi', zulin: 'mowi' } }]
        ] },
      { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true, portal: { ekranX: 820, kolor: 'bursztyn' },
        postacie: [{ postac: 'nadina', ekranX: 150, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 250, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 470, patrzy: -1, anim: 'stoi' }, { postac: 'barny', ekranX: 620, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Harlan', 'On... zamknął całe miasto w skale. Całe miasto!', { anim: { harlan: 'mowi' } }],
          ['Nadina', 'Nigdy nie widziałam takiej mocy. Nawet w Wymiarze Żywiołów.', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Barny', 'Nie zachwycajcie się tak. Mur utrzyma się, ale nie wiem jak długo. Kilka dni. Może mniej. Na pewno nie więcej.', { anim: { nadina: 'stoi', barny: 'mowi' } }],
          ['Barny', 'A po drugiej stronie trolle podnoszą naszych zmarłych. Kiedy mur padnie, będzie ich dwa razy więcej.', { anim: { barny: 'wskazuje' } }],
          ['Durgan', 'Sami się nie obronimy. Potrzebujemy armii. Wy dwoje musicie ją zebrać.', { anim: { barny: 'stoi', wladca_oreza: 'mowi' } }],
          ['Nadina', 'Wezwę przyjaciół z Trzech Koron. Redan, Matrox, królowie Mael, Kaz i Thorvald. Przyjdą, wiem to.', { anim: { wladca_oreza: 'stoi', nadina: 'mowi' } }],
          ['Barny', 'Przyjdą. Za kilka tygodni. Armia musiałaby przepłynąć morze i przejść cały Katuras. Do tego czasu z Miedzianego Oręża zostaną same kości.', { anim: { nadina: 'stoi', barny: 'mowi' } }],
          ['Harlan', 'To kto jest bliżej?', { anim: { barny: 'stoi', harlan: 'mowi' } }],
          ['Durgan', 'Jest tylko jedna siła na Katurasie, która może zdążyć. Arcanon.', { anim: { harlan: 'stoi', wladca_oreza: 'wskazuje' } }],
          ['Barny', 'Rada was zna. Otworzę wam drogę, ale tylko w jedną stronę. Moje stare kości mają dziś dość.', { anim: { wladca_oreza: 'stoi', barny: 'czar' }, portal: true, wstrzas: 3 }],
          ['Nadina', 'Dziękujemy, mistrzu Barny. Wrócimy z wojskiem.', { anim: { barny: 'stoi', nadina: 'mowi' } }],
          ['Harlan', 'I to szybko.', { anim: { nadina: 'stoi', harlan: 'mowi' } }]
        ] },
      { tlo: 'assets/tla/arcanon-brama.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 280, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 380, patrzy: 1, anim: 'stoi' }, { postac: 'straznik_arcanonu', ekranX: 680, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Strażnik Arcanonu', 'Stać! Kto... Ach, to wy. Posłanka Nerudii i młody książę.', { anim: { straznik_arcanonu: 'mowi' } }],
          ['Nadina', 'Musimy natychmiast mówić z Radą. Miedziany Oręż jest oblężony.', { anim: { straznik_arcanonu: 'stoi', nadina: 'mowi' } }],
          ['Strażnik Arcanonu', 'Rada zostawiła rozkaz: wy dwoje wchodzicie bez czekania. Oto przepustki. Pokażcie je w każdej wieży.', { anim: { nadina: 'stoi', straznik_arcanonu: 'zaprasza' } }],
          ['Harlan', 'Wreszcie ktoś nas tu zna. Chodźmy. Mur nie będzie czekał.', { anim: { straznik_arcanonu: 'stoi', harlan: 'mowi' } }]
        ] }
    ]
  }
});
