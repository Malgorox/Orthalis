// ============================================================
//  ORTHALIS — BESTIARIUSZ (księga przeciwników)
//  id = nazwa wroga z dane/wrogowie.js albo bossa z dane/bossowie.js.
//  Wpis wroga odblokowuje się po przejściu fazy, w której wróg wystąpił.
//  Wpis bossa odblokowuje się po jego pokonaniu.
//  ikona:     kwadratowy portret w kafelku (najlepiej 256×256, głowa i ramiona)
//  obraz:     duży obrazek w opisie (puste = gra narysuje postać sama)
//  trudnosc:  gwiazdki trudności od 1 do 5
//  Statystyki (zdrowie, obrażenia, szybkość) gra bierze sama z wrogowie.js / bossowie.js.
//  Kolejność wpisów tutaj = kolejność w księdze.
// ============================================================

const BESTIARIUSZ = [
  { id: 'bandit', nazwa: 'Bandyta', ranga: 'Rabuś z Czerwonej Przełęczy', trudnosc: 1,
    ikona: 'assets/bestiariusz/ikony/bandyta.png', obraz: 'assets/bestiariusz/bandyta.png',
    opis: 'Kiedyś był zwykłym mieszkańcem jednej z niewielkich ludzkich wiosek. Pracował przy koniach i pomagał przewozić towary między osadami. Wszystko zmieniło się po wojnie, która spustoszyła okoliczne ziemie. Gospodarstwo jego rodziny zostało zniszczone, pracy zabrakło, a dawni żołnierze zaczęli rabować tych, których wcześniej mieli chronić.' },

  { id: 'nozownik', nazwa: 'Nożownik', ranga: 'Bandyta', trudnosc: 2,
    ikona: 'assets/bestiariusz/ikony/nozownik.png', obraz: '',
    opis: 'Nie każdy bandyta nadaje się do otwartej walki. Nożownicy wolą działać szybko i z zaskoczenia, wykorzystując leśne ścieżki oraz gęste zarośla. Wielu z nich to dawni złodzieje i dezerterzy, którzy znaleźli schronienie pod czerwonym sztandarem Garrosa. W zamian za lojalność otrzymali miejsce w jego bandzie, a ich zadaniem jest pilnowanie szlaków i pozbywanie się tych, którzy stawiają opór. Podróżni opowiadają, że najgorsze w spotkaniu z Nożownikiem jest to, że często zauważasz go dopiero wtedy, gdy jest już za blisko.'},

  { id: 'zbir', nazwa: 'Zbir', ranga: 'Bandyta', trudnosc: 3,
    ikona: 'assets/bestiariusz/ikony/zbir.png', obraz: '',
     opis: 'Zbiry to najpotężniejsi spośród zwykłych ludzi Garrosa. Silni, zahartowani w bójkach i przyzwyczajeni do zastraszania słabszych, stanowią główną siłę jego bandy. Niektórzy byli niegdyś najemnikami, inni zostali wygnani z miast za brutalne wybryki. Garros zapewnia im łupy i swobodę, a w zamian oczekuje bezwzględnego posłuszeństwa. Na Czerwonej Przełęczy ich widok wystarczy, by większość kupców bez sprzeciwu oddała część towarów. Zbir nie potrzebuje finezji ani sprytu — jego argumentem jest siła.' },

  { id: 'wolf', nazwa: 'Wilk górski', ranga: 'Bestia', trudnosc: 2,
    ikona: 'assets/bestiariusz/ikony/wilk.png', obraz: 'assets/bestiariusz/wilk.png',
    opis: 'Na stromych zboczach otaczających Czerwoną Przełęcz żyją wilki przystosowane do surowego, górskiego klimatu. Ich gęste, szarostalowe futro chroni je przed chłodem, a silne łapy pozwalają przemierzać kamieniste ścieżki. Zazwyczaj unikają ludzi, polując na mniejsze zwierzęta i trzymając się z dala od osad. Jednak długa zima i brak pożywienia potrafią sprowadzić je w pobliże uczęszczanych traktów. Ostatnio podróżni coraz częściej donoszą o wilkach krążących wokół obozów bandytów. Być może zwabił je zapach jedzenia, a może w górach dzieje się coś, czego mieszkańcy dolin jeszcze nie wiedzą.' },

  { id: 'garros', nazwa: 'Garros', ranga: 'Pan Czerwonej Przełęczy · Przywódca bandytów', boss: true, trudnosc: 4,
    ikona: 'assets/bestiariusz/ikony/garros.png', obraz: 'assets/bestiariusz/garros.png',
    bron: 'Stary, potężny tasak zwany Długiem Krwi',
    wyglad: 'Czerwona peleryna, futrzany pancerz, czaszka na ramieniu i blizny zdobyte podczas walk.',
    opis: 'Podobno kiedyś służył w ludzkiej armii, ale po zdradzie swojego dowódcy zniknął w górach. Z czasem zebrał wokół siebie wyrzutków, dezerterów i złodziei. Teraz napada na karawany, a łupy dzieli według własnego kodeksu. Kto go zdradzi, zostaje wygnany — jeśli ma szczęście.' },
  { id: 'alfa', nazwa: 'Wilk alfa', ranga: 'Elitarna bestia', trudnosc: 4,
    ikona: 'assets/bestiariusz/ikony/alfa.png', obraz: 'assets/bestiariusz/alfa.png',
    bron: 'Kły i pazury. Atak specjalny: szarża.',
    wyglad: 'Potężny, ciemny wilk o czerwonych ślepiach, większy od reszty watahy.',
    opis: 'Alfa pilnuje górskiego terytorium. Gdy zawyje, z turni schodzą do niego zwykłe wilki górskie.' },
  { id: 'nadu', nazwa: 'Nadu', ranga: 'Postrach Mroźnych Turni · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/nadu.png', obraz: 'assets/bestiariusz/nadu.png',
    bron: 'Kły, pazury i ciężki ogon. Szarża przez całą arenę.',
    wyglad: 'Ogromny wilk pokryty bliznami po dawnych walkach, z łańcuchami i kośćmi na łapach. Otacza go czarna aura.',
    opis: 'Opis wkrótce.' }
];
