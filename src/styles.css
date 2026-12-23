import { useEffect, useState, useCallback, useRef } from 'react';
import { supabase } from '../supabase';

const BUCKET = 'gallery';
const ALBUMS = [
  { id: 'dec-21', title: 'ტურნირი II', date: '21 დეკემბერი' },
  { id: 'nov-30', title: 'ტურნირი I', date: '30 ნოემბერი' },
];

export default function Gallery() {
  const [openAlbum, setOpenAlbum] = useState(null);
  const [albumsData, setAlbumsData] = useState({});
  const [loadingMap, setLoadingMap] = useState({
    'dec-21': true,
    'nov-30': true,
  });
  const [lightbox, setLightbox] = useState(null); // { albumId, index }
  const [downloading, setDownloading] = useState(false);

  const requestedRef = useRef(new Set());
  const preloadedUrlsRef = useRef(new Set());
  const touchStartRef = useRef(null);
  const summaryRefs = useRef({});
  const pendingAnchorRef = useRef(null);

  const preloadImages = useCallback((files) => {
    for (const file of files) {
      if (!file?.url || preloadedUrlsRef.current.has(file.url)) continue;
      preloadedUrlsRef.current.add(file.url);
      const img = new Image();
      img.decoding = 'async';
      img.src = file.url;
    }
  }, []);

  const loadAlbum = useCallback(
    async (albumId) => {
      setLoadingMap((prev) => ({ ...prev, [albumId]: true }));

      const { data, error } = await supabase.storage
        .from(BUCKET)
        .list(albumId, { limit: 200, sortBy: { column: 'name', order: 'asc' } });

      if (error || !data) {
        setAlbumsData((prev) => ({ ...prev, [albumId]: [] }));
        setLoadingMap((prev) => ({ ...prev, [albumId]: false }));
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
          const path = `${albumId}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          return { name: f.name, url: pub.publicUrl };
        });

      setAlbumsData((prev) => ({ ...prev, [albumId]: files }));
      setLoadingMap((prev) => ({ ...prev, [albumId]: false }));
      preloadImages(files);
    },
    [preloadImages]
  );

  useEffect(() => {
    ALBUMS.forEach((album) => {
      if (requestedRef.current.has(album.id)) return;
      requestedRef.current.add(album.id);
      loadAlbum(album.id);
    });
  }, [loadAlbum]);

  useEffect(() => {
    document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // ალბომის გადართვის შემდეგ ეკრანის ნახტომის ჩაქრობა
  useEffect(() => {
    const anchor = pendingAnchorRef.current;
    if (!anchor) return;
    pendingAnchorRef.current = null;

    const el = summaryRefs.current[anchor.albumId];
    if (!el) return;

    requestAnimationFrame(() => {
      const nextTop = el.getBoundingClientRect().top;
      const delta = nextTop - anchor.prevTop;
      if (Math.abs(delta) > 2) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + delta),
          behavior: 'instant',
        });
      }
    });
  }, [openAlbum]);

  const activePhotos = lightbox ? albumsData[lightbox.albumId] || [] : [];
  const activePhoto = lightbox ? activePhotos[lightbox.index] || null : null;
  const activeAlbumMeta = lightbox
    ? ALBUMS.find((a) => a.id === lightbox.albumId)
    : null;

  const showPrev = useCallback(() => {
    if (!lightbox || activePhotos.length === 0) return;
    setLightbox((prev) => ({
      albumId: prev.albumId,
      index: (prev.index - 1 + activePhotos.length) % activePhotos.length,
    }));
  }, [lightbox, activePhotos.length]);

  const showNext = useCallback(() => {
    if (!lightbox || activePhotos.length === 0) return;
    setLightbox((prev) => ({
      albumId: prev.albumId,
      index: (prev.index + 1) % activePhotos.length,
    }));
  }, [lightbox, activePhotos.length]);

  useEffect(() => {
    if (!lightbox) return;

    function onKeyDown(e) {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, showPrev, showNext]);

  async function handleDownload(photo, albumId) {
    if (!photo || downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(photo.url);
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `sectorhub-${albumId}-${photo.name}`;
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

  function handleToggleAlbum(e, albumId) {
    e.preventDefault();
    const el = summaryRefs.current[albumId];
    if (el) {
      pendingAnchorRef.current = {
        albumId,
        prevTop: el.getBoundingClientRect().top,
      };
    }
    setOpenAlbum((prev) => (prev === albumId ? null : albumId));
  }

  function handleTouchStart(e) {
    const t = e.touches?.[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  }

  function handleTouchEnd(e) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || activePhotos.length <= 1) return;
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
      <h1>გალერეა</h1>

      {ALBUMS.map((item) => {
        const isOpen = openAlbum === item.id;
        const photos = albumsData[item.id] || [];
        const isLoading = Boolean(loadingMap[item.id]) && photos.length === 0;

        return (
          <details
            key={item.id}
            id={`album-${item.id}`}
            className="gal-block"
            open={isOpen}
          >
            <summary
              ref={(node) => {
                summaryRefs.current[item.id] = node;
              }}
              onClick={(e) => handleToggleAlbum(e, item.id)}
            >
              <span className="gal-sum-title">
                <span className="gal-title-badge">{item.title}</span>
                <span className="gal-date">{item.date}</span>
              </span>
              <span className="cv" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </summary>

            <div className="in gal-panel">
              {isLoading ? (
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
                      onClick={() => setLightbox({ albumId: item.id, index })}
                      aria-label={`${item.title} — ${item.date}`}
                    >
                      <img
                        src={photo.url}
                        alt={`${item.title} — ${item.date}`}
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </details>
        );
      })}

      {activePhoto && (
        <div
          className="lb-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div className="lb-shell" onClick={(e) => e.stopPropagation()}>
            <div className="lb-top">
              <div className="lb-meta">
                <span className="gal-title-badge is-sm">{activeAlbumMeta?.title}</span>
                <span className="gal-date is-sm">{activeAlbumMeta?.date}</span>
              </div>
              <div className="lb-actions">
                <button
                  type="button"
                  className="btn g"
                  onClick={() => setLightbox(null)}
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
                  src={activePhoto.url}
                  alt={activeAlbumMeta?.title ?? 'გალერეა'}
                  className="lb-img"
                />

                {activePhotos.length > 1 && (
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
                onClick={() => handleDownload(activePhoto, lightbox.albumId)}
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
