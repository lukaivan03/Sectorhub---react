import { Link, useLocation } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import logo from '../../logo.png';

export default function Header() {
  const { pathname } = useLocation();
  const top = () => window.scrollTo(0, 0);
  const on = (cond) => (cond ? 'on' : '');
  return (
    <header>
      <div className="w hb">
        <Link className="lg" to="/" onClick={top}>
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'nowrap', overflowX: 'auto' }}>
          <Link to="/" className={on(pathname === '/')} onClick={top} style={{ whiteSpace: 'nowrap', fontSize: 13 }}>მთავარი</Link>
          <Link to="/tournament" className={on(pathname.startsWith('/tournament') || pathname.startsWith('/team'))} style={{ whiteSpace: 'nowrap', fontSize: 13 }}>ტურნირი</Link>
          <Link to="/championship" className={on(pathname === '/championship')} style={{ whiteSpace: 'nowrap', fontSize: 13 }}>ჩემპიონატი</Link>
          <Link to="/gallery" className={on(pathname === '/gallery')} onClick={top} style={{ whiteSpace: 'nowrap', fontSize: 13 }}>გალერეა</Link>
          <Link to="/about" className={on(pathname === '/about')} onClick={top} style={{ whiteSpace: 'nowrap', fontSize: 13 }}>ჩვენს შესახებ</Link>
        </nav>
        <Link className="btn" to="/#reg">რეგისტრაცია</Link>
      </div>
    </header>
  );
}
