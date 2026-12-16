// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 9: Armia Arcanonu
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Etap I: wytrzymać w wyrwie muru (boss.mur z sojusznikami, koniec: 'armia' — magowie wybijają wrogów).
//  Etap II: Mo'zuka, Głos Zulina, osłania odwrót trolli i zalewa pole umarłymi (PORADNIK, sekcja 46).
// ============================================================

MISJA('krasnoludy-9', {
  nazwa: 'Armia Arcanonu',
  ilustracja: 'assets/misje/krasnoludy-9.jpg',
  opis: 'Mur Barny\'ego leży w gruzach, a trzy plemiona otaczają ostatnich obrońców Miedzianego Oręża.\n' +
        'Harlan, Nadina i Durgan stają ramię w ramię w wyrwie. Muszą wytrzymać, aż przyjdzie armia Arcanonu.',
  cele: ['Wytrzymaj w wyrwie muru, aż nadejdzie armia Arcanonu', 'Pokonaj szamana, który osłania odwrót trolli'],

  bohater: 'harlan',
  towarzysze: ['nadina'],
  towarzyszPoziomGracza: true,
  poziom: 16,
  poziomStatow: 15,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 1050,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 1.5,
  polegliWstaja: true,
  muzyka: 'assets/muzyka/Krasnoludy_9.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: WYRWA =====================
    {
      nazwaEtapu: 'Wyrwa w murze', podtytulEtapu: 'Wytrzymaj, aż przyjdzie Arcanon',
      tlo: { obraz: 'assets/tla/mur-srodek.jpg', kolorDrogi: '#9aa2aa', kolorTrawy: '#7d868e' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/mur-srodek.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 180, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 280, patrzy: 1, anim: 'stoi' },
                       { postac: 'wladca_oreza', ekranX: 420, patrzy: 1, anim: 'stoi' }, { postac: 'barny', ekranX: 90, patrzy: 1, anim: 'zmeczony' }],
            dialog: [
              ['Durgan', 'Są wszędzie. Z przodu, z boków, nawet na gruzach muru. Pierwszy raz widzę tylu trolli naraz.', { anim: { wladca_oreza: 'mowi' } }],
              ['Nadina', 'A Corvina wciąż nie ma.', { anim: { wladca_oreza: 'stoi', nadina: 'mowi' } }],
              ['Harlan', 'To wytrzymamy, aż przyjdzie. Nie mamy innego wyjścia.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Barny', 'Nie mam już siły na drugi mur, dzieci... Walczcie. Ja będę patrzył.', { anim: { harlan: 'stoi', barny: 'zmeczony' } }],
              ['Durgan', 'Kto może utrzymać topór, do mnie! Książę, czarodziejko, stańcie przy mnie. Dziś walczymy razem!', { anim: { wladca_oreza: 'wskazuje' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: {
        x: 900, platformy: [],
        mur: {
          czas: 150, koniec: 'armia', barny: null, obieStrony: true,
          tytul: 'Wyrwa w murze', podtytul: 'Wytrzymaj, aż przyjdzie armia Arcanonu', pasek: 'Armia Arcanonu nadciąga',
          wrogowie: ['troll_wojownik', 'troll_lowca', 'troll_szaman', 'lodowy_berserker', 'miotacz_lodu', 'hataxi_wskrzesiciel', 'zywy_trup', 'trup_krasnoluda', 'sniezny_nurek'],
          wrogowieBrama: ['troll_wojownik', 'lodowy_berserker', 'hataxi_wskrzesiciel', 'zywy_trup', 'trup_krasnoluda', 'zywy_trup', 'troll_lowca'],
          co: 2.4, coKoniec: 1.1, limit: 6, limitKoniec: 11,
          obroncy: { postac: 'obronca', ile: 4, zdrowie: 150, obrazenia: 12, odnowienie: 1.2, posilki: [{ t: 70, ile: 2 }] },
          sojusznicy: [{ postac: 'durgan', imie: 'Durgan', zdrowie: 520, obrazenia: 24, odnowienie: 1.1, x: 0.42 }],
          brama: { t: 105, tTrudny: 80, wrogowie: ['lodowy_berserker', 'troll_wojownik', 'hataxi_wskrzesiciel', 'zywy_trup', 'zywy_trup', 'trup_krasnoluda'],
                   dialog: [['Durgan', 'Otaczają nas! Plecami do siebie!'], ['Nadina', 'Harlan, jest ich za dużo!'], ['Harlan', 'Jeszcze chwila! Corvin obiecał!']] },
          doswiadczenie: 600,
          dialog: [['Harlan', 'Idą! Nadina, pilnuj szamanów. Durgan, środek jest twój!']],
          dialogi: {
            20: [['Durgan', 'Za Miedziany Oręż! Za każdego, kto padł pod tym murem!']],
            55: [['Nadina', 'Wskrzesiciele znowu podnoszą poległych. Pal ciała, Harlan!']],
            85: [['Harlan', 'Corvin, gdzie jesteś?!']],
            135: [['Nadina', 'Nie dam rady dłużej... Harlan!'], ['Harlan', 'Trzymaj się! Słyszysz? Coś się dzieje na grzbiecie!']]
          },
          armia: { ile: 7 }, murTytul: 'Armia Arcanonu!',
          murDialog: [['Corvin', 'Armio Arcanonu! Ognia!'], ['Durgan', 'Na brodę Matki Ziemi... Przyszli!']]
        }
      }
    },
    // ===================== ETAP II: GŁOS ZULINA =====================
    {
      nazwaEtapu: 'Głos Zulina', podtytulEtapu: 'Odwrót trzech plemion',
      tlo: { obraz: 'assets/tla/przedpole-oreza.jpg', kolorDrogi: '#c8d0d8', kolorTrawy: '#9aa6b2' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/przedpole-oreza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 150, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 240, patrzy: 1, anim: 'stoi' },
                       { postac: 'wladca_oreza', ekranX: 330, patrzy: 1, anim: 'stoi' }, { postac: 'corvin', ekranX: 440, patrzy: 1, anim: 'stoi' },
                       { postac: 'zulin', ekranX: 680, ekranY: 440, patrzy: -1, anim: 'stoi', ukryty: true, bezCienia: true },
                       { postac: 'arcyszaman', ekranX: 840, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Corvin', 'Wybaczcie spóźnienie. Góry są wyższe, niż wyglądają na mapach Arcanonu.', { anim: { corvin: 'mowi' } }],
              ['Harlan', 'Jeszcze chwila i nie byłoby kogo ratować.', { anim: { corvin: 'stoi', harlan: 'mowi' } }],
              ['Zulin', 'Magowie... Arcanon przyszedł bronić krasnoludów.', { anim: { harlan: 'stoi', zulin: 'stoi' }, blysk: '120,255,160', wstrzas: 5 }],
              ['Zulin', 'Dziś wygraliście bitwę. Nie wojnę. Plemiona! Wracamy do Puszczy Katurskiej!', { anim: { zulin: 'mowi' } }],
              ['Zulin', "Mo'zuka, mój głosie. Zatrzymaj ich, zanim dotrzemy do drzew.", { anim: { zulin: 'stoi' } }],
              ["Mo'zuka", 'Umarli zatrzymają ich za mnie, Zulinie. Idź.', { anim: { arcyszaman: 'czar' }, wstrzas: 4 }],
              ['Nadina', 'Zulin znowu znika. Iluzja, jak przy murze.', { anim: { arcyszaman: 'stoi', nadina: 'mowi' }, rozplyw: ['zulin'] }],
              ['Corvin', 'Moi magowie ścigają resztę trolli. Ten szaman jest wasz. Nie dajcie mu podnieść całego pola.', { anim: { nadina: 'stoi', corvin: 'wskazuje' } }],
              ['Harlan', 'Z przyjemnością.', { anim: { corvin: 'stoi', harlan: 'mowi' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: {
        id: 'mozuka', x: 900, platformy: [],
        dialogStart: [["Mo'zuka", 'Każdy, kto dziś padł pod tym murem, należy do Zulina. Wstańcie!']],
        dialogFazy: { 2: [['Nadina', 'Podnosi wszystkich naraz! Harlan, pal go, zanim zaleje nas umarłymi!']] }
      },
      scenaKoniec: {
        dialog: [
          ["Mo'zuka", 'Zulin... i tak... wygra...'],
          ['Harlan', 'Może. Ale nie dziś.'],
          ['Corvin', 'Trolle uciekają do Puszczy Katurskiej. Moi magowie odprowadzą je do samej granicy drzew.'],
          ['Durgan', 'Miedziany Oręż przetrwał. Dzięki wam wszystkim. I dzięki Arcanonowi.'],
          ['Nadina', 'Zulin nie przegrał. Zabrał swoich zmarłych i wrócił do puszczy. Tam jest jego moc.'],
          ['Harlan', 'To pójdziemy za nim. Tym razem nie po to, żeby się chować.']
        ]
      }
    }
  ]
});
