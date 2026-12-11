import { Link } from 'react-router-dom';
import { Wordmark, IgIcon, FbIcon, TtIcon } from './Icons.jsx';
import { C } from '../config.js';
import logo from '../../logo.png';

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <div className="fb">
              <img src={logo} alt="SectorHub" />
              <Wordmark />
            </div>
            <p className="fd">სპორტული ვიქტორინა · 16 გუნდი · გუნდში მაქსიმუმ 6 მოთამაშე</p>
            <div className="soc">
              <a href={C.ig} target="_blank" rel="noopener" aria-label="Instagram"><IgIcon /></a>
              <a href={C.fb} target="_blank" rel="noopener" aria-label="Facebook"><FbIcon /></a>
              <a href={C.tt} target="_blank" rel="noopener" aria-label="TikTok"><TtIcon /></a>
            </div>
          </div>
          <div className="fc">
            <h4>ნავიგაცია</h4>
            <Link to="/">მთავარი</Link>
            <Link to="/tournament">ტურნირი</Link>
            <Link to="/championship">ჩემპიონატი</Link>
            <Link to="/#reg">რეგისტრაცია</Link>
          </div>
          <div className="fc">
            <h4>კონტაქტი</h4>
            <a href={`tel:${C.phone.replace(/[^+\d]/g, '')}`}>{C.phone}</a>
            <a href={`mailto:${C.email}`}>{C.email}</a>
            <span>{C.venue} · {C.address}</span>
          </div>
        </div>
        <div className="fbot">
          <span>© 2026 SectorHub · ყველა უფლება დაცულია</span>
          <span>
            <Link to="/admin" style={{ color: 'inherit' }}>ადმინი</Link> · სპორტული ვიქტორინა · PUB 44
          </span>
        </div>
      </div>
    </footer>
  );
}
