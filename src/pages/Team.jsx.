import { Link, Navigate, useParams } from 'react-router-dom';
import { TEAMS, RN, f1, medal } from '../data.js';

const Stat = ({ a, b }) => (
  <div><small>{a}</small><b>{b}</b></div>
);

export default function Team() {
  const { k } = useParams();
  const t = TEAMS.find((x) => String(x.k) === k);
  if (!t) return <Navigate to="/tournament" replace />;
  return (
    <section className="pg on">
      <Link to="/tournament" style={{ color: 'var(--mut)', display: 'inline-flex', minHeight: 44, alignItems: 'center' }}>← ტურნირი I</Link>
      <div className="rk">
        <span className={`sq ${medal(t.k)}`}>#{t.k}</span>
        <h1>{t.n}</h1>
      </div>
      <div className="stat s3">
        <Stat a="ჯამი" b={`${t.s}/45`} />
        <Stat a="საშ. რაუნდში" b={f1(t.s / 4)} />
        <Stat a="ეფექტურობა" b={`${((t.s / 45) * 100).toFixed(1)}%`} />
      </div>
      <div className="card">
        <div className="rr" style={{ marginBottom: 16 }}>
          <b style={{ fontSize: 17 }}>30 ნოემბერი 2026 — Pub 44</b>
          <span>#{t.k} · {t.s}/45</span>
        </div>
        {RN.map((r, i) => (
          <div key={r[0]}>
            <div className="rr"><span>{r[0]}</span><b>{t.r[i]}/{r[1]}</b></div>
            <div className="bar"><i style={{ width: `${(t.r[i] / r[1]) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="g2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2 style={{ fontSize: 20 }}>ტურნირების ისტორია / წარმატებები</h2>
          <div className="rr"><span>30 ნოემბერი 2026 — Pub 44</span><span>#{t.k} · {t.s} ქულა</span></div>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 20 }}>შემადგენლობა</h2>
          <p style={{ color: 'var(--mut)' }}>შემადგენლობა ჯერ არ დამატებულა.</p>
        </div>
      </div>
    </section>
  );
}
