// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 11: Tron Valdoru
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • etap z polem bohater / towarzysz — w tym etapie gra konkretny bohater (np. tylko Redan, bez towarzysza)
//   • bohaterBossa — kim gra się na początku walki z bossem (po śmierci walka wraca do początku fazy,
//     w której zmienił się bohater)
//   • boss Korag (dane/bossowie.js): faza z polem bohater = w trakcie walki bohater się zmienia (scena dialogZmiany)
//   • linia dialogu { bossZnika: true } — boss znika w portalu; w scenach portal: { x, kolor: 'arkana', otwarty: true }
//   • wrogowie: Czarny Gwardzista (tarcza, mur tarcz), Łowca magów (piętno)
// ============================================================

MISJA('ludzie-11', {
  nazwa: 'Tron Valdoru',
  ilustracja: 'assets/misje/ludzie-11.jpg',
  opis: 'Brama zamku Valdoru padła o świcie. Armie trzech koron trzymają miasto, ale Korag i jego elita wciąż siedzą za murami twierdzy.\n' +
        'Redan, Matrox i Nadina wchodzą do zamku razem. Na dziedzińcu czekają Czarni Gwardziści i Łowcy magów, a w sali tronowej sam Korag.\n' +
        'To będzie najdłuższa walka w ich życiu i każdy z nich stanie do niej po kolei.',
  cele: ['Przebij się przez dziedziniec i krużganki', 'Pokonaj gwardię przyboczną', 'Stańcie do walki z Koragiem w sali tronowej', 'Dogoń Koraga w najwyższej sali'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox', 'nadina'],
  towarzysze: ['redan', 'matrox', 'nadina'],
  poziom: 17,
  mnoznikPD: 1.9,
  muzyka: 'assets/muzyka/Ludzie_11.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: DZIEDZINIEC =====================
    {
      nazwaEtapu: 'Dziedziniec', podtytulEtapu: 'Tron Valdoru', bohaterBossa: null,
      muzyka: 'assets/muzyka/Ludzie_11.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/zamek-dziedziniec.jpg', kolorDrogi: '#3e3832', kolorTrawy: '#2a2622' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/zamek-dziedziniec.jpg', bezBohatera: true,
            postacie: [{ postac: 'redan_klatki', x: 40, patrzy: 1 }, { postac: 'matrox', x: -70, patrzy: 1 }, { postac: 'nadina', x: -170, patrzy: 1, anim: 'stoi' }],
            dialog: [
              ['Redan', 'Dziedziniec zamku Valdoru. Służyłem tu trzy lata, a teraz ledwo go poznaję.'],
              ['Matrox', 'Czarne sztandary, runy na murach... Korag urządził się jak u siebie.'],
              ['Nadina', 'Czuję żywiołaki. Wysoko, w wieży. Są skute i bardzo się boją.', { anim: { nadina: 'wyczuwa' } }],
              ['Redan', 'Królowie trzymają bramę i miasto. Zamek zdobędziemy sami, we trójkę.', { anim: { nadina: 'stoi' } }],
              ['Matrox', 'Uważajcie na tych w czarnych zbrojach. To gwardia przyboczna Koraga. Tarcze mają wysokie jak drzwi.'],
              ['Nadina', 'A ci w kapturach to Łowcy magów. Polują na takich jak ja.', { anim: { nadina: 'mowi' } }],
              ['Redan', 'Więc trzymajmy się razem. Naprzód.', { anim: { nadina: 'stoi' } }]
            ] }
        ]
      },
      fazy: [
        { x: 1500, nazwa: 'Dziedziniec', fale: [['gwardzista', 'sieciarz'], ['gwardzista', 'lowca'], ['lowca', 'sieciarz', 'pieczetnik']],
          dialog: [['@tow', 'Ta tarcza blokuje wszystko od przodu! Zajdź go od tyłu albo przeskocz.'],
                   ['@gracz', 'Albo ogłuszę go, albo zamrożę. Coś się znajdzie.']] },
        { x: 3300, nazwa: 'Krużganki', fale: [['gwardzista', 'gwardzista'], ['lowca', 'pieczetnik', 'gwardzista'], ['lowca', 'lowca', 'sieciarz']],
          dialog: [['@gracz', 'Dwóch obok siebie! Mur tarcz, nie przebiję się przez nich.'],
                   ['@tow', 'Rozdziel ich. Jednego obejdź od tyłu, drugi zostanie sam.']] },
        { x: 5100, nazwa: 'Brama wieży', fale: [['lowca', 'gwardzista', 'pieczetnik'], ['gwardzista', 'gwardzista', 'lowca'], ['lowca', 'sieciarz', 'gwardzista', 'pieczetnik']],
          dialog: [['@tow', 'Piętno nad tobą! Masz trzy sekundy: uciekaj od Łowcy albo go zabij!'],
                   ['@gracz', 'Jeśli mnie przyciągnie, zabierze mi siły. Nie dam mu tej satysfakcji.']] }
      ],
      wedrowcy: [[2400, 'lowca'], [4200, 'gwardzista']],
      boss: { x: 7000, platformy: [],
              przejscie: { dialog: [['@gracz', 'Drzwi do sali tronowej.'],
                                    ['@tow', 'Słyszę go. Czeka na nas.']] } },
      scenaKoniec: {}
    },

    // ===================== ETAP II: SALA TRONOWA (Redan, potem Matrox) =====================
    {
      nazwaEtapu: 'Sala tronowa', podtytulEtapu: 'Tron Valdoru',
      bohater: 'redan', towarzysz: null, bohaterBossa: 'redan',
      muzyka: 'assets/muzyka/Ludzie_11.mp3', muzykaBoss: 'assets/muzyka/Ludzie_11_2.mp3',
      tlo: { obraz: 'assets/tla/zamek-sala.jpg', kolorDrogi: '#3a332c', kolorTrawy: '#28221e' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/zamek-sala.jpg', bezBohatera: true,
            postacie: [{ postac: 'redan_klatki', x: 40, patrzy: 1 }, { postac: 'matrox', x: -70, patrzy: 1 }, { postac: 'nadina', x: -170, patrzy: 1, anim: 'stoi' },
                       { postac: 'korag', x: 430, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Korag', 'Trzech. Rycerz bez kapitana, kruk bez gniazda i krasnoludka, która płacze nad wodą.', { anim: { korag: 'mowi' } }],
              ['Redan', 'Ten tron należy do króla Maela. Zejdź z niego.'],
              ['Korag', 'Tron? To tylko krzesło. Prawdziwa władza jest tam, gdzie zasłona jest najcieńsza. Balkar to rozumiał.', { anim: { korag: 'stoi' } }],
              ['Nadina', 'To ty kazałeś wiązać żywiołaki. Słyszę, jak krzyczą w tej wieży.'],
              ['Korag', 'Krzyczą, bo uczą się słuchać. Wy też zaraz się nauczycie.', { anim: { korag: 'grozi' } }],
              ['Matrox', 'Dużo gadasz jak na kogoś, kto chowa się za strażą.'],
              ['Korag', 'Straż? Proszę bardzo. Najpierw oni. Potem ja, każdy z was po kolei.', { anim: { korag: 'odchodzi' } }],
              ['Redan', 'Ja idę pierwszy. Za Lorata. Za Valdor.', { ukryj: ['korag'] }],
              ['Matrox', 'Będziemy tuż za tobą. Jak zacznie ci się kręcić w głowie, krzycz.']
            ] }
        ]
      },
      fazy: [
        { x: 1100, nazwa: 'Gwardia przyboczna', fale: [['gwardzista', 'gwardzista'], ['lowca', 'gwardzista', 'lowca']],
          dialog: [['Redan', 'Ostatnia straż Koraga. Za nimi stoi tron.']] }
      ],
      wedrowcy: [],
      boss: { id: 'korag', x: 2600, platformy: [],
              dialogStart: [['Korag', 'Chodź, rycerzu. Pokaż mi, czego nauczył cię Lorat.'],
                            ['Matrox', 'Redan! Jak zaświeci ta runa, przestań bić. Wszystko wraca do ciebie!']] },
      scenaKoniec: {
        postacie: [{ postac: 'redan_klatki', x: -150 }, { postac: 'nadina', wchodzi: true }],
        dialog: [
          ['Korag', 'Dość! Dwóch z was ledwo stoi, a ja dopiero się rozgrzałem.'],
          ['Korag', 'Chcesz mnie, krasnoludko? Jestem na samej górze. Zabierz ze sobą swoje łzy.'],
          ['Matrox', 'Zniknął w dymie... Arkana.'],
          ['Redan', 'Schody... prowadzą do najwyższej sali.'],
          ['Nadina', 'Wy ledwo stoicie na nogach. Pójdę pierwsza. Tam są żywiołaki, a tylko ja mogę je uwolnić.'],
          ['Redan', 'Nadino...'],
          ['Nadina', 'Dogonicie mnie. Obiecuję, że zostawię wam kawałek.']
        ]
      }
    },

    // ===================== ETAP III: NAJWYŻSZA SALA (Nadina) =====================
    {
      nazwaEtapu: 'Najwyższa sala', podtytulEtapu: 'Tron Valdoru',
      bohater: 'nadina', towarzysz: null, bohaterBossa: 'nadina',
      muzyka: 'assets/muzyka/Ludzie_11_2.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/zamek-szczyt.jpg', kolorDrogi: '#3a3530', kolorTrawy: '#26222a' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/zamek-szczyt.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', x: -40, patrzy: 1, anim: 'stoi' }, { postac: 'korag', x: 380, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Korag', 'Sama. Odważnie. Albo głupio.', { anim: { korag: 'mowi' } }],
              ['Nadina', 'Gdzie one są? Żywiołaki. Słyszę je.', { anim: { nadina: 'wyczuwa' } }],
              ['Korag', 'Tutaj. Spójrz w górę. Zasłona nad Valdorem jest cienka jak pergamin, wystarczy pociągnąć.', { anim: { korag: 'grozi', nadina: 'stoi' }, blysk: '190,130,255', wstrzas: 8 }],
              ['Korag', 'Każde dziecko Naquila, które przeciągnę na tę stronę, będzie moją tarczą.', { anim: { korag: 'stoi' } }],
              ['Nadina', 'Nie twoją. One nie należą do nikogo.'],
              ['Nadina', 'Mróz rozbije każdy łańcuch. Najpierw uwolnię je... a potem zajmę się tobą.', { anim: { nadina: 'mowi' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: { id: 'korag_szczyt', x: 1000, platformy: [],
              dialogStart: [['Korag', 'No dalej, czarodziejko. Uratuj ich.'],
                            ['Nadina', 'Trzy odłamki, żeby zamrozić... i jeden cios, żeby rozbić łańcuch.']] },
      scenaKoniec: {
        portal: { odKrawedzi: 120, kolor: 'arkana' },
        postacie: [{ postac: 'redan_klatki', wchodzi: true }, { postac: 'matrox', wchodzi: true }],
        dialog: [
          ['Korag', 'Ha... Pokonany przez krasnoludkę i wodę. Balkar nigdy by w to nie uwierzył.'],
          ['Redan', 'To koniec, Korag. Valdor jest wolny.'],
          ['Korag', 'Valdor? Myślicie, że chodziło o Valdor? Ja tylko otwierałem drzwi.'],
          ['Korag', 'Ktoś czeka po drugiej stronie zasłony. Ten, kto nauczył mnie arkanów. Ten, kto dał Balkarowi jego proch.', { portal: true, blysk: '190,130,255', wstrzas: 10 }],
          ['Matrox', 'Portal! Nie pozwólcie mu...'],
          ['Korag', 'Chcecie odpowiedzi? Chodźcie za mną. Zapraszam.', { bossZnika: true, wstrzas: 8 }],
          ['Nadina', 'Zniknął... Ale portal wciąż jest otwarty.']
        ],
        sceny: [
          { tlo: 'assets/tla/zamek-szczyt.jpg', bezBohatera: true, portal: { x: 430, kolor: 'arkana', otwarty: true },
            postacie: [{ postac: 'nadina', x: 60, patrzy: -1, anim: 'stoi' }, { postac: 'redan_klatki', x: -40, patrzy: 1 }, { postac: 'matrox', x: -140, patrzy: 1 },
                       { postac: 'mael', x: -300, patrzy: 1 }, { postac: 'kaz', x: -380, patrzy: 1 }, { postac: 'thorvald', x: -460, patrzy: 1, anim: 'stoi' }],
            dialog: [
              ['Mael', 'Zamek jest nasz. Moi ludzie zdejmują ostatnie czarne sztandary.'],
              ['Thorvald', 'Wszystko pięknie, tylko gdzie się podział Korag?'],
              ['Nadina', 'Uciekł przez portal. Powiedział, że ktoś na niego czeka. Ktoś, kto nauczył go arkanów.', { anim: { nadina: 'mowi' } }],
              ['Kaz', 'Czarodziejka miała rację. Ktoś go uczył.', { anim: { nadina: 'stoi' } }],
              ['Mael', 'Posłuchajcie. Wy troje idźcie za nim, teraz, póki portal jest otwarty.'],
              ['Kaz', 'My z armiami pojmiemy resztę jego ludzi. Kto podniesie broń, ten jej już nie opuści.'],
              ['Thorvald', 'Nerudia dopilnuje, żeby żaden Łowca magów nie wymknął się z miasta.', { anim: { thorvald: 'rozkaz' } }],
              ['Redan', 'Lorat mówił, że rycerz idzie tam, gdzie go potrzebują. Idziemy.', { anim: { thorvald: 'stoi' } }],
              ['Matrox', 'Za portal, w nieznane, w pogoni za facetem z toporem. Zwykły dzień w Bractwie.'],
              ['Nadina', 'Żywiołaki są wolne. Teraz pora na tego, kto od początku za tym stał.', { anim: { nadina: 'wyczuwa' } }]
            ] }
        ]
      }
    }
  ]
});
