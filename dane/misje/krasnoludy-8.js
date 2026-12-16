// ============================================================
//  MISJA: Kampania Krasnoludów — Rozdział 8: Pęknięty mur
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól)
//  Boss Ra'kali: topór-bumerang, wskrzeszenie przez Zulina, aura voodoo, po walce odwrót do miasta (PORADNIK, sekcja 45).
//  polegliWstaja: true — Wskrzesiciele Hataxi podnoszą poległych także w zwykłej misji.
// ============================================================

MISJA('krasnoludy-8', {
  nazwa: 'Pęknięty mur',
  ilustracja: 'assets/misje/krasnoludy-8.jpg',
  opis: 'W Arcanonie nie ma Rady, ale jest jej armia: tysiące magów gotowych do walki.\n' +
        'Magister Corvin obiecuje wsparcie, gdy mur Barny\'ego zacznie się kruszyć.\n' +
        'Trzy dni później kamień pęka. Trzy plemiona wlewają się w wyrwę, a na ich czele stoi Ra\'kali.',
  cele: ['Przebij się przez zastępy trolli przed murem', 'Pokonaj Ra\'kalego, wodza Derakti', 'Wycofaj się do Miedzianego Oręża'],

  bohater: 'harlan',
  towarzysze: ['nadina'],
  towarzyszPoziomGracza: true,
  poziom: 14,
  poziomStatow: 14,   // wrogowie i bossowie są ustawieni pod ten poziom; gdy bohater ma wyższy, rosną razem z nim (skalujDoBohatera)
  skalujDoBohatera: true,
  pdZaUkonczenie: 7300,   // PD za ukończenie misji (Harlan ma mieć 20 poziom pod koniec Rozdziału 11)
  mnoznikPD: 3,
  polegliWstaja: true,
  muzyka: 'assets/muzyka/Krasnoludy_8.mp3',
  muzykaBoss: '',
  tlo: { obraz: 'assets/tla/przedpole-oreza.jpg', kolorDrogi: '#c8d0d8', kolorTrawy: '#9aa6b2' },
  start: 320,

  scenaStart: {
    sceny: [
      { tlo: 'assets/tla/arcanon-rada.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 170, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 270, patrzy: 1, anim: 'stoi' },
                   { postac: 'corvin', ekranX: 640, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Nadina', 'Sala Rady jest pusta. Gdzie oni są?', { anim: { nadina: 'mowi' } }],
          ['Corvin', 'Rady nie ma w Arcanonie. Wyruszyła śladem Malgoroxa, zanim wróciliście.', { anim: { nadina: 'stoi', corvin: 'mowi' } }],
          ['Corvin', 'Jestem Magister Corvin. Dowodzę armią Arcanonu. Rada zostawiła mi rozkaz: jeśli przyjdziecie po pomoc, mam jej udzielić.', { anim: { corvin: 'stoi' } }],
          ['Harlan', 'Miedziany Oręż jest zamknięty w kamieniu, a pod murem czekają trzy plemiona trolli. Mur wytrzyma kilka dni.', { anim: { harlan: 'mowi' } }],
          ['Corvin', 'Wiem więcej, niż myślisz, książę. Armia magów stanie po waszej stronie.', { anim: { harlan: 'stoi', corvin: 'wskazuje' } }],
          ['Corvin', 'Ale tysiąca magów nie przeprowadzę przez portal w jednej chwili. Pójdę z wami i ustalę plan z waszym magiem.', { anim: { corvin: 'czar' }, blysk: '200,140,255' }]
        ] },
      { tlo: 'assets/tla/brama-oreza.jpg', bezBohatera: true, portal: { ekranX: 120, kolor: 'arkana', otwarty: true },
        postacie: [{ postac: 'nadina', ekranX: 230, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 320, patrzy: 1, anim: 'stoi' }, { postac: 'corvin', ekranX: 430, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 640, patrzy: -1, anim: 'stoi' }, { postac: 'barny', ekranX: 760, patrzy: -1, anim: 'zmeczony' }],
        dialog: [
          ['Durgan', 'Mag z Arcanonu? Myślałem, że Rada o nas zapomniała.', { anim: { wladca_oreza: 'mowi' } }],
          ['Corvin', 'Rada nie. Ale Rady tu nie ma. Jest armia. Posłuchajcie mnie uważnie.', { anim: { wladca_oreza: 'stoi', corvin: 'mowi' } }],
          ['Corvin', 'Gdy mur zacznie się kruszyć, mistrz Barny przyśle mi wiadomość. Wtedy armia Arcanonu wyruszy i obejdzie góry.', { anim: { corvin: 'wskazuje' } }],
          ['Corvin', 'Zrobimy flankę i zajdziemy trolle od tyłu, kiedy będziecie walczyć z nimi po raz drugi. Nie wcześniej.', { anim: { corvin: 'mowi' } }],
          ['Barny', 'Kamień da mi znać, zanim pęknie. Usłyszysz mnie, magistrze.', { anim: { corvin: 'stoi', barny: 'zmeczony' } }],
          ['Durgan', 'Magowie od tyłu, krasnoludy od przodu... Trolle nie będą wiedziały, co je uderzyło.', { anim: { wladca_oreza: 'wskazuje' } }],
          ['Corvin', 'Do zobaczenia na polu bitwy.', { anim: { wladca_oreza: 'stoi', corvin: 'czar' }, blysk: '200,140,255' }],
          ['Nadina', 'Zniknął.', { rozplyw: ['corvin'] }]
        ] },
      { tlo: 'assets/tla/mur-srodek.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 200, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 290, patrzy: 1, anim: 'stoi' },
                   { postac: 'wladca_oreza', ekranX: 440, patrzy: 1, anim: 'stoi' }, { postac: 'barny', ekranX: 700, patrzy: 1, anim: 'kleczy' }],
        dialog: [
          ['Barny', 'Słyszycie? Kamień jęczy.', { tytul: ['Trzy dni później', 'Miedziany Oręż', 2.6], anim: { barny: 'kleczy' } }],
          ['Nadina', 'Mistrzu Barny, ledwo stoisz. Musisz odpocząć.', { anim: { nadina: 'mowi' } }],
          ['Barny', 'Odpocznę, kiedy trolle odejdą. Mur się kruszy, zaraz pęknie. Durganie, wiadomość do Arcanonu. Teraz.', { anim: { nadina: 'stoi', barny: 'podtrzymuje' }, wstrzas: 4 }],
          ['Durgan', 'Już poszła. Corvin wie.', { anim: { wladca_oreza: 'mowi' } }],
          ['Harlan', 'Wszyscy na stanowiska przy murze! Gdy pęknie, wejdą tędy!', { anim: { wladca_oreza: 'stoi', harlan: 'mowi' } }],
          ['Barny', 'Nie utrzymam... go... dłużej...', { anim: { harlan: 'stoi', barny: 'podtrzymuje' }, wstrzas: 8 }],
          ['Barny', '...', { anim: { barny: 'lezy' }, wstrzas: 18, blysk: '255,210,150' }],
          ['Harlan', 'Barny!', { anim: { harlan: 'zly' } }],
          ['Nadina', 'Żyje. Tylko stracił przytomność. Zabierzcie go stąd!', { anim: { harlan: 'stoi', nadina: 'mowi' } }],
          ['Durgan', 'Mur padł! Wszyscy do wyrwy!', { anim: { nadina: 'stoi', wladca_oreza: 'wskazuje' } }]
        ] },
      { tlo: 'assets/tla/przedpole-oreza.jpg', bezBohatera: true,
        postacie: [{ postac: 'nadina', ekranX: 160, patrzy: 1, anim: 'stoi' }, { postac: 'harlan', ekranX: 260, patrzy: 1, anim: 'stoi' },
                   { postac: 'zulin', ekranX: 600, ekranY: 440, patrzy: -1, anim: 'stoi', ukryty: true, bezCienia: true },
                   { postac: 'troll_wojownik', ekranX: 780, patrzy: -1, anim: 'stoi' }, { postac: 'hataxi_szaman', ekranX: 850, patrzy: -1, anim: 'stoi' },
                   { postac: 'lodowy_berserker', ekranX: 920, patrzy: -1, anim: 'stoi' }],
        dialog: [
          ['Zulin', 'Mur padł. Wasza godzina nadeszła, krasnoludy.', { anim: { zulin: 'stoi' }, blysk: '120,255,160', wstrzas: 5 }],
          ['Zulin', 'Najpierw Miedziany Oręż. Potem Arcanon. Trolle zawładną całym Katurasem, a wasi zmarli będą maszerować w naszych szeregach.', { anim: { zulin: 'smiech' } }],
          ['Harlan', 'Zamknij się wreszcie!', { anim: { zulin: 'stoi', harlan: 'pocisk' }, strzal: ['harlan', 'zulin', 'ogien'] }],
          ['Zulin', 'Ogniem w ducha? Mały książę... Mnie tu nie ma.', { anim: { harlan: 'zly', zulin: 'smiech' } }],
          ['Nadina', 'Iluzja. Zulin jest gdzieś daleko i tylko na nas patrzy.', { anim: { zulin: 'znika', nadina: 'mowi' }, rozplyw: ['zulin'] }],
          ['Harlan', 'To niech patrzy. Na stanowiska, Nadina! Nie wpuścimy ich dalej!', { anim: { nadina: 'stoi', harlan: 'mowi' } }]
        ] }
    ]
  },

  fazy: [
    { x: 1300, nazwa: 'Wyrwa w murze', fale: [['troll_wojownik', 'troll_lowca', 'zywy_trup'], ['lodowy_berserker', 'hataxi_wskrzesiciel', 'troll_wojownik']],
      dialog: [['Harlan', 'Pierwsza fala! Nadina, szamani podnoszą poległych, bierz ich na cel!']] },
    { x: 2700, nazwa: 'Przedpole', fale: [['troll_szaman', 'miotacz_lodu', 'troll_wojownik', 'trup_krasnoluda'], ['sniezny_nurek', 'zywy_trup', 'troll_lowca', 'hataxi_wskrzesiciel']],
      dialog: [['Nadina', 'Nasi polegli z pierwszej bitwy... Walczą po ich stronie.'], ['Harlan', 'Nie myśl o tym. Pal, zanim wstaną!']] },
    { x: 4100, nazwa: 'Obóz trolli', fale: [['hataxi_wskrzesiciel', 'lodowy_berserker', 'troll_wojownik', 'miotacz_lodu'], ['troll_szaman', 'zywy_trup', 'lodowy_berserker', 'trup_krasnoluda', 'troll_lowca']],
      dialog: [['Harlan', 'Tam, przy totemach. Ten wielki z lodowym toporem. To Ra\'kali.']] }
  ],
  wedrowcy: [],

  boss: {
    id: 'rakali', x: 5500, platformy: [],
    dialogStart: [["Ra'kali", 'Mały książę ognia! Spaliłeś mi na przełęczy pół plemienia. Teraz ja spalę ciebie lodem!'],
                  ['Harlan', 'Spróbuj, synu Dra\'kiksa.']],
    dialogWyznanie: [["Ra'kali", 'Synu Dra\'kiksa? Dra\'kiks nie żyje! Stary głupiec nie chciał połączyć plemion. Musiałem go zabić. Własnym toporem!'],
                     ['Harlan', 'Zabiłeś własnego ojca?! Ty... Spłoniesz za to!'],
                     ['Nadina', 'Harlan, spokojnie! Gniew to nie ogień!']],
    dialogWskrzeszenie: [['Zulin', 'Jeszcze nie czas na twoją śmierć, wodzu Derakti. Wstań.'],
                         ['Harlan', 'Nie... Znowu to zielone światło.'],
                         ['Nadina', 'Podnosi go jak każdego trupa. Harlan, odsuń się od niego!']],
    dialogPoWskrzeszeniu: [['Harlan', 'Patrz na siebie, Ra\'kali. Ojca zabiłeś, a teraz sam jesteś trupem na sznurku Zulina.'],
                           ["Ra'kali", 'Żywy czy martwy, nie przestanę walczyć!']],
    odwrot: {
      dialog: [['Harlan', 'Powinieneś się wstydzić, Ra\'kali. Każdego dnia. Za każdy krok, który zrobiłeś po śmierci ojca.'],
               ['Nadina', 'Harlan... Słyszysz? Bębny. Idzie następna fala.'],
               ['Harlan', 'Jest ich za dużo na nas dwoje. Wracamy pod mury!']],
      wrogowie: ['troll_wojownik', 'lodowy_berserker', 'zywy_trup', 'troll_wojownik', 'zywy_trup', 'lodowy_berserker'],
      cel: 1600, tytul: 'Kolejna fala!', podtytul: 'Wycofaj się do Miedzianego Oręża!', napis: 'Miedziany Oręż',
      dialogFali: [['Nadina', 'Biegiem, Harlan! Nie oglądaj się!']],
      dialogKoniec: [['Harlan', 'Wytrzymaliśmy pierwszy dzień. Corvin, gdzie jesteś?'],
                     ['Nadina', 'Przyjdzie. Musimy tylko dożyć tej chwili.']]
    }
  },

  scenaKoniec: {}
});
