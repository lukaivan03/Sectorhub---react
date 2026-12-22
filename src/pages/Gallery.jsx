export default function Gallery() {
  return (
    <section className="pg on">
      <h1>გალერეა</h1>
      <p style={{ color: 'var(--soft)', marginBottom: 20 }}>
        SectorHub-ის ტურნირების კადრები PUB 44-დან.
      </p>
      <div className="card">
        <p style={{ color: 'var(--snow)', fontWeight: 600 }}>ფოტოები მალე დაემატება</p>
        <small style={{ color: 'var(--mut)', display: 'block', marginTop: 6 }}>
          ტურნირი I (30 ნოემბერი) და ტურნირი II (21 დეკემბერი) ალბომები აქ განთავსდება.
        </small>
      </div>
    </section>
  );
}
