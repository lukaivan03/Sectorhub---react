import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import logo from '../../logo.png';

const DRAWER_LINKS = [
  { to: '/championship', label: 'ჩემპიონატი' },
  { to: '/gallery', label: 'გალერეა' },
  { to: '/about', label: 'ჩვენს შესახებ' },
  { to: '/#reg', label: 'რეგისტრაცია', isRegister: true },
];

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const top = () => window.scrollTo(0, 0);
  const on = (cond) => (cond ? 'on' : '');

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavAction = (to) => {
    setMenuOpen(false);
    if (to === '/#reg') {
      const el = document.getElementById('reg');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    top();
  };

  return (
    <header>
      <div className="w hb">
        <Link
          className="lg"
          to="/"
          onClick={() => handleNavAction('/')}
        >
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>

        <div className="header-right">
          <Link
            className="btn header-cta"
            to="/#reg"
            onClick={() => handleNavAction('/#reg')}
          >
            რეგისტრაცია
          </Link>

          <button
            type="button"
            className="burger-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="burger-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>

        <nav className="primary-nav" aria-label="მთავარი ნავიგაცია">
          <Link to="/" className={on(pathname === '/')} onClick={top}>
            მთავარი
          </Link>
          <Link
            to="/tournament"
            className={on(pathname.startsWith('/tournament') || pathname.startsWith('/team'))}
          >
            ტურნირი
          </Link>
          <Link to="/search" className={on(pathname === '/search')} onClick={top}>
            ძებნა
          </Link>

          <div className="desktop-more-links">
            <Link to="/championship" className={on(pathname === '/championship')}>
              ჩემპიონატი
            </Link>
            <Link to="/gallery" className={on(pathname === '/gallery')} onClick={top}>
              გალერეა
            </Link>
            <Link to="/about" className={on(pathname === '/about')} onClick={top}>
              ჩვენს შესახებ
            </Link>
          </div>
        </nav>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="w mobile-drawer-inner">
            {DRAWER_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`drawer-link${item.isRegister ? ' is-register' : ''}${
                  pathname === item.to ? ' on' : ''
                }`}
                onClick={() => handleNavAction(item.to)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
