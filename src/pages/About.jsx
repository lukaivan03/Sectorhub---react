import { useEffect, useState } from 'react';
import { supabase } from '../supabase';

const BUCKET = 'gallery';
const FOLDER = 'about';

function AboutPhotoSlot({ photo, loading }) {
  if (loading) {
    return (
      <figure className="about-media">
        <div className="about-media-frame is-skel" style={{ minHeight: 240 }} />
      </figure>
    );
  }

  if (!photo) return null;

  return (
    <figure className="about-media">
      <div className="about-media-frame">
        <img
          src={photo.url}
          alt={photo.alt}
          loading="eager"
          decoding="async"
        />
      </div>
    </figure>
  );
}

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
      <div className="card about-card" style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 16 }}>ჩვენს შესახებ</h1>

        <p className="about-p">
          SectorHub თბილისის სპორტული ვიქტორინებისა და ტურნირების პლატფორმაა, რომელიც სპორტის მოყვარულებს აერთიანებს ცოცხალ, კარგად ორგანიზებულ და ინტელექტუალურ შეჯიბრებებში. ჩვენ ვქმნით გარემოს, სადაც გუნდური თამაში, სწრაფი აზროვნება და სპორტული კულტურა ერთ მთლიან გამოცდილებად იქცევა.
        </p>
        <AboutPhotoSlot photo={photos[0]} loading={loading} />

        <p className="about-p">
          პროექტი შეიქმნა სურვილით, რომ სპორტული ცოდნა და გულშემატკივრობა მხოლოდ ტრიბუნის ან ეკრანის მიღმა არ დარჩენილიყო და მიეღო მკაფიო, აზარტული ფორმა. ჩვენი რაუნდები აგებულია ისე, რომ მოთამაშეებს დასჭირდეთ არა მხოლოდ მშრალი ფაქტები, არამედ დეტალებზე დაკვირვება, ლოგიკური კავშირების პოვნა და გუნდის შიგნით სწორი როლების განაწილება.
        </p>
        <AboutPhotoSlot photo={photos[1]} loading={loading} />

        <p className="about-p">
          თითოეულ ტურნირზე თავს იყრიან სხვადასხვა სახეობის: ფეხბურთის, კალათბურთის, საბრძოლო სპორტების, რაგბის, ჩოგბურთის, ავტოსპორტისა თუ სხვა სახეობების მოყვარულები. შედეგი ყოველთვის ცოცხალი, დაძაბული და ემოციური საღამოა, სადაც თითოეულ ქულას ფასი აქვს და ფინალამდე ინტრიგა ბოლომდე ნარჩუნდება.
        </p>

        <p className="about-p about-lead">
          შეკრიბე შენი გუნდი, დაიკავე მაგიდა და გაარკვიე, რამდენად ძლიერი ხარ სპორტში.
        </p>
        <AboutPhotoSlot photo={photos[2]} loading={loading} />
      </div>
    </section>
  );
}
