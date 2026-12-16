// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 4: Lodowy Szczyt
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • lodowe trolle opętane arkanami: Lodowy berserker (szarża, szał), Miotacz lodu (bryły zostawiają lód),
//     Śnieżny nurek (pod śniegiem)
//   • obrona z sojusznikiem, który stoi w miejscu: boss.obrona.sojusznikStoi: true (Dra'kiks)
//   • boss Volatox (dane/bossowie.js): lawina (schowaj się na skalnej półce), sople, lodowe kolce
//   • linie dialogu: { kulaDo: 'mag' } — Kula przewodnia wraca do Malgoroxa; { strzal: ['mag', 'drakiks'] } — strzał arkanów
//     (opis w PORADNIKU, sekcja 40)
// ============================================================

MISJA('krasnoludy-4', {
  nazwa: 'Lodowy Szczyt',
  ilustracja: 'assets/misje/krasnoludy-4.jpg',
  opis: 'Kula przewodnia prowadzi na północny wschód, w śnieżne góry Katurasu. Wśród skał stoi miasto krasnoludów z Miedzianego Oręża.\n' +
        'Nadina ledwo trzyma się na nogach po klątwie Makako. Harlan będzie musiał iść dalej sam.\n' +
        'Wyżej, w śniegu, lodowe trolle walczą między sobą, a ich ognie świecą na fioletowo.',
  cele: ['Dotrzyj do Miedzianego Oręża', 'Idź za kulą przez śnieżne góry', 'Pomóż wodzowi lodowych trolli', 'Wejdź na Lodowy Szczyt'],

  bohater: 'harlan',
  grywalni: ['harlan'],
  poziom: 7,
  poziomStatow: 8,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 1050,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 1.5,
  kulaPrzewodnia: true,
  muzyka: 'assets/muzyka/Krasnoludy_4.mp3',
  muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',

  etapy: [
    // ===================== ETAP I: MIEDZIANY ORĘŻ I GŁĘBOKI ŚNIEG =====================
    {
      nazwaEtapu: 'Głęboki śnieg', podtytulEtapu: 'Lodowy Szczyt',
      muzyka: 'assets/muzyka/Krasnoludy_4.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/przelecz-sniezna.jpg', kolorDrogi: '#c8d2dc', kolorTrawy: '#9aa8b6' },
      start: 320, skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true,
            postacie: [{ postac: 'nadina', x: -230, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', x: -110, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: 0, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true },
                       { postac: 'wladca_oreza', x: 200, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Durgan', 'Stać! Krasnoludy? Tu, na Katurasie? Z jakiego jesteście klanu?', { anim: { wladca_oreza: 'mowi' } }],
              ['Harlan', 'Jestem Harlan, syn Thorvalda, książę Nerudii. A to Nadina, moja nauczycielka.', { anim: { harlan: 'mowi', wladca_oreza: 'stoi' } }],
              ['Durgan', 'Nerudia... Znam ją tylko z pieśni moich dziadów. Za morzem, za górami. Co sprowadza dzieci Nerudii do Miedzianego Oręża?', { anim: { harlan: 'stoi', wladca_oreza: 'mowi' } }],
              ['Nadina', 'Rada Arcanonu wysłała nas śladem wygnanego maga. Ta kula prowadzi do niego.', { anim: { nadina: 'mowi', wladca_oreza: 'stoi' } }],
              ['Harlan', 'Po drodze trolle z puszczy porwały Nadinę. Ich szaman przelał w nią arkana. Ledwo ją odzyskałem.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Durgan', 'Trolle i arkana... Od miesięcy z gór dochodzą wycia. Lodowe trolle walczą między sobą, a ich ognie świecą na fioletowo.', { anim: { harlan: 'stoi', wladca_oreza: 'mowi' } }],
              ['Durgan', 'Twoja nauczycielka ledwo stoi, chłopcze. Moi uzdrowiciele się nią zajmą.', { anim: { wladca_oreza: 'wskazuje' } }],
              ['Nadina', 'Harlan... nie idź sam. Obiecaj mi, że poczekasz.', { anim: { nadina: 'mowi', wladca_oreza: 'stoi' } }],
              ['Harlan', 'Kula się rusza. Jeśli teraz ją zgubimy, nie znajdziemy go już nigdy.', { anim: { harlan: 'mowi', nadina: 'stoi' } }],
              ['Durgan', 'Leci do tylnego wyjścia, prosto w góry lodowych trolli. Szaleniec z ciebie, książę. Ale odważny szaleniec.', { anim: { harlan: 'stoi', wladca_oreza: 'mowi' } }],
              ['Nadina', 'Uważaj na siebie, uczniu. Tym razem nie będzie mnie obok.', { anim: { nadina: 'mowi', wladca_oreza: 'stoi' } }],
              ['Harlan', 'Wrócę po ciebie. Obiecuję.', { anim: { harlan: 'mowi', nadina: 'stoi' } }]
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Śnieg po kolana i wiatr, który tnie jak nóż. Ognik, nie gaśnij mi teraz.']],
      fazy: [
        { x: 1400, nazwa: 'Tylne wyjście', fale: [['lodowy_berserker', 'miotacz_lodu'], ['sniezny_nurek', 'lodowy_berserker']],
          dialog: [['Harlan', 'Lodowe trolle... i znowu te fioletowe oczy.'],
                   ['Harlan', 'Ten z toporami bierze rozbieg! A tamten zniknął pod śniegiem!']] },
        { x: 2900, nazwa: 'Zamarznięty wodospad', fale: [['miotacz_lodu', 'miotacz_lodu', 'sniezny_nurek'], ['lodowy_berserker', 'sniezny_nurek', 'miotacz_lodu']],
          dialog: [['Harlan', 'Te bryły zostawiają lód. Nie mogę na nim stać, ledwo się ruszam.']] },
        { x: 4300, nazwa: 'Zniszczony obóz', fale: [['lodowy_berserker', 'lodowy_berserker'], ['sniezny_nurek', 'sniezny_nurek', 'miotacz_lodu', 'lodowy_berserker']],
          dialog: [['Harlan', 'Spalony obóz. Trupy trolli... ale nie od moich płomieni. Tu ktoś walczył z własnymi.']] }
      ],
      wedrowcy: [[2200, 'miotacz_lodu'], [3600, 'sniezny_nurek']],
      boss: { x: 5600, platformy: [],
              przejscie: { dialog: [['Harlan', 'Słyszę walkę. Tam, za skałami.'],
                                    ['Harlan', 'Kula leci prosto w środek. Oczywiście.']] } },
      scenaKoniec: {}
    },
    // ===================== ETAP II: OBÓZ DRA'KIKSA (obrona z sojusznikiem) =====================
    {
      nazwaEtapu: "Obóz Dra'kiksa", podtytulEtapu: 'Lodowy Szczyt',
      muzyka: 'assets/muzyka/Krasnoludy_4.mp3', muzykaBoss: '',
      tlo: { obraz: 'assets/tla/przelecz-sniezna.jpg', kolorDrogi: '#c8d2dc', kolorTrawy: '#9aa8b6' },
      start: 320, skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/przelecz-sniezna.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', x: -150, patrzy: 1, anim: 'stoi' }, { postac: 'twor_fx', x: -30, patrzy: 1, anim: 'prowadzi', skala: 0.3, bezCienia: true },
                       { postac: 'drakiks', x: 170, patrzy: -1, anim: 'stoi' }, { postac: 'lodowy_berserker', x: 300, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ["Dra'kiks", 'Jeszcze jeden?! Krasnolud, sam, w naszych górach? Volatox przysyła już dzieci?', { anim: { drakiks: 'zamach' } }],
              ['Harlan', 'Nie znam żadnego Volatoxa! Idę za tą kulą.', { anim: { harlan: 'mowi' } }],
              ["Dra'kiks", 'Ta kula... Taki sam fioletowy ogień nosił czarodziej, który przyszedł do Volatoxa.', { anim: { harlan: 'stoi', drakiks: 'mowi' } }],
              ['Harlan', 'Zrobił ją Malgorox, wygnany mag z Arcanonu. Prowadzi do niego. Jego słudzy napoili arkanami trolle w puszczy i porwali moją nauczycielkę.', { anim: { harlan: 'mowi', drakiks: 'stoi' } }],
              ["Dra'kiks", 'Leśni bracia... Zawsze byli naiwni. Ich szamani sprzedaliby własne kły za garść świecidełek.', { anim: { harlan: 'stoi', drakiks: 'mowi' } }],
              ["Dra'kiks", 'Wróg mojego wroga, krasnoludzie. Volatox był moją prawą ręką. Czarodziej obiecał mu moc, a on czarodziejowi nasze plemię.'],
              ['Lodowy troll', 'Wodzu! Idą znowu! Fioletowe oczy, cała zgraja!', { anim: { drakiks: 'stoi' } }],
              ["Dra'kiks", 'Stań przy mnie, mały ogniku. Pokaż, ile wart jest twój płomień.', { anim: { drakiks: 'mowi' } }]
            ] }
        ]
      },
      dialogStart: [],
      fazy: [],
      wedrowcy: [],
      boss: {
        x: 1100, platformy: [],
        obrona: {
          czas: 55, napis: "Broń obozu Dra'kiksa",
          tytul: "Obóz Dra'kiksa", podtytul: 'Odeprzyj opętanych',
          koniecTytul: 'Atak odparty', koniecPodtytul: 'Dobij ostatnich',
          wrogowie: ['lodowy_berserker', 'miotacz_lodu', 'sniezny_nurek', 'lodowy_berserker'],
          co: 3.2, coKoniec: 1.8, limit: 3, limitKoniec: 6, zPrawej: 0.6,
          sojusznik: 'drakiks', sojusznikX: 90, sojusznikStoi: true,
          obrazeniaSojusznika: 26, odnowienieSojusznika: 1.3,
          doswiadczenie: 350,
          dialog: [["Dra'kiks", 'Trzymaj lewą stronę! Ja biorę tych, którzy podejdą do mnie!']],
          dialogi: {
            20: [["Dra'kiks", 'Pod śniegiem! Nurkowie! Patrz pod nogi!']],
            40: [['Harlan', 'Ilu ich jeszcze jest?!'], ["Dra'kiks", 'Całe moje plemię, ogniku. Całe moje dawne plemię.']]
          }
        }
      },
      scenaKoniec: {
        dialog: [
          ["Dra'kiks", 'Odparliśmy ich. Dzięki tobie, krasnoludzie. Choć z mojego plemienia została garstka.'],
          ["Dra'kiks", 'Czarodziej przyszedł tu przed zimą. Wysoki, w fioletowym kapturze. Mówił o mocy, która nie ma granic.'],
          ["Dra'kiks", 'Volatox słuchał go całymi nocami. Potem się zaczęło. Kto nie chciał przyjąć mocy, ginął. Kto stawiał opór, był wybijany.'],
          ['Harlan', 'Kula leci w górę. Na najwyższy szczyt.'],
          ["Dra'kiks", 'Tam jest Volatox. Moi ludzie są ranni, nie dojdą tak wysoko. Idź sam. Przepuścimy cię.'],
          ["Dra'kiks", 'A jeśli spotkasz zdrajcę... nie oszczędzaj go.']
        ]
      }
    },
    // ===================== ETAP III: LODOWY SZCZYT (boss) =====================
    {
      nazwaEtapu: 'Lodowy Szczyt', podtytulEtapu: 'Lodowy Szczyt',
      muzyka: 'assets/muzyka/Krasnoludy_4.mp3', muzykaBoss: 'assets/muzyka/Krasnoludy_1_2.mp3',
      tlo: { obraz: 'assets/tla/szczyt.jpg', kolorDrogi: '#b8c4d2', kolorTrawy: '#8a96a6' },
      start: 320, skradanka: null,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/szczyt.jpg', bezBohatera: true,
            postacie: [{ postac: 'harlan', x: -280, patrzy: 1, anim: 'stoi' }, { postac: 'volatox', x: 120, patrzy: 1, anim: 'stoi' }, { postac: 'mag', x: 300, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Volatox', 'Starzec wciąż się broni. Jego garstka ledwo stoi, ale wciąż się broni.'],
              ['Zakapturzony mag', 'Nie potrzebuję starca. Potrzebuję gór i ich plemienia. Ty mi je dasz, Volatoxie.', { anim: { mag: 'mowi' } }],
              ['Volatox', 'Dałeś mi moc, mistrzu. Dam ci wszystko, czego zechcesz.', { anim: { mag: 'stoi' } }],
              ['Zakapturzony mag', 'Ktoś idzie za moją kulą. Zajmij się nim.', { anim: { mag: 'mowi' }, obroc: ['volatox'] }],
              ['Zakapturzony mag', 'Nie zawiedź mnie.', { rozplyw: ['mag'] }],
              ['Harlan', 'To on! Ten mag w kapturze... Stój!', { anim: { harlan: 'zly' } }],
              ['Volatox', 'Mały krasnolud z ognikiem w dłoni. Mistrz kazał cię zatrzymać. Zrobię to z przyjemnością.']
            ] }
        ]
      },
      dialogStart: [['Harlan', 'Najpierw jego ludzie. Potem on.']],
      fazy: [
        { x: 1300, nazwa: 'Zbocze', fale: [['lodowy_berserker', 'miotacz_lodu', 'sniezny_nurek'], ['miotacz_lodu', 'lodowy_berserker', 'sniezny_nurek']],
          dialog: [['Harlan', 'Straż Volatoxa. Byle do szczytu.']] }
      ],
      wedrowcy: [],
      boss: { id: 'volatox', x: 2800,
              platformy: [{ x: -270, wysokosc: 85, szerokosc: 140, wyglad: 'lod' }, { x: 270, wysokosc: 85, szerokosc: 140, wyglad: 'lod' }],
              dialogStart: [['Volatox', "Dra'kiks zawsze mówił, że ogień nie ma czego szukać w górach. Pokażę ci dlaczego."],
                            ['Harlan', 'Ten nawis nad nami... Jeśli ryknie, zejdzie lawina. Skały po bokach to moja jedyna osłona.']],
              dialogFazy: { 2: [['Volatox', 'Mistrzu! Daj mi więcej mocy!'], ['Harlan', 'Sople! Z nieba lecą sople!']] } },
      scenaKoniec: {
        bezPlatform: true,   // skalne półki znikają, zanim zacznie się scena
        portal: { odKrawedzi: 60, kolor: 'arkana' },
        postacie: [{ postac: 'drakiks', stoi: true, x: -250, patrzy: 1, anim: 'stoi', ukryty: true }, { postac: 'mag', stoi: true, odKrawedzi: 170, patrzy: -1, anim: 'stoi', ukryty: true }],
        dialog: [
          ['Volatox', 'Mistrz... obiecał... że nikt mnie nie pokona...'],
          ['Harlan', 'Twój mistrz dużo obiecuje.'],
          ["Dra'kiks", 'Krasnoludzie!', { anim: { drakiks: 'stoi' } }],
          ["Dra'kiks", 'Zdrajca leży. Uratowałeś to, co zostało z mojego plemienia. Lodowe trolle tego nie zapomną.', { anim: { drakiks: 'mowi' } }],
          ['Harlan', 'Kula prowadziła mnie tutaj. Do niego. Do tego maga.'],
          ["Dra'kiks", 'Słuchaj uważnie, ogniku. Słyszałem, jak czarodziej mówił do Volatoxa. Chce zniewalać takich jak my: mniejszości, rebeliantów, wyrzutków.'],
          ["Dra'kiks", 'Daje im moc, a oni niszczą królestwa od środka. Jedno po drugim. Aż wszystkie upadną...'],
          ['Malgorox', 'Dość już powiedziałeś, starcze.', { anim: { mag: 'laduje' }, blysk: '200,140,255', wstrzas: 6 }],
          ['Malgorox', 'Milcz.', { strzal: ['mag', 'drakiks'] }],
          ['Harlan', "Dra'kiks!", { kulaDo: 'mag' }],
          ['Malgorox', 'Moja kula wróciła do domu. Dobrze się spisała. Przyprowadziła mi ciebie, młody książę.', { anim: { mag: 'mowi' } }],
          ['Harlan', 'Ty jesteś Malgorox. To ty stoisz za Koragiem, za trollami, za tym wszystkim!'],
          ['Malgorox', 'Za tym wszystkim? Nie, książę. Ja dopiero zaczynam. A ty nie znasz nawet połowy prawdy.'],
          ['Malgorox', 'Chodź za mną, młody książę, jeśli chcesz poznać prawdę.', { portal: true }],
          ['Malgorox', '...', { rozplyw: ['mag'] }],
          ['Harlan', 'Zniknął. A portal... został otwarty.'],
          ["Dra'kiks", 'Ugh... Nie idź... to pułapka...', { anim: { drakiks: 'kleczy' } }],
          ['Harlan', 'Twoi ludzie zaraz tu będą, wodzu. Zostań z nimi.'],
          ['Harlan', 'A ja... muszę się dowiedzieć, o jakiej prawdzie on mówi.']
        ]
      }
    }
  ]
});
