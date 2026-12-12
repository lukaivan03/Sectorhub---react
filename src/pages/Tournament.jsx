import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion.jsx';
import { Pin } from '../components/Icons.jsx';
import { EVENT_TIME, LINKS } from '../config.js';
import { TEAMS, RN, f1, avg, medal } from '../data.js';

const Stat = ({ a, b }) => (
  <div><small>{a}</small><b>{b}</b></div>
);

export default function Tournament() {
  const mean = avg(TEAMS.map((t) => t.s));
  return (
    <section className="pg on">
      <h1>ტურნირები</h1>

      <Accordion title="ტურნირი I — 30 ნოემბერი 2026">
        <div className="pin" style={{ margin: '8px 0' }}><Pin />PUB 44 · 4 რაუნდი · მაქსიმუმ 45 ქულა</div>
        <div className="stat">
          <Stat a="საშუალო ქულა" b={`${f1(mean)} / 45`} />
          <Stat a="ეფექტურობა" b={`${((mean / 45) * 100).toFixed(1)}%`} />
          <Stat a="საშ. რაუნდში" b={f1(mean / 4)} />
          {RN.map((r, i) => (
            <Stat key={r[0]} a={r[0]} b={f1(avg(TEAMS.map((t) => t.r[i])))} />
          ))}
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
      </Accordion>

      <Accordion title="ტურნირი II — 21 დეკემბერი 2026">
        <div className="pin" style={{ margin: '8px 0' }}><Pin />PUB 44 · {EVENT_TIME}</div>
        <div className="it"><span className="sq">1</span><span><b>ვინ ვარ მე?</b><small>10 კითხვა | გამოიცანი სპორტსმენი | 1 წუთი | 1 ქულა</small></span></div>
        <div className="it"><span className="sq">2</span><span><b>VAR-ის ჯიხური</b><small>10 კითხვა | ფოტო რაუნდი | 1 წუთი | 1 ქულა</small></span></div>
        <div className="br">შესვენება</div>
        <div className="it"><span className="sq">3</span><span><b>სატიტულო გზა</b><small>10 კითხვა | ზოგადი კითხვა სპორტზე | 1 წუთი | 1 ქულა</small></span></div>
        <div className="it"><span className="sq">4</span><span><b>ჰეთ თრიკი</b><small>10 კითხვა | მინიშნების რაუნდი (გაიხსნება 3 კითხვა თანმიმდევრულად: რთული, საშუალო, მარტივი სირთულის) | 3/2/1 ქულიანი; დრო თითოეულზე 15 წამი</small></span></div>
        <div className="mx">ქულების მაქსიმალური რაოდენობა - 60</div>
        <div style={{ marginTop: 16 }}>
          <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.rules}>SectorHub - დებულება</a>
        </div>
      </Accordion>
    </section>
  );
}
