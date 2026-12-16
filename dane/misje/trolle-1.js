// ============================================================
//  MISJA: Kampania Trolli — Rozdział 1: Wędrówka duszy
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Nowe w tej misji:
//   • nowy grywalny bohater Darkas (Szaman, od 1 poziomu) — bohaterowie.js, rozwoj.js
//   • duchowy: true w etapie — bohater jest duszą (blada poświata)
//   • wrogowie wymiaru duchów i boss Ume'zar — opis w PORADNIKU, sekcja 51
// ============================================================

MISJA('trolle-1', {
  nazwa: 'Wędrówka duszy',
  ilustracja: 'assets/misje/trolle-1.jpg',
  opis: 'Pod zieloną kopułą, w sercu Puszczy Katurskiej, trzy plemiona trolli stały się jednym: Imperium Hataxi.\n' +
        'Talan, Najwyższy Szaman Voodoo, uczy tych, którzy kiedyś poprowadzą trolle. Jeden z uczniów, młody Darkas, jest gotów na próbę.\n' +
        'Jego ciało zostanie przy ogniu. Dusza pójdzie dalej, tam, gdzie czekają przodkowie.',
  cele: ['Przejdź Próbę Strachu', 'Przejdź Próbę Krwi', "Stań do walki z Ume'zarem, Strażnikiem Progu"],

  bohater: 'darkas',
  grywalni: ['darkas'],
  bezTowarzysza: true,
  skalujDoBohatera: true,
  poziom: 1,
  poziomStatow: 1,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  mnoznikPD: 1,
  muzyka: 'assets/muzyka/Trolle_1.mp3',
  muzykaBoss: '',

  etapy: [
    // ===================== ETAP I: lekcja Talana, trans, Próba Strachu =====================
    {
      nazwaEtapu: 'Próba Strachu', podtytulEtapu: 'Wymiar duchów',
      duchowy: true,
      tlo: { obraz: 'assets/tla/wymiar-duchow.jpg', kolorDrogi: '#6f6c60', kolorTrawy: '#55564e' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/kopula-puszcza.jpg', bezBohatera: true, postacie: [],
            dialog: [
              ['Opowieść', 'Pod murami Miedzianego Oręża ucichły bębny. Trzy plemiona trolli wróciły do Puszczy Katurskiej, a Zulin zamknął nad nią kopułę voodoo.', { tytul: ['Kampania Trolli', 'Imperium Hataxi', 3.4] }],
              ['Opowieść', 'Krasnoludy liczą poległych i kują nową broń. Za morzem królowie obiecują sobie wsparcie. Wszyscy patrzą na zieloną kopułę i czekają.']
            ] },
          { tlo: 'assets/ekrany/kampania-trolli.jpg', bezBohatera: true, plansza: true, postacie: [],
            dialog: [
              ['Opowieść', 'A pod nią płoną tysiące ognisk. Hataxi, Na\'kari i Derakti jedzą z jednego kotła i śpią pod jednym niebem.'],
              ['Opowieść', 'Po raz pierwszy w dziejach trolle mają własne imperium. Nazwały je imieniem plemienia, które je zjednoczyło: Imperium Hataxi.']
            ] },
          { tlo: 'assets/tla/swiatynia-hataxi.jpg', bezBohatera: true,
            postacie: [{ postac: 'troll_szaman', ekranX: 110, patrzy: 1, anim: 'stoi' }, { postac: 'hataxi_szaman', ekranX: 230, patrzy: 1, anim: 'stoi' }, { postac: 'darkas', ekranX: 360, patrzy: 1, anim: 'stoi' },
                       { postac: 'talan', ekranX: 690, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Talan', 'Siądźcie bliżej ognia. Opowiem wam to jeszcze raz, bo szaman, który zapomina o przodkach, mówi do pustego lasu.', { tytul: ['Serce imperium', 'Świątynia voodoo, Puszcza Katurska', 2.8], anim: { talan: 'mowi' } }],
              ['Talan', 'Byłem młodszy niż wy, gdy Hataxi pierwszy raz sięgnęli po voodoo. Nikt nas nie uczył. Mieliśmy ogień, kości i bęben.'],
              ['Uczeń', 'I przodkowie odpowiedzieli, Najwyższy Szamanie?', { anim: { talan: 'stoi', hataxi_szaman: 'czar' } }],
              ['Talan', 'Wielu wołało. Mnie odpowiedziało kilku. Stanęli w dymie, bladzi jak świt, i znali moje imię.', { anim: { hataxi_szaman: 'stoi', talan: 'moc' }, blysk: '140,240,230' }],
              ['Talan', 'Jeden z nich był większy od pozostałych. Zulin. Pierwszy przywódca Hataxi. Prowadził nas ponad trzysta lat temu i prowadzi znowu, choć nie ma już ciała.', { anim: { talan: 'mowi' } }],
              ['Darkas', 'A ty jesteś jego prawą ręką.', { anim: { talan: 'stoi', darkas: 'mowi' } }],
              ['Talan', 'Ręką, uchem i cieniem. Zulin mówi, ja powtarzam tak, żeby usłyszały wszystkie plemiona.', { anim: { darkas: 'stoi', talan: 'mowi' } }],
              ['Talan', 'Popatrzcie na te ogniska. Ilu naszych ojców zginęło, bijąc się z krasnoludami o skrawek lasu? Ilu zginęło z ręki innego trolla?'],
              ['Talan', 'Dzięki Zulinowi i voodoo staliśmy się jednym. I pierwszy raz to krasnoludy z Katurasu liczą swoich zmarłych dłużej niż my.', { anim: { talan: 'moc' } }],
              ['Uczeń', 'Za Zulina! Za Imperium!', { anim: { talan: 'stoi', hataxi_szaman: 'czar', troll_szaman: 'czar' }, wstrzas: 4 }],
              ['Talan', 'Dość na dziś. Idźcie i karmcie ogień. Darkas... ty zaczekaj.', { anim: { hataxi_szaman: 'stoi', troll_szaman: 'stoi', talan: 'mowi' } }]
            ] },
          { tlo: 'assets/tla/swiatynia-hataxi.jpg', tloZapas: 'assets/tla/krag-szamanow.jpg',
            bezBohatera: true,
            postacie: [{ postac: 'darkas', ekranX: 400, patrzy: 1, anim: 'stoi' }, { postac: 'darkas_dusza', ekranX: 455, ekranY: 415, patrzy: 1, anim: 'stoi', ukryty: true, bezCienia: true }, { postac: 'talan', ekranX: 640, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Darkas', 'Zrobiłem coś źle, mistrzu?', { ukryj: ['darkas_dusza'], anim: { darkas: 'mowi' } }],
              ['Talan', 'Przeciwnie. Zrobiłeś wielkie postępy. Ogień słucha cię szybciej niż innych, a duchy przestały się przed tobą chować.', { anim: { darkas: 'stoi', talan: 'mowi' } }],
              ['Talan', 'Jesteś gotów, by przystąpić do próby na prawdziwego szamana.'],
              ['Darkas', 'Teraz? Nie skończyłem nawet swojej maski.', { anim: { talan: 'stoi', darkas: 'mowi' } }],
              ['Talan', 'Maskę kończy się po próbie. Podejdź. Usiądź przy ogniu i oddychaj.', { anim: { darkas: 'stoi', talan: 'mowi' } }],
              ['Darkas', 'Co mam tam zrobić?', { anim: { talan: 'stoi', darkas: 'trans' } }],
              ['Talan', 'Przodkowie zapytają, kim jesteś. Nie odpowiadaj im słowami. Pokaż, że będziesz walczył za trolle i że poprowadzisz je do zwycięstwa.', { anim: { talan: 'mowi' } }],
              ['Talan', 'Kości pamiętają. Ogień prowadzi. Duszo, wyjdź!', { anim: { talan: 'czar', darkas: 'oddech' }, wstrzas: 8, blysk: '150,245,235' }],
              ['Darkas', 'Widzę... siebie. Siedzę przy ogniu. A jednak stoję obok.', { anim: { darkas_dusza: 'stoi', darkas: 'trans' }, blysk: '200,255,250' }],
              ['Talan', 'Idź, Darkasie. I nie oglądaj się na ciało.', { anim: { talan: 'moc' }, wstrzas: 5 }]
            ] }
        ]
      },
      dialogStart: [],
      fazy: [
        { x: 1250, nazwa: 'Las, który rośnie z nieba', fale: [['zagubiona_dusza', 'zagubiona_dusza'], ['zagubiona_dusza', 'gniewny_przodek', 'zagubiona_dusza']],
          dialog: [['Darkas', 'Te maski... To byli uczniowie. Tacy jak ja.'],
                   ['Głos przodków', 'Bali się i zostali. Teraz chcą, żebyś i ty został.']] },
        { x: 2650, nazwa: 'Kamienne twarze', fale: [['gniewny_przodek', 'zagubiona_dusza', 'zagubiona_dusza'], ['gniewny_przodek', 'gniewny_przodek', 'zagubiona_dusza']],
          dialog: [['Głos przodków', 'Kto idzie między nami i jeszcze oddycha?'],
                   ['Darkas', 'Darkas z Hataxi. Krzyczcie, ile chcecie. Nie zawrócę.']] }
      ],
      wedrowcy: [],
      boss: { id: 'umezar', x: 3900,
        przejscie: { dialog: [
          ['Głos przodków', 'Nie uciekłeś. Strach idzie za tobą, ale to ty wybierasz drogę.', { wstrzas: 4 }],
          ['Darkas', 'Strach znam od dziecka. Krasnoludy przychodziły co roku.'],
          ['Głos przodków', 'Więc pokaż nam krew. Pokaż, czyja w tobie płynie.', { blysk: '150,245,235' }]
        ] } }
    },
    // ===================== ETAP II: Próba Krwi =====================
    {
      nazwaEtapu: 'Próba Krwi', podtytulEtapu: 'Wymiar duchów',
      duchowy: true,
      scenaStart: null,
      tlo: { obraz: 'assets/tla/wymiar-duchow.jpg', kolorDrogi: '#6f6c60', kolorTrawy: '#55564e' },
      start: 320,
      fazy: [
        { x: 1250, nazwa: 'Własny cień', fale: [['cien_darkasa'], ['cien_darkasa', 'zagubiona_dusza', 'zagubiona_dusza']],
          dialog: [['Darkas', 'To... ja? Robi wszystko to, co ja przed chwilą.'],
                   ['Głos przodków', 'Najtrudniej pokonać tego, kim byłeś wczoraj. Nie stój tam, gdzie stałeś.']] },
        { x: 2650, nazwa: 'Wąż przodków', fale: [['waz_przodkow'], ['gniewny_przodek', 'zagubiona_dusza', 'zagubiona_dusza'], ['waz_przodkow', 'cien_darkasa']],
          dialog: [['Głos przodków', 'Wąż pamięta każdego wodza trolli. Zje tego, który nie ma po co wracać.'],
                   ['Darkas', 'Mam po co. Głowa! Trzeba bić w głowę!']] }
      ],
      wedrowcy: [],
      boss: { id: 'umezar', x: 3900,
        przejscie: { dialog: [
          ['Głos przodków', 'Dość. Widzimy cię, Darkasie z Hataxi.'],
          ['Głos przodków', 'O co będziesz walczył, gdy wrócisz?', { wstrzas: 3 }],
          ['Darkas', 'O to, żeby żaden troll nie ginął już z ręki trolla. I żeby krasnoludy bały się wejść do naszego lasu, a nie my wyjść z niego.'],
          ['Głos przodków', 'Dobre słowa. Słowa niosą się daleko, ale przez Próg nie przejdą. Tam czeka ten, który sprawdza ręce.', { blysk: '150,245,235' }]
        ] } }
    },
    // ===================== ETAP III: Próg, Ume'zar =====================
    {
      nazwaEtapu: 'Próg', podtytulEtapu: 'Ostatnia próba',
      duchowy: true,
      tlo: { obraz: 'assets/tla/prog-duchow.jpg', kolorDrogi: '#8a8876', kolorTrawy: '#5a5c54' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/prog-duchow.jpg', bezBohatera: true,
            postacie: [{ postac: 'darkas', ekranX: 300, patrzy: 1, anim: 'stoi' }, { postac: 'umezar', ekranX: 640, patrzy: -1, anim: 'rys_stoi', ukryty: true }],
            dialog: [
              ['Darkas', 'Brama z kości. A za nią światło.', { ukryj: ['umezar'] }],
              ["Ume'zar", 'Za nią idą ci, którzy skończyli. Ty jeszcze nie zacząłeś.', { anim: { umezar: 'rys_stoi' }, blysk: '160,200,230', wstrzas: 8 }],
              ['Darkas', 'Ty jesteś Strażnikiem Progu.', { anim: { darkas: 'mowi' } }],
              ["Ume'zar", "Ume'zar. Sprawdzałem ręce szamanów, zanim Zulin dostał pierwszą włócznię. Każda maska na moim płaszczu to jeden uczeń.", { anim: { darkas: 'stoi' } }],
              ['Darkas', 'Tych, którzy przegrali?', { anim: { darkas: 'mowi' } }],
              ["Ume'zar", 'Tych, którzy przestali próbować. Mam trzy twarze, młody szamanie. Pokonaj wszystkie.', { anim: { darkas: 'stoi', umezar: 'rys_czai' }, wstrzas: 5 }]
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: { id: 'umezar', x: 900, platformy: [],
        dialogStart: [["Ume'zar", 'Ryś poluje z mgły. Patrz, które oczy nie gasną.']],
        dialogFazy: {
          2: [["Ume'zar", 'Wąż nie goni. Wąż otacza. Szukaj światła.']],
          3: [["Ume'zar", 'Przodek sprawdza, czy twoja dusza zna drogę do domu.']]
        } },
      scenaKoniec: {
        dialog: [
          ["Ume'zar", 'Dość, młody szamanie. Opuść kostur.'],
          ['Darkas', 'Mogę walczyć dalej.'],
          ["Ume'zar", 'Wiem. Dlatego nie musisz.'],
          ["Ume'zar", 'Ryś cię nie zaskoczył, Wąż cię nie połknął, a twoja dusza znalazła ciało. Twojej maski nie powieszę na płaszczu.'],
          ["Ume'zar", 'Przodkowie staną za tobą, gdy zawołasz. Walcz za trolle, Darkasie. A gdy przyjdzie czas, prowadź je.'],
          ["Ume'zar", 'Wracaj do ciała. Talan czeka przy ogniu dłużej, niż się przyzna.', { blysk: '220,255,250', wstrzas: 8 }]
        ],
        sceny: [
          { tlo: 'assets/tla/swiatynia-hataxi.jpg', bezBohatera: true,
            postacie: [{ postac: 'darkas', ekranX: 400, patrzy: 1, anim: 'trans' }, { postac: 'talan', ekranX: 640, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Talan', 'Oddychaj. Powoli. Ciało musi sobie przypomnieć, że jest twoje.', { tytul: ['Przy ogniu', 'Świątynia voodoo, Puszcza Katurska', 2.6], anim: { darkas: 'oddech' }, blysk: '150,245,235' }],
              ['Darkas', 'Ume\'zar... uznał mnie. Przodkowie też.', { anim: { darkas: 'kleczy' } }],
              ['Talan', 'Wiem. Gdyby nie uznał, nie rozmawialibyśmy.', { anim: { talan: 'mowi' } }],
              ['Darkas', 'Co to znaczy, mistrzu?', { anim: { talan: 'stoi', darkas: 'mowi' } }],
              ['Talan', 'Dusza, która nie przejdzie próby, nie wraca. Zostaje wśród zmarłych na zawsze, a ciało przy ogniu stygnie. Umarłbyś, Darkasie.', { anim: { darkas: 'stoi', talan: 'mowi' } }],
              ['Darkas', 'Te dusze w lesie... Wiedziałeś i nic nie powiedziałeś.', { anim: { talan: 'stoi', darkas: 'mowi' } }],
              ['Talan', 'Gdybym powiedział, walczyłbyś o własne życie. A przodkowie chcieli zobaczyć, czy walczysz o nasze.', { anim: { darkas: 'stoi', talan: 'mowi' } }],
              ['Talan', 'Wstań. Nie jesteś już uczniem. Jesteś szamanem Imperium Hataxi.', { anim: { talan: 'moc' }, blysk: '150,245,235', wstrzas: 6, tytul: ['Darkas', 'Szaman Imperium Hataxi', 3.2] }],
              ['Darkas', 'Dokończę maskę. I będę gotów.', { anim: { talan: 'stoi', darkas: 'kleczy' } }],
              ['Talan', 'Bądź. Kopuła nie będzie stała wiecznie, a Zulin ma dla ciebie kolejne zadania. Odpocznij, dopóki bębny milczą.', { anim: { darkas: 'stoi', talan: 'mowi' } }]
            ] }
        ]
      }
    }
  ]
});
