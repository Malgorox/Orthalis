// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 6: Gniew Aranshe
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; obrona opisana w ludzie-1.js)
//  Nowe w tej misji:
//   • boss.obrona.oltarz  — ołtarz przy prawej krawędzi areny (budzi się, gdy zaczyna się obrona)
//   • boss.obrona.kaplan  — nietykalny kapłan, który podtrzymuje ołtarz (wróg 'kaplan_oltarza')
//   • boss.obrona.zOltarza — jaka część wrogów wychodzi z pęknięć przy ołtarzu
//   • boss.obrona.fala    — co jakiś czas ołtarz posyła po ziemi falę (trzeba ją przeskoczyć);
//                           słabsza, gdy przy ołtarzu nie ma żywiołaków
//   • w dialogach: { anim: { aranshe: 'wylania!' } } — '!' = animacja zagrana raz;
//     ukryty: true w postaciach — postać pojawia się dopiero, gdy dostanie animację;
//     { zabij: ['kultysta'] } — kamienne kolce; { znika: true } — bohaterowie znikają w portalu
// ============================================================

MISJA('ludzie-6', {
  nazwa: 'Gniew Aranshe',
  ilustracja: 'assets/misje/ludzie-6.jpg',
  opis: 'Nerudia świętuje upadek Proroka, a król Thorvald Żelaznooki chce poznać ludzi, którzy oczyścili jego kopalnie.\n' +
        'Sekta jednak nie zginęła razem ze swoim przywódcą. Gdzieś pod górą wyznawcy wciąż budują ołtarz dla Matki Ziemi.\n' +
        'Zwiadowcy znaleźli zawalony szyb, a z jego głębi bije ciepło i słychać śpiew. Trzeba zdążyć, zanim góra odpowie na wołanie.',
  cele: ['Poznaj króla Thorvalda', 'Zejdź starym szybem w głąb góry', 'Odpieraj żywiołaki przy ołtarzu Matki Ziemi'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox'],
  towarzysze: ['matrox'],
  poziom: 12,
  mnoznikPD: 1.6,
  muzyka: 'assets/muzyka/Ludzie_5.mp3',
  muzykaBoss: '',

  tlo: {
    obraz: 'assets/tla/kopalnie-nerudii.jpg',
    kolorDrogi: '#342a22',
    kolorTrawy: '#16130f'
  },

  start: 320,
  fazy: [
    { x: 1500, nazwa: 'Zawalony szyb', fale: [['odstepca', 'kultysta'], ['odstepca', 'odstepca', 'wedrowiec'], ['kultysta', 'odstepca', 'zywiolak']],
      dialog: [['Redan', 'Ślady kilofów są świeże. Przebili się tędy kilka dni temu.'], ['Matrox', 'I najwyraźniej nie chcą gości.']] },
    { x: 3700, nazwa: 'Śpiewające sztolnie', fale: [['kultysta', 'kultysta', 'odstepca'], ['zywiolak', 'wedrowiec', 'kultysta'], ['odstepca', 'odstepca', 'zywiolak']],
      dialog: [['Matrox', 'Słyszysz? Ten śpiew jest coraz bliżej.'], ['Redan', 'I ziemia drży w jego rytmie.']] },
    { x: 5900, nazwa: 'Krąg ofiar', fale: [['zywiolak', 'kultysta', 'kultysta'], ['odstepca', 'odstepca', 'wedrowiec', 'kultysta'], ['zywiolak', 'zywiolak', 'kultysta']],
      dialog: [['Redan', 'Kryształy, ruda, złoto... Całe góry skarbów ułożone w krąg.'], ['Matrox', 'Ofiary dla Matki Ziemi. Ołtarz musi być tuż za zakrętem.']] }
  ],
  wedrowcy: [[2400, 'odstepca'], [2600, 'kultysta'], [4600, 'wedrowiec'], [4800, 'odstepca'], [6800, 'kultysta'], [7000, 'zywiolak']],

  // Komora ołtarza: zamiast bossa obrona przez 90 sekund
  boss: {
    x: 8100,
    platformy: [],
    obrona: {
      czas: 90,
      napis: 'Odpieraj żywiołaki',
      tytul: 'Ołtarz Matki Ziemi', podtytul: 'Za późno — ołtarz się budzi! Odpieraj żywiołaki',
      koniecTytul: 'Ołtarz rozbłyska!', koniecPodtytul: 'Dobij ostatnie żywiołaki',
      wrogowie: ['zywiolak', 'odlamek', 'odlamek', 'zywiolak', 'odlamek', 'kultysta'],
      co: 3.6, limit: 5,
      zPrawej: 0.2,                  // z prawej stoi ołtarz, więc wrogowie idą głównie z lewej...
      zOltarza: 0.5,                 // ...albo wychodzą z pęknięć przy ołtarzu
      oltarz: { postac: 'oltarz', odKrawedzi: 150, budzenie: 4 },
      kaplan: { wrog: 'kaplan_oltarza', przed: 100 },
      fala: { pierwsza: 14, co: 20, ostrzezenie: 1.4, obrazenia: 26, predkosc: 430, ogluszenie: 0.8, slabsza: 0.4, zasieg: 420,
              dzwiek: 'assets/dzwieki/balkar/uderzenie.ogg' },
      doswiadczenie: 420,
      dialogi: {
        8:  [['Kapłan Dzieci Ziemi', 'Jeszcze chwila, Matko! Twoje dzieci wołają!']],
        30: [['Matrox', 'Ten kapłan jest nietykalny! Bursztyn odbija każdy cios!'], ['Redan', 'Więc trzymajmy żywiołaki z dala, dopóki ołtarz nie zgaśnie!']],
        55: [['Redan', 'Kiedy ołtarz pulsuje, skacz! Ta fala zwala z nóg!']],
        75: [['Kapłan Dzieci Ziemi', 'Ona idzie! Czuję ją pod stopami!']]
      }
    },
    dialogStart: [['Kapłan Dzieci Ziemi', 'Za późno, niewierni! Ołtarz już śpiewa!'],
                  ['Kapłan Dzieci Ziemi', 'Matko Ziemio, przyślij swe sługi! Niech nikt nie przerwie wołania!'],
                  ['@gracz', 'Przestań, zanim ściągniesz na nas coś gorszego niż żywiołaki!']]
  },

  scenaStart: {
    sceny: [
      // 1. Sala tronowa Nerudii — poznajemy króla Thorvalda
      { tlo: 'assets/tla/tron-nerudii.jpg', tloZapas: 'assets/tla/hala-nerudii.jpg',
        postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'thorvald', x: 230, patrzy: -1, anim: 'stoi' },
                   { postac: 'ondar', x: 370, patrzy: -1 }, { postac: 'straznik_nerudii', x: 470, patrzy: -1, ukryty: true }],
        dialog: [
          ['Thorvald', 'Więc to wy rozbiliście sektę w moich kopalniach. Podejdźcie bliżej, nie gryzę. Przynajmniej nie gości.', { anim: { thorvald: 'wita' } }],
          ['Redan', 'Wasza Wysokość. Przybywamy jako posłowie królów Maela i Kaza.'],
          ['Thorvald', 'Thorvald Żelaznooki, król Nerudii pod górą i nad nią. Oko straciłem w młodości, w zawalonej sztolni. Żelazo trzyma się lepiej niż powieka.', { anim: { thorvald: 'mowi' } }],
          ['Matrox', 'Zapamiętam, żeby o nie nie pytać.'],
          ['Thorvald', 'Ha! Kruk z poczuciem humoru. Za was! Szlak wolny, kopalnie czyste, a Prorok gryzie ziemię, którą tak kochał.', { anim: { thorvald: 'toast' } }],
          ['Ondar', 'Ale ołtarza wciąż nie znaleźliśmy, mój królu. Sekta nie zginęła razem z Prorokiem.', { anim: { ondar: 'mowi', thorvald: 'stoi' } }],
          ['Redan', 'Wasza Wysokość, Valdor leży w gruzach. Król Mael prosi, by Nerudia stanęła przy nas, gdy przyjdzie czas go odbudować.'],
          ['Thorvald', 'Nerudia pamięta, kto przyszedł, gdy nasze bramy były zamknięte. Wasi królowie dostaną stal i topory. Ale najpierw muszę zrobić porządek we własnym domu.', { anim: { thorvald: 'mowi', ondar: 'stoi' } }],
          ['Strażnik Nerudii', 'Mój królu! Zwiadowcy znaleźli stary szyb, zawalony od strony dawnych sztolni. Ślady prowadzą w dół. Świeże, dziesiątki stóp.', { anim: { straznik_nerudii: 'salut', thorvald: 'stoi' } }],
          ['Strażnik Nerudii', 'Z głębi bije ciepło. I słychać śpiew.', { anim: { straznik_nerudii: 'mowi' } }],
          ['Ondar', 'Ołtarz. Na brody przodków... oni już zaczęli.', { anim: { ondar: 'kostur' } }],
          ['Thorvald', 'Prowadź ich, strażniku. Rycerzu, Kruku: Nerudia raz jeszcze prosi was o pomoc. Zatrzymajcie to, zanim góra odpowie.', { anim: { thorvald: 'rozkaz' } }],
          ['@gracz', 'Ruszamy natychmiast.']
        ] },
      // 2. Wejście do szybu (bez tła = scena w świecie misji, na jej początku)
      { postacie: [{ postac: 'matrox', x: -120, patrzy: 1, towarzysz: true }, { postac: 'straznik_nerudii', x: 210, patrzy: -1, anim: 'mowi' }],
        dialog: [
          ['Strażnik Nerudii', 'To tutaj. Szyb schodzi niżej, niż sięgają nasze mapy.'],
          ['Strażnik Nerudii', 'Moi ludzie obstawią wyjście. Dalej idźcie sami. W wąskich sztolniach tłum tylko przeszkadza.'],
          ['Matrox', 'Czyli jak zwykle: my w ciemność, reszta przy pochodniach.'],
          ['Strażnik Nerudii', 'Niech skała was nosi, przyjaciele.', { anim: { straznik_nerudii: 'salut' } }]
        ] }
    ]
  },

  // Po obronie: budzi się Aranshe, karze sektę i wysyła bohaterów do Wymiaru Żywiołów
  scenaKoniec: {
    postacie: [{ postac: 'kultysta', stoi: true, odKrawedzi: 470, patrzy: 1, anim: 'czar' },
               { postac: 'kultysta', stoi: true, odKrawedzi: 425, patrzy: 1, anim: 'czar' },
               { postac: 'aranshe', stoi: true, odKrawedzi: 335, patrzy: -1, ukryty: true }],
    portal: { odKrawedzi: 470, kolor: 'bursztyn' },
    dialog: [
      ['Kapłan Dzieci Ziemi', 'Matko! Twoje dzieci wołają! Przyjdź do nas!', { wstrzas: 10 }],
      ['Matrox', 'Redan... ziemia się otwiera!', { anim: { aranshe: 'wylania!' }, wstrzas: 18, blysk: '255,200,120' }],
      ['Aranshe', 'Kto śmie rozdzierać zasłonę między światami?', { anim: { aranshe: 'mowi' } }],
      ['Kapłan Dzieci Ziemi', 'Matko Ziemio! To my, twoje dzieci! Zbudowaliśmy ci ołtarz z najczystszych kryształów gór!'],
      ['Aranshe', 'Z kryształów, które wydarliście własnemu ludowi. I ze sług, których wyrwaliście z mojego wymiaru.', { anim: { aranshe: 'stoi' } }],
      ['Aranshe', 'Każde wasze wołanie rozchwiewa równowagę Orthalis. Żywioły nie po to rozdzieliły światy, by śmiertelni szarpali za ich nici.', { anim: { aranshe: 'mowi' } }],
      ['Aranshe', 'Za zakłócanie porządku: kara.', { anim: { aranshe: 'gniew' }, zabij: ['kultysta'], wstrzas: 16 }],
      ['Matrox', 'Stój! Nie jesteśmy z nimi!'],
      ['@gracz', 'Przyszliśmy ich powstrzymać! Ścigaliśmy tę sektę od kopalń Nerudii!'],
      ['Aranshe', 'A jednak stoicie przy moim ołtarzu, z bronią we krwi moich sług.', { anim: { aranshe: 'mowi' } }],
      ['Redan', 'Bo twoje sługi rzuciły się na nas!'],
      ['Aranshe', 'Dość. Nie tylko mnie wyrwano dziś ze snu. Naquil, Wazzum i Ajris już wiedzą, co się tu stało.', { anim: { aranshe: 'stoi' } }],
      ['Aranshe', 'Niech oni również was osądzą. Idźcie do Wymiaru Żywiołów.', { anim: { aranshe: 'portal' }, portal: true, blysk: '255,190,90' }],
      ['Matrox', 'Redan... to chyba nie jest zaproszenie, którego można odmówić.'],
      ['Aranshe', 'Niech żywioły zdecydują, ile jesteście warci.', { znika: true, wstrzas: 12, blysk: '255,220,160' }]
    ]
  }
});
