import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

const BUCKET = 'gallery';
const FOLDER = 'about';

export default function About() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadAboutPhotos() {
      setLoading(true);
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .list(FOLDER, { limit: 20, sortBy: { column: 'name', order: 'asc' } });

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
        .slice(0, 3)
        .map((f) => {
          const path = `${FOLDER}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          return { name: f.name, url: pub.publicUrl };
        });

      setPhotos(files);
      setLoading(false);
    }

    loadAboutPhotos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="w pg on about-pg">
      <h1>ჩვენს შესახებ</h1>

      <div className="about-photos">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="about-photo-card is-skel" />
            ))
          : photos.map((photo) => (
              <figure key={photo.name} className="about-photo-card">
                <img
                  src={photo.url}
                  alt="SectorHub — PUB 44"
                  loading="eager"
                  decoding="async"
                />
              </figure>
            ))}
      </div>
    </section>
  );
}
