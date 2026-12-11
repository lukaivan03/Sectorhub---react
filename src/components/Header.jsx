import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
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
        <nav>
          <Link to="/" className={on(pathname === '/')} onClick={top}>მთავარი</Link>
          <Link to="/tournament" className={on(pathname.startsWith('/tournament') || pathname.startsWith('/team'))}>ტურნირი</Link>
          <Link to="/championship" className={on(pathname === '/championship')}>ჩემპიონატი</Link>
          <Link to="/about" className={on(pathname === '/about')} onClick={top}>ჩვენს შესახებ</Link>
        </nav>
        <Link className="btn" to="/#reg">რეგისტრაცია</Link>
      </div>
    </header>
  );
}
