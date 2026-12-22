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

export const f1 = (x) => x.toFixed(2);
export const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
export const medal = (k) => (k < 4 ? ['', 'g1', 'g2c', 'g3'][k] : '');

export const slugifyTeam = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9ა-ჰ]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const TEAM_ROSTERS = {
  კატენაჩო: {
    captain: 'ლაშა გოდუაძე',
    vice: 'გაბრიელ ბერაძე',
    members: ['ილო ბაბუხადია', 'გივი კალანდაძე', 'ვალერი მინდელი', 'სოსო გაგნიძე'],
  },
  'AFC Richmond': {
    captain: 'დავით ცააძე',
    vice: 'გიორგი გრძელიძე',
    members: ['შოთა გლურჯიძე', 'ირაკლი ბედელაძე', 'ირაკლი ხასაია'],
  },
  'გარი ჰარისი': {
    captain: 'საბა გელაშვილი',
    vice: 'ბაკურ ხუბულავა',
    members: ['ბასა პაიჭაძე', 'ირაკლი მოდებაძე', 'ილია შარმანაშვილი'],
  },
  'პირველი მერცხალი': {
    captain: 'ლაშა გოგუა',
    vice: 'თორნიკე ფურცელაძე',
    members: ['ნიკა მეგრელაძე', 'გიორგი პეტაშვილი', 'თათია ქურციკიძე', 'დავით ლაბაძე'],
  },
  უქიმერიონი: {
    captain: 'გიორგი რატიშვილი',
    vice: 'ნიკოლოზ ბარნოვი',
    members: ['გიორგი იასეშვილი', 'გიორგი ბრეგვაძე', 'გიორგი ბარამიძე', 'გიორგი ბურდული'],
  },
  'Los Santos': {
    captain: 'გიორგი ლანდია',
    vice: 'ნიკოლოზ მიქავა',
    members: ['კახა თხილიშვილი', 'დავით კიკნაძე'],
  },
  Topscorers: {
    captain: 'გიორგი მომცელიძე',
    vice: 'აჩიკო ასაბაშვილი',
    members: ['დავით ცაცკრიალაშვილი', 'ტატო სიხარულიძე'],
  },
};

export const TOURNAMENT_2_RN = [
  ['ვინ ვარ მე?', 10],
  ['VAR-ის ჯიხური', 10],
  ['სატიტულო გზა', 10],
  ['ჰეთ-თრიკი', 30],
];

const TOURNAMENT_2_RAW = [
  { rank: 1, name: 'კატენაჩო', r: [8, 9, 3, 20], total: 40, final: 41, bonus: 1 },
  { rank: 2, name: 'AFC Richmond', r: [7, 7, 7, 19], total: 40, final: 40, bonus: 0 },
  { rank: 3, name: 'გარი ჰარისი', r: [8, 8, 5, 18], total: 39, final: 39, bonus: 0 },
  { rank: 4, name: 'პირველი მერცხალი', r: [6, 6, 5, 13], total: 30, final: 30, bonus: 0 },
  { rank: 5, name: 'უქიმერიონი', r: [1, 5, 5, 8], total: 19, final: 19, bonus: 0 },
  { rank: 6, name: 'Los Santos', r: [4, 4, 4, 5], total: 17, final: 17, bonus: 0 },
  { rank: 7, name: 'Topscorers', r: [4, 4, 5, 2], total: 15, final: 15, bonus: 0 },
];

export const TOURNAMENT_2_TEAMS = TOURNAMENT_2_RAW.map((t) => ({
  k: t.rank,
  slug: slugifyTeam(t.name),
  n: t.name,
  r: t.r,
  total: t.total,
  bonus: t.bonus,
  s: t.final,
  roster: TEAM_ROSTERS[t.name] || { captain: '', vice: '', members: [] },
}));

export const TOURNAMENTS = [
  {
    id: 't1',
    title: 'I ტურნირი',
    date: 'ნოემბერი 2026',
    rounds: RN,
    teams: TEAMS.map((t) => ({
      ...t,
      slug: slugifyTeam(t.n),
      roster: TEAM_ROSTERS[t.n] || { captain: '', vice: '', members: [] },
    })),
  },
  {
    id: 't2',
    title: 'II ტურნირი',
    date: '30.11.2026',
    rounds: TOURNAMENT_2_RN,
    teams: TOURNAMENT_2_TEAMS,
  },
];

export function getTeamProfile(teamName) {
  const roster = TEAM_ROSTERS[teamName] || { captain: '', vice: '', members: [] };
  const appearances = [];

  for (const tour of TOURNAMENTS) {
    const found = tour.teams.find((t) => t.n === teamName);
    if (found) {
      appearances.push({
        tournamentId: tour.id,
        tournamentTitle: tour.title,
        date: tour.date,
        rank: found.k,
        score: found.s,
        rounds: tour.rounds.map(([label], idx) => ({ label, score: found.r[idx] ?? 0 })),
      });
    }
  }

  const wins = appearances.filter((a) => a.rank === 1).length;
  const podiums = appearances.filter((a) => a.rank <= 3).length;
  const totalPoints = appearances.reduce((acc, a) => acc + a.score, 0);

  const players = [
    roster.captain && { name: roster.captain, role: 'კაპიტანი' },
    roster.vice && { name: roster.vice, role: 'ვიცე-კაპიტანი' },
    ...roster.members.map((name) => ({ name, role: 'მოთამაშე' })),
  ]
    .filter(Boolean)
    .map((p, idx) => ({
      id: `${slugifyTeam(teamName)}-p${idx}`,
      ...p,
      teamName,
      tournamentsPlayed: appearances.length,
      wins,
      podiums,
      totalTeamPoints: totalPoints,
      history: appearances,
    }));

  return {
    name: teamName,
    slug: slugifyTeam(teamName),
    roster,
    players,
    appearances,
    stats: {
      tournamentsPlayed: appearances.length,
      wins,
      podiums,
      totalPoints,
    },
  };
}
