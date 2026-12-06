// ============================================================
//  ORTHALIS — KRONIKA ŚWIATA (lore: Moce, Bóstwa, Królestwa, Krainy, Frakcje, Mapa)
//  Każdy dział ma listę wpisów. Kolejność tutaj = kolejność w księdze.
//  odblokowanie: id misji, po której ukończeniu wpis się odkrywa ('' = widoczny od początku).
//               Dzięki temu gracz nie dostaje spoilerów.
//  ikona:  kwadratowy obrazek w kafelku (np. 256×256), obraz: duża grafika w opisie ('' = brak)
//  podtytul: krótki dopisek pod nazwą, opis: tekst wpisu (akapity rozdziel znakiem \n\n)
// ============================================================

const KRONIKA = {
  ikonaDomyslna: 'assets/kronika/ikony/ksiega.png',   // ikona wpisu bez własnej ikony
  dzialy: [
    { id: 'moce', nazwa: 'Moce', opis: 'Pierwotne siły, z których czerpie magia Orthalis. Mieszkańcy świata znają je tylko z legend, modlitw i skutków — mało kto rozumie, czym naprawdę są.',
      wpisy: [
        { id: 'natura', nazwa: 'Natura', podtytul: 'Moc życia i dzikiej przyrody', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/natura.png', obraz: '',
          opis: 'Najstarsza z Mocy, jakie znają mieszkańcy Orthalis. Płynie w lasach i rzekach, w zwierzętach i w każdej żywej istocie. Druidzi i zielarze mówią o niej jak o oddechu świata — czymś, co było przed królestwami i będzie po nich.\n\nNatura nie jest ani dobra, ani zła. Ma jednak swoje prawa: łowca bierze tyle, ile potrzebuje, las odbiera to, co mu zabrano, a krew przelana bez potrzeby woła o odpłatę. Kto łamie te prawa, ściąga na siebie gniew jej strażników.\n\nNajstraszniejszym dowodem tego gniewu jest klątwa wilkołactwa. Uczeni z Kazoranu długo uważali ją za chorobę. Dopiero dziennik odnaleziony na szlaku do Nerudii pokazał, że to wyrok — wydany przez samą Naturę.' }
      ] },

    { id: 'bostwa', nazwa: 'Bóstwa', opis: 'Istoty, które władają Mocami. Ludzie oddają im cześć, boją się ich albo nie wierzą w nie wcale — aż do dnia, w którym zobaczą skutki ich woli.',
      wpisy: [
        { id: 'wortes', nazwa: 'Wortes', podtytul: 'Bóg Natury w postaci wilka', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/wortes.png', obraz: '',
          opis: 'Bóstwo Natury, które ukazuje się pod postacią ogromnego wilka o oczach jak dwa księżyce. Myśliwi z pogranicza zostawiają mu na skraju lasu pierwszy upolowany kawałek mięsa, a pasterze wierzą, że to on decyduje, która wataha przeżyje zimę.\n\nWortes strzeże praw, którymi rządzi się dzika przyroda. Według dziennika odnalezionego przy Vladzie pierwszy z ludzi, który pogwałcił te prawa, ściągnął na siebie jego klątwę. Przeklęty zmienił się w bestię — pół człowieka, pół wilka — i zaczął zarażać innych. Tak narodziły się wilkołaki, które dziś nękają szlaki między Kazoranem a Nerudią.\n\nCzy klątwę można zdjąć? Dziennik wspomina o kimś, kto podobno zna lekarstwo — o tajemniczym Panu X.' },
        { id: 'proba_wortesa', nazwa: 'Próba Wortesa', podtytul: 'Bestia, którą każdy nosi w sobie', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/wortes.png', obraz: '',
          opis: 'Wortes nie zjawia się na każde wezwanie. Trzeba przyjść do jego kapliczki w noc pełni i mieć naprawdę ważny powód. Gdy bóg uzna prośbę za godną, otwiera portal do Wymiaru Natury i wystawia proszących na próbę.\n\nPróba jest podwójna. Najpierw trzeba przetrwać dzikie bestie Wymiaru, które bronią swojego świata przed intruzami. Potem — z każdym krokiem — budzi się coś znacznie groźniejszego: bestia, którą każdy nosi w sobie. Na końcu staje przed nami jej wcielenie, nasze własne odbicie.\n\nRedan i Matrox stanęli naprzeciw swoich bestii w postaci wilkołaków. Wortes wyjaśnił, że wybrał tę postać celowo — bo z wilkołakami ostatnio walczyli i chciał sprawdzić, czy potrafią stawić czoła takim wersjom samych siebie. Przeszli. W nagrodę otrzymali Kostur Księżycowego Kwiatu.' }
      ] },

    { id: 'krolestwa', nazwa: 'Królestwa', opis: 'Państwa i ludy Orthalis — ich władcy, sojusze i rany, które wciąż się nie zagoiły.',
      wpisy: [
        { id: 'valdor', nazwa: 'Valdor', podtytul: 'Królestwo ludzi · władca: król Mael', odblokowanie: '',
          ikona: 'assets/kronika/ikony/valdor.png', obraz: '',
          opis: 'Ludzkie królestwo leżące na żyznych równinach zachodniej części kontynentu, między Mroźnymi Turniami a wielką rzeką. Jego stolica — zamek o czerwonych dachach otoczony polami i wioskami — przez pokolenia uchodziła za nie do zdobycia.\n\nValdor słynął z dyscypliny swojej armii i z królewskich puszkarzy, którzy jako pierwsi na Orthalis nauczyli się okiełznać proch. To właśnie w szeregach tej armii zaczyna służbę młody rekrut Redan, pod okiem kapitana Lorata.\n\nKrólestwem włada król Mael — władca dobry i sprawiedliwy, kochany przez swój lud. Od pokoleń Valdor żyje w zgodzie z sąsiednim Kazoranem, a przyjaźń Maela z królem Kazem jest jednym z filarów pokoju na zachodzie Orthalis.' },
        { id: 'valdor_upadek', nazwa: 'Upadek Valdoru', podtytul: 'Dzień, w którym przemówiło działo', odblokowanie: 'ludzie-1',
          ikona: 'assets/kronika/ikony/valdor_upadek.png', obraz: '',
          opis: 'Balkar, wygnany mistrz puszkarzy, latami budował w górach działo zdolne dosięgnąć stolicy. Gdy Redan dotarł do jego twierdzy, było już za późno — umierający Balkar zdążył odpalić lont.\n\nPocisk spadł na Valdor, a gdy mury jeszcze płonęły, ludzie Balkara wdarli się do miasta, by grabić wszystko, co nie spłonęło. Kapitan Lorat i resztki straży bronili się przy ostatniej barykadzie. Lorat kazał Redanowi wyprowadzić cywilów do Kazoranu, a sam został, by osłonić ich ucieczkę. Zginął z okrzykiem na ustach: „Za chwałę Valdoru!”.\n\nKról Mael ocalał — wyruszył do Kazoranu jeszcze przed szturmem. Valdor nie ma dziś stolicy, lecz ma króla i ludzi, którzy przysięgli ją odzyskać.' },
        { id: 'kazoran', nazwa: 'Kazoran', podtytul: 'Królestwo ludzi · władca: król Kaz', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/kazoran.png', obraz: '',
          opis: 'Ludzkie królestwo w samym sercu kontynentu, za wielką rzeką na wschód od Valdoru. Jego stolica to okrągła twierdza o potrójnych murach, zbudowana na skrzyżowaniu najważniejszych szlaków handlowych Orthalis. Przez jej bramy przechodzi krasnoludzkie żelazo z Nerudii, zboże z zachodu i towary z portów na południu.\n\nKról Kaz to władca dobry dla swojego ludu i kupiec równie zręczny, co król — wie, że siła Kazoranu leży w otwartych drogach. Kazoran i Valdor od zawsze żyły w zgodzie, a Kaz i Mael są sobie bliscy jak bracia. Na jego dworze służy królewska Czarodziejka, a w cieniu działa Bractwo Szarego Kruka.\n\nGdy Valdor upadł, Kaz bez wahania otworzył bramy dla ocalałych i dał schronienie królowi Maelowi. Obiecał pomóc odzyskać utracone królestwo — ale Kazoran ma własne kłopoty. Dopóki szlaki do Nerudii nie będą bezpieczne, nie może ruszyć z wojskiem.' },
        { id: 'nerudia', nazwa: 'Nerudia', podtytul: 'Królestwo krasnoludów', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/nerudia.png', obraz: '',
          opis: 'Krasnoludzkie królestwo wykute w górach na północnym wschodzie. Jego bramy otwierają się prosto w skałę, a za nimi ciągną się kopalnie, kuźnie i podziemne hale, do których obcy rzadko mają wstęp.\n\nNerudia od pokoleń handluje z Kazoranem — oddaje żelazo, stal i broń w zamian za zboże, drewno i sól. Szlak łączący oba królestwa jest dla nich jak żyła, którą płynie życie.\n\nOdkąd na szlaku grasują wilkołaki, karawany przestały docierać do celu. Krasnoludy zamknęły bramy i czekają. Nikt nie wie, jak długo ich cierpliwość wytrzyma.' }
      ] },

    { id: 'krainy', nazwa: 'Krainy', opis: 'Góry, lasy i szlaki, przez które prowadzi droga bohaterów.',
      wpisy: [
        { id: 'trzy_korony', nazwa: 'Kraina Trzech Koron', podtytul: 'Ziemie Valdoru, Kazoranu i Nerudii', odblokowanie: '',
          ikona: 'assets/kronika/ikony/ksiega.png', obraz: '',
          opis: 'Tak nazywa się ziemie, na których od wieków stoją trzy królestwa: ludzki Valdor na zachodnich równinach, ludzki Kazoran w sercu krainy i krasnoludzka Nerudia w górach północnego wschodu. Trzy korony — trzy ludy, które przez pokolenia żyły w zgodzie, handlowały ze sobą i razem stawały przeciw zagrożeniom.\n\nOd zachodu krainę zamykają Mroźne Turnie, od wschodu i południa morze, a od północy dzikie ziemie za rzeką, dokąd rzadko zapuszczają się nawet kupcy. Wielka rzeka przecina krainę na pół i oddziela Valdor od Kazoranu.\n\nKraina Trzech Koron to tylko skrawek Orthalis. Co leży za morzem i za górami, wiedzą jedynie najstarsze księgi — i ci, którzy z tamtych stron nie wrócili.' },
        { id: 'czerwona_przelecz', nazwa: 'Czerwona Przełęcz', podtytul: 'Rdzawe góry na południe od Valdoru', odblokowanie: '',
          ikona: 'assets/kronika/ikony/czerwona_przelecz.png', obraz: '',
          opis: 'Pasmo gór o skałach koloru zaschniętej krwi, przez które biegnie najkrótsza droga z Valdoru na południowe wybrzeże. Kupcy przez lata płacili tu myto armii króla, dopóki po wojnie przełęczy nie zajęli bandyci.\n\nGarros zbudował w sercu przełęczy osadę otoczoną palisadą i ozdobioną czaszkami. Jego ludzie łupili karawany z żelazem i prochem — nikt w Valdorze nie zastanawiał się, po co bandytom tyle prochu.\n\nTu Redan stoczył swoją pierwszą prawdziwą walkę.' },
        { id: 'mrozne_turnie', nazwa: 'Mroźne Turnie', podtytul: 'Ośnieżone góry na zachodzie', odblokowanie: 'prolog-2',
          ikona: 'assets/kronika/ikony/mrozne_turnie.png', obraz: '',
          opis: 'Najwyższe góry zachodu, na których śnieg nie topnieje nawet latem. Wąskie ścieżki biegną tu nad przepaściami, a mosty linowe kołyszą się na wietrze, który potrafi zrzucić człowieka ze skały.\n\nPasterze opowiadają o wilkach górskich większych niż gdziekolwiek indziej i o Nadu — bestii z żelazną obrożą, która pilnowała szlaku lepiej niż jakikolwiek oddział. Ktoś celowo uczynił z tych gór mur, przez który nie miał się przedostać nikt nieproszony.' },
        { id: 'twierdza_balkara', nazwa: 'Twierdza Balkara', podtytul: 'Stara warownia pośród mgieł', odblokowanie: 'prolog-3',
          ikona: 'assets/kronika/ikony/twierdza_balkara.png', obraz: '',
          opis: 'Zapomniana warownia wysoko w Mroźnych Turniach, ukryta wśród mgieł i lodu. Kiedyś strzegła zachodniej granicy Valdoru, potem przez lata stała pusta.\n\nBalkar zamienił ją w kuźnię zemsty. Gromadził tu proch, żelazo i wyrzutków, a na najwyższym murze ustawił działo wymierzone prosto w stolicę. Z twierdzy widać Valdor — maleńki w oddali, ale wystarczająco blisko.' },
        { id: 'szlak_nerudii', nazwa: 'Szlak do Nerudii', podtytul: 'Droga handlowa Kazoranu', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/szlak_nerudii.png', obraz: '',
          opis: 'Kamienny trakt łączący Kazoran z krasnoludzką Nerudią. Jeszcze niedawno ciągnęły nim karawany, a w przydrożnych obozach paliły się ogniska kupców.\n\nDziś szlak jest pusty. Wozy stoją porzucone, płótna podarte, a na pniach drzew widać ślady pazurów. Wilkołaki pod wodzą Vlada, Krwawego Kła, polowały tu nocą, a jeńców trzymały w klatkach. W jednej z nich Redan znalazł Matroxa.' },
        { id: 'czarnobor', nazwa: 'Czarnobór', podtytul: 'Przeklęta puszcza na wschodzie', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/czarnobor.png', obraz: '',
          opis: 'Ogromny, wiecznie mroczny las na wschód od szlaku do Nerudii, ciągnący się aż do morza. Drzewa są tu czarne i powykręcane, mgła nie znika nawet w południe, a świecące grzyby dają jedyne światło. Legendy mówią, że kto wejdzie do Czarnoboru, nie wraca żywy.\n\nW głębi puszczy rośnie drzewo o czerwonej koronie, widoczne nawet na mapach kartografów. Nikt nie wie, co się przy nim kryje.\n\nDrogi strzegł szaman Morgrim, w którego ciało wrósł las. Według mapy z dziennika gdzieś za nim kryje się Pan X.' },
        { id: 'chata_broksa', nazwa: 'Chata Broksa', podtytul: 'Dom uczonego w sercu Czarnoboru', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/chata_broksa.png', obraz: '',
          opis: 'Krzywa drewniana chata ukryta głęboko w Czarnoborze, w miejscu, do którego nie dociera prawie nikt. Pod okapem suszą się zioła i wiszą fiolki, a w małym ogródku rosną rośliny świecące w ciemności.\n\nTu, z dala od ludzi, Broks przez lata badał wilkołaki. Światło w jego oknie było pierwszym ciepłym światłem, jakie Redan i Matrox zobaczyli w przeklętym lesie.' },
        { id: 'kapliczka_wortesa', nazwa: 'Kapliczka Wortesa', podtytul: 'Krąg kamieni w Czarnoborze', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/kapliczka_wortesa.png', obraz: '',
          opis: 'Krąg omszałych menhirów na polanie niedaleko chaty Broksa. W środku stoi kamienny posąg wyjącego wilka, otoczony kośćmi i kwiatami zostawianymi jako ofiary. W noce pełni między kamieniami tańczą niebieskie płomyki.\n\nTo jedno z niewielu miejsc na Orthalis, w których można wezwać boga Natury. Broks odnalazł je dzięki starej legendzie o pierwszym wilkołaku.' },
        { id: 'wymiar_natury', nazwa: 'Wymiar Natury', podtytul: 'Świat nieskalany przez żadną rasę', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/wymiar_natury.png', obraz: '',
          opis: 'Zewnętrzny wymiar, do którego prowadzą wyłącznie portale otwierane przez bogów Natury. Nie ma tu miast, dróg ani śladów żadnej rasy — tylko pradawne drzewa, świecące rzeki, olbrzymie kwiaty i zorza nad wodospadami.\n\nWymiar jest piękny, ale dziki. Jego zwierzęta — pradawne dziki, niedźwiedzie porośnięte korą i wilki — nie znają ludzi i bronią swojego świata przed każdym intruzem. Skały mają tu kształt śpiących wilków, jakby sam Wortes czuwał nad każdym krokiem.\n\nIm głębiej się wchodzi, tym głośniej odzywa się bestia ukryta w każdym z nas.' }
      ] },

    { id: 'postacie', nazwa: 'Postacie', opis: 'Ludzie, których spotkasz na swojej drodze.',
      wpisy: [
        { id: 'broks', nazwa: 'Broks', podtytul: 'Uczony zielarz z Czarnoboru · „Pan X”', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/broks.png', obraz: '',
          opis: 'Uczony w okrągłych okularach i szerokim kapeluszu, z płaszczem pełnym kieszeni na zioła i fiolki. W swoim dzienniku podpisywał się tylko literą X — stąd w Kazoranie nazwano go Panem X.\n\nBroks latami badał wilkołaki: ich zwyczaje, pełnie i to, jak przenosi się klątwa. Prawdziwym powodem był jego syn, ugryziony na polowaniu. Broks znał legendę o powstaniu wilkołaków, odnalazł kapliczkę Wortesa i w noc pełni błagał boga o pomoc. Wortes zlitował się nad nim — a Broks uleczył syna.\n\nTo on zaprowadził Redana i Matroxa do kapliczki i pomógł im przywołać Wortesa.' }
      ] },

    { id: 'artefakty', nazwa: 'Artefakty', opis: 'Przedmioty o niezwykłej mocy.',
      wpisy: [
        { id: 'kostur_wortesa', nazwa: 'Kostur Księżycowego Kwiatu', podtytul: 'Dar Wortesa', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/kostur_wortesa.png', obraz: '',
          opis: 'Sękaty, drewniany kostur owinięty żywymi pnączami. Na jego szczycie rośnie srebrzystobiały kwiat, który świeci łagodnym, niebieskim światłem — jak księżyc w pełni.\n\nTo właśnie jest lekarstwo, o którym mówił Broks: roślina zdobywana w próbie Wortesa. Bóg podarował ją Redanowi i Matroxowi w postaci kostura. Wystarczy dotknąć nim wilkołaka, by klątwa ustąpiła, a bestia wróciła do ludzkiej postaci.\n\nBohaterowie przysięgli zanieść kostur do Kazoranu, aby wilkołaki z całej krainy mogły zostać uleczone.' }
      ] },

    { id: 'frakcje', nazwa: 'Frakcje', opis: 'Bractwa, bandy i tajne organizacje, które pociągają za sznurki na Orthalis.',
      wpisy: [
        { id: 'bandyci_garrosa', nazwa: 'Bandyci z Czerwonej Przełęczy', podtytul: 'Banda Garrosa', odblokowanie: 'prolog-1',
          ikona: 'assets/kronika/ikony/bandyci_garrosa.png', obraz: '',
          opis: 'Po wojnie, która spustoszyła pogranicze, wielu ludzi zostało bez domu i pracy. Część z nich znalazła miejsce pod czerwonym sztandarem Garrosa: dawni chłopi, złodzieje, dezerterzy i najemnicy.\n\nBanda trzymała w garści całą Czerwoną Przełęcz. Bandyci rabowali, Nożownicy pilnowali leśnych ścieżek, a Zbiry zastraszały kupców. Garros, ze swoim tasakiem zwanym Długiem Krwi, rządził nimi strachem.\n\nDopiero list w jego sakwie zdradził prawdę: banda była tylko zasłoną, a rozkazy przychodziły od Balkara.' },
        { id: 'ludzie_balkara', nazwa: 'Ludzie Balkara', podtytul: 'Armia z górskiej twierdzy', odblokowanie: 'prolog-3',
          ikona: 'assets/kronika/ikony/ludzie_balkara.png', obraz: '',
          opis: 'Wyrzutki, które Balkar zebrał w Mroźnych Turniach: najemnicy, bandyci i jego najwierniejsi — Prochownicy, szaleńcy rzucający garnkami z prochem, gotowi spłonąć razem z wrogiem.\n\nBalkar był niegdyś królewskim mistrzem puszkarzy Valdoru. Wygnany za mieszanie prochu z zakazaną alchemią, poprzysiągł zemstę. Jego ludzie wierzyli w nią tak samo jak on — nawet po jego śmierci ruszyli na płonącą stolicę.' },
        { id: 'bractwo_kruka', nazwa: 'Bractwo Szarego Kruka', podtytul: 'Tajna służba króla Kaza', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/bractwo_kruka.png', obraz: '',
          opis: 'Tajna organizacja, która służy królowi Kazowi jako jego oczy, uszy i — gdy trzeba — ostrze. Kruki potrafią wtopić się w tłum, zniknąć w cieniu i uderzyć, zanim ktokolwiek zauważy, że tam byli.\n\nO Bractwie mówi się szeptem nawet na dworze Kazoranu. Jego członkowie nie noszą herbów, a ich imion nie zapisuje się w żadnych księgach. Gdy któryś zginie, król mówi tylko, że „stracił kolejnego Kruka”.\n\nJednym z nich jest Matrox, wysłany na szlak do Nerudii, by zbadać ataki wilkołaków. Trafił do klatki Vlada i zawdzięcza życie Redanowi.' }
      ] }
  ],

  // ----------------------------------------------------------
  //  MAPA ŚWIATA. punkty: x, y = położenie w procentach obrazka (0–100).
  //  typ: 'krolestwo' (duży napis) albo 'miejsce' (mały napis). wpis: id wpisu w kronice (przycisk "Czytaj w kronice").
  //
  //  Obecna mapa = KRAINA TRZECH KORON, tylko fragment Orthalis. Gdy fabuła wyjdzie poza nią, dojdzie mapa całego świata
//  (z mgłą) i mapy kolejnych regionów. Układ Krainy Trzech Koron (do pilnowania spójności przy nowych krainach):
  //   zachód: Mroźne Turnie z Twierdzą Balkara · środek-zachód: Valdor (równiny, pola)
  //   na południe od Valdoru: Czerwona Przełęcz · wielka rzeka oddziela Valdor od Kazoranu
  //   środek: Kazoran (okrągła twierdza na skrzyżowaniu szlaków) · północny wschód: góry Nerudii
  //   wschód: Czarnobór aż do morza (z drzewem o czerwonej koronie)
  //  WOLNE MIEJSCA na przyszłe krainy: osada na północy nad rzeką (ok. x 30, y 18), jezioro na północy (x 44, y 30),
  //   nadmorskie miasteczko na południu (x 56, y 87), półwysep na południu (x 45, y 80), wyspy na południowym wschodzie
  //   (x 70, y 82 i x 76, y 66), niziny na zachodnim wybrzeżu (x 12, y 75), dalekie ziemie za morzem.
  // ----------------------------------------------------------
  mapa: {
    obraz: 'assets/kronika/mapa.jpg',
    nazwa: 'Kraina Trzech Koron',
    opis: 'Kraina Trzech Koron — ziemie Valdoru, Kazoranu i Nerudii, zaledwie skrawek Orthalis. Mapę kreślili kartografowie Kazoranu, a miejsca pojawiają się na niej w miarę, jak poznajesz świat.',
    punkty: [
      { nazwa: 'Valdor', typ: 'krolestwo', x: 34.5, y: 37, odblokowanie: '', wpis: 'valdor',
        opis: 'Ludzkie królestwo króla Maela na żyznych równinach zachodu. Stolica o czerwonych dachach przez pokolenia uchodziła za nie do zdobycia.' },
      { nazwa: 'Czerwona Przełęcz', typ: 'miejsce', x: 34, y: 66, odblokowanie: '', wpis: 'czerwona_przelecz',
        opis: 'Rdzawe góry na południe od Valdoru. Siedlisko bandy Garrosa, przez które biegnie droga na południowe wybrzeże.' },
      { nazwa: 'Mroźne Turnie', typ: 'miejsce', x: 12, y: 52, odblokowanie: 'prolog-2', wpis: 'mrozne_turnie',
        opis: 'Ośnieżone góry zachodu z wąskimi ścieżkami nad przepaściami. Tu grasował Nadu.' },
      { nazwa: 'Twierdza Balkara', typ: 'miejsce', x: 14, y: 30, odblokowanie: 'prolog-3', wpis: 'twierdza_balkara',
        opis: 'Stara warownia wysoko w Mroźnych Turniach. Z jej murów działo Balkara zbombardowało Valdor.' },
      { nazwa: 'Kazoran', typ: 'krolestwo', x: 56.5, y: 46, odblokowanie: 'ludzie-2', wpis: 'kazoran',
        opis: 'Okrągła twierdza króla Kaza na skrzyżowaniu szlaków handlowych. Schronienie ocalałych z Valdoru.' },
      { nazwa: 'Nerudia', typ: 'krolestwo', x: 68, y: 21, odblokowanie: 'ludzie-2', wpis: 'nerudia',
        opis: 'Krasnoludzkie królestwo wykute w górach północnego wschodu. Jego bramy są zamknięte, odkąd na szlaku grasują wilkołaki.' },
      { nazwa: 'Szlak do Nerudii', typ: 'miejsce', x: 65, y: 33, odblokowanie: 'ludzie-2', wpis: 'szlak_nerudii',
        opis: 'Trakt handlowy z Kazoranu do Nerudii. Tu polowała wataha Vlada, Krwawego Kła.' },
      { nazwa: 'Chata Broksa', typ: 'miejsce', x: 72.5, y: 61.5, odblokowanie: 'ludzie-4', wpis: 'chata_broksa',
        opis: 'Ukryta chata uczonego Broksa w głębi Czarnoboru. Nieopodal stoi kapliczka Wortesa, przy której w noc pełni można przywołać boga Natury.' },
      { nazwa: 'Czarnobór', typ: 'miejsce', x: 78, y: 54, odblokowanie: 'ludzie-3', wpis: 'czarnobor',
        opis: 'Przeklęta puszcza na wschodzie, ciągnąca się aż do morza. Gdzieś w jej głębi ukrywa się Pan X.' }
    ]
  }
};
