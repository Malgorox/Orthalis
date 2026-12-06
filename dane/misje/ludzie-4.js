// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 4: Próba Wortesa
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Nowe pola w tej misji:
//   zewBestii: pasek "Zew bestii" — rośnie z postępem misji (przy bossie 100%).
//              obrazenia = o ile więcej zadajesz przy 100% (0.3 = +30%), otrzymane = o ile więcej dostajesz.
//              komunikaty: krótkie myśli bohatera, gdy zew przekroczy próg "od".
//   boss.wgBohatera: z kim walczysz zależy od bohatera; drugiZTowarzyszem: true = towarzysz dokłada swoją bestię.
//   boss.zdrowieWParze: mnożnik zdrowia każdej bestii, gdy walczą dwie naraz.
//   boss.obserwator: postać patrząca na walkę w tle (Wortes).
//   W scenach: portal: { x } = portal Natury (pojawia się po linii z { portal: true }),
//   w liniach dialogu można dać { anim: { wortes: 'wycie' }, wstrzas: 8, blysk: '200,240,255', przedmiot: true }.
//   scenaKoniec.przedmiot = przedmiot unoszący się przy bohaterze (pojawia się po linii z { przedmiot: true }).
//   '@gracz' zamiast imienia w dialogu = mówi bohater, którym grasz.
//   scenaKoniec.sceny = sceny po walce (np. powrót do chaty Broksa).
//   W scenach końcowych { stoi: true, odKrawedzi } = postać stoi w miejscu przy prawej krawędzi areny.
// ============================================================

