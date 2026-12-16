// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 12: Ostatnia próba (koniec kampanii)
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  championem: true — gra ten bohater, który wygrał Rozdział 11 (zapiszChampiona). Kto chce zagrać kimś innym, wygrywa Rozdział 11 jeszcze raz.
//  W scenach: '@gracz' = Champion, '@inny1'..'@inny3' = pozostała trójka. Linie z { gracz: 'harlan' } widać tylko, gdy gra Harlan.
//  Boss: golem (bossowie.js), ataki opisane w PORADNIKU, sekcja 49.
// ============================================================

MISJA('krasnoludy-12', {
  nazwa: 'Ostatnia próba',
  ilustracja: 'assets/misje/krasnoludy-12.jpg',
  opis: 'Turniej Trzech Koron ma jeszcze jedną tradycję. Champion musi stanąć do Ostatniej Próby.\n' +
        'Na Wielkiej Arenie czeka Golem Trzech Koron, wykuty przez kowali Nerudii i nasycony magią ziemi i ognia.\n' +
        'Grasz tym bohaterem, który wygrał turniej. Ostatni rozdział kampanii.',
  cele: ['Pokonaj Golema Trzech Koron', 'Zdobądź tytuł Championa Krain Trzech Koron'],

  bohater: 'harlan',
  grywalni: ['harlan', 'nadina', 'redan', 'matrox'],
  championem: true,
  championZ: 'Rozdział 11',
  bezTowarzysza: true,
  skalujDoBohatera: true,
  poziom: 20,
  poziomStatow: 18,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/Krasnoludy_11.mp3',
  muzykaBoss: '',

  etapy: [
    {
      nazwaEtapu: 'Ostatnia próba', podtytulEtapu: 'Wielka Arena, Kazoran',
      tlo: { obraz: 'assets/tla/wielka-arena.jpg', kolorDrogi: '#c8a878', kolorTrawy: '#b09060' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: '@inny1', ekranX: 90, patrzy: 1, anim: 'stoi' }, { postac: '@inny2', ekranX: 170, patrzy: 1, anim: 'stoi' }, { postac: '@inny3', ekranX: 250, patrzy: 1, anim: 'stoi' },
                       { postac: '@gracz', ekranX: 400, patrzy: 1, anim: 'stoi' },
                       { postac: 'mael', ekranX: 620, patrzy: -1, anim: 'stoi' }, { postac: 'kaz', ekranX: 720, patrzy: -1, anim: 'stoi' }, { postac: 'thorvald', ekranX: 830, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Herold', 'Ludu Trzech Koron! Dziś Champion staje do Ostatniej Próby!', { tytul: ['Następnego dnia', 'Wielka Arena, Kazoran', 2.6] }],
              ['Thorvald', 'Od czasów czterech braci każdy Champion mierzy się ze Strażnikiem Koron. Tak było i tak będzie.', { anim: { thorvald: 'rozkaz' } }],
              ['Thorvald', 'Wykuli go kowale Nerudii. W jego rdzeniu płonie ogień z naszych kuźni, a w kamieniu śpi magia ziemi.', { anim: { thorvald: 'mowi' } }],
              ['Mael', 'Uważaj na tarczę. Strażnik paruje ciosy lepiej niż którykolwiek rycerz Valdoru.', { anim: { thorvald: 'stoi' } }],
              ['Kaz', 'Pokonaj go, a tytuł Championa Krain Trzech Koron będzie twój. Na zawsze.'],
              // towarzysze dodają otuchy — zależnie od tego, kto jest Championem
              ['Nadina', 'Pamiętaj: najpierw patrz, potem pal.', { gracz: 'harlan', anim: { nadina: 'mowi' } }],
              ['Redan', 'Zajdź go od tyłu, książę. Tarcza patrzy tylko w jedną stronę.', { gracz: 'harlan', anim: { nadina: 'stoi' } }],
              ['Matrox', 'A jak będzie źle, krzycz. Może ktoś usłyszy.', { gracz: 'harlan' }],
              ['Harlan', 'Bardzo śmieszne. Kamień też się topi, zobaczycie.', { gracz: 'harlan', anim: { harlan: 'zly' } }],
              ['Harlan', 'Teraz ty mi pokaż, jak się czeka, mistrzyni!', { gracz: 'nadina', anim: { harlan: 'mowi' } }],
              ['Redan', 'Uważaj na szarżę, Nadino. Taki kolos jest szybszy, niż wygląda.', { gracz: 'nadina', anim: { harlan: 'stoi' } }],
              ['Matrox', 'Zamroź mu kolana. Kamień też pęka od mrozu.', { gracz: 'nadina' }],
              ['Nadina', 'Spokojnie. Krok po kroku. Jak w Katurasie.', { gracz: 'nadina', anim: { nadina: 'mowi' } }],
              ['Nadina', 'Tarcza na tarczę, Redanie. Tylko nie daj się przewrócić.', { gracz: 'redan', anim: { nadina: 'mowi' } }],
              ['Harlan', 'Szkoda, że to nie ja. Ale kibicuję, rycerzu!', { gracz: 'redan', anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Matrox', 'Valdor patrzy, przyjacielu. Ja też. Z daleka i z przekąską.', { gracz: 'redan', anim: { harlan: 'stoi' } }],
              ['Redan', 'Za Valdor. Za Trzy Korony.', { gracz: 'redan' }],
              ['Redan', 'Tym razem nie schowasz się w cieniu, Jeremiaszu. Golem patrzy wszędzie naraz.', { gracz: 'matrox' }],
              ['Nadina', 'Uważaj na jego ogień. Ogień znajdzie każdy cień.', { gracz: 'matrox', anim: { nadina: 'mowi' } }],
              ['Harlan', 'Ej, cieniu! Jak wygrasz, stawiasz w karczmie!', { gracz: 'matrox', anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Matrox', 'Duży. Ciężki. Mam nadzieję, że też wolny.', { gracz: 'matrox', anim: { harlan: 'stoi' } }],
              ['Herold', 'Otworzyć Bramę Kuźni! Niech Strażnik Koron się obudzi!', { wstrzas: 10 }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: { id: 'golem', x: 900, platformy: [],
        dialogStart: [['Mael', 'Szarżuje jak taran! Niech trafi w mur, wtedy jest bezbronny!']],
        dialogFazy: {
          2: [['Thorvald', 'Runy się rozpaliły! Uważaj na promień z rdzenia. Pod samym Strażnikiem nie sięga!']],
          3: [['Kaz', 'Rdzeń jest rozżarzony! Gdy buchnie parą, uderzaj z całej siły!']]
        } },
      scenaKoniec: {
        sceny: [
          // 1. Strażnik pada, przybiega reszta drużyny
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: '@gracz', ekranX: 420, patrzy: -1, anim: 'stoi' },
                       { postac: '@inny1', ekranX: 150, patrzy: 1, anim: 'stoi' }, { postac: '@inny2', ekranX: 240, patrzy: 1, anim: 'stoi' }, { postac: '@inny3', ekranX: 320, patrzy: 1, anim: 'stoi' }],
            dialog: [
              ['Herold', 'Strażnik Koron upadł! Ostatnia Próba zaliczona!', { wstrzas: 6 }],
              ['Nadina', 'Harlan! Widziałeś się?! Patrzyłeś, zanim paliłeś! Prawie się popłakałam.', { gracz: 'harlan', anim: { nadina: 'mowi' } }],
              ['Redan', 'Tak się walczy z czymś większym od siebie, książę. Szacunek.', { gracz: 'harlan', anim: { nadina: 'stoi' } }],
              ['Matrox', 'Nawet nie musiałeś krzyczeć. Jestem pod wrażeniem.', { gracz: 'harlan' }],
              ['Harlan', 'Mówiłem? Kamień też się topi!', { gracz: 'harlan', anim: { harlan: 'mowi' } }],
              ['Harlan', 'Mistrzyni! To było piękne! Zamroziłaś mu rdzeń czy mi się wydawało?', { gracz: 'nadina', anim: { harlan: 'mowi' } }],
              ['Redan', 'Na moście w Valdorze byłaś dobra. Dziś byłaś najlepsza.', { gracz: 'nadina', anim: { harlan: 'stoi' } }],
              ['Matrox', 'Kolana pękły, mówiłem. Ale reszta to już twoja robota.', { gracz: 'nadina' }],
              ['Nadina', 'Bez was by mnie tu nie było. Ani jednego z was.', { gracz: 'nadina', anim: { nadina: 'mowi' } }],
              ['Nadina', 'Redan! Ta tarcza wytrzymała szarżę golema. Nie wierzę.', { gracz: 'redan', anim: { nadina: 'mowi' } }],
              ['Harlan', 'Następnym razem dajcie mi chociaż połowę tego golema.', { gracz: 'redan', anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Matrox', 'Pół Valdoru właśnie wygrało zakład. Druga połowa też, bo postawiła na ciebie po półfinale.', { gracz: 'redan', anim: { harlan: 'stoi' } }],
              ['Redan', 'Tarcza robi swoje. Ale cieszę się, że staliście za mną.', { gracz: 'redan' }],
              ['Redan', 'Widziałem twoją walkę. Golem nie wiedział, gdzie patrzeć. Ja też nie.', { gracz: 'matrox' }],
              ['Nadina', 'Ogień cię nie znalazł. Muszę przyznać, że byłam pewna, że znajdzie.', { gracz: 'matrox', anim: { nadina: 'mowi' } }],
              ['Harlan', 'Dobra, cieniu. Stawiam ja. Tylko nie znikaj przed rachunkiem.', { gracz: 'matrox', anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Matrox', 'Ja? Znikać? Nigdy w życiu.', { gracz: 'matrox', anim: { harlan: 'stoi' } }]
            ] },
          // 2. Królowie ogłaszają Championa
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: '@inny1', ekranX: 110, patrzy: 1, anim: 'stoi' }, { postac: '@inny2', ekranX: 190, patrzy: 1, anim: 'stoi' }, { postac: '@inny3', ekranX: 270, patrzy: 1, anim: 'stoi' },
                       { postac: '@gracz', ekranX: 420, patrzy: 1, anim: 'stoi' },
                       { postac: 'mael', ekranX: 620, patrzy: -1, anim: 'stoi' }, { postac: 'kaz', ekranX: 720, patrzy: -1, anim: 'stoi' }, { postac: 'thorvald', ekranX: 830, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Thorvald', 'Mój syn... Champion Trzech Koron. Nerudia nie widziała takiego ognia od stu lat.', { gracz: 'harlan', anim: { thorvald: 'mowi' } }],
              ['Mael', 'Książę Nerudii pokonał Strażnika, którego kowale jego ojca wykuli. Piękna historia na kroniki.', { gracz: 'harlan', anim: { thorvald: 'stoi' } }],
              ['Kaz', 'Tylko nie podpalaj mi trybun, książę. Odbudowa areny kosztuje.', { gracz: 'harlan' }],
              ['Thorvald', 'Nadino. Uczyłaś mojego syna, a dziś pokazałaś całej krainie, kim jesteś.', { gracz: 'nadina', anim: { thorvald: 'mowi' } }],
              ['Mael', 'Valdor pamięta, co zrobiłaś na moście. Dziś zapamięta to cała kraina.', { gracz: 'nadina', anim: { thorvald: 'stoi' } }],
              ['Kaz', 'Woda pokonała kamień i ogień. Kazoran oddaje ci cześć, czarodziejko.', { gracz: 'nadina' }],
              ['Mael', 'Kapitanie. Valdor jest z ciebie dumny. Ja też.', { gracz: 'redan' }],
              ['Thorvald', 'Stal twardsza niż nasza. Nie myślałem, że to powiem o ludzkim rycerzu. Szacunek, Sir Redanie.', { gracz: 'redan', anim: { thorvald: 'mowi' } }],
              ['Kaz', 'Pół mojego dworu postawiło na Matroxa. Drugie pół od dziś śpiewa o tobie pieśni.', { gracz: 'redan', anim: { thorvald: 'stoi' } }],
              ['Kaz', 'Mój własny cień na tronie Championa. Kazoran nigdy tego nie zapomni. Ja też nie, bo postawiłem dużo.', { gracz: 'matrox' }],
              ['Thorvald', 'Nigdy nie widziałem, żeby ktoś zniknął przed golemem. A on naprawdę nie wiedział, gdzie patrzeć.', { gracz: 'matrox', anim: { thorvald: 'mowi' } }],
              ['Mael', 'Dobra robota, Matroksie. Nawet ja nie widziałem, skąd wyszedłeś.', { gracz: 'matrox', anim: { thorvald: 'stoi' } }],
              ['Thorvald', 'W imieniu Nerudii, Valdoru i Kazoranu...', { anim: { thorvald: 'rozkaz' } }],
              ['Kaz', 'Ogłaszamy: {gracz}, Champion Krain Trzech Koron!', { anim: { thorvald: 'stoi' }, blysk: '255,220,140', wstrzas: 6 }],
              ['@gracz', 'Dla mnie to zaszczyt. Ale ten tytuł należy do nas czworga.', { tytul: ['{gracz}', 'Champion Krain Trzech Koron', 3.2] }]
            ] },
          // 3. Wieczorem w loży królów: Katuras, sojusz i tytuł Arcymaga
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', ekranX: 90, patrzy: 1, anim: 'stoi' }, { postac: 'nadina', ekranX: 170, patrzy: 1, anim: 'stoi' }, { postac: 'redan', ekranX: 250, patrzy: 1, anim: 'stoi' }, { postac: 'matrox', ekranX: 330, patrzy: 1, anim: 'stoi' },
                       { postac: 'corvin', ekranX: 500, patrzy: -1, anim: 'stoi' },
                       { postac: 'mael', ekranX: 640, patrzy: -1, anim: 'stoi' }, { postac: 'kaz', ekranX: 740, patrzy: -1, anim: 'stoi' }, { postac: 'thorvald', ekranX: 850, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Kaz', 'Dość już pojedynków. Opowiedzcie, co naprawdę dzieje się za morzem, w Katurasie.', { tytul: ['Wieczorem', 'Loża królów, Wielka Arena', 2.6] }],
              ['Nadina', 'Arcanon bez Rady. Trolle Hataxi pod murami Miedzianego Oręża. A teraz kopuła nad Puszczą Katurską.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Zulin zbudował ją z ciał poległych. Zniewolił Durgana i podniósł jego żołnierzy przeciwko nam.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Corvin', 'Moi magowie szukali w niej szczeliny przez trzy dni. Nie znaleźliśmy żadnej. Arcanon nie zna takiej magii.', { anim: { harlan: 'stoi', corvin: 'mowi' } }],
              ['Redan', 'Trolle są za kopułą, a my po tej stronie. Kiedyś z niej wyjdą.', { anim: { corvin: 'stoi' } }],
              ['Matrox', 'I wtedy lepiej, żeby ktoś już na nie czekał.'],
              ['Thorvald', 'Nerudia i Miedziany Oręż już się zbroją. Ale dwa królestwa to za mało na trzy plemiona trolli.', { anim: { thorvald: 'mowi' } }],
              ['Mael', 'Valdor jest wam winien więcej niż jedną wojnę. Jeśli Miedziany Oręż wezwie, Valdor przyjdzie.', { anim: { thorvald: 'stoi' } }],
              ['Kaz', 'Kazoran także. Cienie będą patrzeć na kopułę dniem i nocą.'],
              ['Matrox', 'Patrzymy już od wczoraj, królu.'],
              ['Redan', 'Gdy przyjdzie czas, staniemy przy Miedzianym Orężu i przy Arcanonie. Wszyscy czworo.'],
              ['Harlan', 'Wszyscy czworo. Nawet jeśli Matrox będzie stał gdzieś w cieniu.', { anim: { harlan: 'mowi' } }],
              ['Corvin', 'Zanim się rozejdziemy... Nadino, podejdź.', { anim: { harlan: 'stoi', corvin: 'wskazuje' } }],
              ['Corvin', 'Wyszkoliłaś ucznia, który przetrwał voodoo Zulina i pokonał najlepszych wojowników krainy. Przeprowadziłaś go przez Katuras, choć Rada zniknęła.', { anim: { corvin: 'mowi' } }],
              ['Corvin', 'W imieniu Arcanonu nadaję ci tytuł Arcymaga. Od lat nikt nie zasłużył na niego bardziej.', { anim: { corvin: 'czar' }, blysk: '180,160,255', tytul: ['Nadina', 'Arcymag Arcanonu', 3.2] }],
              ['Nadina', 'Arcymag... Dziękuję, Corvinie. Ale połowa tego tytułu należy do Harlana. To on nauczył mnie cierpliwości.', { anim: { corvin: 'stoi', nadina: 'mowi' } }],
              ['Harlan', 'Połowa? Biorę! ...Żartuję. Zasłużyłaś, mistrzyni.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Thorvald', 'Za Championa, za Arcymaga i za Trzy Korony!', { anim: { harlan: 'stoi', thorvald: 'toast' } }],
              ['Herold', 'I tak zakończył się Turniej Trzech Koron. Ale za morzem, pod zieloną kopułą, trolle wciąż czekają.', { anim: { thorvald: 'stoi' }, tytul: ['Koniec kampanii Krasnoludów', 'Orthalis', 4] }]
            ] }
        ]
      }
    }
  ]
});
