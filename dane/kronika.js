// ============================================================
//  ORTHALIS — KRONIKA ŚWIATA (lore: Moce, Bóstwa, Królestwa, Krainy, Frakcje, Mapa)
//  Każdy dział ma listę wpisów. Kolejność tutaj = kolejność w księdze.
//  odblokowanie: id misji, po której ukończeniu wpis się odkrywa ('' = widoczny od początku).
//               Dzięki temu gracz nie dostaje spoilerów.
//  ikona:  kwadratowy obrazek w kafelku (np. 256×256), obraz: duża grafika w opisie ('' = brak)
//  podtytul: krótki dopisek pod nazwą, opis: tekst wpisu (akapity rozdziel znakiem \n\n; linia zaczynająca się od '## ' = śródtytuł)
//  dodatki: [{ odblokowanie: 'id-misji', tekst: '...' }] = dalsze części wpisu, które dopisują się po kolejnych misjach
// ============================================================

const KRONIKA = {
  ikonaDomyslna: 'assets/kronika/ikony/ksiega.png',   // ikona wpisu bez własnej ikony
  dzialy: [
    { id: 'moce', nazwa: 'Moce', opis: 'Pierwotne siły, z których czerpie magia Orthalis. Mieszkańcy świata znają je tylko z legend, modlitw i skutków — mało kto rozumie, czym naprawdę są.',
      wpisy: [
        { id: 'natura', nazwa: 'Natura', podtytul: 'Moc życia i dzikiej przyrody', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/natura.png', obraz: '',
          opis: 'Najstarsza z Mocy, jakie znają mieszkańcy Orthalis. Płynie w lasach i rzekach, w zwierzętach i w każdej żywej istocie. Druidzi i zielarze mówią o niej jak o oddechu świata — czymś, co było przed królestwami i będzie po nich.\n\nNatura nie jest ani dobra, ani zła. Ma jednak swoje prawa: łowca bierze tyle, ile potrzebuje, las odbiera to, co mu zabrano, a krew przelana bez potrzeby woła o odpłatę. Kto łamie te prawa, ściąga na siebie gniew jej strażników.\n\nNajstraszniejszym dowodem tego gniewu jest klątwa wilkołactwa. Uczeni z Kazoranu długo uważali ją za chorobę. Dopiero dziennik odnaleziony na szlaku do Nerudii pokazał, że to wyrok — wydany przez samą Naturę.',
          dodatki: [
            { odblokowanie: 'ludzie-4', tekst: '## Wymiar Natury\n\nZewnętrzny wymiar, do którego prowadzą wyłącznie portale otwierane przez bogów Natury. Nie ma tu miast, dróg ani śladów żadnej rasy — tylko pradawne drzewa, świecące rzeki, olbrzymie kwiaty i zorza nad wodospadami.\n\nWymiar jest piękny, ale dziki. Jego zwierzęta — pradawne dziki, niedźwiedzie porośnięte korą i wilki — nie znają ludzi i bronią swojego świata przed każdym intruzem. Skały mają tu kształt śpiących wilków, jakby sam Wortes czuwał nad każdym krokiem.\n\nIm głębiej się wchodzi, tym głośniej odzywa się bestia ukryta w każdym z nas.' }
          ] },
        { id: 'zywioly', nazwa: 'Żywioły', podtytul: 'Ziemia, woda, ogień i powietrze', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/tablice.png', obraz: '',
          opis: 'Cztery pierwotne siły, z których zbudowany jest świat: ziemia, woda, ogień i powietrze. Każdy żywioł ma swoje bóstwo — Matkę Ziemię Aranshe, Pana Wody Naquila, Władcę Wichrów Wazzuma i Boginię Ognia Ajris.\n\nŻywioły mają swój własny wymiar, ale część ich mocy przenika do Orthalis. To dzięki niej płonie ogień w palenisku, płyną rzeki, wieje wiatr nad górami, a pod naszymi stopami leży twarda ziemia.\n\nZ tej samej mocy czerpią czarodzieje. Prawie każdy specjalizuje się w jednym żywiole, a pozostałe zna tylko z podstaw. Stare tablice spod Nerudii ostrzegają jednak przed jednym: z bóstwami żywiołów nie wolno rozmawiać ani ich przyzywać. Żywioł nie zna litości.\n\n## Wymiar Żywiołów\n\nTak jak bogowie Natury mają swój Wymiar Natury, tak bóstwa żywiołów mają własny — Wymiar Żywiołów. Według tablic dzieli się on na cztery krainy: kamienne królestwo Aranshe, bezkresne wody Naquila, wiecznie rozwiane niebo Wazzuma i płonące ziemie Ajris.\n\nŻaden śmiertelnik, o którym mówią kroniki, nie postawił tam stopy. Do Orthalis docierają tylko okruchy mocy żywiołów — i ich słudzy, żywiołaki, gdy ktoś odważy się je wezwać.\n\n## Żywiołaki\n\nMałe awatary żywiołów: ognia, wody, wiatru i ziemi. Służą swoim bóstwom i rodzą się z czystej mocy żywiołu — bez duszy, za to z ogromną siłą.\n\nW kopalniach Nerudii pojawiły się żywiołaki ziemi: przygarbione golemy z głazów, mchu i korzeni, z bursztynowym kryształem pulsującym w piersi. Przyszły na wezwanie Proroka Dzieci Ziemi. Ondar przestrzegał, że skoro ktoś potrafi wezwać sługi Aranshe, może spróbować wezwać i ją samą.',
          dodatki: [
            { odblokowanie: 'ludzie-7', tekst: '## Próby Żywiołów\n\nRedan i Matrox stanęli przed czterema władcami w Sercu Wymiaru Żywiołów — na kamiennej platformie zawieszonej w niebie, gdzie każda ćwiartka należy do innego żywiołu. Władcy uznali ich za wspólników sekty i postawili warunek: odejdą tylko wtedy, gdy przejdą cztery próby, po jednej dla każdego żywiołu.\n\nKażda próba to podróż przez wymiar jednego żywiołu, pełen jego stworzeń, zakończona walką z Awatarem — ucieleśnieniem woli władcy. Pierwszą była Próba Ziemi: kraina lewitujących skał, toczygłazów i magnetytów, strzeżona przez kamiennego tytana. Drugą — Próba Wody: podwodny świat pod ogromną bańką powietrza, pełen meduz, pancernych krabów i topielic, gdzie czekał Awatar Wody. Dwie próby za bohaterami, dwie wciąż przed nimi.' },
            { odblokowanie: 'ludzie-8', tekst: '## Oddech żywiołów\n\nPo czterech próbach władcy żywiołów zdradzili Redanowi i Matroxowi to, czego żaden śmiertelnik nie słyszał od tysiącleci. Orthalis i Wymiar Żywiołów to dwie strony jednej zasłony. Gdy któryś z władców rośnie w siłę, świat śmiertelnych to czuje: przewaga Naquila przynosi ulewy i powodzie, lato i susza to pora Ajris, jesienne wichury to oddech Wazzuma, a zimą wszyscy cichną, by Aranshe mogła odpocząć pod śniegiem. Ludzie nazywają to porami roku. Bogowie nazywają to oddechem.\n\n## Szwy między światami\n\nZasłona nie wszędzie jest tak samo gruba. Wulkany, trzęsienia ziemi i sztormy na morzu to szwy — miejsca, w których moc żywiołów przecieka do Orthalis. Przez te same szczeliny czerpią czarodzieje, dlatego najsilniejsi rodzą się u stóp gór, nad morzem i w cieniu wulkanów. Sekta Dzieci Ziemi znalazła taki szew pod górami Nerudii i rozdarła go siłą.\n\n## Nadmiar, który szuka domu\n\nŻywiołaki nie są z natury złe. Rodzą się tam, gdzie w jednym miejscu Orthalis zbierze się za dużo mocy jednego żywiołu — to nadmiar, który szuka drogi powrotnej. Śmierć żywiołaka nie jest prawdziwą śmiercią, tylko powrotem do wymiaru, z którego przyszedł.\n\n## Ktoś szarpie zasłonę\n\nNa koniec Wazzum, wbrew woli pozostałych, wyjawił jeszcze jedno: ostatnio ktoś szarpie zasłonę i wyrywa przez nią żywiołaki. To nie bogowie i nie bohaterowie, tylko ktoś po stronie Orthalis, śmiertelnik, który nie powinien mieć takiej mocy. Aranshe ucięła rozmowę, mówiąc, że to sprawa na inny czas.' }
          ] },
        { id: 'arkana', nazwa: 'Arkana', podtytul: 'Piąta szkoła magii', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/arkana.png', obraz: '',
          opis: 'Czarodzieje Orthalis znają pięć szkół magii. Cztery z nich to żywioły — ziemia, woda, ogień i wiatr. Mag zwykle wybiera jeden, w którym czuje moc najmocniej, i zna tylko podstawy pozostałych.\n\nPiąta szkoła nie czerpie z żadnego żywiołu. Arkana to magia sama w sobie: czysta, fioletowa moc, która nie płynie przez szwy w zasłonie i której źródła nie widzą nawet bogowie żywiołów. Jest rzadka, trudna do opanowania i niebezpieczna. Nadworna Czarodziejka Kazoranu jest jedną z nielicznych, którzy ją znają.\n\n## Magia, która wiąże\n\nArkana potrafią coś, czego nie umie żaden żywioł: wiązać. Magowie ludzi Balkara nauczyli się zakuwać żywiołaki w kajdany pokryte fioletowymi runami i zmuszać je do pracy. To dlatego Wazzum czuł, że ktoś szarpie zasłonę, ale nie widział kto — arkana nie należą do świata żywiołów.' }
      ] },

    { id: 'bostwa', nazwa: 'Bóstwa', opis: 'Istoty, które władają Mocami. Ludzie oddają im cześć, boją się ich albo nie wierzą w nie wcale — aż do dnia, w którym zobaczą skutki ich woli.',
      wpisy: [
        { id: 'wortes', nazwa: 'Wortes', podtytul: 'Bóg Natury w postaci wilka', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/wortes.png', obraz: '',
          opis: 'Bóstwo Natury, które ukazuje się pod postacią ogromnego wilka o oczach jak dwa księżyce. Myśliwi z pogranicza zostawiają mu na skraju lasu pierwszy upolowany kawałek mięsa, a pasterze wierzą, że to on decyduje, która wataha przeżyje zimę.\n\nWortes strzeże praw, którymi rządzi się dzika przyroda. Według dziennika odnalezionego przy Vladzie pierwszy z ludzi, który pogwałcił te prawa, ściągnął na siebie jego klątwę. Przeklęty zmienił się w bestię — pół człowieka, pół wilka — i zaczął zarażać innych. Tak narodziły się wilkołaki, które dziś nękają szlaki między Kazoranem a Nerudią.\n\nCzy klątwę można zdjąć? Dziennik wspomina o kimś, kto podobno zna lekarstwo — o tajemniczym Panu X.',
          dodatki: [
            { odblokowanie: 'ludzie-4', tekst: '## Próba Wortesa\n\nWortes nie zjawia się na każde wezwanie. Trzeba przyjść do jego kapliczki w noc pełni i mieć naprawdę ważny powód. Gdy bóg uzna prośbę za godną, otwiera portal do Wymiaru Natury i wystawia proszących na próbę.\n\nPróba jest podwójna. Najpierw trzeba przetrwać dzikie bestie Wymiaru, które bronią swojego świata przed intruzami. Potem — z każdym krokiem — budzi się coś znacznie groźniejszego: bestia, którą każdy nosi w sobie. Na końcu staje przed nami jej wcielenie, nasze własne odbicie.\n\nRedan i Matrox stanęli naprzeciw swoich bestii w postaci wilkołaków. Wortes wyjaśnił, że wybrał tę postać celowo — bo z wilkołakami ostatnio walczyli i chciał sprawdzić, czy potrafią stawić czoła takim wersjom samych siebie. Przeszli. W nagrodę otrzymali Kostur Księżycowego Kwiatu.' }
          ] },
        { id: 'aranshe', nazwa: 'Aranshe', podtytul: 'Matka Ziemia · bogini żywiołu ziemi', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/aranshe.png', obraz: '',
          opis: 'Bogini żywiołu ziemi, nazywana Matką Ziemią. Jej mocą stoją góry, rosną kryształy w głębi skał i trzyma się wszystko, po czym stąpamy.\n\nStare tablice spod Nerudii mówią, że to Aranshe wyrzeźbiła krasnoludy ze skały w dniu, gdy góry były młode — dlatego krasnoludy nazywa się jej dziećmi. Te same tablice ostrzegają jednak, że nie wolno jej wzywać. Matka Ziemia nie rozróżnia, kto woła w dobrej wierze, a kto w złej — gdy odpowiada, trzęsą się góry.\n\nSekta Dzieci Ziemi chce zbudować ołtarz, by do niej przemówić.',
          dodatki: [
            { odblokowanie: 'ludzie-6', tekst: '## Gniew Aranshe\n\nGdy Dzieci Ziemi rozpaliły swój ołtarz w głębi góry, Matka Ziemia naprawdę odpowiedziała. Wyłoniła się ze skały: olbrzymia postać z żywego kamienia, przeszyta bursztynowymi żyłami, z włosami z mchu, korzeni i drobnych kwiatów i z koroną z surowych kryształów.\n\nNie przyszła jednak pobłogosławić swoich „dzieci”. Oskarżyła je o rozdarcie zasłony między światami i o rozchwianie równowagi Orthalis, a kara spadła natychmiast: kamienne kolce wystrzeliły spod ziemi i uciszyły wyznawców na zawsze.\n\nRedana i Matroxa, którzy przyszli sektę powstrzymać, nie uznała za niewinnych. Stali przy jej ołtarzu z bronią we krwi jej sług. Aranshe otworzyła bursztynowy portal i wysłała ich do Wymiaru Żywiołów, by osądzili ich także Naquil, Wazzum i Ajris.' },
            { odblokowanie: 'ludzie-7', tekst: '## Sędzia z ziemi\n\nW Sercu Wymiaru Żywiołów Aranshe okazała się najbardziej wyrozumiała z czworga władców. Widziała, że Redan i Matrox walczyli z jej sługami, a nie u ich boku, i to ona zaproponowała próby zamiast kary. Jej własna próba — walka z Awatarem Ziemi — uczyła, że ziemia nie nagradza siły, lecz tych, którzy wiedzą, kiedy ustąpić, a kiedy stać.' },
            { odblokowanie: 'ludzie-8', tekst: '## Godni\n\nGdy bohaterowie przeszli wszystkie cztery próby, to Aranshe wypowiedziała wyrok w imieniu czworga władców: walczyli z ich sługami, ale nie podnieśli ręki na samych bogów, szukali prawdy, a nie zemsty. Uznała ich za godnych, wyjawiła im tajemnice zasłony między światami i sama otworzyła bursztynowy portal do Nerudii. Prosiła tylko o jedno: by powiedzieli królom Orthalis, że żywioły nie są ich wrogami, i by strzegli szwów.' }
          ] },
        { id: 'naquil', nazwa: 'Naquil', podtytul: 'Pan Wody · bóg żywiołu wody', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/naquil.png', obraz: '',
          opis: 'Pan Wody, władca żywiołu wody. Jego moc płynie w rzekach, morzach i deszczu, a według tablic to on wyznacza drogę każdej kropli — od górskiego źródła aż po ocean.\n\nO Naquilu wiadomo z tablic niewiele więcej. Żeglarze z południowych wybrzeży podobno rzucają do morza srebrne monety, by zapewnić sobie spokojną przeprawę, ale nikt w Krainie Trzech Koron nie widział jego sług.',
          dodatki: [
            { odblokowanie: 'ludzie-7', tekst: '## Pan głębin\n\nBohaterowie poznali Naquila w Sercu Wymiaru Żywiołów: to olbrzymia postać z żywej, przejrzystej wody, z brodą i włosami z pieniących się fal, w koronie z białego koralowca i pereł, z koralowym trójzębem w dłoni. Jest zimny i dumny, a śmiertelników nazywa robakami.\n\nNie wierzył w niewinność Redana i Matroxa i to on ostrzegł, że ten, kto zawiedzie, zostanie w wymiarze na zawsze. Jego próba prowadziła przez podwodny świat pełen meduz, krabów i topielic, aż do Awatara Wody, który nigdy nie ma jednego kształtu. Gdy bohaterowie go pokonali, Naquil po raz pierwszy zamilkł.' },
            { odblokowanie: 'ludzie-8', tekst: '## Przyznanie się do błędu\n\nPo ostatniej próbie Naquil zrobił coś, czego nikt się po nim nie spodziewał — przyznał, że mylił się co do śmiertelników. Wyjawił też, że to jego siła sprowadza na Orthalis ulewy i powodzie, a gdy słabnie, rzeki wysychają. To od niego bohaterowie dowiedzieli się, że żywiołaki są nadmiarem mocy, który szuka drogi do domu.' }
          ] },
        { id: 'wazzum', nazwa: 'Wazzum', podtytul: 'Władca Wichrów · bóg żywiołu powietrza', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/wazzum.png', obraz: '',
          opis: 'Władca Wichrów, bóg żywiołu powietrza. Jego oddechem są wiatry wiejące nad górami, burze i cisza przed nimi.\n\nTablice przedstawiają go jako spiralę wiatru — bez twarzy i bez kształtu, bo powietrza nie da się zamknąć w żadnej formie. Krasnoludy, które całe życie spędzają pod ziemią, mówią o nim najmniej ze wszystkich bóstw.',
          dodatki: [
            { odblokowanie: 'ludzie-7', tekst: '## Władca, który się nudzi\n\nW Sercu Wymiaru Żywiołów Wazzum unosi się nad ziemią: jego ciało z burzowych chmur i srebrzystego wiatru przechodzi w dole w wirujący lej, a dzikie włosy i brodę wiatr ciągle porywa w górę. Nosi koronę z piór w kształcie błyskawic.\n\nZ czworga władców jest najbardziej nieprzewidywalny. Kpi ze śmiertelników, a próby powitał jak rozrywkę w nudnej wieczności. Jego próba wciąż czeka na bohaterów — i sam obiecał, że wiatr zawieje, kiedy najmniej będą się tego spodziewać.' },
            { odblokowanie: 'ludzie-8', tekst: '## Próba Wiatru\n\nWazzum dotrzymał słowa: porwał bohaterów wichrem, zanim zdążyli odpocząć po Próbie Ognia. Jego wymiar to świat wysoko nad chmurami, pełen lewitujących ruin, trąb powietrznych i błyskawic. Próba polegała na tym, by utrzymać się na nogach — wśród wichrzyków, harpii burzy i chmurników — aż do Awatara Wiatru, który spychał bohaterów wichurą, a na koniec zamknął ich w oku burzy.\n\n## Gaduła\n\nGdy bogowie zdradzali bohaterom tajemnice żywiołów, to Wazzum powiedział najwięcej — i o jedno zdanie za dużo. Wyjawił, że ktoś szarpie zasłonę i porywa przez nią żywiołaki: nie bogowie i nie bohaterowie, lecz jakiś śmiertelnik, który nie powinien mieć takiej mocy. Naquil próbował go uciszyć, ale Władca Wichrów uznał, że bohaterowie zasłużyli, by wiedzieć.' }
          ] },
        { id: 'ajris', nazwa: 'Ajris', podtytul: 'Bogini Ognia · bogini żywiołu ognia', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/ajris.png', obraz: '',
          opis: 'Bogini Ognia, władczyni żywiołu ognia. Jej moc płonie w każdym palenisku, w kuźniach i w lawie głęboko pod górami.\n\nKrasnoludzcy kowale z Nerudii, choć są dziećmi Matki Ziemi, po cichu oddają cześć także Ajris — bez jej ognia nie wykułby się ani jeden miecz. Tablice ostrzegają jednak, że ogień, który ogrzewa, potrafi też spalić wszystko do gołej skały.',
          dodatki: [
            { odblokowanie: 'ludzie-7', tekst: '## Płomień bez litości\n\nW Sercu Wymiaru Żywiołów Ajris ukazała się jako kobieta z zastygłej lawy, przez której szczeliny przebija ogień, z włosami z huczących płomieni i w koronie z czarnych, obsydianowych kolców. To ona pierwsza uciszyła Redana: ogień nie słucha wymówek, ogień spala.\n\nTo Ajris ogłosiła warunek: cztery żywioły, cztery próby. Po dwóch pierwszych próbach przypomniała bohaterom, że ogień i wiatr nie są tak łaskawe jak ziemia i woda. Jej próba wciąż przed nimi.' },
            { odblokowanie: 'ludzie-8', tekst: '## Próba Ognia\n\nPróba Ajris prowadziła przez krainę czarnego obsydianu, rzek lawy i dymiących wulkanów, gdzie nawet powietrze parzy płuca. Strzegły jej salamandry zostawiające płonący ślad, wybuchające iskrzaki i obsydianowe żarowce. Na końcu czekał Awatar Ognia, który zalał arenę lawą, a w ostatniej fazie zamienił się w feniksa — i nawet po śmierci próbował odrodzić się z jaja z popiołu.\n\nPo walce Ajris niechętnie przyznała, że ogień uznał bohaterów: nie spłonęli ani od żaru, ani od własnego gniewu. Zapowiedziała, że to najmilsze słowa, jakie od niej usłyszą. Później wyjawiła, że lato i susza to jej pora, a czarodzieje czerpią moc przez te same szczeliny w zasłonie, przez które przecieka ogień wulkanów.' }
          ] }
      ] },

    { id: 'krolestwa', nazwa: 'Królestwa', opis: 'Państwa i ludy Orthalis — ich władcy, sojusze i rany, które wciąż się nie zagoiły.',
      wpisy: [
        { id: 'valdor', nazwa: 'Valdor', podtytul: 'Królestwo ludzi · władca: król Mael', odblokowanie: '',
          ikona: 'assets/kronika/ikony/valdor.png', obraz: '',
          opis: 'Ludzkie królestwo leżące na żyznych równinach zachodniej części kontynentu, między Mroźnymi Turniami a wielką rzeką. Jego stolica — zamek o czerwonych dachach otoczony polami i wioskami — przez pokolenia uchodziła za nie do zdobycia.\n\nValdor słynął z dyscypliny swojej armii i z królewskich puszkarzy, którzy jako pierwsi na Orthalis nauczyli się okiełznać proch. To właśnie w szeregach tej armii zaczyna służbę młody rekrut Redan, pod okiem kapitana Lorata.\n\nKrólestwem włada król Mael — władca dobry i sprawiedliwy, kochany przez swój lud. Od pokoleń Valdor żyje w zgodzie z sąsiednim Kazoranem, a przyjaźń Maela z królem Kazem jest jednym z filarów pokoju na zachodzie Orthalis.',
          dodatki: [
            { odblokowanie: 'ludzie-1', tekst: '## Upadek Valdoru\n\nBalkar, wygnany mistrz puszkarzy, latami budował w górach działo zdolne dosięgnąć stolicy. Gdy Redan dotarł do jego twierdzy, było już za późno — umierający Balkar zdążył odpalić lont.\n\nPocisk spadł na Valdor, a gdy mury jeszcze płonęły, ludzie Balkara wdarli się do miasta, by grabić wszystko, co nie spłonęło. Kapitan Lorat i resztki straży bronili się przy ostatniej barykadzie. Lorat kazał Redanowi wyprowadzić cywilów do Kazoranu, a sam został, by osłonić ich ucieczkę. Zginął z okrzykiem na ustach: „Za chwałę Valdoru!”.\n\nKról Mael ocalał — wyruszył do Kazoranu jeszcze przed szturmem. Valdor nie ma dziś stolicy, lecz ma króla i ludzi, którzy przysięgli ją odzyskać.' },
            { odblokowanie: 'ludzie-9', tekst: '## Twierdza okupantów\n\nZwiadowca Tomir przyniósł wieści z okupowanej stolicy: Valdor nie jest już miastem, tylko twierdzą. Ludzie Balkara otoczyli zamek czarnymi murami i palisadami, ustawili działa na każdej wieży, a kamienie dźwigają dla nich spętane żywiołaki ognia, wody i ziemi.' }
          ] },
        { id: 'kazoran', nazwa: 'Kazoran', podtytul: 'Królestwo ludzi · władca: król Kaz', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/kazoran.png', obraz: '',
          opis: 'Ludzkie królestwo w samym sercu kontynentu, za wielką rzeką na wschód od Valdoru. Jego stolica to okrągła twierdza o potrójnych murach, zbudowana na skrzyżowaniu najważniejszych szlaków handlowych Orthalis. Przez jej bramy przechodzi krasnoludzkie żelazo z Nerudii, zboże z zachodu i towary z portów na południu.\n\nKról Kaz to władca dobry dla swojego ludu i kupiec równie zręczny, co król — wie, że siła Kazoranu leży w otwartych drogach. Kazoran i Valdor od zawsze żyły w zgodzie, a Kaz i Mael są sobie bliscy jak bracia. Na jego dworze służy królewska Czarodziejka, a w cieniu działa Bractwo Szarego Kruka.\n\nGdy Valdor upadł, Kaz bez wahania otworzył bramy dla ocalałych i dał schronienie królowi Maelowi. Obiecał pomóc odzyskać utracone królestwo — ale Kazoran ma własne kłopoty. Dopóki szlaki do Nerudii nie będą bezpieczne, nie może ruszyć z wojskiem.' },
        { id: 'nerudia', nazwa: 'Nerudia', podtytul: 'Królestwo krasnoludów', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/nerudia.png', obraz: '',
          opis: 'Krasnoludzkie królestwo wykute w górach na północnym wschodzie. Jego bramy otwierają się prosto w skałę, a za nimi ciągną się kopalnie, kuźnie i podziemne hale, do których obcy rzadko mają wstęp.\n\nNerudia od pokoleń handluje z Kazoranem — oddaje żelazo, stal i broń w zamian za zboże, drewno i sól. Szlak łączący oba królestwa jest dla nich jak żyła, którą płynie życie.\n\nOdkąd na szlaku grasują wilkołaki, karawany przestały docierać do celu. Krasnoludy zamknęły bramy i czekają. Nikt nie wie, jak długo ich cierpliwość wytrzyma.',
          dodatki: [
            { odblokowanie: 'ludzie-6', tekst: '## Król Thorvald\n\nNerudią rządzi Thorvald Żelaznooki — stary, ale wciąż silny król, który oko stracił w młodości w zawalonej sztolni i od tamtej pory nosi żelazną opaskę. Po upadku Proroka przyjął Redana i Matroxa w sali tronowej i obiecał, że Nerudia stanie przy Valdorze, gdy przyjdzie czas go odbudować.' },
            { odblokowanie: 'ludzie-8', tekst: '## Powrót bohaterów\n\nGdy Redan i Matrox wrócili z Wymiaru Żywiołów, w Nerudii od dawna uważano ich za zmarłych — góra drżała trzy dni i trzy noce, a zwiadowcy przysięgali, że szyb zapadł się razem z nimi. W sali tronowej opowiedzieli królowi Thorvaldowi i Ondarowi o próbach i o tym, co wyjawili bogowie. Ondar spisał każde słowo, a straż przy starych szybach została podwojona.' }
          ] }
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
        { id: 'hala_nerudii', nazwa: 'Wielka Hala Nerudii', podtytul: 'Serce krasnoludzkiej stolicy', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/hala_nerudii.png', obraz: '',
          opis: 'Ogromna hala wykuta we wnętrzu góry, z kolumnami grubymi jak wieże i ścianami pokrytymi runami. W głębi płoną kuźnie, a ich blask oświetla całą salę na bursztynowo.\n\nPośrodku hali archeolodzy odkopali przed pół wiekiem cztery kamienne tablice z symbolami żywiołów. Stoją tam do dziś, otoczone rusztowaniami i latarniami. Opiekuje się nimi mędrzec Ondar Kamienna Broda.' },
        { id: 'kopalnie_nerudii', nazwa: 'Kopalnie Nerudii', podtytul: 'Szyby na wschodnim zboczu', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/kopalnie_nerudii.png', obraz: '',
          opis: 'Najstarsze kopalnie Nerudii, z których od pokoleń wydobywano rudę i kryształy. Gdy pojawili się prorocy Dzieci Ziemi, z szybów zaczęły znikać skrzynie, a górnicy jeden po drugim przestawali wracać do domów.\n\nRedan i Matrox znaleźli tu porzucone wózki, kamienne kapliczki Matki Ziemi, korzenie przebijające skałę i stosy skradzionych skrzyń. W samym sercu tuneli modlił się Prorok — i przyzywał żywiołaki.',
          dodatki: [
            { odblokowanie: 'ludzie-6', tekst: '## Ołtarz Matki Ziemi\n\nPo śmierci Proroka zwiadowcy Nerudii znaleźli stary, zawalony szyb, którym zeszli w głąb góry ostatni wyznawcy. Daleko pod najniższymi sztolniami, za kręgiem z kryształów i rudy złożonych w ofierze, sekta zbudowała ołtarz: kamienny łuk z wyrzeźbioną twarzą, oplątany korzeniami.\n\nBohaterowie dotarli tam za późno. Ołtarz już się budził, a z pęknięć w skale wychodziły żywiołaki. Gdy rozbłysnął pełnym światłem, z ziemi wyłoniła się sama Aranshe.' }
          ] },
        { id: 'brenna', nazwa: 'Brenna', podtytul: 'Wieś nad północną zatoką', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/brenna.png', obraz: '',
          opis: 'Przygraniczna wieś rybacka Valdoru, położona nad szarą północną zatoką. Drewniane domy o czerwonych dachach, łodzie przy pomostach i kuźnia nad nabrzeżem — to tu urodził się Redan, syn miejscowego kowala.\n\nPo upadku Valdoru Brenna znalazła się w rękach ludzi Balkara. Okupanci spalili część domów, rozwiesili swoje chorągwie z beczką prochu i zbudowali w miejscu dawnej kuźni wielką stocznię. Pracowały w niej spętane żywiołaki wody, pilnowane przez nadzorców z biczami i arkanicznych zaklinaczy.\n\n## Płonąca stocznia\n\nRedan, Matrox i Nadina przedarli się przez wieś, pokonali Wiązacza i uwolnili żywiołaki. Flotę, którą ludzie Balkara budowali na podbój królestw nad morzem, spalono ich własną smołą. Redan obiecał, że wróci do Brenny, gdy Valdor będzie wolny.' }
      ] },

    { id: 'postacie', nazwa: 'Postacie', opis: 'Bohaterowie, sojusznicy i wrogowie, których spotkasz na swojej drodze.',
      wpisy: [
        { id: 'redan', nazwa: 'Redan', podtytul: 'Rycerz Valdoru', odblokowanie: '',
          ikona: 'assets/kronika/ikony/p_redan.png', obraz: '',
          opis: 'Syn kowala z przygranicznej wsi Brenna. Gdy bandyci spalili kuźnię jego ojca, Redan przysiągł, że nikt więcej nie zostanie bez obrony. Wstąpił do królewskiej armii Valdoru jako zwykły rekrut — bez tytułu i majątku, z mieczem wykutym jeszcze ręką ojca.\n\nNie jest najsilniejszy ani najbardziej doświadczony, ale nigdy się nie cofa. Walczy mieczem i tarczą, a w boju polega na szarży, wirze ostrzy i skoku bojowym. Kapitan Lorat wziął go pod swoje skrzydła i to on pierwszy dostrzegł w zielonym rekrucie przyszłego rycerza.',
          dodatki: [
            { odblokowanie: 'prolog-3', tekst: '## Upadek ojczyzny\n\nRedan rozbił bandę Garrosa na Czerwonej Przełęczy, przebił się przez Mroźne Turnie i dotarł do twierdzy Balkara. Nie zdążył jednak powstrzymać działa — Valdor stanął w ogniu.' },
            { odblokowanie: 'ludzie-1', tekst: 'Na barykadzie w płonącej stolicy walczył u boku Lorata. Kapitan powiedział mu wtedy, że nie jest już nowicjuszem — i kazał mu wyprowadzić cywilów do Kazoranu. Redan wykonał rozkaz, choć musiał zostawić swojego mentora na pewną śmierć.' },
            { odblokowanie: 'ludzie-4', tekst: '## Bestia w środku\n\nOd tamtej pory Redan służy królom Valdoru i Kazoranu. Uwolnił Matroxa z klatki Vlada, odnalazł Broksa i przeszedł próbę Wortesa, stając naprzeciw własnej bestii. Kostur Księżycowego Kwiatu, który zdobył, leczy dziś wilkołaki w całej Krainie Trzech Koron.' },
            { odblokowanie: 'ludzie-8', tekst: '## Godny Czterech\n\nRedan przeszedł wszystkie cztery próby Wymiaru Żywiołów — od kamiennego tytana Aranshe po oko burzy Wazzuma. Władcy żywiołów uznali go za godnego i pozwolili mu wrócić na Orthalis. To on obiecał przekazać królom, że żywioły nie są ich wrogami.' },
            { odblokowanie: 'ludzie-9', tekst: '## Powrót do Brenny\n\nŚlad spętanych żywiołaków zaprowadził Redana do Brenny, jego rodzinnej wsi. W miejscu kuźni ojca okupanci zbudowali stocznię. Redan uwolnił żywiołaki, pokonał Wiązacza i spalił flotę, a odchodząc obiecał, że wróci, gdy Valdor będzie wolny.' }
          ] },
        { id: 'matrox', nazwa: 'Matrox', podtytul: 'Kruk króla Kaza · Łotrzyk', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/p_matrox.png', obraz: '',
          opis: 'Członek Bractwa Szarego Kruka — tajnej służby króla Kaza. Szczupły łotrzyk w czarnej skórzanej zbroi, z głębokim kapturem i maską zakrywającą dolną część twarzy. Walczy dwoma sztyletami, rzuca nożami, zatruwa ostrza i znika w cieniu.\n\nKról wysłał go na szlak do Nerudii, by zbadał ataki wilkołaków. Matrox wpadł jednak w ręce Vlada i przez wiele dni siedział w klatce, czekając na śmierć. Uwolnił go Redan — i od tamtej chwili Kruk ma u rycerza dług, który zamierza spłacić.',
          dodatki: [
            { odblokowanie: 'ludzie-3', tekst: '## Towarzysz broni\n\nTo Matrox przyniósł do Kazoranu dziennik znaleziony przy Vladzie. Razem z Redanem przeszedł przez Czarnobór, pokonał Morgrima, a potem w Wymiarze Natury zmierzył się ze swoją własną bestią — cierpliwym drapieżnikiem z cienia. Choć z natury milczący i podejrzliwy, coraz częściej żartuje z Redanem jak z przyjacielem.' },
            { odblokowanie: 'ludzie-8', tekst: '## Kruk przed bogami\n\nMatrox stał przed czterema władcami żywiołów razem z Redanem i przeszedł wszystkie próby, choć nie szczędził bogom kąśliwych uwag. To on w Nerudii powtórzył królowi ostrzeżenie Wazzuma: ktoś z tego świata szarpie zasłonę i porywa żywiołaki.' }
          ] },
        { id: 'lorat', nazwa: 'Lorat', podtytul: 'Kapitan straży Valdoru', odblokowanie: '',
          ikona: 'assets/kronika/ikony/p_lorat.png', obraz: '',
          opis: 'Kapitan straży Valdoru i mentor Redana. Służył królowi Maelowi — a wcześniej jego ojcu — przez trzydzieści lat. Twardy, ale sprawiedliwy, nigdy nie żądał od swoich ludzi niczego, czego sam by nie zrobił.\n\nTo on wysłał rekruta Redana na Czerwoną Przełęcz i to on rozpoznał w Garrosie swojego dawnego żołnierza, którego wojna odarła ze wszystkiego.',
          dodatki: [
            { odblokowanie: 'ludzie-1', tekst: '## Ostatnia barykada\n\nGdy działo Balkara zbombardowało Valdor, Lorat zebrał cywilów i rannych za ostatnią barykadą. Walczył ramię w ramię z Redanem, a gdy wrogów było zbyt wielu, powiedział mu, że nie jest już nowicjuszem, i rozkazał wyprowadzić ludzi do Kazoranu.\n\nSam został. Zginął pod naporem całej chmary ludzi Balkara, z okrzykiem „Za chwałę Valdoru!” na ustach. Jego ofiara pozwoliła ocalić setki istnień.' }
          ] },
        { id: 'mael', nazwa: 'Mael', podtytul: 'Król Valdoru', odblokowanie: 'ludzie-1',
          ikona: 'assets/kronika/ikony/p_mael.png', obraz: '',
          opis: 'Król Valdoru — władca dobry i sprawiedliwy, kochany przez swój lud. Siwy, z koroną na skroniach i futrzanym płaszczem na ramionach. Od pokoleń jego ród żyje w zgodzie z królami Kazoranu, a z królem Kazem łączy go przyjaźń bliska braterstwu.\n\nGdy Valdor płonął, Mael zdążył wyruszyć do Kazoranu, by szukać pomocy. Stracił stolicę i wiernego kapitana Lorata, ale nie stracił ducha. Wierzy, że Valdor powstanie z popiołów, i to on wysłał Redana, by zdobył dla nich przychylność Kazoranu i Nerudii.' },
        { id: 'kaz', nazwa: 'Kaz', podtytul: 'Król Kazoranu', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/p_kaz.png', obraz: '',
          opis: 'Król Kazoranu, władca dobry dla swojego ludu i kupiec równie zręczny, co król. Wie, że siła jego królestwa leży w otwartych drogach i handlu. Z królem Maelem są sobie bliscy jak bracia.\n\nGdy Valdor upadł, Kaz bez wahania przyjął uciekinierów i dał schronienie Maelowi. Na jego dworze służy królewska Czarodziejka, a w cieniu działa Bractwo Szarego Kruka, którym dowodzi osobiście.\n\nObiecał pomóc odzyskać Valdor — gdy tylko szlaki do Nerudii znów będą bezpieczne. Dziś, dzięki kosturowi Wortesa, jego poddani wracają z wilczej klątwy do swoich rodzin.',
          dodatki: [
            { odblokowanie: 'ludzie-9', tekst: '## Narada trzech koron\n\nGdy szlaki do Nerudii znów stały się bezpieczne, Kaz dotrzymał obietnicy. W jego komnacie po raz pierwszy od upadku Valdoru zasiedli razem trzej królowie. To Kaz wysłał pod Valdor zwiadowcę Tomira, najlepszego z Kruków.' }
          ] },
        { id: 'czarodziejka', nazwa: 'Czarodziejka', podtytul: 'Nadworna czarodziejka Kazoranu', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/p_czarodziejka.png', obraz: '',
          opis: 'Nadworna czarodziejka króla Kaza. Srebrnowłosa, w czerwono-złotej szacie, mówi mało, ale gdy już coś powie, wszyscy milkną. Nikt na dworze nie zna jej prawdziwego imienia.\n\nTo ona odkryła, że dziennik znaleziony przy Vladzie skrywa zaklęcie. Jednym gestem wydobyła ze stron ukrytą mapę z drogą do Czarnoboru i chaty Pana X.\n\nJak każda czarodziejka czerpie moc z żywiołów — choć z którego, tego jeszcze nie zdradziła.',
          dodatki: [
            { odblokowanie: 'ludzie-9', tekst: '## Piąta szkoła\n\nNa naradzie trzech koron Czarodziejka po raz pierwszy zdradziła swój sekret: nie czerpie z żadnego żywiołu. Włada arkanami, piątą szkołą magii, czystą mocą, która nie płynie przez szwy w zasłonie. Rozpoznała fioletowe runy na kajdanach żywiołaków i wyjaśniła, dlaczego bogowie żywiołów nie widzą, kto je porywa.' }
          ] },
        { id: 'broks', nazwa: 'Broks', podtytul: 'Uczony zielarz z Czarnoboru · „Pan X”', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/broks.png', obraz: '',
          opis: 'Uczony w okrągłych okularach i szerokim kapeluszu, z płaszczem pełnym kieszeni na zioła i fiolki. W swoim dzienniku podpisywał się tylko literą X — stąd w Kazoranie nazwano go Panem X.\n\nBroks latami badał wilkołaki: ich zwyczaje, pełnie i to, jak przenosi się klątwa. Prawdziwym powodem był jego syn, ugryziony na polowaniu. Broks znał legendę o powstaniu wilkołaków, odnalazł kapliczkę Wortesa i w noc pełni błagał boga o pomoc. Wortes zlitował się nad nim — a Broks uleczył syna.\n\nTo on zaprowadził Redana i Matroxa do kapliczki i pomógł im przywołać Wortesa.' },
        { id: 'ondar', nazwa: 'Ondar Kamienna Broda', podtytul: 'Mędrzec Nerudii', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/ondar.png', obraz: '',
          opis: 'Najstarszy i najmądrzejszy z krasnoludów Nerudii. Jego biała broda sięga pasa, łysą głowę zdobią runiczne tatuaże, a na nosie nosi małe okulary do czytania. Wspiera się na kamiennym kosturze z bursztynową runą.\n\nOndar od pół wieku opiekuje się tablicami odkopanymi pod stolicą i zna je lepiej niż ktokolwiek. To on wyjaśnił Redanowi i Matroxowi, czym są żywioły, Wymiar Żywiołów i żywiołaki — i ostrzegł, że Dzieci Ziemi czytają tylko tę połowę tablic, która im pasuje.\n\nPod łagodnym uśmiechem kryje się ogromny niepokój. Ondar wie, co się stanie, jeśli ktoś naprawdę przemówi do Matki Ziemi.',
          dodatki: [
            { odblokowanie: 'ludzie-8', tekst: '## Kronikarz bogów\n\nOndar wysłuchał opowieści o próbach z niedowierzaniem, ale szybko zrozumiał, dlaczego góra śpiewała: sekta rozdarła szew między światami. Obiecał spisać każde słowo, które bohaterowie przynieśli z Wymiaru Żywiołów — dzięki niemu tajemnice zasłony nie zginą razem z nimi.' }
          ] },
        { id: 'thorvald', nazwa: 'Thorvald Żelaznooki', podtytul: 'Król Nerudii', odblokowanie: 'ludzie-6',
          ikona: 'assets/kronika/ikony/p_thorvald.png', obraz: '',
          opis: 'Król Nerudii, władca krasnoludów pod górą i nad nią. Stary, ale wciąż silny jak skała, z długą siwą brodą zaplecioną w złote pierścienie, w koronie z bursztynami i z ciężkim młotem bojowym u boku. Lewe oko zasłania mu żelazna opaska, od której wziął przydomek.\n\nOko stracił w młodości, gdy zawaliła się pod nim sztolnia. Powiada, że żelazo trzyma się lepiej niż powieka, i nikt nie śmie dopytywać. Jest dumny i rubaszny, lubi wznosić toasty, ale gdy idzie o jego lud, robi się twardy jak granit.\n\nGdy szlak do Nerudii był zamknięty przez wilkołaki, Thorvald nie mógł pomóc sąsiadom, bo we własnych kopalniach szerzyła się sekta Dzieci Ziemi. Po upadku Proroka przyjął Redana i Matroxa w sali tronowej, obiecał Valdorowi stal i topory Nerudii, a potem poprosił ich o jeszcze jedno: by zeszli pod górę i zatrzymali ołtarz, zanim Matka Ziemia odpowie.',
          dodatki: [
            { odblokowanie: 'ludzie-8', tekst: '## Dług Nerudii\n\nGdy bohaterowie wrócili z Wymiaru Żywiołów, Thorvald przyjął ich jak własnych synów. Wysłuchał całej opowieści, a słowa o śmiertelniku, który szarpie zasłonę i porywa żywiołaki, przyjął z wyraźnym niepokojem. Ogłosił, że Nerudia ma wobec Redana i Matroxa dług, którego nie spłaci złotem, i potwierdził swoje słowo: królowie Valdoru i Kazoranu dostaną stal i topory.' },
            { odblokowanie: 'ludzie-9', tekst: '## Trzy korony\n\nThorvald przybył do Kazoranu na naradę z królami Maelem i Kazem. Zapowiedział, że Nerudia da stal, topory i ludzi do odbicia Valdoru, i przyprowadził ze sobą Nadinę, najlepszą czarodziejkę wody w swoim królestwie.' }
          ] },
        { id: 'garros', nazwa: 'Garros', podtytul: 'Pan Czerwonej Przełęczy', odblokowanie: 'prolog-1',
          ikona: 'assets/kronika/ikony/p_garros.png', obraz: '',
          opis: 'Przywódca bandytów z Czerwonej Przełęczy. Czerwona peleryna, futrzany pancerz, czaszka na ramieniu i blizny z niezliczonych walk. Walczył starym tasakiem zwanym Długiem Krwi, który potrafił rzucić przez całą arenę jak bumerang.\n\nKiedyś był żołnierzem kapitana Lorata — i to dobrym. Wojna odebrała mu wszystko, a gorsze czasy zrobiły z niego zdrajcę. Zebrał wyrzutków i dezerterów, zbudował osadę w sercu przełęczy i napadał na karawany.\n\nZginął z ręki Redana. List w jego sakwie zdradził, że działał na zlecenie Balkara.' },
        { id: 'balkar', nazwa: 'Balkar', podtytul: 'Mistrz Prochu', odblokowanie: 'prolog-3',
          ikona: 'assets/kronika/ikony/p_balkar.png', obraz: '',
          opis: 'Niegdyś królewski mistrz puszkarzy Valdoru. Gdy zaczął mieszać proch z zakazaną alchemią, rada królewska skazała go na wygnanie, a jego warsztat spalono. Balkar nie zapomniał.\n\nW Mroźnych Turniach zebrał wyrzutków i prochowników, oswoił bestie takie jak Nadu i przez lata budował działo zdolne dosięgnąć stolicy. Bandyci Garrosa zdobywali dla niego żelazo i proch.\n\nRedan dotarł do jego twierdzy i pokonał go w walce — ale umierający Balkar zdążył, śmiejąc się, odpalić lont. Pocisk spadł na Valdor.',
          dodatki: [
            { odblokowanie: 'ludzie-9', tekst: '## Dziennik Balkara\n\nW Brennie bohaterowie znaleźli dziennik Balkara. Mistrz Prochu spisał w nim swoją wiarę: ludzie są panami świata, żywioły mają im służyć, a krasnoludy i wszystkie inne rasy pewnego dnia uklękną przed człowiekiem — takim, który myśli jak on. Valdor miał być tylko pierwszym krokiem; flota budowana rękami spętanych żywiołaków miała ponieść tę wolę do królestw nad morzem.\n\nOstatni wpis dopisał ktoś inny: Korag, jego prawa ręka i następca.' }
          ] },
        { id: 'vlad', nazwa: 'Vlad', podtytul: 'Krwawy Kieł · przywódca wilkołaków', odblokowanie: 'ludzie-2',
          ikona: 'assets/kronika/ikony/p_vlad.png', obraz: '',
          opis: 'Przywódca wilkołaków, które grasowały na szlaku między Kazoranem a Nerudią. Ogromna bestia o czarnym futrze ze srebrnym pasem, w strzępach szlacheckiego płaszcza i z naszyjnikiem z kości.\n\nPlotki mówią, że kiedyś był szlachcicem, zanim dopadła go klątwa. Polował nocą, a jeńców trzymał w klatkach — w jednej z nich czekał na śmierć Matrox.\n\nRedan pokonał go w obozie wilkołaków. Przy ciele Vlada znaleziono dziennik Pana X, który poprowadził bohaterów do Czarnoboru.' },
        { id: 'morgrim', nazwa: 'Morgrim', podtytul: 'Szaman Czarnoboru', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/p_morgrim.png', obraz: '',
          opis: 'Szaman, który dawno temu wszedł do Czarnoboru i nigdy z niego nie wyszedł. Las wrósł w jego ciało: mech porasta futro, korzenie przebijają skórę, a z głowy wyrastają rogi jak gałęzie. Władał korzeniami, duchami zmarłych wilków i trującą mgłą.\n\nStrzegł drogi w głąb puszczy, do chaty Broksa. Gdy Redan i Matrox go pokonali, dziennik wskazał, że cel jest już blisko.' },
        { id: 'prorok', nazwa: 'Prorok Dzieci Ziemi', podtytul: 'Głos Matki Ziemi', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/prorok.png', obraz: '',
          opis: 'Stary krasnolud w szacie z gliny i korzeni, w koronie z surowych kryształów. Podobno był kiedyś jednym z archeologów, którzy odkopali tablice żywiołów — i pierwszym, który postanowił odczytać z nich tylko to, co chciał.\n\nGłosił, że krasnoludy są dziećmi Matki Ziemi i że nadszedł czas, by wróciły do niej na zawsze. Zebrał wyznawców wśród górników i ludzi z przedmieść, kazał im wykradać rudę i kryształy, a sam nauczył się przyzywać żywiołaki ziemi.\n\nZginął w sercu kopalń z ręki Redana i Matroxa. Umierając, zdradził, że ołtarz dla Aranshe jest prawie gotowy.' },
        { id: 'nadina', nazwa: 'Nadina', podtytul: 'Nerudiańska czarodziejka wody', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/p_nadina.png', obraz: '',
          opis: 'Młoda krasnoludka z Nerudii, najlepsza czarodziejka wody w królestwie Thorvalda. Rude warkocze ze srebrnymi pierścieniami, piegi, stalowe naramienniki i woda, która zawsze krąży wokół jej dłoni. Wśród krasnoludów, dzieci Matki Ziemi, jest wyjątkiem — jej żywiołem nie jest kamień, tylko woda.\n\nNadina nie potrzebuje kostura. Ciska wodnymi pociskami, odpycha wrogów falą, osłania się lodową tarczą i potrafi uleczyć rany leczącą mgłą. Ma też rzadki dar: wyczuwa żywiołaki wody z wielkiej odległości, a także ich ból.\n\n## Wyprawa do Brenny\n\nNa naradzie trzech koron w Kazoranie to Nadina wyczuła cierpienie spętanych żywiołaków nad północną zatoką. Poszła z Redanem i Matroxem do Brenny, walczyła u ich boku i uspokoiła Kolosa wody, gdy ten zerwał łańcuchy. Matroxowi obiecała, że utopi go w kałuży, jeśli jeszcze raz zażartuje z krasnoludki, która woli wodę od kamienia.' },
        { id: 'tomir', nazwa: 'Tomir', podtytul: 'Zwiadowca Bractwa Szarego Kruka', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/p_tomir.png', obraz: '',
          opis: 'Młody zwiadowca Bractwa Szarego Kruka, z piórem kruka przypiętym do kaptura i łukiem na plecach. Król Kaz uważa go za najlepszego zwiadowcę Bractwa — Matrox dodaje, że „najlepszego po nim”.\n\nTo Tomir zakradł się pod okupowany Valdor i przyniósł na naradę trzech koron złe wieści: stolica stała się twierdzą z czarnymi murami i działami na każdej wieży, a ludzie Balkara zmuszają do pracy spętane żywiołaki. Widział też magów, którzy jednym gestem rzucali żywiołaki na kolana. To on wskazał, że nad północną zatoką leży tylko jedna wieś — Brenna.' },
        { id: 'wiazacz', nazwa: 'Wiązacz', podtytul: 'Pan stoczni w Brennie', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/p_wiazacz.png', obraz: '',
          opis: 'Siwobrody mag arkaniczny w fioletowo-złotej szacie, z łańcuchami fioletowej mocy owiniętymi wokół przedramion. Jeden z magów, którzy przyłączyli się do ludzi Balkara — wierzył, że żywioły mają służyć ludziom, nie odwrotnie.\n\nW Brennie dowodził stocznią. Runicznymi kotwicami trzymał w łańcuchach olbrzymiego Kolosa wody i chował się za arkaniczną barierą. Gdy bohaterowie rozbili kotwice, uwolniony Kolos zwrócił się przeciw swojemu panu.\n\nUmierając, Wiązacz zdradził imię nowego przywódcy ludzi Balkara: Korag. Miał przy sobie dziennik Balkara.' },
        { id: 'korag', nazwa: 'Korag', podtytul: 'Następca Balkara', odblokowanie: 'ludzie-9',
          ikona: 'assets/kronika/ikony/ludzie_balkara.png', obraz: '',
          opis: 'Prawa ręka Balkara z Mroźnych Turni. W Bractwie Szarego Kruka szeptano, że to on trzymał ludzi Balkara w ryzach, gdy mistrz zamykał się w warsztacie przy swoim dziale.\n\nPo śmierci Balkara to Korag przejął dowództwo — i to dzięki niemu banda wyrzutków nie rozpadła się, tylko stała się armią, która zdobyła Valdor i zamieniła go w twierdzę. Ostatni wpis w dzienniku Balkara, napisany jego ręką, brzmi: „Mistrz nie żyje. Jego wola żyje we mnie. Flota wypłynie przed zimą.”\n\nNikt z bohaterów nie widział go jeszcze na oczy.' }
      ] },

    { id: 'artefakty', nazwa: 'Artefakty', opis: 'Przedmioty o niezwykłej mocy.',
      wpisy: [
        { id: 'kostur_wortesa', nazwa: 'Kostur Księżycowego Kwiatu', podtytul: 'Dar Wortesa', odblokowanie: 'ludzie-4',
          ikona: 'assets/kronika/ikony/kostur_wortesa.png', obraz: '',
          opis: 'Sękaty, drewniany kostur owinięty żywymi pnączami. Na jego szczycie rośnie srebrzystobiały kwiat, który świeci łagodnym, niebieskim światłem — jak księżyc w pełni.\n\nTo właśnie jest lekarstwo, o którym mówił Broks: roślina zdobywana w próbie Wortesa. Bóg podarował ją Redanowi i Matroxowi w postaci kostura. Wystarczy dotknąć nim wilkołaka, by klątwa ustąpiła, a bestia wróciła do ludzkiej postaci.\n\nBohaterowie przysięgli zanieść kostur do Kazoranu, aby wilkołaki z całej krainy mogły zostać uleczone.' },
        { id: 'tablice_zywiolow', nazwa: 'Tablice Żywiołów', podtytul: 'Odkopane pod stolicą Nerudii', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/tablice.png', obraz: '',
          opis: 'Cztery kamienne tablice odnalezione pół wieku temu przez krasnoludzkich archeologów pod stolicą Nerudii. Na każdej wyryto symbol jednego żywiołu: górę, falę, płomień i spiralę wiatru.\n\nTablice opowiadają o czterech bóstwach, Wymiarze Żywiołów i o tym, że krasnoludy są dziećmi Matki Ziemi. Najważniejsza jest jednak ich druga część — ostrzeżenie, by nigdy nie przyzywać tych sił ani z nimi nie rozmawiać.\n\nSekta Dzieci Ziemi powołuje się na tablice, ale tę część pomija.' }
      ] },

    { id: 'frakcje', nazwa: 'Frakcje', opis: 'Bractwa, bandy i tajne organizacje, które pociągają za sznurki na Orthalis.',
      wpisy: [
        { id: 'bandyci_garrosa', nazwa: 'Bandyci z Czerwonej Przełęczy', podtytul: 'Banda Garrosa', odblokowanie: 'prolog-1',
          ikona: 'assets/kronika/ikony/bandyci_garrosa.png', obraz: '',
          opis: 'Po wojnie, która spustoszyła pogranicze, wielu ludzi zostało bez domu i pracy. Część z nich znalazła miejsce pod czerwonym sztandarem Garrosa: dawni chłopi, złodzieje, dezerterzy i najemnicy.\n\nBanda trzymała w garści całą Czerwoną Przełęcz. Bandyci rabowali, Nożownicy pilnowali leśnych ścieżek, a Zbiry zastraszały kupców. Garros, ze swoim tasakiem zwanym Długiem Krwi, rządził nimi strachem.\n\nDopiero list w jego sakwie zdradził prawdę: banda była tylko zasłoną, a rozkazy przychodziły od Balkara.' },
        { id: 'ludzie_balkara', nazwa: 'Ludzie Balkara', podtytul: 'Armia z górskiej twierdzy', odblokowanie: 'prolog-3',
          ikona: 'assets/kronika/ikony/ludzie_balkara.png', obraz: '',
          opis: 'Wyrzutki, które Balkar zebrał w Mroźnych Turniach: najemnicy, bandyci i jego najwierniejsi — Prochownicy, szaleńcy rzucający garnkami z prochem, gotowi spłonąć razem z wrogiem.\n\nBalkar był niegdyś królewskim mistrzem puszkarzy Valdoru. Wygnany za mieszanie prochu z zakazaną alchemią, poprzysiągł zemstę. Jego ludzie wierzyli w nią tak samo jak on — nawet po jego śmierci ruszyli na płonącą stolicę.',
          dodatki: [
            { odblokowanie: 'ludzie-9', tekst: '## Armia Koraga\n\nPo śmierci Balkara jego ludzie nie rozpierzchli się. Dowództwo przejął Korag, prawa ręka mistrza, i to on zrobił z bandy wyrzutków armię. Dołączyli do nich magowie, w tym arkaniczni zaklinacze, którzy zakuwają żywiołaki w runiczne kajdany i zmuszają je do pracy. Ludzie Balkara zamienili zdobyty Valdor w twierdzę i budowali w Brennie flotę na podbój kolejnych królestw.' }
          ] },
        { id: 'bractwo_kruka', nazwa: 'Bractwo Szarego Kruka', podtytul: 'Tajna służba króla Kaza', odblokowanie: 'ludzie-3',
          ikona: 'assets/kronika/ikony/bractwo_kruka.png', obraz: '',
          opis: 'Tajna organizacja, która służy królowi Kazowi jako jego oczy, uszy i — gdy trzeba — ostrze. Kruki potrafią wtopić się w tłum, zniknąć w cieniu i uderzyć, zanim ktokolwiek zauważy, że tam byli.\n\nO Bractwie mówi się szeptem nawet na dworze Kazoranu. Jego członkowie nie noszą herbów, a ich imion nie zapisuje się w żadnych księgach. Gdy któryś zginie, król mówi tylko, że „stracił kolejnego Kruka”.\n\nJednym z nich jest Matrox, wysłany na szlak do Nerudii, by zbadać ataki wilkołaków. Trafił do klatki Vlada i zawdzięcza życie Redanowi.' },
        { id: 'dzieci_ziemi', nazwa: 'Dzieci Ziemi', podtytul: 'Sekta Matki Ziemi', odblokowanie: 'ludzie-5',
          ikona: 'assets/kronika/ikony/dzieci_ziemi.png', obraz: '',
          opis: 'Sekta, która narodziła się na przedmieściach Nerudii. Jej wyznawcy wierzą, że krasnoludy są dziećmi Matki Ziemi Aranshe i że nadszedł czas, by do niej wróciły.\n\nNa pierwszy rzut oka to tylko pobożni wędrowni prorocy. Ale tam, gdzie przeszli, znikały skrzynie z rudą i kryształami. Do sekty przystali górnicy-odstępcy z kilofami, kultyści, którzy nauczyli się ciskać rozgrzanymi magią kamieniami, a nawet ludzie z przedmieść.\n\nPrzewodził im Prorok, który potrafił przyzywać żywiołaki ziemi. Po jego śmierci sekta nie zniknęła — a skradzione kryształy wciąż czekają na ołtarz, który ma przemówić do Aranshe.',
          dodatki: [
            { odblokowanie: 'ludzie-6', tekst: '## Koniec sekty\n\nOstatni wyznawcy, ukryci głęboko pod górą, dokończyli ołtarz i wezwali Matkę Ziemię. Jeden z kapłanów, okryty bursztynową tarczą, podtrzymywał modlitwę, podczas gdy żywiołaki odpierały intruzów.\n\nAranshe odpowiedziała — ale nie tak, jak marzyli. Za zakłócanie porządku i rozchwianie równowagi świata ukarała ich śmiercią. Dzieci Ziemi zginęły z ręki tej, którą czciły.' }
          ] }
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
    // gdzie toczy się każda misja (nazwa punktu z listy niżej) — na mapie pojawia się znacznik "Tu jesteś"
    // przy misji, którą masz do zrobienia (albo przy ostatniej ukończonej). Nową misję dopisz tutaj.
    misje: {
      'prolog-1': 'Czerwona Przełęcz', 'prolog-2': 'Mroźne Turnie', 'prolog-3': 'Twierdza Balkara',
      'ludzie-1': 'Valdor', 'ludzie-2': 'Szlak do Nerudii', 'ludzie-3': 'Czarnobór', 'ludzie-4': 'Chata Broksa', 'ludzie-5': 'Kopalnie Nerudii', 'ludzie-6': 'Kopalnie Nerudii', 'ludzie-8': 'Nerudia', 'ludzie-9': 'Brenna'
    },
    nazwa: 'Kraina Trzech Koron',
    opis: 'Kraina Trzech Koron — ziemie Valdoru, Kazoranu i Nerudii, zaledwie skrawek Orthalis. Mapę kreślili kartografowie Kazoranu, a miejsca pojawiają się na niej w miarę, jak poznajesz świat.',
    punkty: [
      { nazwa: 'Brenna', typ: 'miejsce', x: 30.2, y: 17, odblokowanie: 'ludzie-9', wpis: 'brenna',
        opis: 'Rodzinna wieś Redana nad szarą północną zatoką. Okupanci zbudowali tu stocznię, w której spętane żywiołaki budowały flotę.' },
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
      { nazwa: 'Kopalnie Nerudii', typ: 'miejsce', x: 74, y: 14, odblokowanie: 'ludzie-5', wpis: 'kopalnie_nerudii',
        opis: 'Stare szyby na wschodnim zboczu gór Nerudii. Tu sekta Dzieci Ziemi gromadziła skradzione kryształy i przyzywała żywiołaki.' },
      { nazwa: 'Chata Broksa', typ: 'miejsce', x: 72.5, y: 61.5, odblokowanie: 'ludzie-4', wpis: 'chata_broksa',
        opis: 'Ukryta chata uczonego Broksa w głębi Czarnoboru. Nieopodal stoi kapliczka Wortesa, przy której w noc pełni można przywołać boga Natury.' },
      { nazwa: 'Czarnobór', typ: 'miejsce', x: 78, y: 54, odblokowanie: 'ludzie-3', wpis: 'czarnobor',
        opis: 'Przeklęta puszcza na wschodzie, ciągnąca się aż do morza. Gdzieś w jej głębi ukrywa się Pan X.' }
    ]
  }
};
