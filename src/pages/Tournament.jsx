import { Link } from 'react-router-dom';
import { EVENT_TIME, LINKS } from '../config.js';

const TOURNAMENTS = [
  {
    id: 't2',
    title: 'ტურნირი II',
    meta: `21 დეკემბერი 2026 · PUB 44 · ${EVENT_TIME}`,
  },
  {
    id: 't1',
    title: 'ტურნირი I',
    meta: '30 ნოემბერი 2026 · PUB 44 · 20:30',
  },
];

export default function Tournament() {
  return (
    <section className="pg on tournaments-pg">
      <div className="tours-head">
        <h1>ტურნირები</h1>
      </div>

      <div className="tours-list">
        {TOURNAMENTS.map((t) => (
          <article className="tour-card" key={t.id}>
            <div className="tour-card-meta">
              <h2>{t.title}</h2>
              <p>{t.meta}</p>
            </div>
            <div className="tour-card-actions">
              <Link className="btn tour-results-btn" to={`/tournament/${t.id}/results`}>
                შედეგები
              </Link>
              <Link className="btn g" to={`/tournament/${t.id}/photos`}>
                ფოტოები
              </Link>
            </div>
          </article>
        ))}

        <div style={{ marginTop: 8 }}>
          <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.rules}>
            SectorHub - დებულება
          </a>
        </div>
      </div>
    </section>
  );
}
