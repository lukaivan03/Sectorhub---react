import { useEffect, useState } from 'react';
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

  useEffect(() => {
    let active = true;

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

  return (
    <section className="gallery-page">
      <div className="gallery-header">
        <h1>გალერეა</h1>
        <p>SectorHub-ის ტურნირების კადრები PUB 44-დან.</p>
      </div>

      <div className="album-tabs" role="tablist" aria-label="ტურნირის ალბომები">
        {ALBUMS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={album === item.id}
            aria-pressed={album === item.id}
            className={album === item.id ? 'is-active' : ''}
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
            <a
              key={photo.name}
              href={photo.url}
              target="_blank"
              rel="noreferrer"
              className="gallery-card"
            >
              <img
                src={photo.url}
                alt={`${activeAlbum?.label ?? 'გალერეა'} — კადრი ${index + 1}`}
                loading="lazy"
                decoding="async"
              />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
