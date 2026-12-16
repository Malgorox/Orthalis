// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 5: Ukryta rzeczywistość
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • Zniewoleni — trolle na arkanicznych niciach Malgoroxa (gdy padną, nici pękają i są wolni)
//   • plansza Mapy Mocy w scenie: { etykiety: [...] } i { pokaz: [...] } w liniach dialogu (opis w PORADNIKU, sekcja 41)
//   • boss Malgorox (dane/bossowie.js): tarcza odsyłająca pociski, szachownica run, laska pięciu żywiołów
//     (kolor kryształu = zapowiedź), marionetki; przy 15% zdrowia walkę przerywa Rada
// ============================================================

// Nazwy na planszy Mapy Mocy (x, y = środek wstążki; kx, ky, r = krąg, który się podświetla — wszystko w częściach obrazka)
const MAPA_MOCY = [
  { id: 'orthalis', tekst: '', kx: 0.5, ky: 0.496, r: 0.05 },
  { id: 'ziemia', tekst: 'Ziemia', x: 0.565, y: 0.336, kx: 0.5, ky: 0.3413, r: 0.026, mala: true },
  { id: 'wiatr', tekst: 'Wiatr', x: 0.4, y: 0.565, kx: 0.4003, ky: 0.496, r: 0.026, mala: true },
  { id: 'ogien', tekst: 'Ogień', x: 0.598, y: 0.565, kx: 0.5952, ky: 0.5026, r: 0.026, mala: true },
  { id: 'woda', tekst: 'Woda', x: 0.565, y: 0.648, kx: 0.5, ky: 0.6481, r: 0.026, mala: true },
  { id: 'swiatlosc', tekst: 'Światłość', x: 0.5, y: 0.2685, kx: 0.5, ky: 0.1257, r: 0.0707 },
  { id: 'natura', tekst: 'Natura', x: 0.2046, y: 0.4339, kx: 0.2046, ky: 0.2712, r: 0.0908 },
  { id: 'spaczenie', tekst: 'Spaczenie', x: 0.7961, y: 0.4312, kx: 0.7961, ky: 0.2712, r: 0.0908 },
  { id: 'arkana', tekst: 'Arkana', x: 0.2046, y: 0.8796, kx: 0.2046, ky: 0.7209, r: 0.0908 },
  { id: 'ciemnosc', tekst: 'Ciemność', x: 0.5, y: 0.9616, kx: 0.5, ky: 0.8333, r: 0.0707 },
  { id: 'smierc', tekst: 'Śmierć', x: 0.7961, y: 0.8757, kx: 0.7961, ky: 0.7209, r: 0.0908 }
];

