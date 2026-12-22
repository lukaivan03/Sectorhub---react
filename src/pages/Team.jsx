import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { TEAMS, RN, f1, medal } from '../data.js';

const Stat = ({ a, b }) => (
  <div><small>{a}</small><b>{b}</b></div>
);

const T2_ROUNDS = [
  ['ვინ ვარ მე?', 10],
  ['VAR-ის ჯიხური', 10],
  ['სატიტულო გზა', 10],
  ['ჰეთ-თრიკი', 30],
];

const T2_TEAMS = [
  { k: 1, n: 'კატენაჩო', r: [8, 9, 3, 20], total: 40, s: 41, bonus: 1 },
  { k: 2, n: 'AFC Richmond', r: [7, 7, 7, 19], total: 40, s: 40, bonus: 0 },
  { k: 3, n: 'გარი ჰარისი', r: [8, 8, 5, 18], total: 39, s: 39, bonus: 0 },
  { k: 4, n: 'პირველი მერცხალი', r: [6, 6, 5, 13], total: 30, s: 30, bonus: 0 },
  { k: 5, n: 'უქიმერიონი', r: [1, 5, 5, 8], total: 19, s: 19, bonus: 0 },
  { k: 6, n: 'Los Santos', r: [4, 4, 4, 5], total: 17, s: 17, bonus: 0 },
  { k: 7, n: 'Topscorers', r: [4, 4, 5, 2], total: 15, s: 15, bonus: 0 },
];

