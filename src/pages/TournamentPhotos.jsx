import { useEffect, useState, useCallback, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LINKS } from '../config.js';
import { supabase } from '../supabase';

const BUCKET = 'gallery';

const TOURNAMENT_META = {
  t2: {
    albumId: 'dec-21',
    title: 'ტურნირი II — ფოტოები',
    date: '21 დეკემბერი · 2026 · 20:30 · PUB 44',
  },
  t1: {
    albumId: 'nov-30',
    title: 'ტურნირი I — ფოტოები',
    date: '30 ნოემბერი · 2026 · 20:30 · PUB 44',
  },
};

export default function TournamentPhotos() {
  const { tournamentId } = useParams();
  const key = tournamentId === 't1' ? 't1' : 't2';
  const meta = TOURNAMENT_META[key];

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);
  const [downloading, setDownloading] = useState(false);

  const preloadedUrlsRef = useRef(new Set());
  const touchStartRef = useRef(null);

  const preloadImages = useCallback((files) => {
    for (const file of files) {
      if (!file?.url || preloadedUrlsRef.current.has(file.url)) continue;
      preloadedUrlsRef.current.add(file.url);
      const img = new Image();
      img.decoding = 'async';
      img.src = file.url;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setActiveIndex(null);
    setLoading(true);

    async function loadAlbum() {
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .list(meta.albumId, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

      if (cancelled) return;

      if (error || !data) {
        setPhotos([]);
        setLoading(false);
        return;
      }

      const files = data
        .filter(
          (f) =>
            f.name &&
            !f.name.startsWith('.') &&
            /\.(jpe?g|png|webp)$/i.test(f.name)
        )
        .map((f) => {
          const path = `${meta.albumId}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          return { name: f.name, url: pub.publicUrl };
        });

      setPhotos(files);
      setLoading(false);
      preloadImages(files);
    }

    loadAlbum();
    return () => {
      cancelled = true;
    };
  }, [meta.albumId, preloadImages]);

  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  const showPrev = useCallback(() => {
    if (photos.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    if (photos.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null || photos.length === 0) return;

    function onKeyDown(e) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length, showPrev, showNext]);

  const currentPhoto = activeIndex !== null ? photos[activeIndex] || null : null;

  async function handleDownload(photo) {
    if (!photo || downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(photo.url);
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `sectorhub-${meta.albumId}-${photo.name}`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch {
      window.open(photo.url, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloading(false);
    }
  }

  function handleTouchStart(e) {
    const t = e.touches?.[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  }

  function handleTouchEnd(e) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || photos.length <= 1) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) showNext();
      else showPrev();
    }
  }

  return (
    <section className="w pg on gallery-pg">
      <div className="tb">
        <Link className="btn g" to="/tournament">← ტურნირები</Link>
        <Link className="btn g" to={`/tournament/${key}/results`}>
          შედეგები
        </Link>
      </div>

      <h1 className="tour-page-title" style={{ marginBottom: 10 }}>
        {meta.title}
      </h1>
      <div className="meta" style={{ marginBottom: 16 }}>
        <a className="pin" target="_blank" rel="noopener noreferrer" href={LINKS.map}>
          {meta.date}
        </a>
      </div>

      {loading ? (
        <div className="gal-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="gal-frame is-skel" />
          ))}
        </div>
      ) : photos.length === 0 ? (
        <div className="br">ფოტოები მალე დაემატება</div>
      ) : (
        <div className="gal-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.name}
              type="button"
              className="gal-frame"
              onClick={() => setActiveIndex(index)}
              aria-label={`${meta.title} — ფოტო ${index + 1}`}
            >
              <img
                src={photo.url}
                alt={`${meta.title} — ${index + 1}`}
                loading="eager"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}

      {currentPhoto && (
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
                <span>{activeIndex + 1} / {photos.length}</span>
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

            <div
              className="lb-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="lb-frame">
                <img
                  src={currentPhoto.url}
                  alt={`${meta.title} — ${activeIndex + 1}`}
                  className="lb-img"
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lb-arrow is-prev"
                      onClick={showPrev}
                      aria-label="წინა ფოტო"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="lb-arrow is-next"
                      onClick={showNext}
                      aria-label="შემდეგი ფოტო"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="lb-dock">
              <button
                type="button"
                className="lb-dock-dl"
                onClick={() => handleDownload(currentPhoto)}
                disabled={downloading}
              >
                {downloading ? 'იტვირთება...' : 'გადმოწერა'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
