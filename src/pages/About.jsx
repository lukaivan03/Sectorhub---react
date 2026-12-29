import { useEffect, useState } from 'react';
import { getCachedAboutPhotos, prefetchAboutPhotos } from '../utils/aboutCache.js';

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
  const initial = getCachedAboutPhotos();
  const [photos, setPhotos] = useState(initial || []);
  const [loading, setLoading] = useState(!initial);

  useEffect(() => {
    let active = true;

    async function loadAboutPhotos() {
      if (!initial) setLoading(true);
      const files = await prefetchAboutPhotos();
      if (!active) return;
      setPhotos(files || []);
      setLoading(false);
    }

    loadAboutPhotos();
    return () => {
      active = false;
    };
  }, [initial]);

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
