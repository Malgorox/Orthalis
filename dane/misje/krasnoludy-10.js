// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 10: Kopuła voodoo
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Etap I: fale w miejscu (boss.mur z fale, bez paska), polegli żołnierze Durgana wstają; Durgan klęczy oplatany nićmi Zulina.
//  Etap II: zniewolony Durgan + Zulin z kopiami, półki na różnych wysokościach (PORADNIK, sekcja 47).
// ============================================================

MISJA('krasnoludy-10', {
  nazwa: 'Kopuła voodoo',
  ilustracja: 'assets/misje/krasnoludy-10.jpg',
  opis: 'Armia Miedzianego Oręża stanęła pod Puszczą Katurską, ale nad drzewami wyrosła ogromna zielona kopuła.\n' +
        'Nie przebije jej żaden mag Katurasu, a Rady wciąż nie ma. Zulin czeka na krasnoludy.',
  cele: ['Odeprzyj fale umarłych pod kopułą', 'Uwolnij Durgana spod władzy Zulina'],

  bohater: 'harlan',
  towarzysze: ['nadina'],
  towarzyszPoziomGracza: true,
  poziom: 17,
  poziomStatow: 16,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 3300,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 2,
  polegliWstaja: true,
  muzyka: 'assets/muzyka/Krasnoludy_10.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: POD KOPUŁĄ =====================
    {
      nazwaEtapu: 'Pod kopułą', podtytulEtapu: 'Powstańcie i walczcie raz jeszcze',
      tlo: { obraz: 'assets/tla/kopula-puszcza.jpg', kolorDrogi: '#6e5a44', kolorTrawy: '#4f5a3a' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/kopula-puszcza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 140, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 230, patrzy: 1, anim: 'stoi' },
                       { postac: 'corvin', ekranX: 330, patrzy: 1, anim: 'stoi' }, { postac: 'obronca', ekranX: 420, patrzy: 1, anim: 'stoi' },
                       { postac: 'obronca', ekranX: 480, patrzy: 1, anim: 'stoi' }, { postac: 'durgan', ekranX: 560, patrzy: 1, anim: 'stoi' },
                       { postac: 'obronca', ekranX: 640, patrzy: 1, anim: 'stoi' }, { postac: 'obronca', ekranX: 700, patrzy: 1, anim: 'stoi' },
                       { postac: 'zulin', ekranX: 800, ekranY: 430, patrzy: -1, anim: 'stoi', ukryty: true, bezCienia: true }],
            dialog: [
              ['Durgan', 'Na brodę Matki Ziemi... Co to jest?', { anim: { durgan: 'okrzyk' } }],
              ['Corvin', 'Kopuła. Nie przebije jej żaden mag z Katurasu, a jedyni, którzy mogliby spróbować, ruszyli za Malgoroxem.', { anim: { durgan: 'stoi', corvin: 'mowi' } }],
              ['Nadina', 'Czuję ją stąd... To voodoo zebrane z ciał. Z ciał wszystkich, którzy zginęli, walcząc z trollami.', { anim: { corvin: 'stoi', nadina: 'mowi' } }],
              ['Nadina', 'Nikt poza trollem nie może się w niej znaleźć.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'To znaczy, że Zulin siedzi tam bezpieczny, a my możemy tylko patrzeć.', { anim: { nadina: 'stoi', harlan: 'zly' } }],
              ['Zulin', 'Patrzeć? Nie, mały książę. Wy dziś będziecie służyć.', { anim: { harlan: 'stoi', zulin: 'stoi' }, blysk: '120,255,160', wstrzas: 6 }],
              ['Durgan', 'Duchu! Zejdź tu i walcz jak...', { anim: { zulin: 'nekro', durgan: 'trafiony' } }],
              ['Zulin', 'Klęknij, królu.', { anim: { zulin: 'zbiera', durgan: 'kleczy' }, wstrzas: 8, blysk: '120,255,160' }],
              ['Nadina', 'Durgan! Nici voodoo... Oplatają go!', { anim: { nadina: 'mowi' } }],
              ['Zulin', 'A wy, krasnoludy... Padnijcie.', { anim: { nadina: 'stoi', zulin: 'rzut', obronca: 'kleczy' }, wstrzas: 14, blysk: '160,255,180' }],
              ['Nadina', 'Nie! Żołnierze Durgana... Wszyscy padli!', { anim: { zulin: 'stoi', obronca: 'lezy', nadina: 'mowi' } }],
              ['Zulin', 'Powstańcie, moi żołnierze! Powstańcie i walczcie raz jeszcze!', { anim: { nadina: 'stoi', zulin: 'nekro' }, przemien: ['obronca', 'trup_krasnoluda'], wstrzas: 10, blysk: '120,255,160' }],
              ['Harlan', 'Wstają... i idą na nas! Nadina, do mnie! Nie dajmy się otoczyć!', { anim: { zulin: 'stoi', trup_krasnoluda: 'stoi', harlan: 'mowi' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: {
        x: 900, platformy: [],
        mur: {
          barny: null, wstajaNaStart: 5, dobijTytul: 'Ostatnia fala!',
          tytul: 'Pod kopułą', podtytul: 'Polegli krasnoludowie walczą dla Zulina',
          fale: [['trup_krasnoluda', 'troll_wojownik', 'trup_krasnoluda', 'troll_lowca'],
                 ['hataxi_wskrzesiciel', 'lodowy_berserker', 'trup_krasnoluda', 'zywy_trup', 'miotacz_lodu'],
                 ['troll_szaman', 'trup_krasnoluda', 'lodowy_berserker', 'zywy_trup', 'troll_wojownik', 'hataxi_wskrzesiciel'],
                 ['lodowy_berserker', 'trup_krasnoluda', 'troll_wojownik', 'zywy_trup', 'trup_krasnoluda', 'miotacz_lodu', 'troll_lowca']],
          zniewolony: { postac: 'durgan', x: 0.88 },
          obroncy: { postac: 'obronca', ile: 0 },
          doswiadczenie: 500,
          dialog: [['Nadina', 'To już nie są nasi żołnierze, Harlan! Pal ich, zanim znowu wstaną!']],
          dialogi: {
            30: [['Harlan', 'Durgan! Słyszysz mnie? Walcz z tym!']],
            70: [['Nadina', 'Nici są coraz grubsze... Zulin go zabiera!']]
          },
          murDialog: [['Zulin', 'Wstań, królu. Twoi ludzie już mi służą. Teraz ty.'], ['Harlan', 'Nie... Durgan, nie!']]
        }
      }
    },
    // ===================== ETAP II: ZNIEWOLONY KRÓL =====================
    {
      nazwaEtapu: 'Zniewolony król', podtytulEtapu: 'Durgan walczy dla Zulina',
      tlo: { obraz: 'assets/tla/kopula-puszcza.jpg', kolorDrogi: '#6e5a44', kolorTrawy: '#4f5a3a' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/kopula-puszcza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 300, patrzy: 1, anim: 'stoi' },
                       { postac: 'durgan', ekranX: 640, patrzy: -1, anim: 'kleczy' }],
            dialog: [
              ['Durgan', '...', { anim: { durgan: 'okrzyk' }, wstrzas: 8, blysk: '120,255,160' }],
              ['Nadina', 'Jego oczy... Zielone. Durgana już tam nie ma.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Jest. Gdzieś głęboko. Nie zabijemy go, Nadina. Zmęczymy go, aż Zulin puści.', { anim: { nadina: 'stoi', harlan: 'mowi' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: {
        id: 'durgan_zniewolony', x: 900,
        platformy: [{ x: -300, wysokosc: 85, szerokosc: 130, wyglad: 'galaz' }, { x: 300, wysokosc: 85, szerokosc: 130, wyglad: 'galaz' },
                    { x: 0, wysokosc: 150, szerokosc: 140, wyglad: 'galaz' }, { x: -150, wysokosc: 220, szerokosc: 110, wyglad: 'galaz' }, { x: 150, wysokosc: 220, szerokosc: 110, wyglad: 'galaz' }],
        dialogStart: [['Harlan', 'Wybacz, Durganie. Będzie bolało.']],
        dialogZulin: [['Zulin', 'Myślisz, że walczysz z jednym królem? Walczysz ze mną!'], ['Nadina', 'Kopie! Uważaj na promienie!']],
        dialogFazy: { 2: [['Zulin', 'Tańcz, książę! Tańcz pod moimi promieniami!']], 3: [['Durgan', 'Wstańcie... bracia...'], ['Nadina', 'Durgan podnosi własnych żołnierzy!']] }
      },
      scenaKoniec: {
        sceny: [
          { tlo: 'assets/tla/kopula-puszcza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 300, patrzy: 1, anim: 'stoi' },
                       { postac: 'durgan', ekranX: 520, patrzy: -1, anim: 'kleczy' },
                       { postac: 'zulin', ekranX: 780, ekranY: 430, patrzy: -1, anim: 'stoi', bezCienia: true }],
            dialog: [
              ['Durgan', 'Co... Gdzie ja... Mój młot...', { anim: { durgan: 'kleczy' } }],
              ['Nadina', 'Puścił go. Zulin go puścił!', { anim: { nadina: 'mowi' } }],
              ['Zulin', 'Puściłem, bo już mi niepotrzebny. Słuchajcie uważnie, krasnoludy i magowie.', { anim: { nadina: 'stoi', zulin: 'mowi' } }],
              ['Zulin', 'Nikt nie zdoła przebić się przez kopułę nad puszczą. Żaden mag, żaden król, żadna Rada.', { anim: { zulin: 'nekro' }, wstrzas: 4 }],
              ['Zulin', 'Trolle nie tylko się zjednoczyły. Mamy w szeregach większą armię niż kiedykolwiek w dziejach Orthalis.', { anim: { zulin: 'mowi' } }],
              ['Zulin', 'A wszystko dzięki waszym poległym. Teraz służą nam jako mięso armatnie.', { anim: { zulin: 'smiech' } }],
              ['Harlan', 'Wrócimy po ciebie, Zulinie. Z kopułą czy bez.', { anim: { zulin: 'stoi', harlan: 'zly' } }],
              ['Zulin', 'Będę czekał, mały książę.', { anim: { harlan: 'stoi', zulin: 'znika' }, rozplyw: ['zulin'] }]
            ] },
          { tlo: 'assets/tla/sala-oreza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 290, patrzy: 1, anim: 'stoi' },
                       { postac: 'barny', ekranX: 560, patrzy: -1, anim: 'zmeczony' }, { postac: 'durgan', ekranX: 660, patrzy: -1, anim: 'kleczy' },
                       { postac: 'corvin', ekranX: 780, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Barny', 'Siadajcie przy ogniu. Wszyscy. Nawet królowie muszą czasem odpocząć.', { tytul: ['Miedziany Oręż', 'Wieczorem', 2.4], anim: { barny: 'zmeczony' } }],
              ['Durgan', 'Pamiętam każdą chwilę. Każdy cios, który wam zadałem. Nie mogłem przestać.', { anim: { durgan: 'kleczy' } }],
              ['Nadina', 'To nie byłeś ty, Durganie. To Zulin trzymał młot.', { anim: { nadina: 'mowi' } }],
              ['Corvin', 'Kopuła nad puszczą... Moi magowie nie znaleźli w niej żadnej szczeliny. To nie jest magia, którą znamy w Arcanonie.', { anim: { nadina: 'stoi', corvin: 'mowi' } }],
              ['Harlan', 'Więc znajdziemy kogoś, kto ją zna. Ale nie dziś.', { anim: { corvin: 'stoi', harlan: 'mowi' } }],
              ['Barny', 'Mądrze, książę. Dziś odpoczywamy. Jutro będziemy martwić się kopułą.', { anim: { harlan: 'stoi', barny: 'mowi' } }]
            ] }
        ]
      }
    }
  ]
});
