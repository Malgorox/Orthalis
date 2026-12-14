// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 7: Trzy plemiona
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Nowe w tej misji (opis w PORADNIKU, sekcja 43):
//   • wybór bohatera przed misją: Harlan albo Nadina (grywalni), bez towarzysza (bezTowarzysza)
//   • skalujDoBohatera: wrogowie są mocniejsi, jeśli bohater ma wyższy poziom niż misja (np. Nadina z Kampanii Ludzi)
//   • pdTez: 'harlan' — gdy grasz Nadiną, Harlan i tak dostaje PD (walczy w tym czasie przy głównej bramie)
//   • boss.oblezenie: obrona barykady, potem ucieczka do bramy i lawina
//   • Żywy trup (dane/wrogowie.js): po śmierci wstaje, chyba że płonie, jest zamrożony albo dobijesz go, gdy leży
// ============================================================

MISJA('krasnoludy-7', {
  nazwa: 'Trzy plemiona',
  ilustracja: 'assets/misje/krasnoludy-7.jpg',
  opis: 'Harlan i Nadina wracają z Puszczy Katurskiej z nowiną, której nikt nie chciał usłyszeć: trzy plemiona trolli połączyły się w jedno.\n' +
        'Następnego ranka trolle atakują Miedziany Oręż z kilku stron naraz.\n' +
        'Ktoś musi utrzymać tylne wyjście. Wybierz, kto pójdzie: Harlan czy Nadina.',
  cele: ['Utrzymaj barykadę przy tylnym wyjściu', 'Uciekaj do bramy, gdy barykada pęknie', 'Zasyp przełęcz lawiną'],

  bohater: 'harlan',
  grywalni: ['harlan', 'nadina'],
  bezTowarzysza: true,
  skalujDoBohatera: true,
  pdTez: 'harlan',
  poziom: 12,
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/Krasnoludy_7.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_7.mp3',

  tlo: { obraz: 'assets/tla/tylne-wyjscie.jpg', kolorDrogi: '#c8d0d8', kolorTrawy: '#9aa6b2' },
  start: 320,

  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/puszcza-katurska.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 290, patrzy: 1, anim: 'stoi' },
                   { postac: 'zulin', ekranX: 640, ekranY: 440, patrzy: -1, anim: 'stoi', ukryty: true, bezCienia: true }],
        dialog: [
          ['Nadina', 'Jeszcze kawałek. Za tymi totemami kończy się puszcza.', { anim: { nadina: 'mowi' } }],
          ['Zulin', 'Daleko się wybieracie, mali czarodzieje?', { anim: { nadina: 'stoi', zulin: 'stoi' }, blysk: '120,255,160', wstrzas: 5 }],
          ['Harlan', 'Duch! Ale przecież byliśmy niewidzialni!', { anim: { harlan: 'zly' } }],
          ['Zulin', 'Niewidzialni dla oczu. Nie dla mnie. Czułem was od chwili, gdy postawiliście stopę w mojej puszczy.', { anim: { harlan: 'stoi', zulin: 'mowi' } }],
          ['Nadina', 'Kim jesteś?', { anim: { nadina: 'mowi' } }],
          ['Zulin', 'Jestem Zulin. Głos przodków. Dzięki mnie i dzięki voodoo trzy plemiona w końcu stały się jednym. Na\'kari, Derakti i Hataxi.', { anim: { nadina: 'stoi', zulin: 'smiech' } }],
          ['Zulin', 'Nic nie uchroni Miedzianego Oręża. Ani waszego Arcanonu. Biegnijcie, ostrzeżcie ich. To i tak niczego nie zmieni.', { anim: { zulin: 'mowi' } }],
          ['Zulin', '...', { anim: { zulin: 'znika' }, blysk: '120,255,160' }],
          ['Nadina', 'Zniknął.', { rozplyw: ['zulin'] }],
          ['Harlan', 'Coś mi tu nie pasuje. Derakti? Dra\'kiks walczył z opętanymi własnego plemienia. Nigdy by do tego nie dołączył.', { anim: { harlan: 'mowi' } }],
          ['Nadina', 'Chyba że to już nie on rządzi. Wracamy do Oręża. Szybko.', { anim: { harlan: 'stoi', nadina: 'mowi' } }]
        ] },
      { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 220, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 310, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 560, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Harlan', 'Hataxi szykują coś wielkiego, wasza wysokość. A duch o imieniu Zulin twierdzi, że połączył wszystkie trzy plemiona.', { anim: { harlan: 'mowi' } }],
          ['Nadina', 'Powiedział, że nic nie uchroni Miedzianego Oręża ani Arcanonu.', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Durgan', 'Trzy plemiona naraz... Takiej siły trolle nie miały nigdy. Postawię podwójne straże na murach.', { anim: { nadina: 'stoi', wladca_oreza: 'mowi' } }],
          ['Durgan', 'A wy idźcie spać. Oboje ledwo stoicie na nogach. Rano zdecydujemy, co dalej.', { anim: { wladca_oreza: 'wskazuje' } }]
        ] },
      { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 220, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 310, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 560, patrzy: -1, anim: 'stoi' }, { postac: 'straznik_nerudii', ekranX: 760, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Zwiadowca', 'Królu! Trolle! Idą z kilku stron naraz! Szare trolle z puszczy walą na główną bramę, a od przełęczy, na tylne wyjście, schodzą lodowe!'],
          ['Durgan', 'Wszyscy na mury! Główna brama wytrzyma, ale tylne wyjście ma tylko barykadę. Ktoś musi jej bronić.', { anim: { wladca_oreza: 'mowi' } }],
          ['Harlan', 'Ja pójdę. Znam lodowe trolle. Nadina, zostań przy głównej bramie, tam będzie najgoręcej.', { gracz: 'harlan', anim: { wladca_oreza: 'stoi', harlan: 'mowi' } }],
          ['Nadina', 'Uważaj na siebie, uczniu. I nie przegrzej się.', { gracz: 'harlan', anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Nadina', 'Ja pójdę na tyły. W górach, wśród śniegu i lodu, woda jest najsilniejsza. Harlan, ty zostań przy głównej bramie.', { gracz: 'nadina', anim: { wladca_oreza: 'stoi', nadina: 'mowi' } }],
          ['Harlan', 'Dobrze. Tylko wróć cała.', { gracz: 'nadina', anim: { nadina: 'stoi', harlan: 'mowi' } }],
          ['Durgan', 'Słuchaj uważnie. Nad przełęczą wisi wielki śnieżny nawis. Gdyby barykada miała paść, uciekaj do bramy, a moi ludzie zrzucą go na trolle.', { anim: { harlan: 'stoi', nadina: 'stoi', wladca_oreza: 'wskazuje' } }],
          ['Durgan', 'Lawina zasypie przejście na długie tygodnie. Ale nie zatrzymuj się ani na chwilę, bo zasypie i ciebie.', { anim: { wladca_oreza: 'mowi' } }]
        ] }
    ]
  },
  dialogStart: [['@gracz', 'Barykada przy tylnym wyjściu. Stąd mogę strzelać nad nią. Niech tylko spróbują podejść.']],

  fazy: [],
  wedrowcy: [],

  boss: {
    x: 900, platformy: [],
    oblezenie: {
      czas: 65, barykadaX: 170, wytrzymalosc: 800, obrazeniaBarykady: 8,
      tytul: 'Barykada', podtytul: 'Utrzymaj tylne wyjście',
      wrogowie: ['lodowy_berserker', 'miotacz_lodu', 'sniezny_nurek', 'zywy_trup', 'zywy_trup'],
      co: 3.2, coKoniec: 1.8, limit: 3, limitKoniec: 6,
      doswiadczenie: 400,
      dialog: [['Derakti', 'Za trzy plemiona! Rozbić barykadę!']],
      dialogi: {
        14: [['@gracz', 'Derakti! Gdzie jest Dra\'kiks?! Wasz wódz nigdy by na to nie pozwolił!'],
             ['Derakti', 'Stary głupiec nie chciał połączyć plemion! Teraz rządzi Ra\'kali, jego syn!']],
        46: [['Derakti', 'Każdy, kto padnie, wstanie i stanie z powrotem w szeregu! Nasza armia tylko rośnie!'],
             ['@gracz', 'Martwi wstają! Muszę ich dobijać, zanim się podniosą!']],
        56: [['@gracz', 'Barykada długo nie wytrzyma...']]
      },
      rakali: { t: 30, czas: 14, dialog: [
        ["Ra'kali", 'Mój ojciec był słaby! Bał się połączyć plemiona. Ja się nie boję!'],
        ["Ra'kali", 'Czarodziej z arkanami wybił naszych braci. Na\'kari też stracili wielu. Ale voodoo Hataxi przywraca poległych!'],
        ['@gracz', 'Przywraca? Jako żywe trupy!'],
        ["Ra'kali", 'Żywe czy martwe, walczą dla trzech plemion! Gnijcie za swoimi murami, krasnoludy!']
      ] },
      ucieczka: { cel: 330, wrogowie: ['lodowy_berserker', 'lodowy_berserker', 'zywy_trup', 'zywy_trup'],
                  dialog: [['@gracz', 'Barykada pęka! Do bramy, już!']] }
    }
  },
  scenaKoniec: {
    dialog: [
      ['@gracz', 'Przełęcz zasypana. Tędy już nikt nie przejdzie.'],
      ['Harlan', 'Ra\'kali, syn Dra\'kiksa... To dlatego Derakti są z nimi. Muszę powiedzieć o tym reszcie.', { gracz: 'harlan' }],
      ['Nadina', 'Ra\'kali, syn Dra\'kiksa... To dlatego Derakti są z nimi. Muszę powiedzieć o tym reszcie.', { gracz: 'nadina' }],
      ['@gracz', 'I sprawdzić, jak trzyma się główna brama.']
    ]
  }
});
