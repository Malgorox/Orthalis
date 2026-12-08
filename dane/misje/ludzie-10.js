// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 10: Marsz na Valdor
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • scena z polem wybor — pierwszy wybór w grze: gracz decyduje, kto idzie do zamku, a potem kim gra.
//       wybor: { id, pytanie, pytanieGracz, opcje: [{ klucz, tekst, opis, druzyna: ['gracz1', 'gracz2'], dialog: [...] }] }
//     Wybór zapisuje się na koncie (Kronika i kolejne misje mogą go odczytać).
//     Linia dialogu z { gdy: 'klucz' } pojawia się tylko przy tym wyborze; { gracz: 'nadina' } — tylko gdy grasz Nadiną.
//     Mówiący '@gracz' = bohater, którym grasz; '@tow' = towarzysz; '@trzeci' = bohater, który został z armią.
//     W tekście: {gracz}, {tow}, {trzeci}. W postaciach sceny: postac: '@tow' = towarzysz, gdy: 'klucz' = tylko przy tym wyborze.
//   • bitwaWTle: { nasi, wrogowie, y, skala, gestosc, rzedy, paralaksa } — walczące oddziały w tle (assets/postacie/oddzialy)
//   • ostrzal: { co, ostrzezenie, obrazenia, promien, rozrzut, wrogom } — działa z murów strzelają w zaznaczone miejsca
//     (wrogom = jaka część obrażeń trafia też żołnierzy Koraga)
//   • boss.przejscie: { dialog } — etap kończy się rozmową zamiast bossem i przechodzi do następnego
//   • boss.potem — obrona po śmierci bossa (tu: „Bez odwrotu”); limitKoniec / coKoniec = wrogów przybywa z czasem;
//     bezDobijania: true = po czasie nie trzeba dobijać — zaczyna się boss.ratunek
//   • boss.ratunek: { dialog, krolowie: [{ postac, cel, skala, gdy }], zolnierze } — bohaterowie klęczą otoczeni, wpadają królowie
//   • w scenie: graczEkranX, a u postaci ekranX / ekranY (miejsce na ekranie, np. Korag na balkonie), bezCienia
//   • linia dialogu z { ukryj: ['korag'] } chowa postać
// ============================================================

