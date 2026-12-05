// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 3: Czarnobór
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  grywalni: kim można zagrać (wybór przed misją); drugi z nich może iść jako towarzysz.
//  towarzysze: kogo można zabrać ze sobą (wybór na ekranie przed misją). Towarzysz walczy sam.
//  W scenach: { postac: 'matrox', towarzysz: true } = pokaż tę postać tylko, gdy nie jest towarzyszem
//  (jeśli jest, w tym miejscu stanie towarzysz). bezBohatera: true = scena bez postaci (np. obraz dziennika).
//  anim: 'czar' = postać w scenie odgrywa tę animację zamiast stania.
// ============================================================

MISJA('ludzie-3', {
  nazwa: 'Czarnobór',
  ilustracja: 'assets/misje/ludzie-3.jpg',
  opis: 'Uratowany z klatki łotrzyk okazał się Matroxem z Bractwa Szarego Kruka — tajnej służby króla Kaza. W odnalezionym przez niego dzienniku spisano prawdę o wilkołakach i o tajemniczym Panu X, który podobno zna lekarstwo na klątwę.\n' +
        'Zaklęcie królewskiej Czarodziejki odsłoniło na stronach dziennika mapę. Prowadzi na wschód od szlaku, do Czarnoboru — lasu, z którego, jak mówią legendy, nikt nie wraca żywy.\n' +
        'Redan i Matrox ruszają tropem Pana X.',
  cele: ['Wejdź do Czarnoboru', 'Przebij się przez wilkołaki', 'Pokonaj strażnika lasu'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 9,                  // zalecany poziom bohatera
  mnoznikPD: 1.4,             // plan: 9 → 10 poziom
  muzyka: 'assets/muzyka/Ludzie_3.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/ludzie-3.jpg',
    kolorDrogi: '#33291f',    // wilgotna leśna ziemia
    kolorTrawy: '#16200f'
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Skraj Czarnoboru', fale: [['wilkolak', 'wolf', 'wolf'], ['wilkolak', 'wilkolak'], ['wolf', 'wolf', 'wilkolak', 'wolf']],
      dialog: [['Matrox', 'Czujesz to? Ten las patrzy na nas.']] },
    { x: 3700, nazwa: 'Kościany jar', fale: [['rozpruwacz', 'wolf', 'wolf'], ['wilkolak', 'wilkolak', 'wolf'], ['rozpruwacz', 'wilkolak']],
      dialog: [['Redan', 'Ten olbrzym... to też był kiedyś człowiek?'], ['Matrox', 'Kiedyś. Za dużo ugryzień i nie zostaje nic ludzkiego.']] },
    { x: 5900, nazwa: 'Ruiny w mgle', fale: [['wilkolak', 'wilkolak', 'alfa'], ['rozpruwacz', 'wilkolak', 'wolf', 'wolf'], ['alfa', 'wilkolak', 'wilkolak']],
      dialog: [['Matrox', 'Stare ruiny. Ślady butów — ktoś tu był niedawno. Może nasz Pan X.']] },
    { x: 8100, nazwa: 'Serce puszczy', fale: [['rozpruwacz', 'rozpruwacz'], ['wilkolak', 'wilkolak', 'wilkolak', 'wolf'], ['rozpruwacz', 'wilkolak', 'wilkolak', 'alfa']],
      dialog: [['Redan', 'Korzenie się ruszają... To nie wiatr.']] }
  ],
  wedrowcy: [[2400, 'wolf'], [2600, 'wilkolak'], [4600, 'wilkolak'], [4800, 'wolf'], [6800, 'rozpruwacz'], [7000, 'wolf'], [9000, 'wilkolak'], [9200, 'wilkolak']],

  boss: {
    id: 'morgrim',
    x: 10400,
    platformy: [],
    dialogStart: [['Morgrim', 'Ludzie... w moim lesie. Czarnobór dawno nie karmił się krwią rycerza.'],
                  ['Matrox', 'Szaman. Uważaj na korzenie, Redan — to jego oczy i ręce.']],
    dialogFazy: { 2: [['Morgrim', 'Lesie, obudź się! Pochłoń ich!'], ['Redan', 'Ziemia jest zatruta! Nie stój w zielonej mgle!']] }
  },

  scenaStart: {
    sceny: [
      // 1. W drodze powrotnej, na szlaku — Matrox się przedstawia
      { postacie: [{ postac: 'matrox', x: 140, towarzysz: true }],
        dialog: [
          ['Matrox', 'Obiecałem, że wyjaśnię. Nazywam się Matrox. Należę do Bractwa Szarego Kruka.'],
          ['Redan', 'Nigdy o nim nie słyszałem.'],
          ['Matrox', 'I tak ma być. Jesteśmy oczami i uszami króla Kaza. Tydzień temu wysłał mnie na szlak w tej samej sprawie co ciebie.'],
          ['Matrox', 'Zanim dopadły mnie wilkołaki, znalazłem to. Dziennik. Ktoś badał klątwę od lat.'],
          ['Matrox', 'Wilkołaki były kiedyś ludźmi. Klątwa przechodzi przez ugryzienie.'],
          ['Matrox', 'Pierwszy z nich był głupcem, który pogwałcił prawa natury. Wortes, bóg natury w postaci wilka, przeklął go — a on zaczął zarażać innych.'],
          ['Redan', 'Więc każdy z tych potworów... to czyjś syn albo brat.'],
          ['Matrox', 'Na końcu jest podpis: tylko litera X. I notatka, że niejaki Pan X zna antidotum na klątwę.'],
          ['Redan', 'Musimy to pokazać królom. Wracajmy do Kazoranu.']
        ] },
      // 2. Komnata — król Kaz, król Mael i Czarodziejka
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'kaz', x: 200 }, { postac: 'mael', x: 330 }],
        dialog: [
          ['Kaz', 'Matrox. Myślałem, że straciłem kolejnego Kruka. A ty, rycerzu Valdoru, przyprowadziłeś go żywego.'],
          ['Kaz', 'Kazoran tego nie zapomni. Dziękuję ci, Redanie.'],
          ['Mael', 'Jestem z ciebie dumny. Lorat by był również.'],
          ['Matrox', 'Wasze Wysokości, dziennik. Wilkołaki to przeklęci ludzie, a niejaki Pan X zna na to lekarstwo. Nie wiemy tylko, gdzie go szukać.'],
          ['Kaz', 'Wezwijcie Czarodziejkę.']
        ] },
      { tlo: 'assets/tla/kazoran-komnata.jpg', tloZapas: 'assets/tla/kazoran-brama.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'czarodziejka', x: 200, anim: 'czar' }, { postac: 'kaz', x: 330 }],
        dialog: [
          ['Czarodziejka', 'Na tych stronach jest coś więcej niż atrament... Ktoś ukrył tu zaklęcie.'],
          ['Czarodziejka', 'Pokaż się...']
        ] },
      // 3. Strona dziennika z mapą (pełny ekran)
      { tlo: 'assets/tla/dziennik-mapa.jpg', bezBohatera: true,
        dialog: [
          ['Czarodziejka', 'Mapa. Szlak między Kazoranem a Nerudią... i las na wschód od niego, zaznaczony literą X.'],
          ['Kaz', 'Czarnobór. Stamtąd nikt nie wraca żywy.'],
          ['Redan', 'Więc będziemy pierwsi.'],
          ['Matrox', 'Pan X tam jest. Albo był niedawno. Ruszamy o świcie.']
        ] },
      // 4. Skraj lasu
      { postacie: [{ postac: 'matrox', x: 140, towarzysz: true }],
        dialog: [
          ['Redan', 'Czarnobór. Nawet ptaki tu nie śpiewają.'],
          ['Matrox', 'Trzymaj się blisko. I nie ufaj korzeniom.']
        ] }
    ]
  },
  scenaKoniec: {
    postacie: [{ postac: 'matrox', x: -110, towarzysz: true }],
    dialog: [
      ['Redan', 'Szaman pokonany. Las ucichł.'],
      ['Matrox', 'Spójrz na dziennik. Znak na mapie przesunął się głębiej w las.'],
      ['Redan', 'Pan X był tutaj. I wciąż jest niedaleko.'],
      ['Matrox', 'Jesteśmy już blisko. Odpocznijmy chwilę i ruszamy dalej.']
    ]
  }
});
