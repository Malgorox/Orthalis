// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 8: Godni Czterech
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • boss.dialogJajo / boss.dialogOdrodzenie — kwestie, gdy Awatar Ognia zamienia się w jajo z popiołu
//     i gdy się z niego odradza (jajo opisane w dane/bossowie.js)
//   • portal: kolor 'ogien' (Próba Ognia) i 'wiatr' (Próba Wiatru)
// ============================================================

MISJA('ludzie-8', {
  nazwa: 'Godni Czterech',
  ilustracja: 'assets/misje/ludzie-8.jpg',
  opis: 'Ziemia i woda uznały wartość Redana i Matroxa. Zostały dwie ostatnie próby, a ogień i wiatr nie słyną z łaskawości.\n' +
        'Ajris poprowadzi ich przez krainę lawy i obsydianu, gdzie nawet powietrze parzy. Wazzum czeka wysoko nad chmurami, tam gdzie nic nie stoi w miejscu.\n' +
        'Jeśli przetrwają obie próby, władcy żywiołów pozwolą im wrócić do domu. I może zdradzą coś, czego żaden śmiertelnik jeszcze nie słyszał.',
  cele: ['Przejdź Próbę Ognia i pokonaj Awatara Ognia', 'Przejdź Próbę Wiatru i pokonaj Awatara Wiatru', 'Wysłuchaj władców żywiołów i wróć do Nerudii'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 14,
  mnoznikPD: 1.7,
  muzyka: 'assets/muzyka/Ludzie_7_Ogień.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: PRÓBA OGNIA =====================
    {
      nazwaEtapu: 'Próba Ognia', podtytulEtapu: 'Godni Czterech',
      muzyka: 'assets/muzyka/Ludzie_7_Ogień.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wymiar-ognia.jpg', kolorDrogi: '#2a1a14', kolorTrawy: '#140a06' },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Płonące pole', fale: [['salamandra', 'salamandra'], ['salamandra', 'iskrzak', 'iskrzak'], ['salamandra', 'salamandra', 'iskrzak']],
          dialog: [['Matrox', 'Ta jaszczurka zostawia za sobą ogień!'], ['Redan', 'To nie idź jej śladem. Dosłownie.']] },
        { x: 3700, nazwa: 'Kuźnia żaru', fale: [['zarowiec', 'iskrzak'], ['zarowiec', 'salamandra', 'iskrzak'], ['iskrzak', 'zarowiec', 'iskrzak', 'salamandra']],
          dialog: [['Redan', 'Ten obsydianowy rozgrzewa się od każdego ciosu!'], ['Matrox', 'To uderz kilka razy i odskocz, zanim wybuchnie. A tym małym ognikom nie daj podbiec.']] },
        { x: 5900, nazwa: 'Gardziel wulkanu', fale: [['salamandra', 'zarowiec', 'iskrzak'], ['iskrzak', 'iskrzak', 'salamandra', 'salamandra'], ['zarowiec', 'zarowiec', 'iskrzak']],
          dialog: [['Matrox', 'Ziemia pod nami jest coraz gorętsza.'], ['Redan', 'Bo idziemy prosto w serce ognia.']] }
      ],
      wedrowcy: [[2400, 'salamandra'], [2700, 'iskrzak'], [4700, 'zarowiec'], [6900, 'iskrzak']],
      boss: {
        id: 'awatar_ognia', x: 8100, platformy: [],
        dialogStart: [['Ajris', 'Mój Awatar. Płomień, który nie gaśnie nawet w śmierci.'],
                      ['Matrox', 'Nawet w śmierci? Nie podoba mi się to zdanie.'],
                      ['@gracz', 'Patrz na szczeliny w ziemi. Gdzie świecą, tam wybuchnie ogień!']],
        dialogFazy: { 2: [['Ajris', 'Niech ziemia zapłonie pod waszymi stopami!']],
                      3: [['Ajris', 'Powstań, mój feniksie!'], ['Redan', 'Leci za wysoko! Uderzymy, kiedy wyląduje!']] },
        dialogJajo: [['Matrox', 'Zamienił się w jajo z popiołu! Rozbij je, zanim się wykluje!']],
        dialogOdrodzenie: [['Ajris', 'Ogień zawsze powraca, śmiertelnicy.']]
      },
      // Scena otwarcia: Serce Wymiaru — Ajris prowadzi do swojej próby
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/serce-wymiaru.jpg', tloZapas: 'assets/tla/wymiar-natury.jpg', podloga: 488,
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true },
                       { postac: 'aranshe', x: 160, patrzy: -1, skala: 0.82 }, { postac: 'naquil', x: 285, patrzy: -1, skala: 0.82 },
                       { postac: 'wazzum', x: 410, patrzy: -1, skala: 0.82 }, { postac: 'ajris', x: 530, patrzy: -1, skala: 0.82 }],
            portal: { x: 80, kolor: 'ogien' },
            dialog: [
              ['Wazzum', 'Wypoczęci? Szkoda. Liczyłem, że ktoś z was zaśnie na stojąco.', { anim: { wazzum: 'mowi' } }],
              ['Ajris', 'Dość. Teraz ogień.', { anim: { ajris: 'gniew', wazzum: 'stoi' }, wstrzas: 8 }],
              ['Ajris', 'W moim wymiarze nic nie stoi w miejscu. Ziemia płonie, skały płyną, a powietrze parzy płuca.', { anim: { ajris: 'mowi' } }],
              ['Matrox', 'Brzmi jak karczma w Kazoranie w dzień targowy.'],
              ['Ajris', 'Śmiej się, póki masz czym oddychać. Zobaczymy, czy wasza wola nie spłonie.', { anim: { ajris: 'moc' } }],
              ['Aranshe', 'Pamiętajcie: ogień nie wybacza wahania. Ale nie nagradza też ślepej furii.', { anim: { aranshe: 'mowi', ajris: 'stoi' } }],
              ['Naquil', 'Ja bym na nich nie stawiał. Woda przynajmniej daje się przepłynąć.', { anim: { naquil: 'mowi', aranshe: 'stoi' } }],
              ['@gracz', 'Prowadź, Pani Ognia.', { anim: { naquil: 'stoi' } }],
              ['Ajris', 'Wejdźcie w płomień.', { anim: { ajris: 'moc' }, portal: true, blysk: '255,140,60' }],
              ['Matrox', 'Znowu portal. Tym razem jeszcze gorący.', { znika: true, wstrzas: 10 }]
            ] }
        ]
      },
      // Po Awatarze Ognia: Ajris niechętnie uznaje próbę, a Wazzum porywa bohaterów wichrem
      scenaKoniec: {
        postacie: [{ postac: 'ajris', stoi: true, odKrawedzi: 330, patrzy: -1, skala: 0.9, ukryty: true },
                   { postac: 'wazzum', stoi: true, odKrawedzi: 150, patrzy: -1, skala: 0.9, ukryty: true }],
        portal: { odKrawedzi: 240, kolor: 'wiatr' },
        dialog: [
          ['Redan', 'Spłonął... i tym razem już nie powstanie.'],
          ['Ajris', 'Mój Awatar padł.', { anim: { ajris: 'moc' }, blysk: '255,140,60', wstrzas: 10 }],
          ['Ajris', 'Nie lubię tego mówić, śmiertelnicy. Ale ogień was uznał. Nie spłonęliście ani od żaru, ani od własnego gniewu.', { anim: { ajris: 'mowi' } }],
          ['Matrox', 'To chyba najmilsza rzecz, jaką od niej usłyszymy.'],
          ['Ajris', 'I ostatnia.', { anim: { ajris: 'gniew' } }],
          ['Wazzum', 'Wspaniale! Skoro skończyłaś ich przypiekać, siostro, teraz moja kolej!', { anim: { wazzum: 'mowi', ajris: 'stoi' }, blysk: '220,235,255' }],
          ['Ajris', 'Wazzum, oni ledwo...', { anim: { ajris: 'gniew' } }],
          ['Wazzum', 'Mówiłem, że wiatr zawieje, kiedy najmniej się tego spodziewacie!', { anim: { wazzum: 'moc', ajris: 'stoi' }, portal: true, wstrzas: 12 }],
          ['@gracz', 'Czekaj, my jeszcze...', { znika: true }]
        ]
      }
    },
    // ===================== ETAP II: PRÓBA WIATRU =====================
    {
      nazwaEtapu: 'Próba Wiatru', podtytulEtapu: 'Godni Czterech',
      muzyka: 'assets/muzyka/Ludzie_7_Wiatr.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wymiar-wiatru.jpg', kolorDrogi: '#c8ccd6', kolorTrawy: '#9aa2b4' },
      start: 320,
      fazy: [
        { x: 1500, nazwa: 'Chmurna ścieżka', fale: [['wichrzyk', 'wichrzyk'], ['chmurnik', 'wichrzyk'], ['wichrzyk', 'chmurnik', 'wichrzyk']],
          dialog: [['Redan', 'Ten mały wir próbuje zdmuchnąć mnie z drogi!'], ['Matrox', 'Kiedy nabiera powietrza, zejdź mu z linii. I uważaj na jasne kręgi pod nogami. Tam biją pioruny.']] },
        { x: 3700, nazwa: 'Gniazda harpii', fale: [['harpia', 'wichrzyk'], ['harpia', 'harpia'], ['harpia', 'chmurnik', 'wichrzyk']],
          dialog: [['Matrox', 'Harpie! Krążą za wysoko na nasze ostrza.'], ['Redan', 'To poczekajmy, aż same zejdą. Po każdym ataku muszą wylądować.']] },
        { x: 5900, nazwa: 'Brama burzy', fale: [['chmurnik', 'chmurnik', 'wichrzyk'], ['harpia', 'wichrzyk', 'chmurnik'], ['harpia', 'harpia', 'wichrzyk', 'chmurnik']],
          dialog: [['Redan', 'Niebo ciemnieje.'], ['Matrox', 'Wazzum na pewno zostawił najlepsze na koniec.']] }
      ],
      wedrowcy: [[2400, 'wichrzyk'], [2700, 'chmurnik'], [4700, 'harpia'], [6900, 'wichrzyk']],
      boss: {
        id: 'awatar_wiatru', x: 8100, platformy: [],
        dialogStart: [['Wazzum', 'Poznajcie mojego Awatara! Wiatr, którego nie złapiecie, choćbyście biegli całą wieczność.'],
                      ['Matrox', 'Patrz na strzałki wiatru. Kiedy migają, wiatr zaraz zmieni kierunek.'],
                      ['@gracz', 'Niech wieje. Ja stoję.']],
        dialogFazy: { 2: [['Wazzum', 'Dość wietrzyka! Pokaż im prawdziwą burzę!'], ['Redan', 'Ściany burzy się zamykają! Trzymaj się blisko niego!']] }
      },
      // Wejście do Wymiaru Wiatru: Wazzum wita bohaterów nad chmurami
      scenaStart: {
        sceny: [
          { postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'wazzum', x: 300, patrzy: -1, skala: 0.85, anim: 'stoi' }],
            dialog: [
              ['Matrox', 'Redan... pod nami nie ma ziemi. Tylko chmury.'],
              ['Wazzum', 'Witajcie w moim królestwie! Tu nic nie stoi w miejscu, nawet kamień.', { anim: { wazzum: 'mowi' } }],
              ['Wazzum', 'Moja próba jest prosta: utrzymajcie się na nogach. Jeśli wiatr was zdmuchnie... cóż, czeka was długi lot.', { anim: { wazzum: 'moc' } }],
              ['Redan', 'Przynajmniej uczciwie uprzedza.', { anim: { wazzum: 'stoi' } }],
              ['Wazzum', 'Uczciwość jest nudna. Ale wy mnie bawicie, więc ostrzeżenie dostajecie za darmo!', { anim: { wazzum: 'mowi' } }]
            ] }
        ]
      },
      // Po Awatarze Wiatru: powrót do Serca Wymiaru (pochwała, tajemnice żywiołów, pozwolenie na powrót), potem Nerudia
      scenaKoniec: {
        dialog: [['Redan', 'Rozwiał się... jak poranna mgła.'], ['Matrox', 'Cztery próby. Cztery. Nie wierzę, że to mówię, ale... udało się.']],
        sceny: [
          // 1. Serce Wymiaru — czterej władcy oddają bohaterom honor i zdradzają tajemnice żywiołów
          { tlo: 'assets/tla/serce-wymiaru.jpg', tloZapas: 'assets/tla/wymiar-natury.jpg', podloga: 488,
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true },
                       { postac: 'aranshe', x: 160, patrzy: -1, skala: 0.82 }, { postac: 'naquil', x: 285, patrzy: -1, skala: 0.82 },
                       { postac: 'wazzum', x: 410, patrzy: -1, skala: 0.82 }, { postac: 'ajris', x: 530, patrzy: -1, skala: 0.82 }],
            portal: { x: 80, kolor: 'bursztyn' },
            dialog: [
              ['Wazzum', 'Ha! Widzieliście? Przetrwali nawet oko burzy! Mówiłem, że są zabawni.', { anim: { wazzum: 'mowi' } }],
              ['Naquil', 'Mówiłeś, że spadną z chmur przy pierwszym podmuchu.', { anim: { naquil: 'mowi', wazzum: 'stoi' } }],
              ['Wazzum', 'Mówię wiele rzeczy.', { anim: { wazzum: 'mowi', naquil: 'stoi' } }],
              ['Aranshe', 'Cisza. Ziemia, woda, ogień i wiatr. Wszystkie cztery żywioły was zważyły.', { anim: { aranshe: 'mowi', wazzum: 'stoi' } }],
              ['Ajris', 'I żaden nie uznał was za lekkich.', { anim: { ajris: 'mowi', aranshe: 'stoi' } }],
              ['Naquil', 'Myliłem się co do was, śmiertelnicy. Nie zdarza mi się to często.', { anim: { naquil: 'mowi', ajris: 'stoi' } }],
              ['Aranshe', 'Walczyliście z naszymi sługami, a jednak nie podnieśliście ręki na nas. Szukaliście prawdy, nie zemsty. Jesteście godni.', { anim: { aranshe: 'mowi', naquil: 'stoi' }, blysk: '255,230,180' }],
              ['Redan', 'Więc pozwolicie nam wrócić do domu?', { anim: { aranshe: 'stoi' } }],
              ['Aranshe', 'Pozwolimy. Ale zanim odejdziecie, posłuchajcie czegoś, czego żaden śmiertelnik nie słyszał od tysiącleci.', { anim: { aranshe: 'mowi' } }],
              ['Aranshe', 'Orthalis i nasz wymiar to dwie strony jednej zasłony. Gdy któreś z nas rośnie w siłę, wasz świat to czuje.', { anim: { aranshe: 'mowi' } }],
              ['Naquil', 'Gdy ja przeważam, u was przychodzą ulewy i powodzie. Gdy słabnę, rzeki wysychają.', { anim: { naquil: 'moc', aranshe: 'stoi' } }],
              ['Ajris', 'Moja pora to wasze lato i susza. Wazzum przynosi jesienne wichury, a zimą wszyscy cichniemy, żeby Aranshe mogła odpocząć pod śniegiem.', { anim: { ajris: 'moc', naquil: 'stoi' } }],
              ['Wazzum', 'Wy nazywacie to porami roku. My nazywamy to oddechem.', { anim: { wazzum: 'mowi', ajris: 'stoi' } }],
              ['Aranshe', 'Tam, gdzie zasłona jest najcieńsza, nasza moc przecieka do waszego świata. Wulkany, trzęsienia ziemi, sztormy na morzu... to szwy między światami.', { anim: { aranshe: 'mowi', wazzum: 'stoi' } }],
              ['Matrox', 'Czyli sekta szukała właśnie takiego szwu. Pod górami Nerudii.'],
              ['Aranshe', 'Tak. I rozdarła go siłą.', { anim: { aranshe: 'gniew' }, wstrzas: 8 }],
              ['Ajris', 'Wasi czarodzieje też czerpią moc przez te szczeliny. Dlatego najsilniejsi rodzą się u stóp gór, nad morzem i w cieniu wulkanów.', { anim: { ajris: 'mowi', aranshe: 'stoi' } }],
              ['Naquil', 'A żywiołaki rodzą się tam, gdzie w jednym miejscu Orthalis zbierze się za dużo naszej mocy. Nie są złe. To nadmiar, który szuka drogi do domu.', { anim: { naquil: 'mowi', ajris: 'stoi' } }],
              ['Redan', 'A my je zabijaliśmy...', { anim: { naquil: 'stoi' } }],
              ['Aranshe', 'Odsyłaliście je. Śmierć żywiołaka to tylko powrót do naszego wymiaru.', { anim: { aranshe: 'mowi' } }],
              ['Wazzum', 'I jeszcze jedno, skoro już jesteśmy tacy rozmowni.', { anim: { wazzum: 'mowi', aranshe: 'stoi' } }],
              ['Wazzum', 'Ostatnio ktoś szarpie zasłonę i wyrywa przez nią nasze dzieci. To nie my. I nie wy.', { anim: { wazzum: 'moc' }, wstrzas: 6 }],
              ['Wazzum', 'Ktoś po waszej stronie. Śmiertelnik, który nie powinien mieć takiej mocy.', { anim: { wazzum: 'mowi' } }],
              ['Naquil', 'Wazzum.', { anim: { naquil: 'gniew', wazzum: 'stoi' } }],
              ['Wazzum', 'Co? Zasłużyli, żeby wiedzieć.', { anim: { wazzum: 'mowi', naquil: 'stoi' } }],
              ['Aranshe', 'Dość. To sprawa na inny czas. Powiedzcie królom Orthalis, że żywioły nie są ich wrogami. I strzeżcie szwów.', { anim: { aranshe: 'mowi', wazzum: 'stoi' } }],
              ['@gracz', 'Przekażemy. Dziękujemy... za próby. I za prawdę.'],
              ['Aranshe', 'Idźcie. Nerudia na was czeka.', { anim: { aranshe: 'portal' }, portal: true, blysk: '255,190,90' }],
              ['Matrox', 'Pierwszy portal, przez który przechodzę z przyjemnością.', { znika: true, wstrzas: 8 }]
            ] },
          // 2. Sala tronowa Nerudii — bohaterowie opowiadają wszystko królowi Thorvaldowi
          { tlo: 'assets/tla/tron-nerudii.jpg', tloZapas: 'assets/tla/hala-nerudii.jpg',
            postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'thorvald', x: 230, patrzy: -1, anim: 'stoi' },
                       { postac: 'ondar', x: 370, patrzy: -1 }, { postac: 'straznik_nerudii', x: 470, patrzy: -1 }],
            dialog: [
              ['Thorvald', 'Na brody przodków! Żyjecie! Zwiadowcy przysięgali, że szyb zapadł się razem z wami.', { anim: { thorvald: 'wita' } }],
              ['Ondar', 'Góra drżała trzy dni i trzy noce. Myśleliśmy, że Matka Ziemia pochłonęła wszystko pod nami.', { anim: { ondar: 'mowi', thorvald: 'stoi' } }],
              ['Redan', 'Prawie. Zabrała nas do Wymiaru Żywiołów, przed oblicze czterech władców.', { anim: { ondar: 'stoi' } }],
              ['Thorvald', 'Czterech...? Siadajcie. Mówcie wszystko, od samego początku.', { anim: { thorvald: 'rozkaz' } }],
              ['Matrox', 'Ołtarz się obudził. Aranshe ukarała sektę na miejscu. Kapłan nie zdążył nawet krzyknąć.', { anim: { thorvald: 'stoi' } }],
              ['Redan', 'Bogowie uznali nas za wspólników. Musieliśmy przejść cztery próby: ziemi, wody, ognia i wiatru.'],
              ['Ondar', 'I przeszliście wszystkie? Śmiertelnicy?', { anim: { ondar: 'kostur' } }],
              ['Matrox', 'Ledwo. Feniks odrodził się z popiołu, a wiatr zmieniał kierunek, jakby miał nas dość.', { anim: { ondar: 'stoi' } }],
              ['Redan', 'Ale ważniejsze jest to, co nam powiedzieli. Żywioły nie są naszymi wrogami. To sekta rozdarła zasłonę w waszych górach i zachwiała równowagą.'],
              ['Redan', 'Wulkany, trzęsienia ziemi i sztormy to miejsca, gdzie zasłona jest najcieńsza. Trzeba ich pilnować, zanim ktoś inny spróbuje tego samego.'],
              ['Ondar', 'Więc dlatego góra śpiewała... Spiszę to wszystko, mój królu. Każde słowo.', { anim: { ondar: 'mowi' } }],
              ['Matrox', 'I jeszcze jedno. Władca Wichrów powiedział, że ktoś szarpie zasłonę i porywa żywiołaki. Nie bogowie i nie my. Ktoś z naszego świata, kto nie powinien mieć takiej mocy.', { anim: { ondar: 'stoi' } }],
              ['Thorvald', 'To mi się nie podoba. Ani trochę.', { anim: { thorvald: 'mowi' } }],
              ['Strażnik Nerudii', 'Podwoję straże przy starych szybach, mój królu.', { anim: { straznik_nerudii: 'salut', thorvald: 'stoi' } }],
              ['Thorvald', 'Zrób to. Ale dziś świętujemy. Nerudia ma wobec was dług, którego nie spłaci złotem. Wasi królowie dostaną stal, topory i moje słowo.', { anim: { thorvald: 'mowi', straznik_nerudii: 'stoi' } }],
              ['Thorvald', 'Za tych, którzy stanęli przed bogami i wrócili!', { anim: { thorvald: 'toast' } }],
              ['@gracz', 'Za Nerudię. I za równowagę.']
            ] }
        ]
      }
    }
  ]
});
