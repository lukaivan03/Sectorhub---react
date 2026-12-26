import { Link } from 'react-router-dom';

const TOURNAMENTS = [
  {
    id: 't2',
    title: 'ტურნირი II',
    meta: '21 დეკემბერი · PUB 44 · 20:30',
  },
  {
    id: 't1',
    title: 'ტურნირი I',
    meta: '30 ნოემბერი · PUB 44 · 20:30',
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
              <Link className="btn" to={`/tournament/${t.id}/results`}>
                შედეგები
              </Link>
              <Link className="btn g" to={`/tournament/${t.id}/photos`}>
                ფოტოები
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
