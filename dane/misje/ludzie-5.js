// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 5: Dzieci Ziemi
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; nowe pola opisane w ludzie-4.js)
//  Nowe w tej misji: boss zmienia wygląd w 2. fazie (bossowie.js → fazy: animacja, klatki).
// ============================================================

MISJA('ludzie-5', {
  nazwa: 'Dzieci Ziemi',
  ilustracja: 'assets/misje/ludzie-5.jpg',
  opis: 'Kostur Wortesa leczy wilkołaki schwytane w Krainie Trzech Koron, a Kazoran świętuje. Królowie wysyłają bohaterów do krasnoludzkiej Nerudii, która wreszcie otworzyła bramy.\n' +
        'Krasnoludy dziękują za oczyszczony szlak, ale same mają kłopot: z kopalń znikają surowce, a po przedmieściach chodzą prorocy sekty, która nazywa siebie Dziećmi Ziemi.\n' +
        'Stary mędrzec Ondar pokazuje tablice odkopane pod stolicą. Mówią o czterech żywiołach — i o tym, że z ich bóstwami nie wolno rozmawiać.',
  cele: ['Wysłuchaj Ondara', 'Zbadaj kopalnie Nerudii', 'Powstrzymaj Proroka Dzieci Ziemi'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 11,
  mnoznikPD: 1.55,
  muzyka: 'assets/muzyka/Ludzie_5.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/kopalnie-nerudii.jpg',
    kolorDrogi: '#342a22',
    kolorTrawy: '#16130f'
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Opuszczone szyby', fale: [['kultysta', 'odstepca'], ['odstepca', 'wedrowiec', 'kultysta'], ['odstepca', 'odstepca', 'kultysta']],
      dialog: [['Matrox', 'Wózki pełne rudy... porzucone. Ktoś przepędził stąd górników.'], ['Redan', 'Albo przeciągnął ich na swoją stronę.']] },
    { x: 3700, nazwa: 'Kamienne kapliczki', fale: [['kultysta', 'kultysta', 'odstepca'], ['zywiolak', 'kultysta'], ['odstepca', 'wedrowiec', 'wedrowiec', 'kultysta']],
      dialog: [['Redan', 'Kapliczki z kamieni... i to coś się porusza! Żywy kamień!'], ['Matrox', 'Żywiołak. Ondar mówił, że to słudzy bóstw. Ktoś je tu wzywa.']] },
    { x: 5900, nazwa: 'Skradzione skrzynie', fale: [['odstepca', 'odstepca', 'kultysta', 'kultysta'], ['zywiolak', 'odstepca', 'wedrowiec'], ['zywiolak', 'kultysta', 'kultysta']],
      dialog: [['Matrox', 'Skrzynie z kryształami i rudą z całej Nerudii. Tu trafia wszystko, co zniknęło.']] },
    { x: 8100, nazwa: 'Serce sekty', fale: [['zywiolak', 'zywiolak'], ['odstepca', 'odstepca', 'kultysta', 'wedrowiec'], ['zywiolak', 'odstepca', 'kultysta', 'kultysta']],
      dialog: [['Redan', 'Słyszysz? Ktoś śpiewa w głębi tunelu.'], ['Matrox', 'Modlitwa. Zaraz poznamy ich proroka.']] }
  ],
  wedrowcy: [[2400, 'odstepca'], [2600, 'kultysta'], [4600, 'wedrowiec'], [4800, 'odstepca'], [6800, 'kultysta'], [7000, 'odstepca'], [9000, 'zywiolak'], [9200, 'kultysta']],

  boss: {
    id: 'prorok',
    x: 10400,
    platformy: [],
    dialogStart: [['Prorok', 'Obcy w sercu góry... Matka Ziemia czuje wasze kroki.'],
                  ['Prorok', 'Krasnoludy zapomniały, czyimi są dziećmi. My pamiętamy!'],
                  ['@gracz', 'Kradniecie własnemu ludowi i wzywacie siły, których nie rozumiecie. To się kończy tutaj.']],
    dialogFazy: { 2: [['Prorok', 'Rozbiliście kryształy? Więc niech strop góry spadnie wam na głowy!']],
                  3: [['Prorok', 'Matko, okryj mnie skałą! Niech poznają twój gniew!']] }
  },

  scenaStart: {
    sceny: [
      // 1. Kazoran — radość po uleczeniu wilkołaków
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'kaz', x: 200 }, { postac: 'mael', x: 330 }],
        dialog: [
          ['Kaz', 'Cały Kazoran o niczym innym nie mówi. Kostur działa! Dziś rano kolejnych dwunastu wróciło do swoich rodzin.'],
          ['Mael', 'Ludzie, którzy jeszcze tydzień temu wyli do księżyca, płaczą teraz w ramionach swoich dzieci. To wasza zasługa.'],
          ['Redan', 'I Broksa, Wasza Wysokość. Bez niego nigdy byśmy nie dotarli do Wortesa.'],
          ['Matrox', 'Trzeba jednak pamiętać: leczymy tych, których złapiemy w Krainie Trzech Koron. Dalej na świecie klątwa wciąż żyje.'],
          ['Kaz', 'Wiem. Tam wilkołaki będą się zdarzać rzadziej, ale się zdarzą. Wyślę wieści do dalekich krain.'],
          ['Kaz', 'Najważniejsze, że szlak do Nerudii jest wolny. Krasnoludy otworzyły bramy i proszą o spotkanie.'],
          ['Mael', 'Bez Nerudii nie odzyskamy Valdoru. Potrzebujemy ich stali i ich wojowników. Jedźcie do nich jako nasi posłowie.'],
          ['Redan', 'Ruszamy o świcie.']
        ] },
      // 2. Brama Nerudii
      { tlo: 'assets/tla/brama-nerudii.jpg', podloga: 500,
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'straznik_nerudii', x: 220, patrzy: -1, anim: 'salut' }],
        dialog: [
          ['Strażnik Nerudii', 'Stać! A... to wy! Rycerz z Valdoru i Kruk króla Kaza. Witajcie w Nerudii!', { anim: { straznik_nerudii: 'salut' } }],
          ['Strażnik Nerudii', 'Pierwsza karawana od miesięcy przeszła wczoraj szlakiem bez jednej straty. Cała twierdza wznosi za was toasty.', { anim: { straznik_nerudii: 'mowi' } }],
          ['Redan', 'Przybywamy w imieniu królów Kazoranu i Valdoru. Słyszeliśmy, że nie mogliście pomóc na szlaku.'],
          ['Strażnik Nerudii', 'Nie mogliśmy i wstyd nam za to. Mamy własną biedę. Z kopalń znika ruda, kryształy, nawet narzędzia.'],
          ['Strażnik Nerudii', 'A po przedmieściach chodzą tacy jedni... prorocy. Nazywają się Dziećmi Ziemi i głoszą, że Matka Ziemia wzywa krasnoludy do domu.'],
          ['Matrox', 'Czczenie ziemi to jeszcze nie zbrodnia.'],
          ['Strażnik Nerudii', 'Nie. Ale tam, gdzie przejdą prorocy, potem znikają skrzynie. Mędrzec Ondar chce się z wami widzieć. Prowadzę.', { anim: { straznik_nerudii: 'mowi' } }]
        ] },
      // 3. Wielka hala — Ondar i tablice
      { tlo: 'assets/tla/hala-nerudii.jpg', podloga: 505,
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'ondar', x: 230, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Ondar', 'Podejdźcie, młodzi. Moje oczy są stare, ale wciąż widzą, kto niesie światło. A wy niesiecie go sporo.', { anim: { ondar: 'mowi' } }],
          ['Ondar', 'Nazywam się Ondar Kamienna Broda. Pół wieku temu nasi archeolodzy odkopali pod stolicą te oto tablice.', { anim: { ondar: 'tablica' } }],
          ['Ondar', 'Opowiadają o czterech żywiołach: ziemi, wodzie, ogniu i powietrzu. Każdy ma swoje bóstwo.'],
          ['Ondar', 'Matka Ziemia Aranshe. Pan Wody Naquil. Władca Wichrów Wazzum. I Bogini Ognia Ajris.', { anim: { ondar: 'kostur' } }],
          ['Matrox', 'Bogowie... Jak Wortes, którego spotkaliśmy w Wymiarze Natury?'],
          ['Ondar', 'Podobnie. Natura ma swój wymiar, a żywioły swój — Wymiar Żywiołów, podzielony na cztery krainy.', { anim: { ondar: 'mowi' } }],
          ['Ondar', 'Część ich mocy przenika do naszego świata. Stąd ogień w palenisku, woda w rzekach, wiatr nad górami i ziemia pod naszymi stopami.'],
          ['Ondar', 'Z tej samej mocy czerpią czarodzieje. Zwykle uczą się jednego żywiołu, a pozostałych tylko liznąć.'],
          ['Ondar', 'Bóstwa mają też sługi: żywiołaki. Małe awatary ognia, wody, wiatru... i kamienia.'],
          ['Redan', 'A co tablice mówią o krasnoludach?'],
          ['Ondar', 'Że jesteśmy dziećmi Matki Ziemi. Wyrzeźbionymi ze skały przez Aranshe w dniu, gdy góry były młode.', { anim: { ondar: 'tablica' } }],
          ['Ondar', 'Ale tablice mówią też coś ważniejszego. Ostrzegają: nie wolno przyzywać tych sił ani z nimi rozmawiać. Żywioł nie zna litości.'],
          ['Ondar', 'Dzieci Ziemi czytają tylko połowę tablic. Tę, która im pasuje. I od tamtej pory z kopalń znika wszystko, co cenne.', { anim: { ondar: 'mowi' } }],
          ['Matrox', 'Więc zejdziemy do kopalń i zobaczymy, dokąd to wszystko trafia.'],
          ['Ondar', 'Uważajcie. Jeśli oni naprawdę wzywają żywiołaki, nie spotkacie tam tylko ludzi z kilofami.']
        ] },
      // 4. Kopalnie
      { postacie: [{ postac: 'matrox', x: 140, towarzysz: true }],
        dialog: [
          ['Redan', 'Kopalnie wschodniego zbocza. Według strażników tu znikały pierwsze skrzynie.'],
          ['Matrox', 'Cicho tu jak w grobowcu. Za cicho jak na kopalnię.']
        ] }
    ]
  },

  scenaKoniec: {
    postacie: [{ postac: 'matrox', x: -110, towarzysz: true }],
    dialog: [
      ['Prorok', 'Głupcy... Myślicie, że to koniec?'],
      ['Prorok', 'Ołtarz jest prawie gotowy. Każdy kryształ, każda bryła rudy... wszystko dla niej.'],
      ['Prorok', 'Gdy Aranshe usłyszy wołanie swoich dzieci... góry same się otworzą...'],
      ['Matrox', 'Ołtarz? Gdzie?! Mów!'],
      ['Redan', 'Za późno. Odszedł.'],
      ['Matrox', 'Musimy natychmiast powiedzieć o tym Ondarowi.']
    ],
    sceny: [
      { tlo: 'assets/tla/hala-nerudii.jpg', podloga: 505,
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'ondar', x: 230, patrzy: -1, anim: 'mowi' }, { postac: 'straznik_nerudii', x: 360, patrzy: -1 }],
        dialog: [
          ['Ondar', 'Ołtarz dla Aranshe... Na brody przodków. Oni chcą z nią rozmawiać.'],
          ['Redan', 'Prorok nie żyje, ale jego wyznawcy wciąż gdzieś tam są. I mają skradzione kryształy.'],
          ['Ondar', 'Jeśli Matka Ziemia odpowie, nie będzie pytać, kto wołał w dobrej wierze. Ziemia się zatrzęsie — i nie tylko w Nerudii.', { anim: { ondar: 'kostur' } }],
          ['Strażnik Nerudii', 'Wyślę zwiadowców do wszystkich szybów. Znajdziemy ten ołtarz.', { anim: { straznik_nerudii: 'salut' } }],
          ['Ondar', 'A wy odpocznijcie, młodzi. Nerudia jest wam winna więcej, niż potrafi spłacić. Nasz król będzie chciał was poznać.']
        ] }
    ]
  }
});
