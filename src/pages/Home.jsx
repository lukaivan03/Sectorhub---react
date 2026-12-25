import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Accordion from '../components/Accordion.jsx';
import Countdown from '../components/Countdown.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';
import BankDetails from '../components/BankDetails.jsx';
import { Pin } from '../components/Icons.jsx';
import { LINKS } from '../config.js';

function CashIcon() {
  return (
    <svg className="prize-ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M6 8.5h0.01M18 15.5h0.01" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg className="prize-ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="8.5" width="18" height="12.5" />
      <path d="M12 8.5V21M3 13h18" />
      <path d="M12 8.5c-1.8 0-4.2-1.1-4.2-3a1.9 1.9 0 0 1 3.5-1.1L12 8.5Zm0 0c1.8 0 4.2-1.1 4.2-3a1.9 1.9 0 0 0-3.5-1.1L12 8.5Z" />
    </svg>
  );
}

export default function Home() {
  const { hash, key } = useLocation();
  const [regOpen, setRegOpen] = useState(false);

  useEffect(() => {
    if (hash === '#reg') {
      setRegOpen(true);
      const t = setTimeout(() => {
        document.getElementById('reg')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return () => clearTimeout(t);
    }
  }, [hash, key]);

  return (
    <section className="pg on">
      <div className="hero">
        <div>
          <div className="meta">
            <span className="tag">ტურნირის თარიღი მალე დაანონსდება</span>
            <a
              className="pin"
              href={LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PUB 44 — Google Maps-ში გახსნა"
            >
              <Pin />PUB 44
            </a>
          </div>
          <h1 className="ht">
            Sector<i>Hub</i>
            <em
              style={{
                color: 'var(--snow)',
                borderLeft: '4px solid var(--lime)',
                borderRadius: 4,
                paddingLeft: 12,
              }}
            >
              სპორტული ვიქტორინა
            </em>
          </h1>
          <Link className="btn big" to="/#reg">დაარეგისტრირე გუნდი</Link>
        </div>
        <Countdown />
      </div>

      <div className="mt" id="reg">
        <h2>რეგისტრაცია</h2>
        <div className="fee">
          <p>საწევრო: <em>150 ₾</em> გუნდზე - <em>50 ₾</em> ბარის ანგარიშზე გიბრუნდებათ.</p>
          <small>16 გუნდი · გუნდში მაქსიმუმ 6 მოთამაშე</small>
        </div>
        <Accordion title="გუნდის რეგისტრაცია" open={regOpen} onToggle={setRegOpen}>
          <RegistrationForm />
        </Accordion>
        <Accordion title="საბანკო რეკვიზიტები">
          <BankDetails />
        </Accordion>
      </div>

      <div className="g2 mt">
        <div className="card prize-card">
          <div className="prize-head">
            <h2>პრიზები</h2>
          </div>

          <div className="md" aria-label="საპრიზო ადგილები">
            <div className="g2c">
              <b>II</b>
              <small>ადგილი</small>
            </div>
            <div className="g1">
              <b>I</b>
              <small>ადგილი</small>
            </div>
            <div className="g3">
              <b>III</b>
              <small>ადგილი</small>
            </div>
          </div>

          <div className="prize-copy">
            <p className="prize-lead">საუკეთესო 3 გუნდი დაჯილდოვდება</p>
            <div className="prize-rows">
              <div className="prize-row">
                <span>ფულადი პრიზი</span>
                <CashIcon />
              </div>
              <div className="prize-row">
                <span>სპონსორებისგან საჩუქრები</span>
                <GiftIcon />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>ლოკაცია</h2>
          <a
            className="pin"
            href={LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--snow)', fontSize: 20, marginBottom: 6 }}
          >
            <Pin size={24} />PUB 44
          </a>
          <p style={{ color: 'var(--soft)', marginBottom: 16 }}>ზანდუკელის ქ. 1/22, თბილისი</p>
          <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.maps}>
            Google Maps-ში გახსნა
          </a>
        </div>
      </div>
    </section>
  );
}
