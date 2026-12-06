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
    opis: 'Największy wilk, jakiego widziano na Mroźnych Turniach. Pasterze mówią, że kiedyś był zwykłym przywódcą watahy, dopóki ktoś nie założył mu żelaznej obroży i nie nakarmił go czymś, czego nie powinien był tknąć żaden zwierz. Od tamtej pory otacza go czarna aura, a jego rany nigdy do końca się nie goją. Pilnuje górskiego szlaku lepiej niż jakikolwiek oddział.' },
  { id: 'prochownik', nazwa: 'Prochownik', ranga: 'Sługus Balkara', trudnosc: 3,
    ikona: 'assets/bestiariusz/ikony/prochownik.png', obraz: 'assets/bestiariusz/prochownik.png',
    bron: 'Gliniane garnki z prochem i toporek.',
    wyglad: 'Chudy, umorusany sadzą bandyta w przepalonym fartuchu, z garnkami przy pasie.',
    opis: 'Najbardziej szaleni spośród ludzi Balkara. Noszą przy pasach gliniane garnki z prochem i rzucają nimi bez namysłu, nie dbając, czy w ogniu zginie wróg, czy towarzysz. Wielu z nich straciło palce, brwi albo słuch, ale żaden nie porzucił swojego mistrza. Gdy podejdziesz za blisko, sięgają po toporki. Najbezpieczniej jest nie stać tam, gdzie właśnie upadł syczący garnek.' },
  { id: 'balkar', nazwa: 'Balkar', ranga: 'Mistrz Prochu · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/balkar.png', obraz: 'assets/bestiariusz/balkar.png',
    bron: 'Ciężki kowalski młot i bomby z czarnego prochu.',
    wyglad: 'Krępy, barczysty mężczyzna w okopconej zbroi, z grubymi rękawicami i pasem pełnym ładunków. Na twarzy ma ślady oparzeń.',
    opis: 'Niegdyś królewski mistrz puszkarzy Valdoru. Gdy zaczął mieszać proch z zakazaną alchemią, rada królewska skazała go na wygnanie, a jego warsztat spalono. Balkar nie zapomniał. W górach zebrał wyrzutków, oswoił bestie i przez lata budował działo zdolne dosięgnąć stolicy. Garros i jego bandyci napadali na karawany, by zdobyć dla niego żelazo i proch. Wszystko po to, by pewnego dnia Valdor spłonął.' },
  { id: 'wilkolak', nazwa: 'Wilkołak', ranga: 'Bestia nocy', trudnosc: 4,
    ikona: 'assets/bestiariusz/ikony/wilkolak.png', obraz: 'assets/bestiariusz/wilkolak.png',
    bron: 'Pazury i kły. Rzuca się na ofiarę skokiem.',
    wyglad: 'Przygarbiony człekokształtny wilk o szarym futrze i żółtych ślepiach, w strzępach ludzkiego ubrania.',
    opis: 'Ostatnio coraz częściej napadają na kupców na szlakach między Kazoranem a krasnoludzką Nerudią. Polują nocą, zawsze w grupach, i zostawiają po sobie tylko rozbite wozy i ślady pazurów na drzewach.' },
  { id: 'vlad', nazwa: 'Vlad', ranga: 'Krwawy Kieł · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/vlad.png', obraz: 'assets/bestiariusz/vlad.png',
    bron: 'Długie czarne pazury. Skok na ofiarę, czerwona fala pazurów, skok w cień.',
    wyglad: 'Ogromny wilkołak o czarnym futrze ze srebrnym pasem, w strzępach szlacheckiego płaszcza i z naszyjnikiem z kości i zębów.',
    opis: 'Przywódca wilkołaków ze szlaków handlowych. Plotki mówią, że kiedyś był szlachcicem, zanim dopadła go klątwa. Gdy wschodzi krwawa pełnia, wyje, wzywając watahę, a rany goją mu się na oczach.' },
  { id: 'rozpruwacz', nazwa: 'Rozpruwacz', ranga: 'Elitarna bestia', trudnosc: 4,
    ikona: 'assets/bestiariusz/ikony/rozpruwacz.png', obraz: 'assets/bestiariusz/rozpruwacz.png',
    bron: 'Ogromne łapy. Uderza obiema w ziemię.',
    wyglad: 'Napuchnięty, ogromny wilkołak pokryty bliznami po ugryzieniach, z nienaturalnie długimi ramionami.',
    opis: 'Mówi się, że to wilkołak, który przyjął zbyt wiele ugryzień, a każde kolejne odbierało mu resztki rozumu. Jest powolny, ale jeden cios jego łap potrafi zmiażdżyć tarczę razem z ręką.' },
  { id: 'morgrim', nazwa: 'Morgrim', ranga: 'Szaman Czarnoboru · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/morgrim.png', obraz: 'assets/bestiariusz/morgrim.png',
    bron: 'Kościany kostur z zielonym kryształem. Korzenie, duchy wilków, trująca mgła.',
    wyglad: 'Wysoki, wychudzony wilkołak zrośnięty z lasem: mech na futrze, korzenie przerastające ciało i rogi jak gałęzie.',
    opis: 'Szaman, który dawno temu wszedł do Czarnoboru i nigdy z niego nie wyszedł. Las wrósł w jego ciało, a on nauczył się władać korzeniami i duchami zmarłych wilków. Pilnuje drogi w głąb puszczy.' },
  { id: 'dzik', nazwa: 'Pradawny dzik', ranga: 'Zwierzę Wymiaru Natury', trudnosc: 2,
    ikona: 'assets/bestiariusz/ikony/dzik.png', obraz: 'assets/bestiariusz/dzik.png',
    bron: 'Potężne, zakrzywione kły i rozpęd.',
    wyglad: 'Ogromny dzik o czarnej szczecinie, z grzbietem porośniętym mchem i polnymi kwiatami. Oczy żarzą się zielonym światłem.',
    opis: 'W Wymiarze Natury zwierzęta nie znają ludzi i nie uciekają przed nimi. Pradawny dzik broni swojego terytorium tak, jak robił to od początku świata — szarżą prosto w intruza. Gdy ginie, rozsypuje się w kopiec ziemi, z którego od razu wyrastają nowe pędy.' },
  { id: 'niedzwiedz', nazwa: 'Pradawny niedźwiedź', ranga: 'Strażnik Wymiaru Natury', trudnosc: 4,
    ikona: 'assets/bestiariusz/ikony/niedzwiedz.png', obraz: 'assets/bestiariusz/niedzwiedz.png',
    bron: 'Łapy jak pnie drzew. Staje na tylnych nogach i ryczy.',
    wyglad: 'Olbrzymi niedźwiedź o futrze pokrytym korą i mchem, z gałęziami wyrastającymi z barków jak poroże.',
    opis: 'Najstarsze stworzenia Wymiaru Natury przypominają bardziej las niż zwierzęta. Pradawny niedźwiedź porusza się powoli, ale jego cios potrafi przewrócić rycerza w pełnej zbroi. Mówi się, że to on pilnuje, by nikt niepowołany nie doszedł do serca Wymiaru.' },
  { id: 'bestia_redana', nazwa: 'Bestia Redana', ranga: 'Odbicie z Wymiaru Natury · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/bestia_redana.png', obraz: 'assets/bestiariusz/bestia_redana.png',
    bron: 'Pazury, strzaskana tarcza zrośnięta z ramieniem, szarża i wir.',
    wyglad: 'Wilkołak o brązowym futrze, które przebiło niebiesko-złotą zbroję Valdoru. Na głowie resztki hełmu, oczy płoną czerwienią.',
    opis: 'Tak wyglądałby Redan, gdyby oddał się gniewowi. Wortes wydobył tę bestię z jego wnętrza i nadał jej postać wilkołaka, by sprawdzić, czy rycerz potrafi stanąć naprzeciw samemu sobie. Walczy jak on — tarczą, szarżą i wirem — tylko bez litości.' },
  { id: 'bestia_matroxa', nazwa: 'Bestia Matroxa', ranga: 'Odbicie z Wymiaru Natury · Boss', boss: true, trudnosc: 5,
    ikona: 'assets/bestiariusz/ikony/bestia_matroxa.png', obraz: 'assets/bestiariusz/bestia_matroxa.png',
    bron: 'Pazury jak sztylety, rzucane ostrza z cienia, krok w cień.',
    wyglad: 'Smukły, czarny wilkołak w podartym kapturze Bractwa, z pazurami wyrośniętymi ze sztyletów i żółtymi oczami.',
    opis: 'Ciemna strona Kruka — cierpliwy drapieżnik, który poluje z ukrycia i nie zna lojalności. Wortes wydobył ją z Matroxa podczas próby. Jest szybka, znika w cieniu i atakuje od tyłu, dokładnie tak, jak uczono w Bractwie.' }
];
