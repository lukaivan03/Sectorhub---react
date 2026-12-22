import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../supabase';

const BUCKET = 'gallery';
const ALBUMS = [
  { id: 'dec-21', label: 'ტურნირი II (21 დეკემბერი)' },
  { id: 'nov-30', label: 'ტურნირი I (30 ნოემბერი)' },
];

export default function Gallery() {
  const [album, setAlbum] = useState('dec-21');
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let active = true;
    setActiveIndex(null);

    async function loadAlbum() {
      setLoading(true);
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .list(album, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

      if (!active) return;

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
          const path = `${album}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          return { name: f.name, url: pub.publicUrl };
        });

      setPhotos(files);
      setLoading(false);
    }

    loadAlbum();
    return () => {
      active = false;
    };
  }, [album]);

  const activeAlbum = ALBUMS.find((item) => item.id === album);
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, showPrev, showNext]);

  async function handleDownload(photo) {
    if (!photo || downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(photo.url);
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `sectorhub-${album}-${photo.name}`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch {
      window.open(photo.url, '_blank', 'noopener,noreferrer');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section className="gallery-page">
      <div className="gallery-header">
        <div>
          <span className="gallery-kicker">PUB 44 · ARCHIVE</span>
          <h1>გალერეა</h1>
          <p>SectorHub-ის ტურნირების კადრები PUB 44-დან.</p>
        </div>
        {!loading && photos.length > 0 && (
          <div className="gallery-count">{photos.length} ფოტო</div>
        )}
      </div>

      <div className="album-tabs" role="tablist" aria-label="ტურნირის ალბომები">
        {ALBUMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={album === item.id}
            aria-pressed={album === item.id}
            className={`album-tab ${album === item.id ? 'is-active' : ''}`}
            onClick={() => setAlbum(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="gallery-status">იტვირთება...</p>
      ) : photos.length === 0 ? (
        <div className="gallery-empty">
          <h3>ფოტოები მალე დაემატება</h3>
          <p>{activeAlbum?.label} ალბომი მზადდება.</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.name}
              type="button"
              className="gallery-card"
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={photo.url}
                alt={`${activeAlbum?.label ?? 'გალერეა'} — კადრი ${index + 1}`}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-card-bar">
                <span>#{String(index + 1).padStart(2, '0')}</span>
                <span className="gallery-card-cta">გადიდება</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.name}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-topbar">
              <div className="lightbox-meta">
                <strong>{activeAlbum?.label}</strong>
                <span>
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>

              <div className="lightbox-actions">
                <button
                  type="button"
                  className="lightbox-btn is-primary"
                  onClick={() => handleDownload(activePhoto)}
                  disabled={downloading}
                >
                  {downloading ? 'იტვირთება...' : 'გადმოწერა'}
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setActiveIndex(null)}
                  aria-label="დახურვა"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              {photos.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav is-prev"
                  onClick={showPrev}
                  aria-label="წინა ფოტო"
                >
                  ‹
                </button>
              )}

              <img
                src={activePhoto.url}
                alt={`${activeAlbum?.label ?? 'გალერეა'} — კადრი ${activeIndex + 1}`}
                className="lightbox-img"
              />

              {photos.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav is-next"
                  onClick={showNext}
                  aria-label="შემდეგი ფოტო"
                >
                  ›
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
