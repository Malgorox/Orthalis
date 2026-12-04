// ============================================================
//  MISJA: Prolog — Ogień nad Valdorem (finał Prologu)
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
// ============================================================

MISJA('prolog-3', {
  nazwa: 'Ogień nad Valdorem',
  ilustracja: 'assets/misje/prolog-3.jpg',
  opis: 'Ślad z obroży Nadu zaprowadził Redana do starej górskiej twierdzy ukrytej wśród mgieł. To tu Balkar od miesięcy gromadził ludzi, proch i żelazo.\n' +
        'Bandyci Garrosa byli tylko zasłoną. Na murach twierdzy stoi coś, czego Valdor jeszcze nie widział: ogromne działo wymierzone prosto w królestwo.\n' +
        'Redan musi dotrzeć do Balkara, zanim lont zostanie podpalony.',
  cele: ['Przedrzyj się przez twierdzę Balkara', 'Pokonaj Balkara, Mistrza Prochu', 'Nie dopuść do wystrzału działa'],

  bohater: 'redan',
  poziom: 5,                  // zalecany poziom bohatera
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/prolog_3.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/prolog-3.jpg',
    kolorDrogi: '#b9bfcc',    // śnieg
    kolorTrawy: '#3e4352'     // ciemna skała
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Podejście pod twierdzę', fale: [['bandit', 'bandit', 'nozownik'], ['wolf', 'wolf', 'bandit'], ['prochownik', 'bandit', 'bandit']],
      dialog: [['Redan', 'Twierdza Balkara. Pochodnie na murach... czekają na kogoś.']] },
    { x: 3700, nazwa: 'Brama', fale: [['bandit', 'bandit', 'prochownik'], ['zbir', 'nozownik', 'nozownik'], ['prochownik', 'prochownik', 'bandit']],
      dialog: [['Redan', 'Zapach siarki. Ci ludzie noszą przy pasach proch.']] },
    { x: 5900, nazwa: 'Dziedziniec', fale: [['zbir', 'bandit', 'bandit', 'prochownik'], ['alfa', 'wolf', 'wolf'], ['nozownik', 'nozownik', 'prochownik', 'bandit']],
      dialog: [['Redan', 'Wilki w twierdzy? Więc to Balkar trzymał na smyczy tę bestię z gór.']] },
    { x: 8100, nazwa: 'Prochownia', fale: [['prochownik', 'prochownik', 'zbir'], ['bandit', 'bandit', 'bandit', 'nozownik'], ['prochownik', 'prochownik', 'prochownik']],
      dialog: [['Redan', 'Beczki z prochem pod sam strop. Tego wystarczy, by zrównać z ziemią całe miasto.']] },
    { x: 10300, nazwa: 'Mury', fale: [['zbir', 'zbir', 'prochownik'], ['alfa', 'bandit', 'nozownik', 'nozownik'], ['zbir', 'prochownik', 'prochownik', 'bandit']],
      dialog: [['Bandyta', 'Nie przepuścić go! Mistrz jeszcze nie skończył!']] },
    { x: 12500, nazwa: 'Szczyt baszty', fale: [['bandit', 'bandit', 'bandit', 'prochownik'], ['zbir', 'zbir', 'nozownik'], ['alfa', 'prochownik', 'prochownik', 'zbir']],
      dialog: [['Redan', 'Słyszę zgrzyt żelaza. Działo jest tuż nad nami.']] }
  ],
  wedrowcy: [[2400, 'bandit'], [2700, 'prochownik'], [4600, 'nozownik'], [4900, 'bandit'], [6800, 'wolf'], [7100, 'prochownik'],
             [9000, 'bandit'], [9300, 'prochownik'], [11200, 'nozownik'], [11500, 'zbir'], [13400, 'prochownik'], [13700, 'bandit']],

  boss: {
    id: 'balkar',
    x: 14800,
    platformy: [],             // brak platform na tej arenie
    dialogStart: [['Balkar', 'Rycerzyk Valdoru. Garros, Nadu... wszyscy padli, a ty i tak przyszedłeś za późno.'],
                  ['Redan', 'Zgaś ten lont, Balkar. To koniec.']],
    dialogFazy: { 2: [['Balkar', 'Dość zabawy! Niech Valdor usłyszy mój głos!']] },
    dialogLont: [['Balkar', 'Lont się pali! Nic już tego nie zatrzyma!']]   // gdy podpala działo
  },

  // Redan sam, pod murami twierdzy
  scenaStart: {
    postacie: [],
    dialog: [
      ['Redan', 'Obroża Nadu prowadziła tutaj. Stara twierdza, zapomniana przez królestwo.'],
      ['Redan', 'Garros zdobywał dla Balkara żelazo i proch. Teraz rozumiem po co.'],
      ['Redan', 'Na murach stoi działo, a jego lufa patrzy prosto na Valdor.'],
      ['Redan', 'Muszę dotrzeć na szczyt, zanim ktokolwiek przyłoży do niego pochodnię.']
    ]
  },
  // Balkar umiera ze śmiechem, działo strzela (po 1. linijce), potem Balkar pada (po 3. linijce)
  scenaKoniec: {
    postacie: [],
    dialog: [
      ['Balkar', 'Hah... ha ha ha... Spóźniłeś się, rycerzyku.'],
      ['Balkar', 'Słyszysz? To dzwony Valdoru!'],
      ['Balkar', 'Moi ludzie czekają pod murami stolicy. Gdy działo przemówi... ruszą.'],
      ['Balkar', 'Zapłacą... za wszystko...'],
      ['Redan', 'Dym nad stolicą... Nie zdążyłem.'],
      ['Redan', 'Bandyci ruszą na miasto, a obrońcy nie będą na to gotowi.'],
      ['Redan', 'Muszę wracać. Teraz, zanim będzie za późno.']
    ]
  }
});
