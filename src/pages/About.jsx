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
        .reverse()
        .map((f, idx) => {
          const path = `${FOLDER}/${f.name}`;
          const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
          const v = encodeURIComponent(f.updated_at || f.id || '1');
          const sep = pub.publicUrl.includes('?') ? '&' : '?';
          return {
            name: f.name,
            url: `${pub.publicUrl}${sep}v=${v}`,
            alt: `SectorHub — ${idx + 1}`,
          };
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
    <section className="pg on">
      <div className="card" style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 16 }}>ჩვენს შესახებ</h1>

        <p style={{ color: 'var(--soft)', lineHeight: 1.75, marginBottom: 16 }}>
          SectorHub თბილისის სპორტული ვიქტორინებისა და ტურნირების პლატფორმაა, რომელიც სპორტის მოყვარულებს აერთიანებს ცოცხალ, კარგად ორგანიზებულ და ინტელექტუალურ შეჯიბრებებში. ჩვენ ვქმნით გარემოს, სადაც გუნდური თამაში, სწრაფი აზროვნება და სპორტული კულტურა ერთ მთლიან გამოცდილებად იქცევა.
        </p>

        <p style={{ color: 'var(--soft)', lineHeight: 1.75, marginBottom: 16 }}>
          პროექტი შეიქმნა სურვილით, რომ სპორტული ცოდნა და გულშემატკივრობა მხოლოდ ტრიბუნის ან ეკრანის მიღმა არ დარჩენილიყო და მიეღო მკაფიო, აზარტული ფორმა. ჩვენი რაუნდები აგებულია ისე, რომ მოთამაშეებს დასჭირდეთ არა მხოლოდ მშრალი ფაქტები, არამედ დეტალებზე დაკვირვება, ლოგიკური კავშირების პოვნა და გუნდის შიგნით სწორი როლების განაწილება.
        </p>

        <p style={{ color: 'var(--soft)', lineHeight: 1.75, marginBottom: 20 }}>
          თითოეულ ტურნირზე თავს იყრიან სხვადასხვა სახეობის: ფეხბურთის, კალათბურთის, საბრძოლო სპორტების, რაგბის, ჩოგბურთის, ავტოსპორტისა თუ სხვა სახეობების მოყვარულები. შედეგი ყოველთვის ცოცხალი, დაძაბული და ემოციური საღამოა, სადაც თითოეულ ქულას ფასი აქვს და ფინალამდე ინტრიგა ბოლომდე ნარჩუნდება.
        </p>

        <p style={{ color: 'var(--snow)', fontWeight: 600, lineHeight: 1.7, marginBottom: 24 }}>
          შეკრიბე შენი გუნდი, დაიკავე მაგიდა და გაარკვიე, რამდენად ძლიერი ხარ სპორტში.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="about-photo-card is-skel"
                  style={{ minHeight: 260 }}
                />
              ))
            : photos.map((photo) => (
                <div
                  key={photo.name}
                  style={{
                    borderRadius: 0,
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                    background: 'var(--ink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="eager"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '72dvh',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
