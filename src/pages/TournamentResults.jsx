import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EVENT_TIME, LINKS } from '../config.js';
import { TEAMS } from '../data.js';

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
  {
    k: 1,
    n: 'კატენაჩო',
    s: 41,
    avg: '10.25',
    pct: '68.3%',
    r1: 8,
    r2: 11,
    r3: 11,
    r4: 11,
    note: '4/4 რაუნდში ლიდერთა ჯგუფში · საუკეთესო შედეგი VAR-ის რაუნდში',
  },
  {
    k: 2,
    n: 'AFC Richmond',
    s: 40,
    avg: '10.00',
    pct: '66.7%',
    r1: 7,
    r2: 11,
    r3: 11,
    r4: 11,
    note: 'სტაბილური ტემპი ბოლო სამ რაუნდში · მხოლოდ 1 ქულით ჩამორჩა პირველ ადგილს',
  },
  {
    k: 3,
    n: 'გარი ჰარისი',
    s: 39,
    avg: '9.75',
    pct: '65.0%',
    r1: 8,
    r2: 11,
    r3: 11,
    r4: 9,
    note: 'პოდიუმის ადგილი · ძლიერი მე-2 და მე-3 რაუნდები',
  },
  {
    k: 4,
    n: 'პირველი მერცხალი',
    s: 30,
    avg: '7.50',
    pct: '50.0%',
    r1: 6,
    r2: 9,
    r3: 8,
    r4: 7,
    note: 'ზუსტად 50% მაქსიმალური ქულის',
  },
  {
    k: 5,
    n: 'უქიმერიონი',
    s: 19,
    avg: '4.75',
    pct: '31.7%',
    r1: 6,
    r2: 2,
    r3: 5,
    r4: 6,
    note: 'სადებიუტო ტურნირი',
  },
  {
    k: 6,
    n: 'Los Santos',
    s: 17,
    avg: '4.25',
    pct: '28.3%',
    r1: 3,
    r2: 3,
    r3: 6,
    r4: 5,
    note: 'პროგრესი მეორე ნახევარში',
  },
  {
    k: 7,
    n: 'Topscorers',
    s: 15,
    avg: '3.75',
    pct: '25.0%',
    r1: 4,
    r2: 4,
    r3: 3,
    r4: 4,
    note: 'სადებიუტო ტურნირი',
  },
];

const T2_ROUNDS = [
  ['1', 'ვინ ვარ მე?', '10 კითხვა · მაქს. 10 ქულა · 1 ქულა თითოზე'],
  ['2', 'VAR-ის რაუნდი', '12 კითხვა · მაქს. 12 ქულა · 1 ქულა თითოზე'],
  ['3', 'დროის მანქანა', '12 კითხვა · მაქს. 12 ქულა · 1 ქულა თითოზე'],
  ['4', 'ფსონების რაუნდი', '13 კითხვა · მაქს. 26 ქულა · ფსონი 1-დან 2-მდე'],
];

const T1_ROUNDS = [
  ['1', 'ბლიცი', '10 კითხვა · მაქს. 10 ქულა'],
  ['2', 'ლოგოები და ფორმები', '10 კითხვა · მაქს. 10 ქულა'],
  ['3', 'მედია რაუნდი', '10 კითხვა · მაქს. 10 ქულა'],
  ['4', 'კაპიტნების რაუნდი', '15 კითხვა · მაქს. 15 ქულა'],
];

function TournamentIIResults() {
  const [formatOpen, setFormatOpen] = useState(false);

  return (
    <>
      <div className="tour-page-head">
        <h1 className="tour-page-title">ტურნირი II</h1>
        <span className="tour-page-tag">შედეგები</span>
      </div>
      <div className="meta" style={{ marginBottom: 16 }}>
        <a className="pin" target="_blank" rel="noopener noreferrer" href={LINKS.map}>
          <PinIcon />
          PUB 44 · {EVENT_TIME} · 21 დეკემბერი 2026 · 4 რაუნდი · მაქსიმუმ 60 ქულა
        </a>
      </div>

      <div className="stat s3">
        <div><small>გუნდი</small><b>7</b></div>
        <div><small>რაუნდი</small><b>4</b></div>
        <div><small>მაქს. ქულა</small><b>60</b></div>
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
          {T2_ROUNDS.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="mx">მაქსიმალური ქულა: 60</div>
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
                ვინ ვარ მე?: {t.r1}/10 · VAR-ის რაუნდი: {t.r2}/12 · დროის მანქანა: {t.r3}/12 · ფსონები: {t.r4}
              </small>
            </div>
            <div className="s">
              <b>{t.s}/60</b>
              <small>საშ. {t.avg} · {t.pct}</small>
            </div>
          </Link>
        ))}
      </div>

      <div className="card mt">
        <h2>სტატისტიკა</h2>
        <div className="stat">
          <div><small>საშუალო ქულა</small><b>29.43</b></div>
          <div><small>უმაღლესი ქულა</small><b>41</b></div>
          <div><small>მედიანა</small><b>30</b></div>
          <div><small>სხვაობა (1-ლი vs ბოლო)</small><b>26</b></div>
        </div>
        <div className="stat-box">
          <div className="stat-box-hd">რაუნდების საშუალო ქულები</div>
          <div className="stat">
            <div><small>ვინ ვარ მე?</small><b>6.14 / 10</b></div>
            <div><small>VAR-ის რაუნდი</small><b>7.29 / 12</b></div>
            <div><small>დროის მანქანა</small><b>7.43 / 12</b></div>
            <div><small>ფსონების რაუნდი</small><b>8.57</b></div>
          </div>
        </div>
      </div>
    </>
  );
}

function TournamentIResults() {
  const [formatOpen, setFormatOpen] = useState(false);

  return (
    <>
      <div className="tour-page-head">
        <h1 className="tour-page-title">ტურნირი I</h1>
        <span className="tour-page-tag">შედეგები</span>
      </div>
      <div className="meta" style={{ marginBottom: 16 }}>
        <a className="pin" target="_blank" rel="noopener noreferrer" href={LINKS.map}>
          <PinIcon />
          PUB 44 · 20:30 · 30 ნოემბერი 2026 · 4 რაუნდი · მაქსიმუმ 45 ქულა
        </a>
      </div>

      <div className="stat s3">
        <div><small>გუნდი</small><b>{TEAMS.length}</b></div>
        <div><small>რაუნდი</small><b>4</b></div>
        <div><small>მაქს. ქულა</small><b>45</b></div>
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
          {T1_ROUNDS.map(([n, t, d]) => (
            <div className="it" key={n}>
              <div className="sq">{n}</div>
              <div><b>{t}</b><small>{d}</small></div>
            </div>
          ))}
          <div className="mx">მაქსიმალური ქულა: 45</div>
        </div>
      </details>

      <div className="card">
        <h2>საბოლოო ცხრილი</h2>
        {TEAMS.map((t) => (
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
