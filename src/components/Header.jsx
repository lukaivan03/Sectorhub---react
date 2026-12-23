import { Link, useLocation } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import logo from '../../logo.png';

const NAV_ITEMS = [
  { to: '/', label: 'მთავარი', match: (p) => p === '/', scrollTop: true },
  {
    to: '/tournament',
    label: 'ტურნირი',
    match: (p) => p.startsWith('/tournament') || p.startsWith('/team'),
    scrollTop: false,
  },
  { to: '/championship', label: 'ჩემპიონატი', match: (p) => p === '/championship', scrollTop: false },
  { to: '/gallery', label: 'გალერეა', match: (p) => p === '/gallery', scrollTop: true },
  { to: '/about', label: 'ჩვენს შესახებ', match: (p) => p === '/about', scrollTop: true },
];

export default function Header() {
  const { pathname } = useLocation();
  const top = () => window.scrollTo(0, 0);

  return (
    <header>
      <div className="w hb">
        <Link className="lg" to="/" onClick={top}>
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>

        <nav className="nav-track" aria-label="მთავარი ნავიგაცია">
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={isActive ? 'on' : undefined}
                aria-current={isActive ? 'page' : undefined}
                onClick={item.scrollTop ? top : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link className="btn nav-cta" to="/#reg">
          რეგისტრაცია
        </Link>
      </div>
    </header>
  );
}
