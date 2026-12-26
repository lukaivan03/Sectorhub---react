import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EVENT_TIME, LINKS } from '../config.js';

function PinIcon() {
  return (
    <svg className="pi" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-6-5.35-6-11a6 6 0 1 1 12 0c0 5.65-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function FormatIcon() {
  return (
    <svg className="pi" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}

const T2_TEAMS = [
  { k: 1, n: 'კატენაჩო', s: 41, avg: '10.25', pct: '68.3%', r1: 8, r2: 9, r3: 3, r4: 20 },
  { k: 2, n: 'AFC Richmond', s: 40, avg: '10.00', pct: '66.7%', r1: 7, r2: 7, r3: 7, r4: 19 },
  { k: 3, n: 'გარი ჰარისი', s: 39, avg: '9.75', pct: '65.0%', r1: 8, r2: 8, r3: 5, r4: 18 },
  { k: 4, n: 'პირველი მერცხალი', s: 30, avg: '7.50', pct: '50.0%', r1: 6, r2: 6, r3: 5, r4: 13 },
  { k: 5, n: 'უქიმერიონი', s: 19, avg: '4.75', pct: '31.7%', r1: 1, r2: 5, r3: 5, r4: 8 },
  { k: 6, n: 'Los Santos', s: 17, avg: '4.25', pct: '28.3%', r1: 4, r2: 4, r3: 4, r4: 5 },
  { k: 7, n: 'Topscorers', s: 15, avg: '3.75', pct: '25.0%', r1: 4, r2: 4, r3: 5, r4: 2 },
];

const T1_TEAMS = [
  { k: 1, n: 'კატენაჩო', r: [10, 4, 9, 6], s: 29, p: 72.5 },
  { k: 2, n: 'გარი ჰარისი', r: [8, 4, 9, 7], s: 28, p: 70.0 },
  { k: 3, n: 'AFC Richmond', r: [8, 5, 6, 8], s: 27, p: 67.5 },
  { k: 4, n: 'კაიზერსლაუტერნი', r: [5, 4, 5, 7], s: 21, p: 52.5 },
  { k: 5, n: 'Grape Village Warriors', r: [7, 3, 6, 2], s: 18, p: 45.0 },
  { k: 6, n: 'Fc Lone', r: [3, 5, 4, 5], s: 17, p: 42.5 },
  { k: 7, n: 'ლოს სანტოსი', r: [6, 3, 1, 6], s: 16, p: 40.0 },
  { k: 8, n: "Class of '27", r: [4, 5, 3, 3], s: 15, p: 37.5 },
  { k: 9, n: 'Topscorers', r: [1, 3, 6, 2], s: 12, p: 30.0 },
];

const T2_ROUNDS_BEFORE_BREAK = [
  ['1', 'ვინ ვარ მე?', '10 კითხვა | გამოიცანი სპორტსმენი | 1 წუთი | 1 ქულა'],
  ['2', 'VAR-ის ჯიხური', '10 კითხვა | ფოტო რაუნდი | 1 წუთი | 1 ქულა'],
];

const T2_ROUNDS_AFTER_BREAK = [
  ['3', 'სატიტულო გზა', '10 კითხვა | ზოგადი კითხვა სპორტზე | 1 წუთი | 1 ქულა'],
  [
    '4',
    'ჰეთ თრიკი',
    '10 კითხვა | მინიშნების რაუნდი (რთული, საშუალო, მარტივი სირთულის) | 15 წამი | 3/2/1 ქულა',
  ],
];

const T1_ROUNDS_BEFORE_BREAK = [
  ['1', 'ვინ ვარ მე?', '10 კითხვა | გამოიცანი სპორტსმენი | 1 წუთი | 1 ქულა'],
  ['2', 'VAR-ის ჯიხური', '10 კითხვა | ფოტო რაუნდი | 1 წუთი | 1 ქულა'],
];

const T1_ROUNDS_AFTER_BREAK = [
  [
    '3',
    'ჰეთ-თრიკი',
    '5 კითხვა | მინიშნების რაუნდი (გაიხსნება 3 კითხვა თანმიმდევრულად: რთული, საშუალო, მარტივი სირთულის) | 15 წამი | 3/2/1 ქულა',
  ],
  ['4', 'საფინალო სასტვენი', '10 კითხვა | ზოგადი კითხვები სპორტზე | 1 წუთი | 1 ქულა'],
];

function TournamentIIResults() {
  const [formatOpen, setFormatOpen] = useState(false);

  return (
    <>
      <h1 className="tour-page-title" style={{ marginBottom: 10 }}>
        ტურნირი II — შედეგები
      </h1>
      <div className="meta" style={{ marginBottom: 16 }}>
        <a className="pin" target="_blank" rel="noopener noreferrer" href={LINKS.map}>
          <PinIcon />
          21 დეკემბერი · 2026 · {EVENT_TIME} · PUB 44
        </a>
      </div>

      <details
        className="card"
        open={formatOpen}
        onToggle={(e) => setFormatOpen(e.currentTarget.open)}
        style={{ padding: 0, marginBottom: 16 }}
      >
        <summary style={{ minHeight: 58, padding: '12px 18px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <FormatIcon />
            <span>ფორმატი</span>
          </span>
          <span className="cv" aria-hidden="true">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
          </span>
        </summary>
        <div className="in" style={{ paddingTop: 4 }}>
          {T2_ROUNDS_BEFORE_BREAK.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="br">შესვენება</div>
          {T2_ROUNDS_AFTER_BREAK.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="mx">ქულების მაქსიმალური რაოდენობა - 60</div>
        </div>
      </details>

      <div className="card">
        <h2>საბოლოო ცხრილი</h2>
        {T2_TEAMS.map((t) => (
          <Link className="tr" key={t.k} to={`/team/t2-${t.k}`}>
            <div className={`sq ${t.k === 1 ? 'g1' : t.k === 2 ? 'g2c' : t.k === 3 ? 'g3' : ''}`}>
              {t.k}
            </div>
            <div className="n">
              <b>{t.n}</b>
              <small>
                ვინ ვარ მე?: {t.r1} · VAR-ის ჯიხური: {t.r2} · სატიტულო გზა: {t.r3} · ჰეთ თრიკი: {t.r4}
              </small>
            </div>
            <div className="s">
              <b>{t.s}/60</b>
              <small>საშ. {t.avg} · {t.pct}</small>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function TournamentIResults() {
  const [formatOpen, setFormatOpen] = useState(false);

  return (
    <>
      <h1 className="tour-page-title" style={{ marginBottom: 10 }}>
        ტურნირი I — შედეგები
      </h1>
      <div className="meta" style={{ marginBottom: 16 }}>
        <a className="pin" target="_blank" rel="noopener noreferrer" href={LINKS.map}>
          <PinIcon />
          30 ნოემბერი · 2026 · 20:30 · PUB 44
        </a>
      </div>

      <details
        className="card"
        open={formatOpen}
        onToggle={(e) => setFormatOpen(e.currentTarget.open)}
        style={{ padding: 0, marginBottom: 16 }}
      >
        <summary style={{ minHeight: 58, padding: '12px 18px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <FormatIcon />
            <span>ფორმატი</span>
          </span>
          <span className="cv" aria-hidden="true">
            <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
          </span>
        </summary>
        <div className="in" style={{ paddingTop: 4 }}>
          {T1_ROUNDS_BEFORE_BREAK.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="br">შესვენება</div>
          {T1_ROUNDS_AFTER_BREAK.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="mx">ქულების მაქსიმალური რაოდენობა - 45</div>
        </div>
      </details>

      <div className="card">
        <h2>საბოლოო ცხრილი</h2>
        {T1_TEAMS.map((t) => (
          <Link className="tr" key={t.k} to={`/team/${t.k}`}>
            <div className={`sq ${t.k === 1 ? 'g1' : t.k === 2 ? 'g2c' : t.k === 3 ? 'g3' : ''}`}>
              {t.k}
            </div>
            <div className="n">
              <b>{t.n}</b>
              <small>{t.r.map((x, i) => `R${i + 1}: ${x}`).join(' · ')}</small>
            </div>
            <div className="s">
              <b>{t.s}/45</b>
              <small>{t.p}%</small>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function TournamentResults() {
  const { tournamentId } = useParams();
  const key = tournamentId === 't1' ? 't1' : 't2';

  return (
    <section className="pg on tournaments-pg">
      <div className="tb">
        <Link className="btn g" to="/tournament">← ტურნირები</Link>
        <Link className="btn g" to={`/tournament/${key}/photos`}>
          ფოტოები
        </Link>
      </div>

      {key === 't1' ? <TournamentIResults /> : <TournamentIIResults />}
    </section>
  );
}