const ROSTERS = {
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

const norm = (s = '') => s.toLowerCase().trim();

export default function Team() {
  const { k } = useParams();
  const decoded = decodeURIComponent(k || '');

  const isT2Param = decoded.startsWith('t2-');
  const t2Key = isT2Param ? decoded.replace(/^t2-/, '') : '';

  const t2Match = T2_TEAMS.find(
    (x) => String(x.k) === t2Key || norm(x.n) === norm(decoded)
  );
  const t1Match = TEAMS.find(
    (x) => (!isT2Param && String(x.k) === decoded) || norm(x.n) === norm(decoded)
  );

  const activeTournament = t2Match && (isT2Param || !t1Match) ? 't2' : 't1';
  const t = activeTournament === 't2' ? t2Match : t1Match;

  const [selectedName, setSelectedName] = useState('');

  if (!t) return <Navigate to="/tournament" replace />;

  const rounds = activeTournament === 't2' ? T2_ROUNDS : RN;
  const maxScore = activeTournament === 't2' ? 60 : 45;
  const dateLabel =
    activeTournament === 't2' ? '21 დეკემბერი 2026 — Pub 44' : '30 ნოემბერი 2026 — Pub 44';
  const backLabel = activeTournament === 't2' ? '← ტურნირი II' : '← ტურნირი I';

  const roster = ROSTERS[t.n] || { captain: '', vice: '', members: [] };

  const history = [];
  const h1 = TEAMS.find((x) => norm(x.n) === norm(t.n));
  const h2 = T2_TEAMS.find((x) => norm(x.n) === norm(t.n));
  if (h1) history.push({ id: 't1', label: 'ტურნირი I', date: '30 ნოემბერი 2026', rank: h1.k, score: h1.s, max: 45 });
  if (h2) history.push({ id: 't2', label: 'ტურნირი II', date: '21 დეკემბერი 2026', rank: h2.k, score: h2.s, max: 60 });

  const wins = history.filter((h) => h.rank === 1).length;
  const podiums = history.filter((h) => h.rank <= 3).length;
  const totalPoints = history.reduce((sum, h) => sum + h.score, 0);

  const bestIdx = t.r.reduce((best, val, idx) => (val > t.r[best] ? idx : best), 0);
  const bestRoundName = rounds[bestIdx] ? rounds[bestIdx][0] : '—';

  const players = [
    roster.captain && { name: roster.captain, role: 'კაპიტანი', badge: 'C' },
    roster.vice && { name: roster.vice, role: 'ვიცე-კაპიტანი', badge: 'VC' },
    ...roster.members.map((name) => ({ name, role: 'მოთამაშე', badge: '' })),
  ].filter(Boolean);

  const activePlayer = players.find((p) => p.name === selectedName) || players[0] || null;

  return (
    <section className="pg on">
      <Link to="/tournament" style={{ color: 'var(--mut)', display: 'inline-flex', minHeight: 44, alignItems: 'center' }}>
        {backLabel}
      </Link>

      <div className="rk">
        <span className={`sq ${medal(t.k)}`}>#{t.k}</span>
        <h1>{t.n}</h1>
      </div>

      <div className="stat s3">
        <Stat a="ჯამი" b={`${t.s}/${maxScore}`} />
        <Stat a="საშ. რაუნდში" b={f1(t.s / 4)} />
        <Stat a="ეფექტურობა" b={`${((t.s / maxScore) * 100).toFixed(1)}%`} />
      </div>

      <div className="card">
        <div className="rr" style={{ marginBottom: 16 }}>
          <b style={{ fontSize: 17 }}>{dateLabel}</b>
          <span>
            #{t.k} · {t.s}/{maxScore}
            {t.bonus ? ` (+${t.bonus})` : ''}
          </span>
        </div>
        {rounds.map((r, i) => (
          <div key={r[0]}>
            <div className="rr"><span>{r[0]}</span><b>{t.r[i]}/{r[1]}</b></div>
            <div className="bar"><i style={{ width: `${Math.min((t.r[i] / r[1]) * 100, 100)}%` }} /></div>
          </div>
        ))}
      </div>

      <div className="g2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2 style={{ fontSize: 20 }}>ისტორია და მიღწევები</h2>
          <div className="stat" style={{ gridTemplateColumns: '1fr 1fr', margin: '0 0 12px' }}>
            <div><small>ტიტული</small><b>{wins}</b></div>
            <div><small>Top 3</small><b>{podiums}</b></div>
          </div>
          {history.map((h) => (
            <div className="tr" key={h.id} style={{ marginTop: 8 }}>
              <span className={`sq ${medal(h.rank)}`}>#{h.rank}</span>
              <span className="n">
                <b>{h.label}</b>
                <small>{h.date}</small>
              </span>
              <span className="s">
                <b>{h.score}/{h.max}</b>
              </span>
            </div>
          ))}
        </div>

        <div className="card">
          <h2 style={{ fontSize: 20 }}>შემადგენლობა</h2>
          {players.length > 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 8, marginBottom: 14 }}>
                {players.map((p) => (
                  <button
                    type="button"
                    key={p.name}
                    className={`btn ${activePlayer?.name === p.name ? '' : 'o'}`}
                    style={{ justifyContent: 'space-between', padding: '0 12px' }}
                    onClick={() => setSelectedName(p.name)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                    {p.badge && <small style={{ fontSize: 11, opacity: 0.85 }}>{p.badge}</small>}
                  </button>
                ))}
              </div>

              {activePlayer && (
                <div className="card">
                  <div className="rr" style={{ marginBottom: 10 }}>
                    <b style={{ fontSize: 16 }}>{activePlayer.name}</b>
                    <span>{activePlayer.role}</span>
                  </div>
                  <div className="stat" style={{ gridTemplateColumns: '1fr 1fr', margin: 0 }}>
                    <div><small>ტურნირი</small><b>{history.length}</b></div>
                    <div><small>Top 3 / ტიტული</small><b>{podiums} / {wins}</b></div>
                    <div><small>გუნდური ქულა</small><b>{totalPoints}</b></div>
                    <div><small>საუკეთესო</small><b>{bestRoundName}</b></div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <p style={{ color: 'var(--mut)' }}>შემადგენლობა ჯერ არ დამატებულა.</p>
          )}
        </div>
      </div>
    </section>
  );
}
