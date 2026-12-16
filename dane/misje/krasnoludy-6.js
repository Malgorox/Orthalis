// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 6: Puszcza Katurska
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Etapy I–II: skradanka bez walki (opis pól w PORADNIKU, sekcja 42). Etap III: obrona barykady i lawina (sekcja 43).
//  Rozdziały 6 i 7 połączone w jedną misję (decyzja autora 14.12.2026).
//  Wybór bohatera przed misją: Harlan albo Nadina (prowadzi w puszczy i broni tylnego wyjścia), drugi idzie za nim w puszczy.
//  Skradanka:
//   • cicho: true — Harlan i Nadina są niewidzialni, działa tylko Shift (płomienny skok bez śladu ognia), złapanie = porażka
//   • straznicy: Hataxi, którzy tylko pilnują — wartownik z latarnią (stożek światła), szaman (oko duchów), duch-strażnik
//   • platformy6: półki w etapie (x od początku mapy)
//   • towarzyszkaCicho: 'inny' — drugi bohater idzie za tym, kim grasz, też niewidzialny
// ============================================================

MISJA('krasnoludy-6', {
  nazwa: 'Puszcza Katurska',
  ilustracja: 'assets/misje/krasnoludy-6.jpg',
  opis: 'Na wschód od Miedzianego Oręża leży Puszcza Katurska, ziemia Hataxi, największego plemienia trolli.\n' +
        'Z obrzeży puszczy słychać bębny i śpiewy rytuałów. Nikt nie wie, co dzieje się głębiej.\n' +
        'Harlan i Nadina mają to sprawdzić. Po cichu. Tym razem nikt nie może ich złapać.\n' +
        'Wybierz, kto prowadzi: ta postać później sama obroni tylne wyjście Miedzianego Oręża.',
  cele: ['Przejdź przez skraj puszczy niezauważony', 'Dotrzyj w głąb puszczy i zobacz, co robią Hataxi', 'Utrzymaj barykadę przy tylnym wyjściu Miedzianego Oręża'],

  bohater: 'harlan',
  grywalni: ['harlan', 'nadina'],
  bezTowarzysza: true,
  skalujDoBohatera: true,
  pdTez: 'harlan',
  poziom: 11,
  poziomStatow: 12,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  pdZaUkonczenie: 6000,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 2,
  muzyka: 'assets/muzyka/Krasnoludy_6.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: SKRAJ PUSZCZY =====================
    {
      nazwaEtapu: 'Skraj puszczy', podtytulEtapu: 'Puszcza Katurska',
      muzyka: 'assets/muzyka/Krasnoludy_6.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/puszcza-katurska.jpg', kolorDrogi: '#5a5236', kolorTrawy: '#3e4a2c' },
      start: 320, skradanka: null,
      cicho: true, towarzyszkaCicho: 'inny',
      straznicy: [
        { wrog: 'hataxi_wartownik', x: 1100, zakres: 220 },
        { wrog: 'hataxi_wartownik', x: 2000, zakres: 0, patrzy: -1 },
        { wrog: 'hataxi_szaman', x: 2750, zakres: 110 },
        { wrog: 'hataxi_wartownik', x: 3450, zakres: 240 },
        { wrog: 'hataxi_szaman', x: 3900, zakres: 0, promien: 170 }
      ],
      platformy6: [
        { x: 1100, wysokosc: 85, szerokosc: 190 },
        { x: 1700, wysokosc: 85, szerokosc: 250 }, { x: 1960, wysokosc: 85, szerokosc: 220 },
        { x: 2750, wysokosc: 85, szerokosc: 170 },
        { x: 3330, wysokosc: 85, szerokosc: 180 }, { x: 3640, wysokosc: 85, szerokosc: 170 }, { x: 3900, wysokosc: 85, szerokosc: 160 }
      ],
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 190, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 280, patrzy: 1, anim: 'stoi' },
                       { postac: 'wladca_oreza', ekranX: 440, patrzy: -1, anim: 'stoi' }, { postac: 'rada', ekranX: 680, patrzy: -1, anim: 'stoi' },
                       { postac: 'straznik_arcanonu', ekranX: 885, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Posłaniec', 'Z Puszczy Katurskiej, na wschodzie. Na obrzeżach słychać dziwne dźwięki. Bębny, śpiewy, wycie... Rytuały, dzień i noc.', { anim: { straznik_arcanonu: 'mowi' } }],
              ['Posłaniec', 'Mówią, że Hataxi coś tworzą. Największe plemię trolli. Jeśli tyle słychać na skraju, strach pomyśleć, co dzieje się głębiej.', { anim: { straznik_arcanonu: 'stoi' } }],
              ['Harlan', 'Hataxi? Kolejne trolle?', { anim: { harlan: 'mowi' } }],
              ['Durgan', 'Trzy plemiona, chłopcze. Na\'kari w lasach na północy, Derakti w lodzie i Hataxi w puszczy. Szarzy jak popiół i jako jedyni znają voodoo.', { anim: { harlan: 'stoi', wladca_oreza: 'mowi' } }],
              ['Durgan', 'Ostatnio takie bębny słyszeliśmy, gdy trolle co roku szły na Miedziany Oręż walczyć o ziemię. Nie podoba mi się to.', { anim: { wladca_oreza: 'wskazuje' } }],
              ['Aldric', 'Rada rusza śladem Malgoroxa. Musimy go znaleźć, zanim zdobędzie to, czego szuka.', { anim: { wladca_oreza: 'stoi' } }],
              ['Seraphine', 'Puszczę zostawiamy wam. Zbadajcie, co robią Hataxi. Tylko zbadajcie. Żadnej walki.'],
              ['Nadina', 'Raz już daliśmy się złapać trollom. Nie dam rady przeżyć tego drugi raz.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Tym razem będziemy ostrożni. Obiecuję.', { anim: { nadina: 'stoi', harlan: 'mowi' } }]
            ] },
          { tlo: 'assets/tla/puszcza-katurska.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 300, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 400, patrzy: 1, anim: 'stoi' }],
            dialog: [
              ['Harlan', 'Totemy z twarzami, czaszki na palach, laleczki na drzewach... Witają gości jak trzeba.', { anim: { harlan: 'mowi' } }],
              ['Nadina', 'Stój. Zanim wejdziemy dalej, zrobię to, co ostatnio. Tylko tym razem na nas oboje.', { anim: { harlan: 'stoi', nadina: 'czar' }, blysk: '170,220,255' }],
              ['Nadina', 'Niewidzialność. Nie zobaczą nas, ale usłyszą każdy czar. Żadnego ognia, Harlan. Możesz tylko skakać i przenosić się płomiennym skokiem.', { anim: { nadina: 'mowi' } }],
              ['Nadina', 'Światło z ich latarni i oko szamana przebijają zaklęcie. Wejdziesz w nie, a nas złapią.'],
              ['Harlan', 'Czyli trzymamy się cienia, półek i ich pleców.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['@gracz', 'Prowadzę. Trzymaj się blisko.']
            ] }
        ]
      },
      dialogStart: [['Nadina', 'Latarnia świeci tylko przed nim. Idź za jego plecami albo przejdź górą, po półce.']],
      fazy: [],
      wedrowcy: [],
      boss: { x: 4400, platformy: [],
              przejscie: { dialog: [['Harlan', 'Przeszliśmy skraj. Dalej jest ciemniej i bębny są głośniejsze.'],
                                    ['Nadina', 'I czuję duchy. Dużo duchów. Uważaj na to, co lata między drzewami.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP II: GŁĘBINY PUSZCZY =====================
    {
      nazwaEtapu: 'Głębiny puszczy', podtytulEtapu: 'Puszcza Katurska',
      muzyka: 'assets/muzyka/Krasnoludy_6.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/puszcza-glebiny.jpg', kolorDrogi: '#4a4630', kolorTrawy: '#2e3a26' },
      start: 320, skradanka: null,
      scenaStart: null,   // bez tego etap wziąłby scenę z etapu I (pola etapów się dziedziczą)
      cicho: true, towarzyszkaCicho: 'inny',
      straznicy: [
        { wrog: 'hataxi_duch', x: 1000, zakres: 300 },
        { wrog: 'hataxi_wartownik', x: 1750, zakres: 200 }, { wrog: 'hataxi_duch', x: 1850, zakres: 220, szybkosc: 60 },
        { wrog: 'hataxi_szaman', x: 2550, zakres: 0, promien: 200 }, { wrog: 'hataxi_duch', x: 2550, zakres: 200, szybkosc: 55 },
        { wrog: 'hataxi_wartownik', x: 3250, zakres: 0, patrzy: -1 }, { wrog: 'hataxi_wartownik', x: 3560, zakres: 0, patrzy: 1 },
        { wrog: 'hataxi_szaman', x: 4150, zakres: 150, promien: 180 }, { wrog: 'hataxi_duch', x: 4300, zakres: 160 }
      ],
      platformy6: [
        { x: 1750, wysokosc: 85, szerokosc: 200 },
        { x: 2440, wysokosc: 85, szerokosc: 170 }, { x: 2660, wysokosc: 85, szerokosc: 170 },
        { x: 3400, wysokosc: 85, szerokosc: 320 },
        { x: 4150, wysokosc: 85, szerokosc: 170 }
      ],
      dialogStart: [['Nadina', 'Duch lata na wysokości półek i widzi wszystko wokół siebie. Gdy jest blisko, zostań na ziemi.']],
      fazy: [],
      wedrowcy: [],
      boss: { x: 4800, platformy: [],
              przejscie: { dialog: [['Harlan', 'Słyszysz? Bębny są tuż za drzewami.'], ['Nadina', 'Na brzuch. Patrz i nic nie mów.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP III: TRZY PLEMIONA (rytuał, Zulin, Miedziany Oręż, barykada) =====================
    {
      nazwaEtapu: 'Tylne wyjście', podtytulEtapu: 'Trzy plemiona',
      muzyka: 'assets/muzyka/Krasnoludy_6_2.mp3', muzykaBoss: 'assets/muzyka/Krasnoludy_6_2.mp3',
      tlo: { obraz: 'assets/tla/tylne-wyjscie.jpg', kolorDrogi: '#c8d0d8', kolorTrawy: '#9aa6b2' },
      start: 320, skradanka: null,
      cicho: null, towarzyszkaCicho: null, straznicy: null, platformy6: null,   // koniec skradanki
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/puszcza-glebiny.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 70, patrzy: 1, anim: 'kleczy' }, { postac: 'harlan', ekranX: 150, patrzy: 1, anim: 'kleczy' },
                       { postac: 'hataxi_wartownik', ekranX: 330, patrzy: 1, anim: 'stoi' },
                       { postac: 'hataxi_szaman', ekranX: 470, patrzy: 1, anim: 'oko' },
                       { postac: 'hataxi_duch', ekranX: 560, ekranY: 330, patrzy: -1, anim: 'duch', bezCienia: true },
                       { postac: 'hataxi_szaman', ekranX: 650, patrzy: -1, anim: 'czar' },
                       { postac: 'hataxi_duch', ekranX: 740, ekranY: 300, patrzy: 1, anim: 'duch', bezCienia: true },
                       { postac: 'hataxi_szaman', ekranX: 820, patrzy: -1, anim: 'oko' },
                       { postac: 'hataxi_wartownik', ekranX: 910, patrzy: -1, anim: 'rozglada' }],
            dialog: [
              ['Harlan', 'Na brody przodków... Ilu ich tu jest?', { anim: { harlan: 'kleczy' } }],
              ['Nadina', 'Szamani. Dziesiątki szamanów. I wszyscy otworzyli oko duchów naraz.'],
              ['Harlan', 'Te duchy... One nie latają same. Oni je wołają. Jednego po drugim.'],
              ['Nadina', 'Durgan mówił, że Hataxi jako jedyni znają voodoo. Szamani, którzy dręczyli mnie w kręgu... Makako... Oni wszyscy musieli przyjść stąd.'],
              ['Harlan', 'Czyli Hataxi od dawna byli w lasach Na\'kari. I nikt o tym nie wiedział.'],
              ['Nadina', 'Nie wiemy, co tworzą. Ale wiem jedno: to nie jest zwykły rytuał do przodków. Nigdy nie czułam tylu duchów w jednym miejscu.'],
              ['Harlan', 'Musimy stąd wyjść, zanim ktoś spojrzy w naszą stronę. Rada i Durgan muszą to usłyszeć.'],
              ['Nadina', 'Powoli. Krok za krokiem. I ani iskry, Harlan.']
            ] },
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
    }
  ]
});
