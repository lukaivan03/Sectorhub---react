import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion.jsx';
import { Pin } from '../components/Icons.jsx';
import { EVENT_TIME, LINKS } from '../config.js';
import { TEAMS, RN, f1, avg, medal } from '../data.js';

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

const slugToTeamId = (name) => {
  const idx = TEAMS.findIndex((t) => t.n.toLowerCase() === name.toLowerCase());
  return idx >= 0 ? TEAMS[idx].k : encodeURIComponent(name);
};

const TourTitle = ({ label, date }) => (
  <span className="tour-title-row">
    <span className="tour-pill">{label}</span>
    <span className="tour-sep">—</span>
    <span className="tour-date">{date}</span>
  </span>
);

export default function Tournament() {
  const [openTour, setOpenTour] = useState(null);
  const t2WrapRef = useRef(null);
  const t1WrapRef = useRef(null);
  const anchorRef = useRef(null);

  const mean = avg(TEAMS.map((t) => t.s));
  const t2Mean = avg(T2_TEAMS.map((t) => t.s));

  useLayoutEffect(() => {
    const snap = anchorRef.current;
    if (!snap) return;
    anchorRef.current = null;

    const el = snap.key === 't2' ? t2WrapRef.current : t1WrapRef.current;
    if (!el) return;

    const afterTop = el.getBoundingClientRect().top;
    const diff = afterTop - snap.top;
    if (Math.abs(diff) > 1) {
      const prevBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollBy(0, diff);
      document.documentElement.style.scrollBehavior = prevBehavior;
    }
  }, [openTour]);

  const handleTourToggle = (key, ref) => {
    const el = ref.current;
    if (el) {
      anchorRef.current = { key, top: el.getBoundingClientRect().top };
    }
    setOpenTour((curr) => (curr === key ? null : key));
  };

  return (
    <section className="pg on tournaments-pg">
      <h1>ტურნირები</h1>

      <div
        ref={t2WrapRef}
        className={`tour-wrap ${openTour === 't2' ? 'is-open' : ''}`}
        onClickCapture={(e) => {
          const hd = e.target.closest('.acc-hd, button, summary');
          if (hd && hd.closest('.tour-wrap') === t2WrapRef.current && !hd.closest('.fmt-acc')) {
            handleTourToggle('t2', t2WrapRef);
          }
        }}
      >
        <Accordion title={<TourTitle label="ტურნირი II" date="21 დეკემბერი 2026" />}>
          <div className="pin" style={{ margin: '8px 0 12px' }}><Pin />PUB 44 · {EVENT_TIME} · 4 რაუნდი · მაქსიმუმ 60 ქულა</div>

          <div className="fmt-acc">
            <Accordion title="📋 ფორმატი">
              <div className="it"><span className="sq">1</span><span><b>ვინ ვარ მე?</b><small>10 კითხვა | გამოიცანი სპორტსმენი | 1 წუთი | 1 ქულა</small></span></div>
              <div className="it"><span className="sq">2</span><span><b>VAR-ის ჯიხური</b><small>10 კითხვა | ფოტო რაუნდი | 1 წუთი | 1 ქულა</small></span></div>
              <div className="br">შესვენება</div>
              <div className="it"><span className="sq">3</span><span><b>სატიტულო გზა</b><small>10 კითხვა | ზოგადი კითხვა სპორტზე | 1 წუთი | 1 ქულა</small></span></div>
              <div className="it"><span className="sq">4</span><span><b>ჰეთ-თრიკი</b><small>10 კითხვა | მინიშნების რაუნდი (გაიხსნება 3 კითხვა თანმიმდევრულად: რთული, საშუალო, მარტივი სირთულის) | 3/2/1 ქულიანი; დრო თითოეულზე 15 წამი</small></span></div>
              <div className="mx">ქულების მაქსიმალური რაოდენობა - 60</div>
            </Accordion>
          </div>

          {T2_TEAMS.map((t) => (
            <Link className="tr" to={`/team/${slugToTeamId(t.n)}`} key={t.n}>
              <span className={`sq ${medal(t.k)}`}>{t.k}</span>
              <span className="n">
                <b>{t.n}</b>
                <small>
                  ვინ ვარ მე?: {t.r[0]}/10 · VAR-ის ჯიხური: {t.r[1]}/10 · სატიტულო გზა: {t.r[2]}/10 · ჰეთ-თრიკი: {t.r[3]}/30
                  {t.bonus ? ` · ბონუსი +${t.bonus}` : ''}
                </small>
              </span>
              <span className="s">
                <b>{t.s}/60</b>
                <small>საშ. {f1(t.s / 4)} · {((t.s / 60) * 100).toFixed(1)}%</small>
              </span>
            </Link>
          ))}

          <div className="stat-box">
            <div className="stat-box-hd">ტურნირის სტატისტიკა</div>
            <div className="stat">
              <Stat a="საშუალო ქულა" b={`${f1(t2Mean)} / 60`} />
              <Stat a="ეფექტურობა" b={`${((t2Mean / 60) * 100).toFixed(1)}%`} />
              <Stat a="საშ. რაუნდში" b={f1(t2Mean / 4)} />
              {T2_ROUNDS.map((r, i) => (
                <Stat key={r[0]} a={r[0]} b={f1(avg(T2_TEAMS.map((t) => t.r[i])))} />
              ))}
            </div>
          </div>
        </Accordion>
      </div>

      <div
        ref={t1WrapRef}
        className={`tour-wrap ${openTour === 't1' ? 'is-open' : ''}`}
        onClickCapture={(e) => {
          const hd = e.target.closest('.acc-hd, button, summary');
          if (hd && hd.closest('.tour-wrap') === t1WrapRef.current && !hd.closest('.fmt-acc')) {
            handleTourToggle('t1', t1WrapRef);
          }
        }}
      >
        <Accordion title={<TourTitle label="ტურნირი I" date="30 ნოემბერი 2026" />}>
          <div className="pin" style={{ margin: '8px 0 12px' }}><Pin />PUB 44 · 4 რაუნდი · მაქსიმუმ 45 ქულა</div>

          <div className="fmt-acc">
            <Accordion title="📋 ფორმატი">
              <div className="it"><span className="sq">1</span><span><b>ვინ ვარ მე?</b><small>10 კითხვა | გამოიცანი სპორტსმენი | 1 წუთი | 1 ქულა</small></span></div>
              <div className="it"><span className="sq">2</span><span><b>VAR</b><small>10 კითხვა | ფოტო რაუნდი | 1 წუთი | 1 ქულა</small></span></div>
              <div className="br">შესვენება</div>
              <div className="it"><span className="sq">3</span><span><b>ჰეთ-თრიკი</b><small>10 კითხვა | მინიშნების რაუნდი | მაქსიმუმ 15 ქულა</small></span></div>
              <div className="it"><span className="sq">4</span><span><b>საფინალო სასტვენი</b><small>10 კითხვა | ფინალური რაუნდი | 1 წუთი | 1 ქულა</small></span></div>
              <div className="mx">ქულების მაქსიმალური რაოდენობა - 45</div>
            </Accordion>
          </div>

          {TEAMS.map((t) => (
            <Link className="tr" to={`/team/${t.k}`} key={t.k}>
              <span className={`sq ${medal(t.k)}`}>{t.k}</span>
              <span className="n">
                <b>{t.n}</b>
                <small>ვინ ვარ მე?: {t.r[0]}/10 · VAR: {t.r[1]}/10 · ჰეთ-თრიკი: {t.r[2]}/15 · სასტვენი: {t.r[3]}/10</small>
              </span>
              <span className="s">
                <b>{t.s}/45</b>
                <small>საშ. {f1(t.s / 4)} · {((t.s / 45) * 100).toFixed(1)}%</small>
              </span>
            </Link>
          ))}

          <div className="stat-box">
            <div className="stat-box-hd">ტურნირის სტატისტიკა</div>
            <div className="stat">
              <Stat a="საშუალო ქულა" b={`${f1(mean)} / 45`} />
              <Stat a="ეფექტურობა" b={`${((mean / 45) * 100).toFixed(1)}%`} />
              <Stat a="საშ. რაუნდში" b={f1(mean / 4)} />
              {RN.map((r, i) => (
                <Stat key={r[0]} a={r[0]} b={f1(avg(TEAMS.map((t) => t.r[i])))} />
              ))}
            </div>
          </div>
        </Accordion>
      </div>

      <div style={{ marginTop: 16 }}>
        <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.rules}>SectorHub - დებულება</a>
      </div>
    </section>
  );
}