MISJA('ludzie-10', {
  nazwa: 'Marsz na Valdor',
  ilustracja: 'assets/misje/ludzie-10.jpg',
  opis: 'Armie trzech koron stanęły na wzgórzu nad Valdorem. Kazoran, Nerudia i to, co zostało z królewskiej armii Valdoru, ruszą razem na czarne mury okupantów.\n' +
        'Korag nie wyszedł z zamku od dnia, w którym spłonęła jego flota. Gdy armie zwiążą wroga w polu, mała drużyna musi przedrzeć się przez wyłom, ulice miasta i most zamkowy.\n' +
        'W obozie zapadnie decyzja, kto pójdzie po Koraga, a kto stanie na czele armii. Nadina walczy teraz jak pełnoprawna bohaterka.',
  cele: ['Przebij się przez przedpole pod ostrzałem dział', 'Przedrzyj się ulicami Valdoru', 'Pokonaj Generała Koraga na moście zamkowym', 'Przetrwaj'],

  bohater: 'redan',
  poziom: 16,
  mnoznikPD: 1.8,
  muzyka: 'assets/muzyka/Ludzie_10.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: PRZEDPOLE =====================
    {
      nazwaEtapu: 'Przedpole', podtytulEtapu: 'Marsz na Valdor',
      muzyka: 'assets/muzyka/Ludzie_10.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/valdor-przedpole.jpg', kolorDrogi: '#4a3a2a', kolorTrawy: '#2e2a1c' },
      bitwaWTle: { nasi: ['valdor', 'kazoran', 'nerudia'], wrogowie: ['wrog', 'halabardnik'], y: 418, skala: 0.3, gestosc: 160, rzedy: 2, paralaksa: 0.55 },
      ostrzal: { co: 5, pierwszy: 4, ostrzezenie: 1.4, obrazenia: 34, promien: 85, rozrzut: 150, wrogom: 0.6, pozaFaza: 0.6 },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Przedpole', fale: [['dobosz', 'sieciarz', 'nadzorca'], ['sieciarz', 'sieciarz', 'dobosz'], ['psiarz', 'dobosz', 'nadzorca']],
          dialog: [['@tow', 'Ten z bębnem! Póki gra, reszta walczy jak szalona. Dopadnij go!'],
                   ['@gracz', 'A ci z sieciami? Jak złapią, tnij, póki nie puści.']] },
        { x: 3700, nazwa: 'Palisada', fale: [['psiarz', 'sieciarz'], ['pieczetnik', 'dobosz', 'sieciarz'], ['psiarz', 'pieczetnik', 'dobosz']],
          dialog: [['Nadina', 'Czuję arkana! Ten mag w szacie kładzie pieczęć na ziemi — w jej kręgu nie rzucisz żadnego zaklęcia.', { bezGracza: 'nadina' }],
                   ['Nadina', 'Pieczęć ciszy! W jej kręgu nie rzucę nic poza odłamkiem. Trzeba zabić tego, kto ją położył.', { gracz: 'nadina' }],
                   ['@tow', 'A psiarze spuszczają ogary. Zabij psiarza, a psy same uciekną.']] },
        { x: 5900, nazwa: 'Wyłom w murze', fale: [['pieczetnik', 'sieciarz', 'psiarz'], ['dobosz', 'dobosz', 'sieciarz', 'pieczetnik'], ['psiarz', 'dobosz', 'sieciarz']],
          dialog: [['@gracz', 'Tam! Działa Nerudii wybiły dziurę w murze!'],
                   ['@tow', 'To nasza droga do miasta. Za mną!']] }
      ],
      wedrowcy: [[2500, 'dobosz'], [2700, 'sieciarz'], [4700, 'pieczetnik'], [4800, 'nadzorca']],
      boss: { x: 7900, platformy: [],
              przejscie: { dialog: [['@gracz', 'Jesteśmy w wyłomie. Za murem zaczynają się ulice.'],
                                    ['@tow', 'Armie zatrzymają ich na przedpolu. My idziemy prosto do zamku.']] } },

      // ===== Scena otwarcia: obóz trzech armii nad Valdorem i pierwszy wybór =====
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/valdor-oboz.jpg', tloZapas: 'assets/tla/valdor-twierdza.jpg',
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1 }, { postac: 'nadina', x: 100, anim: 'stoi' }, { postac: 'thorvald', x: 200, anim: 'stoi' },
                       { postac: 'mael', x: 300 }, { postac: 'kaz', x: 400 }, { postac: 'czarodziejka', x: 500, anim: 'stoi' }],
            dialog: [
              ['Mael', 'Spójrzcie na nią. Moja stolica... Czarne mury, palisady i działa Balkara na każdej wieży.'],
              ['Kaz', 'Trzy armie pod jednym niebem. Kazoran, Nerudia i wszyscy, którzy przeżyli upadek Valdoru.'],
              ['Thorvald', 'Nerudia przysłała dwa tysiące toporów. Jeśli ten mur ma pęknąć, pęknie na krasnoludzkiej stali.', { anim: { thorvald: 'rozkaz' } }],
              ['Mael', 'Tomir donosi, że Korag nie wyszedł z zamku od dnia, w którym spłonęła jego flota. Siedzi tam ze swoją elitą i czeka.', { anim: { thorvald: 'stoi' } }],
              ['Czarodziejka', 'I nie jest sam. Czuję w zamku arkana. Silniejsze niż u Wiązacza.', { anim: { czarodziejka: 'czar' } }],
              ['Kaz', 'Plan jest prosty. Armie uderzą na mury i zwiążą ich siły w polu. W tym czasie mała drużyna przedrze się do zamku.', { anim: { czarodziejka: 'stoi' } }],
              ['Mael', 'Korag musi zostać pojmany albo zabity. Bez niego ta armia się rozsypie.'],
              ['Nadina', 'Idę. W tym mieście wciąż mogą być spętane żywiołaki.', { anim: { nadina: 'mowi' } }],
              ['Matrox', 'Ja też. Bractwo zna każdy kanał i każdą furtę pod tym miastem.', { anim: { nadina: 'stoi' } }],
              ['Mael', 'Redanie. Moi ludzie walczą bez kapitana od dnia, w którym zginął Lorat. Potrzebują kogoś, za kim pójdą.'],
              ['Kaz', 'Z drugiej strony nikt nie zna zamku Valdoru tak dobrze jak jego rycerz. A Krucy Matroxa przydaliby się przy bramie.'],
              ['Redan', 'Wybór należy do nas.']
            ],
            wybor: { id: 'ludzie-10', pytanie: 'Kto przedrze się do zamku?', pytanieGracz: 'Kim grasz?',
              opcje: [
                { klucz: 'armia', tekst: 'Redan poprowadzi armię Valdoru. Do zamku idą Matrox i Nadina.', opis: 'Redan zostaje na polu bitwy. Grasz Matroxem albo Nadiną.', druzyna: ['matrox', 'nadina'],
                  dialog: [['Redan', 'Poprowadzę ich. Lorat by tego chciał.'],
                           ['Mael', 'Valdor znów ma kapitana.'],
                           ['Matrox', 'Nie martw się, przyprowadzimy ci Koraga. W całości albo w kawałkach.'],
                           ['Nadina', 'Raczej w całości. Chcę wiedzieć, kto nauczył jego magów wiązać żywiołaki.', { anim: { nadina: 'mowi' } }],
                           ['Redan', 'Uważajcie na siebie. Spotkamy się pod zamkiem.', { anim: { nadina: 'stoi' } }]] },
                { klucz: 'zamek', tekst: 'Redan i Nadina idą do zamku. Matrox zostaje z Krukami przy bramie.', opis: 'Matrox otworzy bramę od środka. Grasz Redanem albo Nadiną.', druzyna: ['redan', 'nadina'],
                  dialog: [['Redan', 'Idę do zamku. Znam w nim każdy korytarz i każdą furtę.'],
                           ['Matrox', 'To ja otworzę wam bramę miasta od środka. Krucy czekają tylko na mój znak.'],
                           ['Kaz', 'Tylko nie daj się znowu zamknąć w klatce.'],
                           ['Matrox', 'To było jeden raz!'],
                           ['Nadina', 'Ruszajmy, zanim ktoś zmieni zdanie.', { anim: { nadina: 'mowi' } }]] }
              ] } },
          // przedpole — wymarsz
          { postacie: [{ postac: '@tow', x: -120, patrzy: 1, towarzysz: true }],
            dialog: [
              ['@tow', 'Armie ruszyły. Trzymaj się blisko, z murów strzelają działa.'],
              ['@gracz', 'Widzę czerwone znaczniki. Tam, gdzie świeci, za chwilę spadnie kula. Nie stój w nich długo.'],
              ['@tow', 'Ich własnych ludzi też to trafia. Może się przydać.']
            ] }
        ]
      }
    },

    // ===================== ETAP II: ULICE VALDORU =====================
    {
      nazwaEtapu: 'Ulice Valdoru', podtytulEtapu: 'Marsz na Valdor',
      muzyka: 'assets/muzyka/Ludzie_10.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/valdor-ulice.jpg', kolorDrogi: '#4e3e30', kolorTrawy: '#2a2018' },
      bitwaWTle: null,
      ostrzal: { co: 7.5, pierwszy: 6, ostrzezenie: 1.4, obrazenia: 30, promien: 80, rozrzut: 160, wrogom: 0.6, pozaFaza: 0.5 },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Brama miejska', fale: [['sieciarz', 'nadzorca', 'dobosz'], ['pieczetnik', 'psiarz'], ['smolarz', 'sieciarz', 'dobosz', 'nadzorca']],
          dialog: [['@gracz', 'Valdor... Te same ulice, tylko na każdym rogu ich chorągwie.'],
                   ['@tow', 'Na murach mają fioletowe runy. To robota arkanicznych magów.']] },
        { x: 3700, nazwa: 'Rynek', fale: [['psiarz', 'pieczetnik', 'smolarz'], ['dobosz', 'sieciarz', 'sieciarz', 'pieczetnik'], ['nadzorca', 'psiarz', 'dobosz']],
          dialog: [['Redan', 'Tu był targ. Ojciec przywoził tu podkowy z Brenny.', { gracz: 'redan' }],
                   ['@tow', 'Teraz to plac apelowy okupantów. Pospieszmy się, zanim zamkną zamek na głucho.']] },
        { x: 5900, nazwa: 'Ulica Królewska', fale: [['pieczetnik', 'pieczetnik', 'dobosz'], ['psiarz', 'sieciarz', 'smolarz'], ['sieciarz', 'psiarz', 'pieczetnik', 'dobosz']],
          dialog: [['@tow', 'Prosto do mostu zamkowego. Słyszę za nami róg... Armie weszły do miasta!'],
                   ['@gracz', 'To dobrze. Ale my musimy być pierwsi.']] }
      ],
      wedrowcy: [[2500, 'smolarz'], [2650, 'sieciarz'], [4700, 'dobosz'], [4800, 'pieczetnik']],
      boss: { x: 7900, platformy: [],
              przejscie: { dialog: [['@tow', 'Most zamkowy. A na nim ktoś na nas czeka.'],
                                    ['@gracz', 'Sztandar z białym szczytem i fioletowym łańcuchem... To ich elita.']] } },
      scenaStart: { dialog: [['@tow', 'Jesteśmy w środku. Uważaj, w ciasnych uliczkach łatwo dać się otoczyć.']] }
    },

    // ===================== ETAP III: MOST ZAMKOWY =====================
    {
      nazwaEtapu: 'Most zamkowy', podtytulEtapu: 'Marsz na Valdor',
      muzyka: 'assets/muzyka/Ludzie_10.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/valdor-most.jpg', kolorDrogi: '#4a4036', kolorTrawy: '#1c1a1c' },
      bitwaWTle: null, ostrzal: null,
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Przedmoście', fale: [['sieciarz', 'dobosz', 'pieczetnik'], ['psiarz', 'sieciarz', 'dobosz']],
          dialog: [['@gracz', 'Jeszcze kilka kroków do bramy.'], ['@tow', 'Za nimi stoi ktoś większy. Z tym sztandarem.']] }
      ],
      wedrowcy: [],
      scenaStart: { dialog: [['@gracz', 'Most zamkowy Valdoru. Za tą bramą jest Korag.']] },

      boss: {
        id: 'general', x: 3700, platformy: [],
        dialogStart: [['Generał Koraga', 'Dalej nie przejdziecie. Ten most należy do Koraga, tak jak całe to miasto.'],
                      ['@gracz', 'Zejdź nam z drogi.'],
                      ['Generał Koraga', 'Pod tym sztandarem padł Valdor. Padniecie i wy.'],
                      ['@tow', 'Póki sztandar stoi, nic go nie rusza! Zetnij sztandar!']],
        dialogFazy: { 2: [['Generał Koraga', 'Złamaliście sztandar? Wystarczy mi drzewiec, żeby was przebić!']] },
        dialogRog: [['Generał Koraga', 'Bez... odwrotu! Wszyscy... na most!'],
                    ['@tow', 'Zadął w róg! Zbiegają się z całego miasta!']],

        // ===== Po śmierci Generała: obrona „Bez odwrotu” — wrogów przybywa, nie da się jej wygrać, trzeba przetrwać =====
        potem: {
          czas: 60, napis: 'Bez odwrotu', tytul: 'Bez odwrotu', podtytul: 'Przetrwaj, ile zdołasz',
          muzyka: 'assets/muzyka/Ludzie_10_2.mp3',
          wrogowie: ['sieciarz', 'dobosz', 'psiarz', 'pieczetnik', 'nadzorca'],
          limit: 4, limitKoniec: 9, co: 2.8, coKoniec: 1.3, zPrawej: 0.6,
          bezDobijania: true, doswiadczenie: 450,
          dialog: [['@gracz', 'Plecami do bramy! Nie dajmy się zepchnąć z mostu!']],
          dialogi: { 20: [['@tow', 'Ciągle ich przybywa!']], 38: [['@gracz', 'Ani kroku w tył!']], 52: [['@tow', 'Długo... tak nie wytrzymam...']] }
        },
        ratunek: {
          tytul: 'Otoczeni', podtytul: '',
          dialog: [
            ['@gracz', 'Jest ich... za dużo.'],
            ['Matrox', 'Zawsze myślałem, że zginę w jakimś ciemnym zaułku. A tu proszę: most, zamek i cała widownia.', { zTow: 'matrox' }],
            ['Matrox', 'Zawsze myślałem, że zginę w jakimś ciemnym zaułku. A tu proszę: most, zamek i cała widownia.', { gracz: 'matrox' }],
            ['Nadina', 'Nie umieraj mi tu ze swoim poczuciem humoru.', { gdy: 'armia' }],
            ['Redan', 'Obiecałem Brennie, że wrócę, kiedy Valdor będzie wolny...', { gdy: 'zamek' }],
            ['Nadina', 'To dotrzymaj słowa. Wstawaj.', { gdy: 'zamek' }],
            ['@gracz', 'Jeśli to koniec, to razem.'],
            ['@tow', 'Razem.']
          ],
          rogTytul: 'Róg Valdoru!', rogPodtytul: 'Trzy korony nadchodzą',
          krolowie: [{ postac: 'mael_boj', cel: -170 }, { postac: 'kaz_boj', cel: -270 }, { postac: 'thorvald_boj', cel: -360 },
                     { postac: 'redan_klatki', skala: 0.7, cel: -95, cios: 'ciecie', gdy: 'armia' }, { postac: 'matrox', skala: 0.56, cel: -95, cios: 'atak', gdy: 'zamek' }],
          zolnierze: ['zolnierz_valdor', 'zolnierz_nerudia', 'zolnierz_kazoran', 'zolnierz_valdor', 'zolnierz_nerudia', 'zolnierz_kazoran']
        }
      },

      // ===== Po ratunku: królowie na moście, Korag na balkonie =====
      scenaKoniec: {
        dialog: [
          ['Mael', 'Wybaczcie spóźnienie. Mur padł szybciej, niż ktokolwiek się spodziewał.'],
          ['Redan', 'Mówiłem, że spotkamy się pod zamkiem. Armia Valdoru nie zostawia swoich.', { gdy: 'armia' }],
          ['Matrox', 'Brama miasta otwarta, Krucy w środku. A wy, widzę, bawiliście się beze mnie.', { gdy: 'zamek' }],
          ['Thorvald', 'Ha! Nerudia spłaciła dług. Choć coś mi mówi, że to jeszcze nie koniec rachunków.'],
          ['Kaz', 'Most jest nasz. Ale brama zamku wciąż jest zamknięta.'],
          ['@gracz', 'Korag jest w środku. Czuję, że na nas patrzy.']
        ],
        sceny: [
          { tlo: 'assets/tla/valdor-most.jpg', podloga: 512, graczEkranX: 300,
            postacie: [{ postac: '@tow', ekranX: 190, patrzy: 1, towarzysz: true },
                       { postac: 'redan_klatki', ekranX: 80, patrzy: 1, skala: 0.7, gdy: 'armia' },
                       { postac: 'matrox', ekranX: 80, patrzy: 1, skala: 0.56, gdy: 'zamek' },
                       { postac: 'mael', ekranX: 430, patrzy: 1 }, { postac: 'kaz', ekranX: 510, patrzy: 1 }, { postac: 'thorvald', ekranX: 590, patrzy: 1, anim: 'stoi' },
                       { postac: 'czarodziejka', ekranX: 660, patrzy: 1, anim: 'stoi' },
                       { postac: 'korag', ekranX: 722, ekranY: 236, skala: 0.42, patrzy: -1, ukryty: true, bezCienia: true, zaslonaY: 213 }],
            dialog: [
              ['Korag', 'Trzy korony pod moją bramą. Balkar by się uśmiał.', { anim: { korag: 'stoi' } }],
              ['Mael', 'Korag! Zejdź i odpowiedz za to, co zrobiłeś mojemu miastu!'],
              ['Korag', 'Twojemu miastu? Ono już nie jest twoje, Maelu. Tak jak żywioły nie należą już do bogów.', { anim: { korag: 'mowi' } }],
              ['Nadina', 'To ty kazałeś je wiązać. Słyszę je stąd. W zamku jest ich więcej.'],
              ['Korag', 'Spaliliście mi flotę. Zabiliście Wiązacza. Teraz mojego generała.', { anim: { korag: 'grozi' } }],
              ['Korag', 'Myślicie, że to oblężenie? Nie. To pułapka, a wy właśnie do niej weszliście.'],
              ['Korag', 'Przyjdźcie po mnie, jeśli starczy wam odwagi. Moja elita czeka w sali tronowej.', { anim: { korag: 'odchodzi' } }],
              ['Czarodziejka', 'Te arkana nie należą do zwykłego maga. Ktoś go uczy.', { ukryj: ['korag'], anim: { czarodziejka: 'czar' } }],
              ['Thorvald', 'To niech uczy szybciej. Jutro wchodzimy.', { anim: { czarodziejka: 'stoi' } }],
              ['Mael', 'Odpocznijcie. O świcie zdobywamy zamek Valdoru.'],
              ['@gracz', 'Korag... Idziemy po ciebie.']
            ] }
        ]
      }
    }
  ]
});