MISJA('ludzie-4', {
  nazwa: 'Próba Wortesa',
  ilustracja: 'assets/misje/ludzie-4.jpg',
  opis: 'W głębi Czarnoboru, pod pełnią księżyca, bohaterowie odnajdują chatę uczonego zielarza. Tajemniczy Pan X nazywa się Broks i wie o wilkołakach więcej niż ktokolwiek inny — sam uleczył z klątwy własnego syna.\n' +
        'Lekarstwo nie pochodzi jednak od ludzi. Daje je tylko Wortes, bóg Natury, i tylko temu, kto przejdzie jego próbę w Wymiarze Natury — świecie, którego nie dotknęła żadna rasa.\n' +
        'Tam trzeba zmierzyć się nie tylko z dzikimi zwierzętami, ale i z bestią, którą każdy nosi w sobie.',
  cele: ['Wysłuchaj Broksa', 'Przejdź przez Wymiar Natury', 'Stań do walki z własną bestią'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 10,                 // zalecany poziom bohatera
  mnoznikPD: 1.5,             // plan: 10 → 11 poziom
  muzyka: 'assets/muzyka/Ludzie_4.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/wymiar-natury.jpg',
    kolorDrogi: '#3a3329',    // ziemia porośnięta korzeniami
    kolorTrawy: '#1c2420'
  },

  zewBestii: {
    nazwa: 'ZEW BESTII',
    obrazenia: 0.3,           // przy 100% zadajesz +30% obrażeń...
    otrzymane: 0.3,           // ...ale też dostajesz +30%
    przedBossem: 0.8,         // do ilu dochodzi przed areną bossa (1 = 100%)
    komunikaty: [
      { od: 0.25, tekst: 'Serce bije mi coraz szybciej... Coś się we mnie budzi.' },
      { od: 0.5,  tekst: 'Czuję krew na języku. To nie jestem ja... prawda?' },
      { od: 0.75, tekst: 'Muszę się skupić. Nie dam się temu czemuś w środku.' }
    ]
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Brzeg świata', fale: [['dzik', 'wolf'], ['dzik', 'dzik', 'wolf'], ['wolf', 'wolf', 'dzik', 'wolf']],
      dialog: [['Matrox', 'Tu nie ma żadnych dróg ani śladów ludzi. Tylko natura.'], ['Redan', 'I wszystko tu chce nas zjeść.']] },
    { x: 3700, nazwa: 'Wodospady Księżyca', fale: [['niedzwiedz', 'wolf'], ['dzik', 'dzik', 'alfa'], ['niedzwiedz', 'dzik', 'wolf']],
      dialog: [['Redan', 'Te zwierzęta... nie są złe. One bronią swojego świata.']] },
    { x: 5900, nazwa: 'Kamienne wilki', fale: [['alfa', 'wolf', 'wolf', 'dzik'], ['niedzwiedz', 'niedzwiedz'], ['dzik', 'dzik', 'alfa', 'wolf']],
      dialog: [['Matrox', 'Skały mają kształt wilków. Jakby patrzyły, jak sobie radzimy.']] },
    { x: 8100, nazwa: 'Serce Wymiaru', fale: [['niedzwiedz', 'dzik', 'dzik'], ['alfa', 'alfa', 'wolf', 'wolf'], ['niedzwiedz', 'niedzwiedz', 'dzik', 'alfa']],
      dialog: [['Redan', 'Czuję to coraz mocniej... Matrox, ty też?'], ['Matrox', 'Też. Coś w środku chce wyjść. Trzymaj się.']] }
  ],
  wedrowcy: [[2400, 'dzik'], [2600, 'wolf'], [4600, 'niedzwiedz'], [4800, 'wolf'], [6800, 'dzik'], [7000, 'dzik'], [9000, 'alfa'], [9200, 'niedzwiedz']],

  boss: {
    id: 'bestia_redana',
    wgBohatera: { redan: 'bestia_redana', matrox: 'bestia_matroxa' },
    drugiZTowarzyszem: true,
    zdrowieWParze: 0.85,
    podtytulPary: 'Bestie z Wymiaru Natury',
    x: 10400,
    platformy: [],
    obserwator: { postac: 'wortes', anim: 'stoi', odKrawedzi: 150, skala: 0.95, alfa: 0.55 },
    dialogStart: [['Wortes', 'Oto wasza próba. Spójrzcie w oczy temu, co w was drzemie.'],
                  ['@gracz', 'To... ja? Z kłami i pazurami?'],
                  ['Wortes', 'Nie odwracajcie wzroku. Walczcie!']],
    dialogFazy: { 2: [['Wortes', 'Bestia rośnie w siłę, gdy się jej boisz. Nie bójcie się jej.']] }
  },

  scenaStart: {
    sceny: [
      // 1. Chata Broksa w pełni księżyca
      { tlo: 'assets/tla/broks-chata.jpg', podloga: 500,
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'broks', x: 230, patrzy: -1, anim: 'lampa' }],
        dialog: [
          ['Redan', 'Chata. W samym sercu Czarnoboru... i światło w oknie.'],
          ['Broks', 'Stójcie! Kim jesteście i czego szukacie tak głęboko w tym lesie?', { anim: { broks: 'lampa' } }],
          ['Matrox', 'Szukamy Pana X. Mamy jego dziennik.'],
          ['Broks', 'Mój dziennik... Zgubiłem go na szlaku do Nerudii. Myślałem, że przepadł na zawsze.', { anim: { broks: 'mowi' } }],
          ['Broks', 'Nazywam się Broks. To ja jestem waszym Panem X. Zapraszam bliżej, przy świetle łatwiej się rozmawia.'],
          ['Redan', 'W dzienniku piszesz, że znasz lekarstwo na klątwę wilkołactwa.'],
          ['Broks', 'Latami badałem te stworzenia. Ich zwyczaje, pełnie, to, jak przenosi się klątwa.'],
          ['Broks', 'Ale prawdziwym powodem był mój syn. Ugryziony na polowaniu. Patrzyłem, jak z każdą pełnią staje się bestią.'],
          ['Matrox', 'I uleczyłeś go?'],
          ['Broks', 'Tak. Ale lekarstwa nie wymyśliłem sam. Znałem legendę o pierwszym wilkołaku i odnalazłem kapliczkę Wortesa.'],
          ['Broks', 'Gdy jest pełnia, a ktoś przy kapliczce poprosi o jego przybycie, Wortes przychodzi. Trzeba jednak mieć naprawdę ważny powód.'],
          ['Broks', 'Zlitował się nade mną. Powiedział, że lekarstwem jest roślina — zdobywana podczas pewnej próby.', { anim: { broks: 'mowi' } }],
          ['Redan', 'Dziś jest pełnia.'],
          ['Broks', 'Właśnie. Kapliczka jest niedaleko. Chodźcie, zaprowadzę was.', { anim: { broks: 'wskaz' } }]
        ] },
      // 2. Kapliczka Wortesa — przyzwanie boga
      { tlo: 'assets/tla/kapliczka-wortesa.jpg', podloga: 510, portal: { x: 330 },
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'broks', x: -230, patrzy: 1, anim: 'lampa' }],
        dialog: [
          ['Broks', 'To tutaj. Teraz mów od serca, rycerzu. On słyszy więcej niż słowa.'],
          ['Redan', 'Wortesie, Panie Natury! Prosimy, wysłuchaj nas!', { wstrzas: 4 }],
          ['Wortes', '...', { blysk: '190,235,255', wstrzas: 10 }]
        ] },
      { tlo: 'assets/tla/kapliczka-wortesa.jpg', podloga: 510, portal: { x: 330 },
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'broks', x: -230, patrzy: 1, anim: 'lampa' }, { postac: 'wortes', x: 260, patrzy: -1, anim: 'pojaw' }],
        dialog: [
          ['Wortes', 'Kto wzywa mnie w noc pełni?', { anim: { wortes: 'mowi' } }],
          ['Redan', 'Redan z Valdoru. Twoja klątwa zamienia ludzi w bestie, a bestie zabijają niewinnych.'],
          ['Matrox', 'Na szlaku do Nerudii giną kupcy, rodziny, dzieci. Zbyt wielu.'],
          ['Redan', 'Nie prosimy dla siebie. Prosimy o łaskę dla tych, którzy wciąż mogą wrócić.'],
          ['Wortes', '...', { anim: { wortes: 'stoi' } }],
          ['Wortes', 'Widzę w was dobro. Rzadkie u ludzi, którzy noszą broń.', { anim: { wortes: 'mowi' } }],
          ['Wortes', 'Dobrze. Dam wam dostęp do mojej próby. Lecz pamiętajcie: najgroźniejsza bestia nie czeka w lesie.'],
          ['Wortes', 'AUUUUUU!', { anim: { wortes: 'wycie' }, wstrzas: 14, blysk: '170,255,210', portal: true }],
          ['Broks', 'Portal... Do Wymiaru Natury. Idźcie. Będę czekał przy chacie.'],
          ['Matrox', 'No to wchodzimy. Razem.']
        ] },
      // 3. Wymiar Natury — przybycie
      { postacie: [{ postac: 'matrox', x: 140, towarzysz: true }],
        dialog: [
          ['Redan', 'Tu wszystko jest... nietknięte. Żadnych miast, żadnych dróg.'],
          ['Matrox', 'Świat, którego nie dotknęła żadna rasa. Piękny. I dziki.'],
          ['Redan', 'Ruszajmy. Gdzieś tu czeka nasza próba.']
        ] }
    ]
  },

  scenaKoniec: {
    postacie: [{ postac: 'matrox', x: -110, towarzysz: true }, { postac: 'wortes', stoi: true, odKrawedzi: 150, patrzy: -1, anim: 'pojaw' }],
    przedmiot: { obraz: 'assets/postacie/kostur/kostur.png', skala: 0.12 },
    dialog: [
      ['Wortes', 'Przeszliście próbę.', { anim: { wortes: 'mowi' } }],
      ['@gracz', 'Co to było? Ta bestia miała moją twarz.'],
      ['Wortes', 'Każdy nosi w sobie bestię. U jednych śpi, u innych tylko czeka na pełnię.'],
      ['Wortes', 'Nadałem waszym bestiom postać wilkołaków, bo z nimi ostatnio walczyliście. Chciałem sprawdzić, czy staniecie naprzeciw samych siebie.'],
      ['Matrox', 'I staliśmy.'],
      ['Wortes', 'Tak. Dlatego weźcie to.', { anim: { wortes: 'wycie' }, blysk: '200,240,255', przedmiot: true }],
      ['Wortes', 'Kostur Księżycowego Kwiatu. Dotknijcie nim wilkołaka, a wróci do swojej ludzkiej postaci.', { anim: { wortes: 'mowi' } }],
      ['Redan', 'Dziękujemy, Wortesie. Nie zmarnujemy tego daru.'],
      ['Wortes', 'Idźcie. I pilnujcie swoich bestii.', { anim: { wortes: 'pojaw' } }]
    ],
    sceny: [
      // powrót do chaty Broksa
      { tlo: 'assets/tla/broks-chata.jpg', podloga: 500,
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'broks', x: 230, patrzy: -1, anim: 'mowi' }],
        przedmiot: { obraz: 'assets/postacie/kostur/kostur.png', skala: 0.12, odRazu: true },
        dialog: [
          ['Broks', 'Wróciliście! I to z kosturem... Więc Wortes wam zaufał.'],
          ['Redan', 'Dzięki tobie, Broks. Bez twojego dziennika nigdy byśmy tu nie trafili.'],
          ['Matrox', 'Zaniesiemy go do Kazoranu. Wilkołaki będą leczone — tak jak twój syn.'],
          ['Broks', 'Mój syn byłby dumny, że jego historia uratuje tylu ludzi. Idźcie z Naturą, przyjaciele.']
        ] }
    ]
  }
});
