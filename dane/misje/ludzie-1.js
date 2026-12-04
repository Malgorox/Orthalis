// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 1: Ostatnie chwile Valdoru
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Zamiast bossa: obrona barykady z kapitanem Loratem (boss.obrona),
//  a na końcu scena, w której Lorat zostaje i walczy do końca (scenaKoniec.film).
// ============================================================

MISJA('ludzie-1', {
  nazwa: 'Ostatnie chwile Valdoru',
  ilustracja: 'assets/misje/ludzie-1.jpg',
  opis: 'Redan nie zdołał zapobiec tragedii. Pocisk z działa Balkara spadł na stolicę, a gdy mury jeszcze płonęły, ludzie poległego Mistrza Prochu wdarli się do królestwa.\n' +
        'Valdor tonie w ogniu i dymie. Gdzieś w ruinach, przy ostatniej barykadzie, wciąż bronią się kapitan Lorat i resztki straży.\n' +
        'Redan musi przebić się przez płonące ulice i dotrzeć do swoich, zanim będzie za późno.',
  cele: ['Przebij się przez płonące ulice Valdoru', 'Dotrzyj do kapitana Lorata', 'Utrzymaj barykadę'],

  bohater: 'redan',
  poziom: 6,                  // zalecany poziom bohatera
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/ludzie_1.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/ludzie-1.jpg',
    kolorDrogi: '#4a3d36',    // popiół i gruz
    kolorTrawy: '#2a2220'
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Zrujnowana brama', fale: [['bandit', 'bandit', 'nozownik', 'bandit', 'bandit', 'nozownik'], ['zbir', 'bandit', 'zbir', 'bandit'], ['prochownik', 'bandit', 'nozownik', 'prochownik', 'bandit', 'nozownik']],
      dialog: [['Redan', 'Brama... nie ma już bramy. Tylko gruz i ogień.']] },
    { x: 3700, nazwa: 'Płonący rynek', fale: [['bandit', 'bandit', 'prochownik', 'bandit', 'bandit', 'prochownik'], ['nozownik', 'nozownik', 'zbir', 'nozownik', 'nozownik', 'zbir'], ['bandit', 'bandit', 'bandit', 'prochownik', 'bandit', 'bandit', 'bandit', 'prochownik']],
      dialog: [['Redan', 'Grabią wszystko, co nie spłonęło. Ludzie Balkara...']] },
    { x: 5900, nazwa: 'Dzielnica rzemieślników', fale: [['zbir', 'prochownik', 'prochownik', 'zbir', 'prochownik', 'prochownik'], ['bandit', 'nozownik', 'nozownik', 'bandit', 'bandit', 'nozownik', 'nozownik', 'bandit'], ['zbir', 'zbir', 'prochownik', 'zbir', 'zbir', 'prochownik']],
      dialog: [['Redan', 'Tu była kuźnia, w której kupiłem swój pierwszy hełm. Nic już nie zostało.']] },
    { x: 8100, nazwa: 'Ulica Katedralna', fale: [['bandit', 'bandit', 'zbir', 'nozownik', 'bandit', 'bandit', 'zbir', 'nozownik'], ['prochownik', 'prochownik', 'bandit', 'bandit', 'prochownik', 'prochownik', 'bandit', 'bandit'], ['zbir', 'zbir', 'nozownik', 'prochownik', 'zbir', 'zbir', 'nozownik', 'prochownik']],
      dialog: [['Redan', 'Słyszę szczęk stali przy katedrze. Ktoś jeszcze walczy!']] }
  ],
  wedrowcy: [[2400, 'bandit'], [2550, 'bandit'], [2700, 'nozownik'], [2850, 'nozownik'], [4600, 'prochownik'], [4750, 'prochownik'], [4900, 'bandit'], [5050, 'bandit'], [6800, 'zbir'], [6950, 'zbir'], [7100, 'bandit'], [7250, 'bandit'], [9000, 'nozownik'], [9150, 'nozownik'], [9300, 'prochownik'], [9450, 'prochownik']],

  // Ostatnia barykada: zamiast bossa obrona z Loratem
  boss: {
    x: 10400,
    platformy: [],
    obrona: {
      czas: 90,                                  // ile sekund trzeba wytrzymać
      napis: 'Utrzymaj barykadę',
      tytul: 'Ostatnia barykada', podtytul: 'Utrzymaj pozycję razem z Loratem',
      wrogowie: ['bandit', 'bandit', 'nozownik', 'zbir', 'prochownik'],   // z kogo losują się kolejni napastnicy
      co: 1.75,                                  // co ile sekund nadchodzą (z czasem coraz częściej)
      limit: 10,                                 // maks. wrogów naraz
      zPrawej: 0.75,                             // jaka część nadchodzi z prawej strony
      sojusznik: 'lorat', sojusznikX: 80,
      obrazeniaSojusznika: 22, odnowienieSojusznika: 1.2,
      doswiadczenie: 250,
      dialogi: {
        20: [['Lorat', 'Trzymaj lewą stronę, chłopcze! Nie pozwól im dojść do ludzi!']],
        45: [['Lorat', 'Jest ich coraz więcej... Nie ustępuj!']],
        70: [['Redan', 'Ile jeszcze ich tu przyjdzie?!'], ['Lorat', 'Tylu, ilu trzeba będzie wyciąć!']]
      }
    },
    dialogStart: [['Lorat', 'Redan?! Na wszystkich bogów, żyjesz!'], ['Lorat', 'Za mną cywile i ranni. Do barykady, chłopcze! Trzymamy ją razem!']]
  },

  // Redan sam, w zrujnowanej bramie stolicy
  scenaStart: {
    postacie: [],
    dialog: [
      ['Redan', 'Valdor... To, co zostało z Valdoru.'],
      ['Redan', 'Dym widać było z gór. Myślałem, że zdążę.'],
      ['Redan', 'Ludzie Balkara są wszędzie. Ale ktoś jeszcze się broni, słyszę dzwony przy katedrze.'],
      ['Redan', 'Kapitanie, trzymaj się. Idę.']
    ]
  },
  // Po obronie: Lorat chwali Redana i każe mu uciekać z ludźmi do Kazoranu, potem zostaje sam
  scenaKoniec: {
    postacie: [],
    dialog: [
      ['Lorat', 'Odparliśmy ich... na razie. Ale zaraz wrócą, i będzie ich trzy razy więcej.'],
      ['Lorat', 'Pamiętam, jak przyszedłeś do straży. Zielony rekrut, który ledwo utrzymywał tarczę.'],
      ['Lorat', 'Dziś walczyłeś jak prawdziwy rycerz Valdoru. Nie jesteś już nowicjuszem, Redanie.'],
      ['Redan', 'Kapitanie...'],
      ['Lorat', 'Słuchaj uważnie. Zabierz cywilów i rannych. Uciekajcie do królestwa Kazoranu.'],
      ['Lorat', 'Król Valdoru powinien już tam być. Musi wiedzieć, co się tu stało.'],
      ['Redan', 'Nie zostawię cię tutaj samego!'],
      ['Lorat', 'To rozkaz, żołnierzu! Ktoś musi ich zatrzymać, a ktoś musi prowadzić tych ludzi. Ty jesteś młody. Idź!'],
      ['Redan', '...Tak jest, kapitanie. Do zobaczenia.'],
      ['Lorat', 'Niech Światło cię prowadzi, Redanie.']
    ],
    film: {
      wrogowie: ['bandit', 'zbir', 'nozownik', 'bandit', 'prochownik', 'zbir', 'bandit', 'nozownik', 'zbir', 'bandit'],   // kto otacza Lorata (na zmianę z prawej i z lewej)
      okrzyk: 'Za chwałę Valdoru!'
    }
  }
});
