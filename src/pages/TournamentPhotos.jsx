import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const PHOTO_META = {
  t2: {
    title: 'ტურნირი II — ფოტოები',
    date: '21 დეკემბერი 2026 · PUB 44',
    items: [],
  },
  t1: {
    title: 'ტურნირი I — ფოტოები',
    date: '30 ნოემბერი 2026 · PUB 44',
    items: [],
  },
};

export default function TournamentPhotos() {
  const { tournamentId } = useParams();
  const key = tournamentId === 't1' ? 't1' : 't2';
  const meta = PHOTO_META[key];

  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    setActiveIndex(null);
  }, [key]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i === null ? null : (i + 1) % meta.items.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i === null ? null : (i - 1 + meta.items.length) % meta.items.length));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, meta.items.length]);

  const currentSrc = activeIndex !== null ? meta.items[activeIndex] : null;

  return (
    <section className="pg on gallery-pg">
      <div className="tb">
        <Link className="btn g" to="/tournament">← ტურნირები</Link>
        <Link className="btn o" to={`/tournament/${key}/results`}>
          შედეგები
        </Link>
      </div>

      <h1>{meta.title}</h1>
      <p className="about-p">{meta.date}</p>

      {meta.items.length > 0 ? (
        <div className="gal-grid">
          {meta.items.map((src, i) => (
            <button
              type="button"
              className="gal-frame"
              key={src}
              onClick={() => setActiveIndex(i)}
              aria-label={`${meta.title} — ფოტო ${i + 1}`}
            >
              <img src={src} alt={`${meta.title} ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      ) : (
        <div className="card">
          <p className="about-p" style={{ marginBottom: 0 }}>
            ამ ტურნირის ფოტოების სია ჯერ ცარიელია — ჩაამატე URL-ები <code>PHOTO_META.{key}.items</code>-ში.
          </p>
        </div>
      )}

      {currentSrc && (
        <div
          className="lb-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <div className="lb-shell" onClick={(e) => e.stopPropagation()}>
            <div className="lb-top">
              <div className="lb-meta">
                <b>{meta.title}</b>
                <span>{activeIndex + 1} / {meta.items.length}</span>
              </div>
              <div className="lb-actions">
                <button
                  type="button"
                  className="btn g"
                  onClick={() => setActiveIndex(null)}
                  aria-label="დახურვა"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="lb-stage">
              {meta.items.length > 1 && (
                <button
                  type="button"
                  className="lb-arrow is-prev"
                  onClick={() =>
                    setActiveIndex((i) => (i - 1 + meta.items.length) % meta.items.length)
                  }
                  aria-label="წინა ფოტო"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              )}

              <div className="lb-frame">
                <img className="lb-img" src={currentSrc} alt={`${meta.title} ${activeIndex + 1}`} />
              </div>

              {meta.items.length > 1 && (
                <button
                  type="button"
                  className="lb-arrow is-next"
                  onClick={() => setActiveIndex((i) => (i + 1) % meta.items.length)}
                  aria-label="შემდეგი ფოტო"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              )}
            </div>

            <div className="lb-dock">
              <a
                className="btn lb-dock-dl"
                href={currentSrc}
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                ორიგინალის გახსნა / გადმოწერა
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
