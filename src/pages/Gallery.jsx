import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient'; // შენი კლიენტის გზა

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
        .filter((f) => f.name && !f.name.startsWith('.') && /\.(jpe?g|png|webp)$/i.test(f.name))
        .map((f) => {
          const path = `${album}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          return { name: f.name, url: pub.publicUrl };
        });

      setPhotos(files);
      setLoading(false);
    }

    loadAlbum();
    return () => { active = false; };
  }, [album]);

  return (
    <section>
      <div className="album-tabs">
        {ALBUMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setAlbum(item.id)}
            aria-pressed={album === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p>იტვირთება...</p>
      ) : photos.length === 0 ? (
        <p>ფოტოები მალე დაემატება</p>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo) => (
            <a key={photo.name} href={photo.url} target="_blank" rel="noreferrer">
              <img src={photo.url} alt={photo.name} loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
