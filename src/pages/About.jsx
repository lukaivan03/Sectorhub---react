import about1 from '../about-1.jpg.JPG';
import about2 from '../about-2.jpg.JPG';
import about3 from '../about-3.jpg.JPG';

export default function About() {
  const photos = [
    {
      src: about1,
      alt: 'SectorHub ტურნირი PUB 44-ში',
    },
    {
      src: about2,
      alt: 'SectorHub სპორტული ვიქტორინა',
    },
    {
      src: about3,
      alt: 'SectorHub ტურნირის საღამო',
    },
  ];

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
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
          }}
        >
          {photos.map((photo) => (
            <div
              key={photo.alt}
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)',
                aspectRatio: '3 / 4',
                background: 'rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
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