MISJA('krasnoludy-5', {
  nazwa: 'Ukryta rzeczywistość',
  ilustracja: 'assets/misje/krasnoludy-5.jpg',
  opis: 'Harlan przeszedł przez portal Malgoroxa. Po drugiej stronie nie ma nieba ani ziemi, tylko kawałki światów wiszące w pustce.\n' +
        'Wszędzie ciągną się fioletowe nici. Na końcu niektórych coś wisi i się rusza.\n' +
        'Malgorox czeka. Chce, żeby młody książę poznał prawdę.',
  cele: ['Przejdź przez wymiar Malgoroxa', 'Wysłuchaj Malgoroxa', 'Przetrwaj walkę z Malgoroxem'],

  bohater: 'harlan',
  grywalni: ['harlan'],
  poziom: 9,
  poziomStatow: 10,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 3900,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 3,
  muzyka: 'assets/muzyka/Krasnoludy_5.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',

  etapy: [
    // ===================== ETAP I: ZA PORTALEM =====================
    {
      nazwaEtapu: 'Za portalem', podtytulEtapu: 'Ukryta rzeczywistość',
      muzyka: 'assets/muzyka/Krasnoludy_5.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/ukryta-rzeczywistosc.jpg', kolorDrogi: '#4a4258', kolorTrawy: '#2e2838' },
      start: 320, skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/ukryta-rzeczywistosc.jpg', bezBohatera: true, portal: { ekranX: 250, kolor: 'arkana', otwarty: true },
            postacie: [{ postac: 'harlan', ekranX: 360, patrzy: 1, anim: 'stoi' }],
            dialog: [
              ['Harlan', 'Gdzie ja jestem? Kawałek krasnoludzkiej hali, las, lodowa góra... Wszystko wisi w pustce.'],
              ['Harlan', 'I te nici. Na końcu niektórych coś wisi... i się rusza.'],
              ['Malgorox', 'Witaj w moim domu, młody książę. Idź śmiało. Moje marionetki cię odprowadzą.'],
              ['Harlan', 'Słyszę cię, magu! Pokaż się!', { anim: { harlan: 'zly' } }]
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Portal za mną się zamknął. Nie ma odwrotu.']],
      fazy: [
        { x: 1400, nazwa: 'Wiszące światy', fale: [['zniewolony', 'zniewolony'], ['zniewolony', 'zniewolony', 'zniewolony']],
          dialog: [['Harlan', 'To trolle! Wiszą na niciach jak lalki w teatrze.'],
                   ['Harlan', 'Kiedy padają, nici pękają. Może to jedyny sposób, żeby ich uwolnić.']] }
      ],
      wedrowcy: [[2300, 'zniewolony']],
      boss: { x: 3200, platformy: [],
              przejscie: { dialog: [['Harlan', 'Wielki krąg run. Tam na mnie czeka.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP II: MAPA MOCY I WALKA =====================
    {
      nazwaEtapu: 'Mapa Mocy', podtytulEtapu: 'Ukryta rzeczywistość',
      muzyka: 'assets/muzyka/Krasnoludy_5.mp3', muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',
      tlo: { obraz: 'assets/tla/ukryta-rzeczywistosc.jpg', kolorDrogi: '#4a4258', kolorTrawy: '#2e2838' },
      start: 320, skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/ukryta-rzeczywistosc.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', ekranX: 320, patrzy: 1, anim: 'stoi' }, { postac: 'mag', ekranX: 615, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Malgorox', 'Jesteś. Kula przyprowadziła cię wiernie jak pies.', { anim: { mag: 'smiech' } }],
              ['Harlan', 'Malgorox. Dra\'kiks mówił prawdę. To ty stoisz za trollami, za Volatoxem, za wszystkim.', { anim: { harlan: 'zly', mag: 'stoi' } }],
              ['Malgorox', 'Dra\'kiks to stary troll, który boi się zmian. Ty jesteś inny. Masz w sobie ogień i głód. Rada nigdy cię nie doceni.', { anim: { harlan: 'stoi' } }],
              ['Malgorox', 'Dołącz do mnie, a dam ci więcej mocy, niż Arcanon ma w swoich księgach.', { anim: { mag: 'laska' } }],
              ['Harlan', 'Mocy? Takiej, jaką dałeś trollom na swoich niciach?', { anim: { harlan: 'mowi', mag: 'stoi' } }],
              ['Malgorox', 'Popatrz, chłopcze. Pokażę ci, jak naprawdę wygląda świat.', { anim: { harlan: 'stoi', mag: 'czar' }, blysk: '200,140,255' }]
            ] },
          { tlo: 'assets/ekrany/mapa-mocy.jpg', bezBohatera: true, plansza: true,
            dialog: [
              ['Malgorox', 'Oto Orthalis. Mały świat w samym środku wszystkiego.', { etykiety: MAPA_MOCY, pokaz: ['orthalis'] }],
              ['Malgorox', 'Wokół niej Zasłona i cztery żywioły. Aranshe, Naquil, Ajris i Wazzum. Wyrywaliśmy ich dzieci przez Zasłonę, a oni nawet nie widzieli, kto to robi.', { pokaz: ['ziemia', 'woda', 'ogien', 'wiatr'] }],
              ['Malgorox', 'Dalej są Moce. Natura i jej bogowie. Jeden z nich, wilk Wortes, do dziś przeklina ludzi za dawny grzech.', { pokaz: ['natura'] }],
              ['Malgorox', 'Arkana. Czysta magia, bez żadnego boga nad sobą. Moja.', { pokaz: ['arkana'] }],
              ['Malgorox', 'Światłość. Ciemność. Śmierć. I Spaczenie, magia, której zakazano. Myślisz, że wasze rasy ich nie znają?', { pokaz: ['swiatlosc', 'ciemnosc', 'smierc', 'spaczenie'] }],
              ['Malgorox', 'Kapłani modlą się do słońca, inni do księżyca, a szamani trolli szepczą do zmarłych. Wszyscy czerpią z Mocy, choć żaden nie wie z której.'],
              ['Malgorox', 'Trzy osie, sześć Mocy, cztery żywioły. Każda Moc ma swoich bogów i każdy bóg chce, żeby oddawano mu cześć.', { pokaz: 'wszystkie' }],
              ['Harlan', 'Po co mi to pokazujesz?'],
              ['Malgorox', 'Bo każdą z nich można zdobyć. Ta laska daje mi moc żywiołów i arkanów bez końca. Pozostałe Moce to kwestia czasu i artefaktów, które je otwierają.', { pokaz: ['ziemia', 'woda', 'ogien', 'wiatr', 'arkana'] }],
              ['Malgorox', 'Rasy, rebelianci, wyrzutki... Daj im odrobinę mocy, a zatańczą, jak im zagrasz. Marionetki. Królestwa upadną same.', { pokaz: ['orthalis'] }],
              ['Malgorox', 'A gdy to wszystko się skończy, zostanie tylko jeden bóg, któremu będą oddawać cześć. Ja.', { pokaz: 'wszystkie' }]
            ] },
          { tlo: 'assets/tla/ukryta-rzeczywistosc.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', ekranX: 320, patrzy: 1, anim: 'stoi' }, { postac: 'mag', ekranX: 615, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Harlan', 'Jesteś szaleńcem.', { anim: { harlan: 'zly' } }],
              ['Harlan', 'Nie będę twoją marionetką. Ani ja, ani nikt z Nerudii.'],
              ['Malgorox', 'Szkoda. Ale skoro tak... pobawmy się chwilę, młody czarodzieju.', { anim: { mag: 'smiech' } }]
            ] }
        ]
      },
      dialogStart: [],
      fazy: [],
      wedrowcy: [],
      boss: { id: 'malgorox', x: 860,
              platformy: [{ x: -300, wysokosc: 85, szerokosc: 130, wyglad: 'arkana' }, { x: 300, wysokosc: 85, szerokosc: 130, wyglad: 'arkana' }],
              dialogStart: [['Malgorox', 'Pokaż mi swój ogień, książę. Tylko się nie poparz.'],
                            ['Harlan', 'Ta tarcza łapie moje kule... Kiedy się podniesie, muszę przestać strzelać.']],
              dialogFazy: { 2: [['Malgorox', 'Dość rozgrzewki. Zobaczmy, co powiesz na to.'], ['Harlan', 'Kryształ w lasce zmienia kolor. Każdy kolor to inny żywioł!']],
                            3: [['Malgorox', 'Tańczcie, moje marionetki!'], ['Harlan', 'Wisi w powietrzu, poza zasięgiem. Najpierw muszę uwolnić te trolle!']] } },
      scenaKoniec: {
        bezPlatform: true,
        portal: { x: -380, kolor: 'arkana' },
        postacie: [{ postac: 'rada', stoi: true, x: -250, patrzy: 1, anim: 'stoi', ukryty: true }],
        dialog: [
          ['Malgorox', 'Nieźle, chłopcze. Naprawdę nieźle. Ale zabawa się skończyła.', { anim: { mag: 'laska' } }],
          ['Malgorox', 'Teraz pokażę ci, co znaczy prawdziwa moc...', { anim: { mag: 'czar' }, wstrzas: 6 }],
          ['Aldric', 'Malgoroxie! Odsuń się od chłopca!', { portal: true, anim: { rada: 'stoi', mag: 'tarcza' }, blysk: '255,230,190', wstrzas: 8 }],
          ['Harlan', 'Rada?!'],
          ['Malgorox', 'Aldric, Seraphine, Vael, Brom. Czwórka. Wyczuliście mój portal? Zawsze mieliście czułe nosy.', { anim: { mag: 'smiech' } }],
          ['Seraphine', 'Jest nas czworo, a ty jesteś sam, Malgoroxie. Poddaj się.'],
          ['Malgorox', 'Sam? Dziś tak. Wzmocnijcie się, póki możecie. Ja już wiem, skąd wziąć więcej mocy.', { anim: { mag: 'stoi' } }],
          ['Malgorox', 'Do zobaczenia, młody książę. Jeszcze zatańczysz.', { anim: { mag: 'teleport' } }],
          ['Brom', 'Uciekł. Znowu.', { rozplyw: ['mag'] }],
          ['Vael', 'Chodź, książę. Bez niego ten wymiar długo nie przetrwa.'],
          ['Harlan', 'Muszę wrócić do Nadiny. Ona musi to usłyszeć. Wy też.']
        ],
        sceny: [
          { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 190, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 280, patrzy: 1, anim: 'stoi' },
                       { postac: 'wladca_oreza', ekranX: 440, patrzy: -1, anim: 'stoi' }, { postac: 'rada', ekranX: 680, patrzy: -1, anim: 'stoi' },
                       { postac: 'straznik_arcanonu', ekranX: 885, patrzy: -1, anim: 'stoi', ukryty: true }],
            dialog: [
              ['Nadina', 'Harlan! Żyjesz... I przyprowadziłeś Radę?', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'To Rada przyszła po mnie. Malgorox wciągnął mnie do swojego wymiaru.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Harlan', 'Pokazał mi wszystkie Moce. Żywioły, Naturę, Arkana, Światłość, Ciemność, Śmierć i Spaczenie. Ma laskę, która daje mu bez końca moc żywiołów i arkanów.'],
              ['Harlan', 'Chce zdobyć resztę. Zniewala rasy, daje im moc i robi z nich marionetki. Na końcu ma zostać jedynym bogiem.', { anim: { harlan: 'stoi' } }],
              ['Durgan', 'Na brody przodków... I to wszystko działo się tuż za moimi górami.', { anim: { wladca_oreza: 'mowi' } }],
              ['Nadina', 'Jedynym bogiem? To już nie jest plan maga. To plan szaleńca.', { anim: { wladca_oreza: 'stoi', nadina: 'mowi' } }],
              ['Aldric', 'Szaleńca, który był jednym z nas. Dlatego to my musimy go powstrzymać.', { anim: { nadina: 'stoi' } }],
              ['Seraphine', 'Zrobiliście więcej, niż ktokolwiek mógł od was wymagać. Puszcza trolli, krąg szamanów, Lodowy Szczyt, a teraz jego własny wymiar.'],
              ['Aldric', 'Od teraz Rada zajmie się Malgoroxem. Wy odpocznijcie.'],
              ['Harlan', 'Odpocząć? Po tym wszystkim, co widziałem?', { anim: { harlan: 'zly' } }],
              ['Nadina', 'Harlan...', { anim: { harlan: 'stoi' } }],
              ['Posłaniec', 'Wybaczcie, że przerywam! Mam złe wieści...', { anim: { straznik_arcanonu: 'mowi' }, wstrzas: 3 }]
            ] }
        ]
      }
    }
  ]
});
