// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 3: Krąg szamanów
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • etap z polem skradanka: { powrot, alarm } — bohater jest niewidzialny, trolle patrolują i go nie widzą.
//     Atak z ukrycia zadaje podwójne obrażenia i odsłania bohatera; po `powrot` s bez walki znów znika
//     (po alarmie Tropiciela dopiero po `alarm` s dłużej). Etap bez faz: wystarczy dojść do końca.
//   • tlo.noc — przyciemnienie tła (noc), 0–1
//   • wróg Tropiciel z pochodnią (światło odsłania bohatera)
//   • boss Nadina opętana (dane/bossowie.js, nadina_opetana) — przy 10% zdrowia walka się kończy (kapituluje)
//   • linie dialogu: { wysysa: ['troll_szaman'], do: 'makako' }, { przelew: ['makako', 'nadina'] },
//     { zamien: ['nadina', 'nadina_opetana'] } (opis w PORADNIKU, sekcja 39)
// ============================================================

MISJA('krasnoludy-3', {
  nazwa: 'Krąg szamanów',
  ilustracja: 'assets/misje/krasnoludy-3.jpg',
  opis: 'Trolle zawlekły Nadinę do swoich szamanów. Harlan został sam, niewidzialny dzięki jej ostatniemu zaklęciu.\n' +
        'Kula przewodnia wie, gdzie jest Nadina. Droga prowadzi przez wioskę pełną trolli i tropicieli z pochodniami.\n' +
        'Tym razem Harlan nie może pędzić przed siebie. Musi być cichy jak cień, a to dla ognia najtrudniejsze.',
  cele: ['Przekradnij się nocą przez wioskę trolli', 'Unikaj światła pochodni', 'Odnajdź Nadinę w kręgu szamanów'],

  bohater: 'harlan',
  grywalni: ['harlan'],
  poziom: 5,
  poziomStatow: 6,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 300,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 1.2,
  kulaPrzewodnia: true,
  muzyka: 'assets/muzyka/Krasnoludy_3.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',

  etapy: [
    // ===================== ETAP I: WIOSKA NOCĄ (skradanka) =====================
    {
      nazwaEtapu: 'Wioska nocą', podtytulEtapu: 'Krąg szamanów',
      muzyka: 'assets/muzyka/Krasnoludy_3.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/wioska-trolli.jpg', kolorDrogi: '#2e2820', kolorTrawy: '#1c2216', noc: 0.5 },
      start: 320,
      skradanka: { powrot: 4, alarm: 5 },
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/wioska-trolli.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', x: -80, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 60, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
            dialog: [
              ['Harlan', 'Noc. Ognie w wiosce przygasły. A ja wciąż nie widzę własnych rąk.'],
              ['Harlan', 'Jej zaklęcie trzyma. Nadina, nawet stąd mnie pilnujesz.'],
              ['Harlan', 'Kula, prowadź. Tylko cicho. Wiem, wiem. Cicho to nie moja specjalność.'],
              ['Harlan', 'Jeśli kogoś uderzę, zobaczą mnie. Jeśli ktoś mnie oświetli pochodnią, też. Więc po prostu... nie dam się zobaczyć.']
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Tropiciele z pochodniami... Ich światło mnie odsłoni. Lepiej ich obejść albo zajść od tyłu.']],
      fazy: [],
      wedrowcy: [[900, 'troll_wojownik'], [1350, 'troll_tropiciel'], [1850, 'troll_lowca'], [2250, 'troll_wojownik_n'], [2700, 'troll_tropiciel'],
                 [3150, 'troll_szaman'], [3550, 'troll_wojownik'], [3950, 'troll_tropiciel'], [4400, 'troll_lowca_n'], [4800, 'troll_wojownik_n'], [5150, 'troll_tropiciel']],
      boss: { x: 5800, platformy: [],
              przejscie: { dialog: [['Harlan', 'Bębny. I krzyk. To jej głos!'],
                                    ['Harlan', 'Kula leci prosto w tamtą polanę. Wytrzymaj, Nadina. Już idę.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP II: KRĄG SZAMANÓW (boss) =====================
    {
      nazwaEtapu: 'Krąg szamanów', podtytulEtapu: 'Krąg szamanów',
      muzyka: 'assets/muzyka/Krasnoludy_3.mp3', muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',
      tlo: { obraz: 'assets/tla/krag-szamanow.jpg', kolorDrogi: '#3a3026', kolorTrawy: '#222a1a', noc: 0.15 },
      start: 320,
      skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/krag-szamanow.jpg', bezBohatera: true,
            postacie: [
              { postac: 'rytual_fx', x: 150, patrzy: 1, anim: 'pal', bezCienia: true },
              { postac: 'nadina', x: 150, patrzy: -1, anim: 'kleczy' },
              { postac: 'nadina_opetana', x: 150, patrzy: -1, anim: 'lewituje', ukryty: true },
              { postac: 'troll_szaman', x: 30, patrzy: 1, anim: 'laleczka' },
              { postac: 'troll_szaman', x: 290, patrzy: -1, anim: 'czar' },
              { postac: 'makako', x: 380, patrzy: -1, anim: 'stoi' },
              { postac: 'troll_szaman', x: 480, patrzy: -1, anim: 'stoi' },
              { postac: 'harlan', x: -260, patrzy: 1, anim: 'stoi' }
            ],
            dialog: [
              ['Harlan', 'Tam jest... Nadina. Przywiązana do pala. A wokół nich szamani z tymi przeklętymi laleczkami.'],
              ['Makako', 'Czarownica wody jest silna. Jej moc wytrzyma to, czego nie wytrzymał żaden troll. Mistrz będzie zadowolony.', { anim: { makako: 'mowi' } }],
              ['Harlan', 'Zostawcie ją!', { anim: { harlan: 'zly', makako: 'stoi' } }],
              ['Makako', 'Ha! Mały ognik przyszedł sam. Czarownica mówiła przez sen o swoim uczniu. Myślała, że uciekłeś.', { anim: { harlan: 'stoi', makako: 'mowi' } }],
              ['Makako', 'Bracia! Oddajcie mi waszą moc!', { anim: { makako: 'wysysa', troll_szaman: 'czar' }, wysysa: ['troll_szaman'], do: 'makako', wstrzas: 5 }],
              ['Harlan', 'Co ty robisz?! Oni... padają!'],
              ['Makako', 'Ich moc należy teraz do niej.', { anim: { makako: 'przelewa' }, przelew: ['makako', 'nadina'] }],
              ['Nadina', 'Har... lan... uciekaj...', { anim: { nadina: 'kleczy' } }],
              ['Nadina', 'Nie... Zostań. Zgiń.', { zamien: ['nadina', 'nadina_opetana'], blysk: '200,140,255' }],
              ['Makako', 'Zostawiam was sobie. Mam ważniejsze rzeczy do zrobienia dla mistrza.', { anim: { makako: 'odchodzi' } }],
              ['Makako', 'Żegnaj, mały ogniku. Twoja nauczycielka cię odprowadzi.', { rozplyw: ['makako'] }],
              ['Harlan', 'Nadina! To ja, Harlan! Obudź się!', { anim: { harlan: 'zly' } }]
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Nie chcę cię skrzywdzić... ale nie dajesz mi wyboru.']],
      fazy: [],
      wedrowcy: [],
      boss: { id: 'nadina_opetana', x: 1100, platformy: [],
              dialogStart: [['Nadina', 'Zgiń... uczniu.'],
                            ['Harlan', 'Jej czary... wszystkie przeciwko mnie. Pamiętaj, Harlan: mgłę gasi ogień.']],
              dialogFazy: { 2: [['Nadina', 'Moc... tyle mocy... Mistrz... chce... twojej śmierci...'], ['Harlan', 'Ona lewituje! Trzymaj się, Nadina, jeszcze trochę!']] } },
      scenaKoniec: {
        dialog: [
          ['Harlan', 'Nadina! Nadina, słyszysz mnie?'],
          ['Nadina', 'Harlan...? Co się stało? Głowa mi pęka...'],
          ['Harlan', 'Makako przelał w ciebie moc szamanów. Walczyłaś ze mną. Musiałem cię zatrzymać.'],
          ['Nadina', 'Walczyłam z tobą... i przeżyłeś? Chyba jednak czegoś cię nauczyłam.']
        ],
        postacie: [{ postac: 'twor_fx', stoi: true, x: -110, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
        sceny: [
          { tlo: 'assets/tla/krag-szamanow.jpg', bezBohatera: true,
            postacie: [{ postac: 'rytual_fx', x: 260, patrzy: 1, anim: 'pal_przeciety', bezCienia: true }, { postac: 'nadina', x: -60, patrzy: -1, anim: 'stoi' }, { postac: 'harlan', x: -200, patrzy: 1, anim: 'stoi' },
                       { postac: 'twor_fx', x: 90, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true }],
            dialog: [
              ['Harlan', 'Nadina... przepraszam. Gdybym cię posłuchał w wiosce, nic by się nie stało. To wszystko moja wina.'],
              ['Nadina', 'Książę Nerudii przeprasza? Muszę to zapamiętać.', { anim: { nadina: 'mowi' } }],
              ['Nadina', 'Ale dziękuję, Harlanie. Wróciłeś po mnie. Sam, przez całą wioskę trolli.'],
              ['Harlan', 'Kula mnie prowadziła. A ty mnie ukryłaś. Zrobiliśmy to razem.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Nadina', 'Makako mówił o mistrzu. Ktoś daje tym trollom arkana i wydaje im rozkazy.', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
              ['Harlan', 'Kula znowu się rusza. Prowadzi dalej, w głąb Katurasu.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Nadina', 'To idziemy. Tylko tym razem powoli.', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
              ['Harlan', 'Powoli. Obiecuję.', { anim: { harlan: 'mowi', nadina: 'stoi' } }]
            ] }
        ]
      }
    }
  ]
});
