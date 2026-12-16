// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 11: Turniej Trzech Koron
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Dwie walki na Wielkiej Arenie: półfinał (gracz wybiera rywala) i finał (rywal losowany z pozostałych).
//  boss.turniej: 'polfinal' / 'final'; walka kończy się przy 10% zdrowia (PORADNIK, sekcja 48).
//  TURNIEJ.dialogi['gracz>rywal'] = { start, wygrana, przegrana } — rozmowy przed walką, po wygranej i po przegranej.
// ============================================================

window.TURNIEJ = {
  opisy: {
    harlan: 'Ogień: pociski, ściana ognia, wybuch żaru, meteory. Po kilku czarach przegrzewa się, potem jest bezbronny.',
    nadina: 'Woda: lodowe odłamki, fala, lodowe pułapki, lecząca mgła (ogień ją gasi).',
    redan: 'Stal: cięcia, tarcza ogłusza, szarża. W postawie obronnej blokuje z przodu — zajdź go od tyłu.',
    matrox: 'Cień: noże, trucizna, krok w cień za plecy. Potrafi zniknąć i wyjść jako jeden z trzech cieni.'
  },
  scenaFinalu: { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true },
  zapowiedzFinalu: [
    ['Herold', 'Ludu Trzech Koron! Wielki finał Turnieju!'],
    ['Herold', '{gracz} pokonał w półfinale {pokonany}, a teraz zmierzy się z: {rywal}!'],
    ['Herold', 'Zwycięzca zostanie Championem Trzech Koron. Walczcie!']
  ],
  dialogi: {
    'harlan>nadina': {
      start: [["Harlan", "Nareszcie! Zawsze chciałem sprawdzić, kto z nas jest lepszy."], ["Nadina", "Uczeń przeciw nauczycielce. Nie płacz potem, Harlan."]],
      wygrana: [["Nadina", "No proszę... Ogień nauczył się czekać. Jestem z ciebie dumna."], ["Harlan", "Ugasiłem... mistrzynię wody? Muszę to zapisać."]],
      przegrana: [["Nadina", "Jeszcze nie dziś, uczniu. Wracaj do ćwiczeń."], ["Harlan", "Następnym razem nie dam się zamrozić."]]
    },
    'harlan>redan': {
      start: [["Redan", "Ty jesteś tym księciem, którego uczy Nadina? Pokaż, czego cię nauczyła."], ["Harlan", "Rycerz z Valdoru. Słyszałem o tobie. Zobaczymy, czy tarcza wytrzyma ogień."]],
      wygrana: [["Redan", "Dobry ogień, książę. Nadina dobrze cię wyszkoliła."], ["Harlan", "Tarcza była twarda. Ale ogień jest cierpliwy."]],
      przegrana: [["Redan", "Zabrakło ci cierpliwości, książę. Tarcza zawsze czeka na swój moment."], ["Harlan", "Następnym razem stopię ją razem z tobą."]]
    },
    'harlan>matrox': {
      start: [["Matrox", "Książę w czerwonej szacie. Widać cię z drugiego końca areny."], ["Harlan", "A ciebie nie widać wcale. To ma być walka czy zabawa w chowanego?"]],
      wygrana: [["Matrox", "Hm. Ogień w końcu mnie znalazł. Niezły jesteś, książę."], ["Harlan", "Spaliłem wszystkie cienie po kolei. Prawdziwy był ostatni."]],
      przegrana: [["Matrox", "Patrzyłeś nie tam, gdzie trzeba. Jak wszyscy."], ["Harlan", "Następnym razem podpalę całą arenę."]]
    },
    'nadina>harlan': {
      start: [["Harlan", "Mistrzyni przeciw uczniowi. Nie będę się hamował, Nadina."], ["Nadina", "Na to liczę. Pokaż, czego się nauczyłeś."]],
      wygrana: [["Nadina", "Dobrze walczyłeś. Ale woda zawsze gasi ogień, jeśli ma cierpliwość."], ["Harlan", "Pierwszy raz się cieszę, że przegrałem. Z tobą."]],
      przegrana: [["Harlan", "Uczeń przerósł mistrzynię! Ojciec mi nie uwierzy."], ["Nadina", "Uwierzy. Sama mu powiem. Dobra robota, Harlan."]]
    },
    'nadina>redan': {
      start: [["Redan", "Nadina! Nie myślałem, że kiedyś staniemy naprzeciw siebie."], ["Nadina", "Ja też nie. Ale nie dam ci wygrać tylko dlatego, że jesteś moim przyjacielem."]],
      wygrana: [["Redan", "Lód na mojej tarczy... Wygrałaś uczciwie, przyjaciółko."], ["Nadina", "Pamiętasz most w Valdorze? Wtedy też ty zatrzymywałeś ciosy, a ja zamrażałam resztę."]],
      przegrana: [["Redan", "Wybacz, Nadino. Tarcza nauczyła się już radzić sobie z wodą."], ["Nadina", "Następnym razem zamrożę ją razem z ręką."]]
    },
    'nadina>matrox': {
      start: [["Matrox", "Czarodziejka, która uratowała nam skórę w Krainie Arkanicznej. Szkoda, że muszę ją pokonać."], ["Nadina", "Nie tak szybko, Matrox. Twoje cienie nie skryją się przed mgłą."]],
      wygrana: [["Matrox", "Mgła... Wiedziałem, że to będzie problem. Brawo, Nadino."], ["Nadina", "Zamarznięty cień jest bardzo łatwy do znalezienia."]],
      przegrana: [["Matrox", "Za wolno, Nadino. Za wolno jak lodowiec."], ["Nadina", "Lodowiec też w końcu dociera tam, gdzie chce."]]
    },
    'redan>harlan': {
      start: [["Harlan", "Sir Redan. Ojciec mówił, że jesteś najlepszym rycerzem Trzech Koron."], ["Redan", "Twój ojciec przesadza. Ale nie będę się oszczędzał, książę."]],
      wygrana: [["Harlan", "Twoja tarcza... nie topi się. To niesprawiedliwe."], ["Redan", "Dobrze walczyłeś. Za kilka lat to ty będziesz mnie uczył."]],
      przegrana: [["Harlan", "Rycerz Valdoru pokonany przez krasnoludzkiego księcia! Zapiszą to w kronikach!"], ["Redan", "Zapiszą. Ogień był silniejszy od stali."]]
    },
    'redan>nadina': {
      start: [["Nadina", "Redan... Nie myślałam, że staniemy naprzeciw siebie."], ["Redan", "Bez litości, Nadino. Tak jak na moście w Valdorze."]],
      wygrana: [["Nadina", "Dobrze, dobrze... Wygrałeś. Ale lód na twojej tarczy zostanie na długo."], ["Redan", "Zawsze byłaś za szybka. Dziś tarcza była szybsza."]],
      przegrana: [["Nadina", "Wybacz, przyjacielu. Woda zawsze znajdzie szczelinę w tarczy."], ["Redan", "I zawsze znajdowała. Brawo, Nadino."]]
    },
    'redan>matrox': {
      start: [["Matrox", "No to mamy problem, Redan. Pół Valdoru postawiło na ciebie, a drugie pół na mnie."], ["Redan", "Wiem. Nie zawiedźmy żadnej połowy, Jeremiaszu."]],
      wygrana: [["Matrox", "Cicho z tym imieniem! Dobra... wygrałeś. Ale tylko dlatego, że cię znam."], ["Redan", "Znam twoje cienie od Czarnoboru. Wiedziałem, gdzie wyjdziesz."]],
      przegrana: [["Matrox", "Za każdym razem stajesz tyłem do cienia, Redan. Ile razy ci mówiłem?"], ["Redan", "Za dużo razy. Dobra walka, przyjacielu."]]
    },
    'matrox>harlan': {
      start: [["Harlan", "Złodziej z Kazoranu? Na turnieju championów?"], ["Matrox", "Były złodziej. Teraz dowodzę Cieniami. Zaraz zobaczysz różnicę, książę."]],
      wygrana: [["Harlan", "Gdzie ty... Skąd wyszedłeś?! Dobra, przyznaję, jesteś dobry."], ["Matrox", "Za dużo ognia, za mało patrzenia. Ćwicz, książę."]],
      przegrana: [["Harlan", "Mam cię! Ogień zawsze znajdzie cień."], ["Matrox", "Hm. Dobrze. Pierwszy raz ktoś spalił mi wszystkie trzy."]]
    },
    'matrox>nadina': {
      start: [["Nadina", "Matrox. Wiem, że zaraz znikniesz. Nie zdziwię się."], ["Matrox", "To zdziw się, gdzie się pojawię."]],
      wygrana: [["Nadina", "Zamroziłam pustą mgłę... Dobra, wygrałeś, cieniu."], ["Matrox", "Zawsze patrz za siebie, Nadino. Mówiłem ci to już w Valdorze."]],
      przegrana: [["Nadina", "Lód nie musi cię widzieć. Wystarczy, że jest wszędzie."], ["Matrox", "Zimno... Bardzo zimno. Brawo."]]
    },
    'matrox>redan': {
      start: [["Redan", "Wiedziałem, że się spotkamy, przyjacielu."], ["Matrox", "Ja też. Ostrzegam: nie będę udawał, że cię nie znam, Redan."]],
      wygrana: [["Redan", "Ugh... Za plecami. Jak zawsze za plecami. Dobra robota, Jeremiaszu."], ["Matrox", "Cicho z tym imieniem! Ale dzięki, Redan."]],
      przegrana: [["Redan", "Za każdym razem wychodzisz z tej samej strony, przyjacielu."], ["Matrox", "Następnym razem wyjdę z obu."]]
    }
  }
};

