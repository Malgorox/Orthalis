// ============================================================
//  MISJA: Kampania Ludzi — Rozdział 12: Kraina Arkaniczna (finał Kampanii Ludzi)
//  (budowa taka sama jak w prolog-1.js — tam są opisy wszystkich pól; etapy opisane w ludzie-7.js)
//  Nowe w tej misji:
//   • wszyscyTowarzysze: true — dwaj pozostali bohaterowie idą jako towarzysze (25% obrażeń, nie mają zdrowia).
//     Nadina jako towarzyszka walczy jak sojuszniczka (jak w Rozdziale 10).
//   • boss Korag Nasycony (dane/bossowie.js, korag_moc): 5 faz = 5 żywiołów, półki z arkanów (wyglad 'arkana')
//   • linia dialogu { rozplyw: ['mag'] } — postać rozpływa się w fioletowym dymie
//   • postać mag w scenie z klatką 'laduje' rysuje promień mocy do Koraga Nasyconego (korag_moc)
// ============================================================

MISJA('ludzie-12', {
  nazwa: 'Kraina Arkaniczna',
  ilustracja: 'assets/misje/ludzie-12.jpg',
  opis: 'Portal Koraga wyrzucił bohaterów w miejscu, którego nie ma na żadnej mapie Orthalis. Niebo jest fioletowe, a skały wiszą w powietrzu.\n' +
        'Korag nie jest tu sam. Ktoś w kapturze czekał na niego po drugiej stronie zasłony.\n' +
        'Redan, Matrox i Nadina idą razem. To ostatnia walka Kampanii Ludzi.',
  cele: ['Dowiedz się, kto czekał na Koraga', 'Pokonaj Koraga Nasyconego mocą pięciu żywiołów', 'Wróć do Valdoru'],

  bohater: 'redan',
  grywalni: ['redan', 'matrox', 'nadina'],
  towarzysze: ['redan', 'matrox', 'nadina'],
  wszyscyTowarzysze: true,
  poziom: 18,
  mnoznikPD: 2.0,
  muzyka: 'assets/muzyka/Ludzie_12.mp3',
  muzykaBoss: '',

  etapy: [
    {
      nazwaEtapu: 'Kraina Arkaniczna', podtytulEtapu: 'Finał Kampanii Ludzi', bohaterBossa: null,
      muzyka: 'assets/muzyka/Ludzie_12.mp3', muzykaBoss: '', muzykaKoniec: 'assets/muzyka/Ludzie_12_2.mp3',
      tlo: { obraz: 'assets/tla/kraina-arkaniczna.jpg', kolorDrogi: '#3a2f48', kolorTrawy: '#2a2236' },
      start: 320,
      scenaStart: {
        sceny: [
          { tlo: 'assets/tla/kraina-arkaniczna.jpg', bezBohatera: true,
            postacie: [{ postac: 'redan_klatki', x: -20, patrzy: 1 }, { postac: 'matrox', x: -110, patrzy: 1 }, { postac: 'nadina', x: -200, patrzy: 1, anim: 'stoi' },
                       { postac: 'korag_moc', x: 250, patrzy: 1, anim: 'stoi' }, { postac: 'mag', x: 470, patrzy: -1, anim: 'stoi' },
                       { postac: 'moc_fx', x: 430, patrzy: 1, anim: 'znak', skala: 0.32, ukryty: true, bezCienia: true }],
            dialog: [
              ['Matrox', 'Gdzie my jesteśmy? Niebo jest fioletowe, a skały wiszą w powietrzu.'],
              ['Nadina', 'Kraina Arkaniczna. Znałam ją tylko z opowieści. Tu arkana płyną jak rzeka.', { anim: { nadina: 'wyczuwa' } }],
              ['Redan', 'Tam! Korag. I ktoś jeszcze, w kapturze.', { anim: { nadina: 'stoi' } }],
              ['Korag', 'Mistrzu! Przyprowadziłem ich, tak jak chciałeś.', { anim: { korag_moc: 'stoi' } }],
              ['Zakapturzony mag', 'Przyprowadziłeś? Uciekłeś, Koragu. Przegrałeś z rycerzem, złodziejem i dziewczyną od wody.', { anim: { mag: 'mowi' } }],
              ['Korag', 'Daj mi jeszcze jedną szansę! Daj mi moc, a rozdepczę ich!'],
              ['Zakapturzony mag', 'Dobrze. Weź wszystko. Ziemię, wodę, ogień, wiatr i arkana. Zobaczymy, ile wytrzyma twoje ciało.', { anim: { mag: 'laduje', korag_moc: 'kula' }, blysk: '200,140,255', wstrzas: 12 }],
              ['Korag', 'Tak... TAK! Czuję każdy żywioł naraz!', { anim: { korag_moc: 'wiatr' }, wstrzas: 8 }],
              ['Nadina', 'Przestań! Ta moc go rozerwie! Żywiołów nie wlewa się w człowieka jak wina do dzbana!', { anim: { nadina: 'mowi' } }],
              ['Zakapturzony mag', 'Krasnoludka z Nerudii. Ciekawe. Jeszcze się spotkamy, mała. Gdy będziesz gotowa.', { anim: { mag: 'mowi', korag_moc: 'stoi', nadina: 'stoi' } }],
              ['Zakapturzony mag', 'Do tego czasu... bawcie się dobrze.', { anim: { mag: 'znika' } }],
              ['Matrox', 'Zniknął! Zostawił tylko jakiś znak na ziemi.', { rozplyw: ['mag'], anim: { moc_fx: 'znak' }, blysk: '190,130,255' }],
              ['Korag', 'Nieważne, kim on jest! Teraz liczę się ja! Pięć żywiołów przeciw trzem głupcom!', { anim: { korag_moc: 'ogien' }, obroc: ['korag_moc'], wstrzas: 10 }],
              ['Redan', 'Razem, tak jak w zamku. Tylko tym razem do samego końca.']
            ] }
        ]
      },
      fazy: [],
      wedrowcy: [],
      boss: { id: 'korag_moc', x: 640,
              platformy: [{ x: -300, wysokosc: 115, szerokosc: 150, wyglad: 'arkana' }, { x: 0, wysokosc: 125, szerokosc: 150, wyglad: 'arkana' }, { x: 300, wysokosc: 115, szerokosc: 150, wyglad: 'arkana' }],
              dialogStart: [['Nadina', 'Te półki z arkanów utrzymają nas. Gdy zbierze moc wszystkich żywiołów, skaczcie na nie!'],
                            ['Korag', 'Ziemia pierwsza! Zmiażdżę was!']],
              dialogFazy: {
                2: [['Korag', 'Woda! Utopię was jak szczury!'], ['@tow', 'Przypływ! Na półki!']],
                3: [['Korag', 'Ogień! Spłoniecie!']],
                4: [['Korag', 'Wiatr! Nie dosięgniecie mnie!'], ['@tow', 'Kiedy opadnie, bijcie go ze wszystkich sił!']],
                5: [['Korag', 'Arkana! Wszystko naraz! Mistrzu, patrz na mnie!'], ['@gracz', 'On pęka od środka. Jeszcze trochę!']]
              } },
      scenaKoniec: {
        dialog: [
          ['Korag', 'Za dużo... Mistrz mówił, że wytrzymam...'],
          ['Nadina', 'Żywioły z niego uchodzą. Wracają tam, skąd je wziął.'],
          ['Redan', 'Koragu, w imieniu króla Maela jesteś pojmany. Odpowiesz przed sądem Valdoru.'],
          ['Korag', 'Sąd... On i tak po was przyjdzie. Po was wszystkich.'],
          ['Matrox', 'Wszyscy tak mówią, kiedy klęczą. Zwiążcie go, zanim znów zacznie świecić.']
        ],
        sceny: [
          { tlo: 'assets/tla/kraina-arkaniczna.jpg', bezBohatera: true, portal: { x: 420, kolor: 'arkana', otwarty: true },
            postacie: [{ postac: 'nadina', x: 60, patrzy: 1, anim: 'stoi' }, { postac: 'redan_klatki', x: -60, patrzy: 1 }, { postac: 'matrox', x: -160, patrzy: 1 },
                       { postac: 'moc_fx', x: 210, patrzy: 1, anim: 'znak', skala: 0.32, bezCienia: true }],
            dialog: [
              ['Nadina', 'Ten znak... Oko w pięcioramiennej gwieździe, a wokół krąg run. Widziałam go w starych księgach w Nerudii.', { anim: { nadina: 'wyczuwa' } }],
              ['Redan', 'Co oznacza?'],
              ['Nadina', 'To pieczęć Rady Najwyższych Magów Orthalis. Najpotężniejszych czarodziejów, jacy żyją.', { anim: { nadina: 'mowi' } }],
              ['Matrox', 'Czyli ten w kapturze nie był zwykłym magiem z bagien. Świetnie. Po prostu świetnie.'],
              ['Nadina', 'Rada ma pilnować równowagi arkanów, a nie jej łamać. Ktoś z nich zdradził... albo Rada nie jest tym, czym się wydaje.', { anim: { nadina: 'stoi' } }],
              ['Redan', 'Najpierw dom. Królowie muszą to usłyszeć.'],
              ['Nadina', 'Portal jeszcze się trzyma. Wracajmy do Valdoru.']
            ] },
          { tlo: 'assets/tla/valdor-swieto.jpg', bezBohatera: true,
            postacie: [{ postac: 'redan_klatki', x: -120, patrzy: 1 }, { postac: 'matrox', x: -220, patrzy: 1 }, { postac: 'nadina', x: -320, patrzy: 1, anim: 'stoi' },
                       { postac: 'mael', x: 130, patrzy: -1 }, { postac: 'kaz', x: 230, patrzy: -1 }, { postac: 'thorvald', x: 330, patrzy: -1, anim: 'stoi' }],
            dialog: [
              ['Mael', 'Ludu Valdoru! Korag siedzi w lochu, a na wieżach znów wiszą nasze sztandary!'],
              ['Kaz', 'Kazoran pamięta, kto zapłacił za to krwią. I kto stał w pierwszym szeregu.'],
              ['Thorvald', 'Pijmy! Za trzy korony i za trójkę, która przeszła przez portal i wróciła!', { anim: { thorvald: 'toast' } }],
              ['Mael', 'Redanie z Brenny. Przyszedłeś do mnie jako rekrut bez tytułu i majątku. Klęknij.', { anim: { thorvald: 'stoi', redan_klatki: 'przysiad' } }],
              ['Mael', 'Wstań, sir Redanie, rycerzu Valdoru i kapitanie mojej straży. Lorat byłby z ciebie dumny.', { anim: { redan_klatki: 'stoi' }, blysk: '255,230,160' }],
              ['Redan', 'Będę służył tak, jak on mnie nauczył, mój królu.'],
              ['Kaz', 'Matroksie. Bractwo nie daje medali, bo nikt nie powinien wiedzieć, co robimy.'],
              ['Kaz', 'Więc dostaniesz coś lepszego: czyste imię w każdym rejestrze królestwa i własny oddział Cieni. Prowadź go.'],
              ['Matrox', 'Własny oddział? Będziesz tego żałował, królu. Ale dziękuję.'],
              ['Thorvald', 'Nadino z Nerudii. Uwolniłaś dzieci Naquila. Nerudia ma wobec ciebie dług, którego nie spłaci złotem.'],
              ['Thorvald', 'Dlatego dam ci najtrudniejsze zadanie. Znak, który przyniosłaś, prowadzi do miasta magów. Pojedziesz tam jako posłanka Nerudii.', { anim: { thorvald: 'rozkaz' } }],
              ['Nadina', 'Do miasta magów? A gdzie ono jest?', { anim: { nadina: 'mowi' } }],
              ['Thorvald', 'Powiem ci, gdy przyjdzie czas. Dziś odpocznij i świętuj. Zasłużyłaś.', { anim: { thorvald: 'toast', nadina: 'stoi' } }]
            ] },
          { tlo: 'assets/tla/valdor-most.jpg', bezBohatera: true,
            postacie: [{ postac: 'redan_klatki', x: -40, patrzy: 1 }, { postac: 'matrox', x: 90, patrzy: -1 }],
            dialog: [
              ['Matrox', 'Więc teraz jesteś sir Redanem. Mam mówić do ciebie „panie”?'],
              ['Redan', 'Tylko w święta. A ty? Bractwo ma nowego dowódcę.'],
              ['Matrox', 'Dowódcę bez imienia. W Bractwie wszyscy jesteśmy tylko cieniami.'],
              ['Matrox', 'Ale tobie powiem. Tylko tobie. Nikt w Valdorze tego nie wie.'],
              ['Matrox', 'Mam na imię Jeremiasz. Matrox to płaszcz, który dostałem, gdy wstąpiłem do Bractwa.'],
              ['Redan', 'Jeremiasz... Twój sekret jest u mnie bezpieczny. Przysięgam na miecz ojca.'],
              ['Matrox', 'Wiem. Dlatego ci powiedziałem. Do zobaczenia, rycerzu.'],
              ['Redan', 'Do zobaczenia... Jeremiaszu.']
            ] }
        ]
      }
    }
  ]
});
