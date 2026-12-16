// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 2: Terytorium trolli
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • leśne trolle (dane/wrogowie.js): regeneracja tamowana ogniem, łowca z rysiem w krzakach, wojownik z włócznią,
//     szaman z totemem i laleczką voodoo; warianty _n = trolle nasycone arkanami
//   • kulaPrzewodnia: true — Kula przewodnia leci przed bohaterem przez całą misję
//   • bez bossa: na końcu obrona w wiosce (wrogów przybywa coraz więcej), a po czasie obrony zamiast wygranej
//     scena porwania (boss.obrona.porwanie). Linie dialogu porwania mogą mieć efekty:
//       { sieci: true } — z drzew spadają sieci na Nadinę   { odepchnij: true } — Nadina odpycha bohatera
//       { niewidzialnosc: true } — Nadina rzuca niewidzialność na bohatera
//       { wloka: true } — dwa najbliższe trolle wloką Nadinę za ekran   { rozglad: true } — trolle szukają bohatera i odchodzą
// ============================================================

MISJA('krasnoludy-2', {
  nazwa: 'Terytorium trolli',
  ilustracja: 'assets/misje/krasnoludy-2.jpg',
  opis: 'Kula przewodnia leci na północ od Arcanonu, w głąb prastarej puszczy Katuras.\n' +
        'To ziemie leśnych trolli: plemion, które nie znają królów, wierzą w voodoo i polują na każdego, kto przekroczy ich granice.\n' +
        'Nadina chce iść ostrożnie. Harlan chce iść szybko. Kula nie czeka na żadne z nich.',
  cele: ['Idź za Kulą przewodnią na północ od Arcanonu', 'Przebij się przez terytorium leśnych trolli', 'Dowiedz się, co stało się z puszczą', 'Przetrwaj w wiosce plemienia'],

  bohater: 'harlan',
  grywalni: ['harlan'],
  towarzysze: ['nadina'],
  towarzyszPoziomGracza: true,
  poziom: 3,
  poziomStatow: 4,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  mnoznikPD: 1,
  kulaPrzewodnia: true,
  muzyka: 'assets/muzyka/Krasnoludy_2.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: SKRAJ PUSZCZY =====================
    {
      nazwaEtapu: 'Skraj puszczy', podtytulEtapu: 'Terytorium trolli',
      muzyka: 'assets/muzyka/Krasnoludy_2.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/puszcza-katuras.jpg', kolorDrogi: '#4a3e2c', kolorTrawy: '#2f3a22' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/puszcza-katuras.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', x: -200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -80, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 110, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
            dialog: [
              ['Harlan', 'Kula leci na północ. Prosto w ten las.'],
              ['Nadina', 'To nie jest zwykły las. Widzisz kości na gałęziach? I odciski białych dłoni na korze?', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Ktoś tu lubi dekorować.', { anim: { nadina: 'stoi' } }],
              ['Nadina', 'To znaki leśnych trolli. Granica plemienia. Kto ją przekroczy, jest dla nich zwierzyną.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'To niech spróbują na mnie zapolować. Kula nie czeka, ja też nie.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Nadina', 'Harlan. Idziemy powoli i razem. Słyszysz? Razem.', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
              ['Harlan', 'Słyszę, słyszę.', { anim: { harlan: 'zly', nadina: 'stoi' } }]
            ] }
        ]
      },
      dialogStart: [['Nadina', 'Trzymaj się ścieżki i patrz na krzaki. Trolle nie polują same.']],
      fazy: [
        { x: 1400, nazwa: 'Granica plemienia', fale: [['troll_lowca', 'troll_wojownik'], ['troll_wojownik', 'troll_lowca', 'troll_wojownik']],
          dialog: [['Harlan', 'Strzelają zza drzew! I skaczą jak kozy!'],
                   ['Nadina', 'Łowca odskoczy, gdy podejdziesz. Wojownik dźga z daleka, nie stój przed włócznią!']] },
        { x: 2900, nazwa: 'Ścieżka kości', fale: [['troll_lowca', 'troll_lowca'], ['troll_wojownik', 'troll_lowca', 'troll_wojownik']],
          dialog: [['Harlan', 'Przecież go trafiłem! Rana mu się zrosła!'],
                   ['Nadina', 'Trolle same się leczą. Podpal je. Dopóki płoną, rany się nie zamkną.'],
                   ['Harlan', 'No proszę. W końcu ktoś mówi moim językiem.']] },
        { x: 4300, nazwa: 'Gąszcz', fale: [['rys', 'troll_wojownik', 'rys'], ['troll_lowca', 'troll_wojownik', 'troll_lowca', 'troll_wojownik']],
          dialog: [['Nadina', 'Uważaj na krzaki! Coś tam świeci...'],
                   ['Harlan', 'Oczy. Dwie pary oczu. Świetnie.']] }
      ],
      wedrowcy: [[2200, 'troll_lowca']],
      boss: { x: 5600, platformy: [],
              przejscie: { dialog: [['Nadina', 'Kula leci dalej, w głąb puszczy. Robi się ciemno.'],
                                    ['Harlan', 'I zimno. Nie podoba mi się to.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP II: GŁĄB PUSZCZY =====================
    {
      nazwaEtapu: 'Głąb puszczy', podtytulEtapu: 'Terytorium trolli',
      muzyka: 'assets/muzyka/Krasnoludy_2.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/puszcza-gleboka.jpg', kolorDrogi: '#3e3428', kolorTrawy: '#2a2a26' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/puszcza-gleboka.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', x: -200, patrzy: 1, anim: 'wyczuwa' }, { postac: 'harlan', x: -80, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 110, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
            dialog: [
              ['Nadina', 'Czujesz to? Arkana. Wszędzie. W korzeniach, w powietrzu, nawet w mchu.'],
              ['Harlan', 'Te fioletowe kryształy... Takie same były w komnatach Malgoroxa.'],
              ['Nadina', 'Ktoś napoił tę ziemię arkanami. I to niedawno.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Malgorox? To by znaczyło, że kula prowadzi nas dobrze.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Nadina', 'Albo prosto w pułapkę.', { anim: { harlan: 'stoi', nadina: 'mowi' } }]
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Te trolle tutaj... one świecą.']],
      fazy: [
        { x: 1400, nazwa: 'Fioletowe korzenie', fale: [['troll_szaman', 'troll_wojownik'], ['troll_wojownik_n', 'troll_lowca']],
          dialog: [['Nadina', 'Szaman! Rozbij ten totem, zanim wyleczy całe plemię!'],
                   ['Harlan', 'Ten wojownik ma fioletowe oczy! I leczy się dwa razy szybciej!'],
                   ['Nadina', 'Nasycony arkanami. Ktoś zrobił z tych trolli broń.']] },
        { x: 2900, nazwa: 'Kryształy w mchu', fale: [['troll_szaman', 'troll_lowca_n', 'troll_wojownik'], ['troll_wojownik_n', 'troll_wojownik', 'troll_szaman']],
          dialog: [['Harlan', 'Au! Coś mnie kłuje, a nikt mnie nie dotyka!'],
                   ['Nadina', 'Laleczka voodoo! Bij szamana albo go podpal, to przerwie klątwę!']] },
        { x: 4300, nazwa: 'Granica wioski', fale: [['troll_lowca_n', 'troll_lowca', 'troll_szaman'], ['troll_wojownik_n', 'troll_wojownik', 'troll_szaman_n', 'troll_lowca']],
          dialog: [['Harlan', 'Słyszysz? Bębny.'],
                   ['Nadina', 'Wioska. Jesteśmy w samym sercu plemienia. Harlan, to jest ten moment, żeby zawrócić.'],
                   ['Harlan', 'Kula leci dalej. Ja też.']] }
      ],
      wedrowcy: [[2200, 'troll_wojownik_n']],
      boss: { x: 5600, platformy: [],
              przejscie: { dialog: [['Nadina', 'Harlan, stój! Nie wiemy, ilu ich tam jest!'],
                                    ['Harlan', 'Kula jest tuż przed nami! Chodź!']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP III: WIOSKA PLEMIENIA =====================
    {
      nazwaEtapu: 'Wioska plemienia', podtytulEtapu: 'Terytorium trolli',
      muzyka: 'assets/muzyka/Krasnoludy_2.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wioska-trolli.jpg', kolorDrogi: '#4a3e2c', kolorTrawy: '#2f3a22' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/wioska-trolli.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', x: -200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -80, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 110, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
            dialog: [
              ['Harlan', 'Wioska... A w środku ten fioletowy kryształ. Kula ciągnie prosto do niego.'],
              ['Nadina', 'Bębny ucichły. To źle. To bardzo źle.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Może wszyscy śpią.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Nadina', 'Trolle nie śpią, kiedy ktoś obcy chodzi po ich wiosce. One czekają.', { anim: { harlan: 'stoi', nadina: 'mowi' } }]
            ] }
        ]
      },
      dialogStart: [['Nadina', 'Patrz na chaty. Na drzewa. Wszędzie.']],
      fazy: [
        { x: 1300, nazwa: 'Brama wioski', fale: [['troll_wojownik', 'troll_lowca_n'], ['troll_szaman_n', 'troll_wojownik_n']],
          dialog: [['Troll', 'Obcy! Obcy w wiosce! Zabić!'],
                   ['Harlan', 'Oni mówią?!'],
                   ['Nadina', 'Mówią, polują i nie zapominają. Trzymaj się blisko mnie.']] }
      ],
      wedrowcy: [],
      boss: {
        x: 2900, platformy: [],
        obrona: {
          czas: 60, napis: 'Przetrwaj w wiosce',
          tytul: 'Wioska plemienia', podtytul: 'Trolli jest coraz więcej',
          wrogowie: ['troll_wojownik', 'troll_wojownik_n', 'troll_lowca', 'troll_lowca_n', 'troll_szaman', 'rys'],
          limit: 3, limitKoniec: 7, co: 3.4, coKoniec: 1.5, zPrawej: 0.5,
          doswiadczenie: 300,
          dialogi: {
            18: [['Nadina', 'Jest ich coraz więcej! Musimy się wycofać!'], ['Harlan', 'Jeszcze chwila! Kula jest tuż za kryształem!']],
            35: [['Nadina', 'Harlan, posłuchaj mnie choć raz! Wycofujemy się!']],
            50: [['Harlan', 'Za dużo... Ich jest za dużo...']]
          },
          // po czasie obrony: scena porwania (zamiast wygranej)
          porwanie: {
            tytul: 'Otoczeni', podtytul: '',
            wrogowie: ['troll_wojownik', 'troll_wojownik_n', 'troll_lowca_n', 'troll_szaman'],
            dialog: [
              ['Nadina', 'Otoczyli nas. Harlan, wycofujemy się. Teraz!'],
              ['Harlan', 'Nie! Kula leci do kryształu, jeszcze tylko kilka kroków!'],
              ['Troll', 'Sieci! Łapać ich!', { sieci: true, odepchnij: true, wstrzas: 6 }],
              ['Nadina', 'Harlan... uciekaj...'],
              ['Nadina', 'Niech cię... nie widzą...', { niewidzialnosc: true }],
              ['Harlan', 'Nadina! Co ty zrobiłaś?! Ja... nie widzę własnych rąk!'],
              ['Troll', 'Mamy czarownicę! Do szamanów z nią!', { wloka: true }],
              ['Harlan', 'Puśćcie ją! NADINA!'],
              ['Troll', 'Gdzie drugi? Był tu! Szukać!', { rozglad: true }],
              ['Harlan', 'Nie widzą mnie... Jej zaklęcie działa.'],
              ['Harlan', 'To moja wina. Gdybym jej posłuchał...'],
              ['Harlan', 'Kula. Ty wiesz, gdzie ją zabrali, prawda? Prowadź. Tym razem będę ostrożny.']
            ]
          }
        },
        dialogStart: [['Nadina', 'Wychodzą ze wszystkich chat! Plecami do siebie, Harlan!'],
                      ['Harlan', 'Niech idą. Spalę ich wszystkich!']]
      },
      scenaKoniec: {}
    }
  ]
});
