import { Link } from 'react-router-dom';
import * as IconsModule from './Icons.jsx';
import * as ConfigModule from '../config.js';
import logo from '../../logo.png';

const Wordmark = IconsModule.Wordmark || (() => <span>SectorHub</span>);
const IgIcon = IconsModule.IgIcon || (() => <span>IG</span>);
const FbIcon = IconsModule.FbIcon || (() => <span>FB</span>);
const TtIcon = IconsModule.TtIcon || (() => <span>TT</span>);
const C = ConfigModule.C || ConfigModule.default || {};

export default function Footer() {
  const phone = C.phone || '';
  const email = C.email || '';
  const venue = C.venue || 'PUB 44';
  const address = C.address || 'ზანდუკელის ქ. 1/22, თბილისი';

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
              {C.ig && <a href={C.ig} target="_blank" rel="noopener" aria-label="Instagram"><IgIcon /></a>}
              {C.fb && <a href={C.fb} target="_blank" rel="noopener" aria-label="Facebook"><FbIcon /></a>}
              {C.tt && <a href={C.tt} target="_blank" rel="noopener" aria-label="TikTok"><TtIcon /></a>}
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
            {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
            {email && <a href={`mailto:${email}`}>{email}</a>}
            <span>{venue} · {address}</span>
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
