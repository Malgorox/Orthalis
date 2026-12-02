// ============================================================
//  ORTHALIS — BESTIARIUSZ (księga przeciwników)
//  id = nazwa wroga z dane/wrogowie.js albo bossa z dane/bossowie.js.
//  Wpis wroga odblokowuje się po przejściu fazy, w której wróg wystąpił.
//  Wpis bossa odblokowuje się po jego pokonaniu.
//  obraz: obrazek w kafelku (puste = gra narysuje postać sama)
//  obrazDuzy: większy obrazek w opisie (puste = taki sam jak obraz)
//  Kolejność wpisów tutaj = kolejność w księdze.
// ============================================================

const BESTIARIUSZ = [
  { id: 'bandit', nazwa: 'Bandyta', ranga: 'Rabuś z Czerwonej Przełęczy',
    obraz: 'assets/bestiariusz/bandyta.png',
    opis: 'Kiedyś był zwykłym mieszkańcem jednej z niewielkich ludzkich wiosek. Pracował przy koniach i pomagał przewozić towary między osadami. Wszystko zmieniło się po wojnie, która spustoszyła okoliczne ziemie. Gospodarstwo jego rodziny zostało zniszczone, pracy zabrakło, a dawni żołnierze zaczęli rabować tych, których wcześniej mieli chronić.' },

  { id: 'nozownik', nazwa: 'Nożownik', ranga: 'Bandyta', obraz: '',
    opis: 'Opis wkrótce.' },

  { id: 'zbir', nazwa: 'Zbir', ranga: 'Bandyta', obraz: '',
    opis: 'Opis wkrótce.' },

  { id: 'wolf', nazwa: 'Wilk górski', ranga: 'Bestia', obraz: 'assets/bestiariusz/wilk-portret.png', obrazDuzy: 'assets/bestiariusz/wilk.png',
    opis: 'Opis wkrótce.' },

  { id: 'garros', nazwa: 'Garros', ranga: 'Pan Czerwonej Przełęczy · Przywódca bandytów', boss: true,
    obraz: 'assets/bestiariusz/garros-portret.jpg', obrazDuzy: 'assets/bestiariusz/garros.png',
    bron: 'Stary, potężny tasak zwany Długiem Krwi',
    wyglad: 'Czerwona peleryna, futrzany pancerz, czaszka na ramieniu i blizny zdobyte podczas walk.',
    opis: 'Podobno kiedyś służył w ludzkiej armii, ale po zdradzie swojego dowódcy zniknął w górach. Z czasem zebrał wokół siebie wyrzutków, dezerterów i złodziei. Teraz napada na karawany, a łupy dzieli według własnego kodeksu. Kto go zdradzi, zostaje wygnany — jeśli ma szczęście.' }
];
