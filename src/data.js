export const RN = [
  ['ვინ ვარ მე?', 10],
  ['VAR', 10],
  ['ჰეთ-თრიკი', 15],
  ['საფინალო სასტვენი', 10],
];

const RAW = [
  ['კატენაჩო', 10, 4, 9, 6],
  ['გარი ჰარისი', 8, 4, 9, 7],
  ['AFC Richmond', 8, 5, 6, 8],
  ['კაიზერსლაუტერნი', 5, 4, 5, 7],
  ['Grape Village Warriors', 7, 3, 6, 2],
  ['Fc Lone', 3, 5, 4, 5],
  ['ლოს სანტოსი', 6, 3, 1, 6],
  ['Class of ’27', 4, 5, 3, 3],
  ['Topscorers', 1, 3, 6, 2],
];

export const TEAMS = RAW.map((t, i) => {
  const r = t.slice(1);
  return { k: i + 1, n: t[0], r, s: r.reduce((a, b) => a + b, 0) };
});

export const T2_TEAMS = [
  { k: 1, n: 'კატენაჩო', s: 41, max: 60 },
  { k: 2, n: 'AFC Richmond', s: 40, max: 60 },
  { k: 3, n: 'გარი ჰარისი', s: 39, max: 60 },
  { k: 4, n: 'პირველი მერცხალი', s: 30, max: 60 },
  { k: 5, n: 'უქიმერიონი', s: 19, max: 60 },
  { k: 6, n: 'Los Santos', s: 17, max: 60 },
  { k: 7, n: 'Topscorers', s: 15, max: 60 },
];

export const f1 = (x) => x.toFixed(2);
export const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
export const medal = (k) => (k < 4 ? ['', 'g1', 'g2c', 'g3'][k] : '');