MISJA('krasnoludy-11', {
  nazwa: 'Turniej Trzech Koron',
  ilustracja: 'assets/misje/krasnoludy-11.jpg',
  opis: 'Harlan i Nadina wracają do Nerudii z wieściami o kopule nad Puszczą Katurską.\n' +
        'Król Thorvald ma dla nich jeszcze jedno wyzwanie: Turniej Trzech Koron na Wielkiej Arenie w Kazoranie.\n' +
        'Wybierz, kim walczysz w półfinale i finale. Walka kończy się, gdy komuś zostanie 10% zdrowia.',
  cele: ['Wygraj półfinał (sam wybierasz rywala)', 'Wygraj finał i zostań Championem Trzech Koron'],

  bohater: 'harlan',
  grywalni: ['harlan', 'nadina', 'redan', 'matrox'],
  bezTowarzysza: true,
  zapiszChampiona: true,   // zwycięzca zostaje Championem — gra nim Rozdział 12 (pole championem)
  skalujDoBohatera: true,
  poziom: 18,
  poziomStatow: 17,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  pdZaUkonczenie: 13550,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 3,
  muzyka: 'assets/muzyka/Krasnoludy_11.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: PÓŁFINAŁ =====================
    {
      nazwaEtapu: 'Półfinał', podtytulEtapu: 'Wielka Arena, Kazoran',
      tlo: { obraz: 'assets/tla/wielka-arena.jpg', kolorDrogi: '#c8a878', kolorTrawy: '#b09060' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/sala-oreza.jpg', bezBohatera: true, portal: { ekranX: 860, kolor: 'bursztyn' },
            postacie: [{ postac: 'nadina', ekranX: 180, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 270, patrzy: 1, anim: 'stoi' },
                       { postac: 'durgan', ekranX: 520, patrzy: -1, anim: 'stoi' }, { postac: 'barny', ekranX: 640, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Durgan', 'Wstałem, choć kości mówią co innego. Dziękuję wam. Za mur, za bramę i za to, że nie pozwoliliście mi zabić własnych ludzi.', { anim: { durgan: 'mowi' } }],
              ['Durgan', 'Pomogliście już dość. Wracajcie do Nerudii i powiedzcie Thorvaldowi, co zaszło w Miedzianym Orężu.', { anim: { durgan: 'stoi' } }],
              ['Nadina', 'A kopuła? Zulin?', { anim: { nadina: 'mowi' } }],
              ['Durgan', 'Kopuła nie zniknie przez jedną noc. Nerudia musi wiedzieć, co nas czeka.', { anim: { nadina: 'stoi', durgan: 'mowi' } }],
              ['Barny', 'Otworzę wam drogę. Ostatni raz w tym miesiącu, obiecuję moim kościom.', { anim: { durgan: 'stoi', barny: 'czar' }, portal: true, wstrzas: 3 }]
            ] },
          { tlo: 'assets/tla/tron-nerudii.jpg', tloZapas: 'assets/tla/hala-nerudii.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 290, patrzy: 1, anim: 'stoi' },
                       { postac: 'thorvald', ekranX: 600, patrzy: -1, anim: 'stoi' }, { postac: 'ondar', ekranX: 720, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Thorvald', 'Kopuła z ciał poległych... Trzy plemiona w jednym. Durgan zniewolony. Na brodę mego ojca, co się dzieje z tym światem?', { anim: { thorvald: 'mowi' } }],
              ['Thorvald', 'Niewiele możemy zrobić. Czekać, aż trolle uderzą. Nerudia i Miedziany Oręż będą się zbroić.', { anim: { thorvald: 'rozkaz' } }],
              ['Ondar', 'Krasnoludy od wieków żyły w zgodzie, młodzi. Choć kiedyś czterej bracia postanowili się rozstać.', { anim: { thorvald: 'stoi', ondar: 'mowi' } }],
              ['Ondar', 'Tak powstały cztery królestwa krasnoludów: Nerudia, Miedziany Oręż, Żelazny Młot i Kazorak.', { anim: { ondar: 'mowi' } }],
              ['Thorvald', 'Z Miedzianym Orężem mamy kontakt. Ale co słychać w Żelaznym Młocie i Kazoraku, nie wie ani Nerudia, ani Durgan.', { anim: { ondar: 'stoi', thorvald: 'mowi' } }],
              ['Ondar', 'Ostatnie spotkanie czterech królestw było tak dawno, że dzisiejsi królowie byli wtedy dziećmi.', { anim: { thorvald: 'stoi', ondar: 'mowi' } }],
              ['Thorvald', 'Ale dość o starych czasach. Nadino, jak sprawował się mój syn?', { anim: { ondar: 'stoi', thorvald: 'mowi' } }],
              ['Nadina', 'Na początku? Porywczy, nieposłuszny, kłótliwy. Przez niego trolle porwały mnie w Północnej Puszczy.', { anim: { thorvald: 'stoi', nadina: 'mowi' } }],
              ['Nadina', 'Ale nauczył się czekać. Pod Miedzianym Orężem walczył jak prawdziwy mag. Jestem z niego dumna.', { anim: { nadina: 'mowi' } }],
              ['Harlan', 'Było dużo ognia, ojcze. I dużo błędów. Ale niczego nie żałuję. No, może tej Północnej Puszczy.', { anim: { nadina: 'stoi', harlan: 'mowi' } }],
              ['Thorvald', 'Dobrze. Bo za tydzień w Kazoranie zaczyna się Turniej Trzech Koron.', { anim: { harlan: 'stoi', thorvald: 'wita' } }],
              ['Thorvald', 'Raz na trzy lata najbardziej znane postacie krainy walczą o tytuł Championa. Sześćdziesięciu czterech uczestników, pojedynek za pojedynkiem, aż do finału.', { anim: { thorvald: 'mowi' } }],
              ['Thorvald', 'Wasze imiona są na liście. Macie tydzień na przygotowania.', { anim: { thorvald: 'rozkaz' } }]
            ] },
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', ekranX: 150, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 250, patrzy: 1, anim: 'stoi' },
                       { postac: 'redan', ekranX: 640, patrzy: -1, anim: 'stoi' }, { postac: 'matrox', ekranX: 760, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Herold', 'Ludu Trzech Koron! Witajcie na Wielkiej Arenie w Kazoranie!', { tytul: ['Tydzień później', 'Wielka Arena, Kazoran', 2.6] }],
              ['Herold', 'Sześćdziesięciu czterech śmiałków stanęło do walki. Po trzydziestu dwóch pojedynkach zostało szesnastu, potem ośmiu...'],
              ['Nadina', 'Nie trafiliśmy na siebie w eliminacjach, Harlan. Nikt nie wie, z kim walczy, aż do ostatniej chwili.', { anim: { nadina: 'mowi' } }],
              ['Herold', 'A teraz czwórka najlepszych! Nadina z Nerudii, Harlan, książę Nerudii, Sir Redan z Valdoru i Matrox z Kazoranu!', { anim: { nadina: 'stoi' } }],
              ['Redan', 'Nadina! Wiedziałem, że dojdziesz tak daleko.', { anim: { redan: 'stoi' } }],
              ['Matrox', 'A to pewnie słynny uczeń. Ogień, co? Zobaczymy.', { anim: { matrox: 'stoi' } }],
              ['Harlan', 'Zobaczymy, cieniu.', { anim: { harlan: 'zly' } }],
              ['Herold', 'Półfinały! Niech zawodnicy staną na arenie!', { anim: { harlan: 'stoi' } }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: { turniej: 'polfinal', x: 900, platformy: [] }
    },
    // ===================== ETAP II: FINAŁ =====================
    {
      nazwaEtapu: 'Finał', podtytulEtapu: 'O tytuł Championa Trzech Koron',
      tlo: { obraz: 'assets/tla/wielka-arena.jpg', kolorDrogi: '#c8a878', kolorTrawy: '#b09060' },
      start: 320,
      scenaStart: null,
      fazy: [],
      wedrowcy: [],
      boss: { turniej: 'final', x: 900, platformy: [] },
      scenaKoniec: {
        sceny: [
          { tlo: 'assets/tla/wielka-arena.jpg', bezBohatera: true,
            postacie: [{ postac: '@gracz', ekranX: 480, patrzy: 1, anim: 'stoi' },
                       { postac: 'mael', ekranX: 640, patrzy: -1, anim: 'stoi' }, { postac: 'kaz', ekranX: 740, patrzy: -1, anim: 'stoi' }, { postac: 'thorvald', ekranX: 840, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Herold', 'Ludu Trzech Koron! Championem Turnieju zostaje... {gracz}!'],
              ['Mael', 'Pięknie walczyłeś. Valdor oddaje ci cześć.'],
              ['Kaz', 'Kazoran także. Rzadko widujemy takie walki na tej arenie.'],
              ['Thorvald', 'Ale to jeszcze nie koniec. Turniej Trzech Koron ma jeszcze jedną tradycję.', { anim: { thorvald: 'rozkaz' } }],
              ['Mael', 'Champion musi przejść ostatnią próbę. Dopiero wtedy tytuł będzie naprawdę twój.'],
              ['Kaz', 'Odpocznij. Jutro dowiesz się, czym ona jest.']
            ] }
        ]
      }
    }
  ]
});
