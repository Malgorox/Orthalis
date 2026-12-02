// ============================================================
//  MISJA: Prolog — W pogoni za Balkarem
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
// ============================================================

MISJA('prolog-2', {
  nazwa: 'W pogoni za Balkarem',
  ilustracja: 'assets/misje/prolog-2.jpg',
  opis: 'Po pokonaniu Garrosa Redan znalazł w jego sakwie list od niejakiego Balkara.\n' +
        'List nie pozostawiał wątpliwości: to Balkar wydawał Garrosowi rozkazy.\n' +
        'Kapitan powierzył Redanowi to zadanie. Jednak żeby dostać się do kryjówki Balkara, trzeba przedrzeć się przez góry, a tam czyha wiele niebezpieczeństw...',
  cele: ['Przedrzyj się przez mroźne turnie', 'Pokonaj Nadu, Postrach Mroźnych Turni'],

  bohater: 'redan',
  poziom: 3,                  // zalecany poziom bohatera
  muzyka: 'assets/muzyka/Prolog_1.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/prolog-2.jpg',
    kolorDrogi: '#c3cad6',    // śnieg
    kolorTrawy: '#5d6577'     // skała pod śniegiem
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Górski szlak', fale: [['wolf', 'wolf'], ['wolf', 'wolf', 'wolf'], ['alfa']],
      dialog: [['Redan', 'Wilki. Wygłodniałe... albo ktoś sprowadził je na ten szlak.']] },
    { x: 3600, nazwa: 'Oblodzone urwisko', fale: [['wolf', 'wolf', 'wolf'], ['alfa', 'wolf'], ['wolf', 'wolf', 'wolf', 'wolf']],
      dialog: [['Redan', 'Ten większy to przywódca stada. Kiedy zawyje, zbiega się cała wataha.']] },
    { x: 5800, nazwa: 'Wiszący most', fale: [['alfa', 'wolf', 'wolf'], ['wolf', 'wolf', 'wolf', 'wolf'], ['alfa', 'alfa']],
      dialog: [['Redan', 'Most ledwo trzyma się skał. Jeden zły krok i nikt mnie tu nie znajdzie.']] },
    { x: 8000, nazwa: 'Kości wędrowców', fale: [['wolf', 'wolf', 'alfa'], ['alfa', 'wolf', 'wolf', 'wolf'], ['alfa', 'alfa', 'wolf']],
      dialog: [['Redan', 'Kości wędrowców... Nie zabił ich mróz. Coś ich rozszarpało.']] }
  ],
  wedrowcy: [[2400, 'wolf'], [2700, 'wolf'], [4600, 'wolf'], [4900, 'alfa'], [6800, 'wolf'], [7100, 'wolf'], [9100, 'alfa'], [9400, 'wolf']],

  boss: {
    id: 'nadu',
    x: 10400,
    platformy: [{ x: -300, wysokosc: 115, szerokosc: 170, wyglad: 'kamien-maly' }, { x: 130, wysokosc: 115, szerokosc: 170, wyglad: 'kamien-maly' }],
    dialogStart: [['Redan', 'Czarna aura... To nie jest zwykła bestia. To ona strzeże drogi do Balkara.']],
    dialogFazy: { 2: [['Redan', 'Wzywa watahę! Muszę to skończyć, zanim zbiegną się tu wszystkie wilki!']] }
  },

  // Redan jest sam w górach — mówi do siebie
  scenaStart: {
    postacie: [],
    dialog: [
      ['Redan', 'List z sakwy Garrosa. Bez pieczęci, bez herbu. Tylko jedno imię na dole: Balkar.'],
      ['Redan', 'To on wydawał rozkazy. Garros był tylko jego ręką.'],
      ['Redan', 'Kapitan powierzył mi to zadanie. Ślad prowadzi przez góry, do kryjówki Balkara.'],
      ['Redan', 'Mówią, że na tych turniach poluje coś gorszego niż zwykłe wilki. Muszę uważać.']
    ]
  },
  scenaKoniec: {
    postacie: [],
    dialog: [
      ['Redan', 'Leżysz wreszcie, bestio...'],
      ['Redan', 'Na jej obroży coś wyryto. Ślady noża są świeże.'],
      ['Redan', '„Balkar”. Ta bestia nie pilnowała gór. Pilnowała jego.'],
      ['Redan', 'Balkarze... jestem coraz bliżej.']
    ]
  }
});
