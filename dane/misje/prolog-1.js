// ============================================================
//  MISJA: Prolog — Czerwona Przełęcz
//  Aby zrobić nową misję: skopiuj ten plik, zmień nazwę pliku i id
//  w pierwszej linijce (np. MISJA('ludzie-1', {...})), a potem w
//  dane/kampanie.js ustaw tej misji dostepna: true.
//
//  Dialog: każda linijka to ['Kto mówi', 'Tekst', 'plik z głosem (opcjonalnie)']
//  np. ['Kapitan', 'Rekrucie Redan!', 'assets/glosy/prolog-1/kapitan-01.mp3']
// ============================================================

MISJA('prolog-1', {
  nazwa: 'Czerwona Przełęcz',
  ilustracja: 'assets/misje/prolog-1.jpg',   // obrazek nad opisem w zakładce Kampania
  // Opis fabularny w zakładce Kampania. Każdy akapit oddziel znakiem \n
  opis: 'Orthalis.\n' +
        'Świat, w którym pradawne moce przenikają ziemię, a mityczne stworzenia wciąż przemierzają dzikie krainy.\n' +
        'Przez wieki rasy budowały królestwa, zawierały sojusze i toczyły wojny o ziemię oraz wpływy.\n' +
        'Lecz ostatnimi czasy coś poruszyło siły, które od dawna miały pozostawać uśpione.\n' +
        'Nasza historia rozpoczyna się w królestwie Valdoru, gdzie nowy rekrut o imieniu Redan dołącza do królewskiej armii.',
  cele: ['Dotrzyj do osady bandytów na Czerwonej Przełęczy', 'Pokonaj Garrosa, Pana Czerwonej Przełęczy'],

  bohater: 'redan',          // z dane/bohaterowie.js
  poziom: 1,                  // zalecany poziom bohatera (wpływa na zdobywane PD)
  mnoznikPD: 1,               // mnożnik PD za wrogów i bossa w tej misji (plan w PORADNIK.txt, punkt 21)
  muzyka: 'assets/muzyka/Prolog_1.mp3',                                 // muzyka misji, np. 'assets/muzyka/prolog-1.mp3' ('' = muzyka z menu)
  muzykaBoss: '',                             // muzyka walki z bossem ('' = dalej muzyka misji)

  // Tło rozgrywki: szeroka panorama. Lewa krawędź = początek misji, prawa = arena bossa.
  tlo: {
    obraz: 'assets/tla/prolog-1.jpg',
    kolorDrogi: '#5d4230',                    // kolor ziemi, po której chodzą postacie
    kolorTrawy: '#3a3422'                     // kolor pasa pod drogą
  },

  start: 320,                                 // gdzie startuje bohater
  // Fazy: x = miejsce na mapie, fale = kolejne grupy wrogów (nazwy z dane/wrogowie.js)
  fazy: [
    { x: 1500,  nazwa: 'Trakt pod przełęczą', fale: [['bandit', 'bandit'], ['bandit', 'nozownik', 'bandit'], ['wolf', 'wolf', 'wolf']],
      dialog: [['Redan', 'Pierwsze straże. Zobaczymy, ile są warci.']] },
    { x: 3500,  nazwa: 'Wilcze urwisko',      fale: [['wolf', 'wolf', 'bandit'], ['nozownik', 'nozownik', 'bandit', 'bandit'], ['zbir', 'nozownik']],
      dialog: [['Redan', 'Wilki chodzą za bandytami jak psy. Ktoś je dokarmia.']] },
    { x: 5600,  nazwa: 'Posterunek bandytów', fale: [['bandit', 'bandit', 'nozownik', 'nozownik'], ['zbir', 'bandit', 'bandit'], ['bandit', 'wolf', 'wolf', 'nozownik']],
      dialog: [['Bandyta', 'Żołnierz króla! Dajcie znać szefowi!']] },
    { x: 7900,  nazwa: 'Palisada',            fale: [['bandit', 'bandit', 'bandit', 'nozownik'], ['zbir', 'zbir'], ['nozownik', 'nozownik', 'nozownik', 'bandit']],
      dialog: [['Redan', 'Palisada. Osada jest większa, niż mówił kapitan.']] },
    { x: 10100, nazwa: 'Serce osady',         fale: [['bandit', 'bandit', 'bandit', 'bandit'], ['zbir', 'nozownik', 'nozownik', 'bandit'], ['zbir', 'zbir', 'bandit']],
      dialog: [['Bandyta', 'Garros cię zniszczy, psie Valdoru!']] }
  ],
  // Pojedynczy wrogowie po drodze między fazami: [miejsce, typ]
  wedrowcy: [[2300, 'wolf'], [2500, 'bandit'], [4400, 'nozownik'], [4600, 'wolf'], [6500, 'bandit'], [6700, 'nozownik'], [8900, 'bandit'], [9200, 'wolf'], [11200, 'nozownik'], [11400, 'bandit']],

  boss: {
    id: 'garros',                             // z dane/bossowie.js
    x: 12400,                                 // miejsce areny na mapie (koniec misji)
    platformy: [{ x: -300, wysokosc: 115, szerokosc: 170, wyglad: 'drewno-male' }, { x: 130, wysokosc: 115, szerokosc: 170, wyglad: 'kamien-maly' }], // x względem środka areny
    dialogStart: [['Garros', 'Zostaw złoto i odejdź. Broń możesz zatrzymać. I tak ci się nie przyda.']],
    dialogFazy: { 2: [['Garros', 'Krew za krew. Tak mówi mój kodeks!']] }   // numer fazy: dialog
  },

  // Rozmowa na początku. postacie = kto stoi obok bohatera (x względem bohatera, minus = z lewej)
  scenaStart: {
    postacie: [{ postac: 'lorat', x: -170 }],
    dialog: [
      ['Kapitan', 'Rekrucie Redan. Dobrze, że jesteś. Nie ma czasu na powitania.'],
      ['Kapitan', 'Niedaleko stąd, na Czerwonej Przełęczy, bandyci założyli osadę. Napadają na karawany i działają na szkodę królestwa.'],
      ['Redan', 'Jakie są rozkazy, kapitanie?'],
      ['Kapitan', 'Przebij się przez ich straże i dotrzyj do przywódcy. Nazywa siebie Garros, Pan Czerwonej Przełęczy.'],
      ['Redan', 'Tak jest. Nie zawiodę Valdoru.']
    ]
  },
  // Rozmowa po pokonaniu bossa. wchodzi: true = postać wchodzi z lewej strony areny
  scenaKoniec: {
    postacie: [{ postac: 'lorat', wchodzi: true }],
    dialog: [
      ['Garros', 'To... jeszcze nie koniec. Myślisz, że działałem sam?'],
      ['Kapitan', 'Redan! Cały jesteś? Widzę, że Garros już nikomu nie zagrozi.'],
      ['Kapitan', 'Kiedyś był moim żołnierzem. Dobrym żołnierzem. Wojna odebrała mu wszystko, a gorsze czasy zrobiły z niego zdrajcę.'],
      ['Redan', 'Zanim padł, powiedział, że nie działał sam.'],
      ['Kapitan', 'W takim razie trzeba to zbadać. Królestwo musi być bezpieczne.']
    ]
  }
});
