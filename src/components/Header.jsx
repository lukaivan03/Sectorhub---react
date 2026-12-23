import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TEAMS, RN } from '../data.js';
import { Wordmark } from './Icons.jsx';
import logo from '../../logo.png';

const T2_ROUNDS = [
  ['ვინ ვარ მე?', 10],
  ['VAR-ის ჯიხური', 10],
  ['სატიტულო გზა', 10],
  ['ჰეთ-თრიკი', 30],
];

const T2_TEAMS = [
  { k: 1, n: 'კატენაჩო', s: 41 },
  { k: 2, n: 'AFC Richmond', s: 40 },
  { k: 3, n: 'გარი ჰარისი', s: 39 },
  { k: 4, n: 'პირველი მერცხალი', s: 30 },
  { k: 5, n: 'უქიმერიონი', s: 19 },
  { k: 6, n: 'Los Santos', s: 17 },
  { k: 7, n: 'Topscorers', s: 15 },
];

const ROSTERS = {
  კატენაჩო: {
    captain: 'ლაშა გოდუაძე',
    vice: 'გაბრიელ ბერაძე',
    members: ['ილო ბაბუხადია', 'გივი კალანდაძე', 'ვალერი მინდელი', 'სოსო გაგნიძე'],
  },
  'AFC Richmond': {
    captain: 'დავით ცააძე',
    vice: 'გიორგი გრძელიძე',
    members: ['შოთა გლურჯიძე', 'ირაკლი ბედელაძე', 'ირაკლი ხასაია'],
  },
  'გარი ჰარისი': {
    captain: 'საბა გელაშვილი',
    vice: 'ბაკურ ხუბულავა',
    members: ['ბასა პაიჭაძე', 'ირაკლი მოდებაძე', 'ილია შარმანაშვილი'],
  },
  'პირველი მერცხალი': {
    captain: 'ლაშა გოგუა',
    vice: 'თორნიკე ფურცელაძე',
    members: ['ნიკა მეგრელაძე', 'გიორგი პეტაშვილი', 'თათია ქურციკიძე', 'დავით ლაბაძე'],
  },
  უქიმერიონი: {
    captain: 'გიორგი რატიშვილი',
    vice: 'ნიკოლოზ ბარნოვი',
    members: ['გიორგი იასეშვილი', 'გიორგი ბრეგვაძე', 'გიორგი ბარამიძე', 'გიორგი ბურდული'],
  },
  'Los Santos': {
    captain: 'გიორგი ლანდია',
    vice: 'ნიკოლოზ მიქავა',
    members: ['კახა თხილიშვილი', 'დავით კიკნაძე'],
  },
  Topscorers: {
    captain: 'გიორგი მომცელიძე',
    vice: 'აჩიკო ასაბაშვილი',
    members: ['დავით ცაცკრიალაშვილი', 'ტატო სიხარულიძე'],
  },
};

const DRAWER_LINKS = [
  { to: '/championship', label: 'ჩემპიონატი' },
  { to: '/gallery', label: 'გალერეა' },
  { to: '/about', label: 'ჩვენს შესახებ' },
  { to: '/#reg', label: 'რეგისტრაცია', isRegister: true },
];

const norm = (s = '') => s.toLowerCase().trim();

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);

  const top = () => window.scrollTo(0, 0);
  const on = (cond) => (cond ? 'on' : '');

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };

    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [menuOpen, searchOpen]);

  const searchIndex = useMemo(() => {
    const items = [];
    const seenTeams = new Set();

    const entries = [
      ...T2_TEAMS.map((t) => ({
        key: `t2-${t.k}`,
        name: t.n,
        tournament: 'ტურნირი II',
        score: `${t.s}/60`,
      })),
      ...TEAMS.map((t) => ({
        key: String(t.k),
        name: t.n,
        tournament: 'ტურნირი I',
        score: `${t.s}/45`,
      })),
    ];

    entries.forEach((e) => {
      if (!seenTeams.has(norm(e.name))) {
        seenTeams.add(norm(e.name));
        items.push({
          id: `team-${e.key}`,
          title: e.name,
          kind: 'გუნდი',
          meta: `${e.tournament} · ${e.score}`,
          to: `/team/${e.key}`,
        });
      }

      const roster = ROSTERS[e.name];
      if (!roster) return;
      const people = [
        roster.captain && { name: roster.captain, role: 'Captain' },
        roster.vice && { name: roster.vice, role: 'Vice-Captain' },
        ...(roster.members || []).map((name) => ({ name, role: 'მოთამაშე' })),
      ].filter(Boolean);

      people.forEach((p) => {
        items.push({
          id: `player-${e.key}-${p.name}`,
          title: p.name,
          kind: 'მოთამაშე',
          meta: `${e.name} · ${p.role}`,
          to: `/team/${e.key}`,
        });
      });
    });

    items.push(
      {
        id: 'tour-1',
        title: 'ტურნირი I',
        kind: 'ტურნირი',
        meta: '30 ნოემბერი 2026 · Pub 44',
        to: '/tournament',
      },
      {
        id: 'tour-2',
        title: 'ტურნირი II',
        kind: 'ტურნირი',
        meta: '21 დეკემბერი 2026 · Pub 44',
        to: '/tournament',
      }
    );

    [...RN, ...T2_ROUNDS].forEach(([rName, pts], idx) => {
      items.push({
        id: `round-${idx}-${rName}`,
        title: rName,
        kind: 'რაუნდი',
        meta: `მაქს. ${pts} ქულა`,
        to: '/tournament',
      });
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = norm(query);
    if (!q) return searchIndex.slice(0, 6);
    return searchIndex
      .filter(
        (item) =>
          norm(item.title).includes(q) ||
          norm(item.kind).includes(q) ||
          norm(item.meta).includes(q)
      )
      .slice(0, 8);
  }, [query, searchIndex]);

  const handleNavAction = (to) => {
    setMenuOpen(false);
    setSearchOpen(false);
    if (to === '/#reg') {
      const el = document.getElementById('reg');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    top();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const first = results[0];
    setSearchOpen(false);
    if (first) {
      navigate(first.to);
    } else {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header ref={headerRef}>
      <div className="w hb">
        <Link className="lg" to="/" onClick={() => handleNavAction('/')}>
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>

        <nav className="nav-clean" aria-label="მთავარი ნავიგაცია">
          <Link to="/" className={on(pathname === '/')} onClick={() => handleNavAction('/')}>
            მთავარი
          </Link>
          <Link
            to="/tournament"
            className={on(pathname.startsWith('/tournament') || pathname.startsWith('/team'))}
            onClick={() => handleNavAction('/tournament')}
          >
            ტურნირი
          </Link>

          <span className="nav-desktop-extra">
            <Link to="/championship" className={on(pathname === '/championship')} onClick={() => handleNavAction('/championship')}>
              ჩემპიონატი
            </Link>
            <Link to="/gallery" className={on(pathname === '/gallery')} onClick={() => handleNavAction('/gallery')}>
              გალერეა
            </Link>
            <Link to="/about" className={on(pathname === '/about')} onClick={() => handleNavAction('/about')}>
              ჩვენს შესახებ
            </Link>
          </span>
        </nav>

        <div className="hd-actions">
          <button
            type="button"
            className={`icon-search-btn${searchOpen ? ' is-open' : ''}`}
            aria-expanded={searchOpen}
            aria-controls="header-search-pop"
            aria-label="ძებნა"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMenuOpen(false);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>

          <Link className="btn hd-reg" to="/#reg" onClick={() => handleNavAction('/#reg')}>
            რეგისტრაცია
          </Link>

          <div className="menu-anchor">
            <button
              type="button"
              className={`burger-clean${menuOpen ? ' is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="header-menu-pop"
              aria-label={menuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
            >
              <span className="burger-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>

            {menuOpen && (
              <div id="header-menu-pop" className="pop-menu" role="menu">
                {DRAWER_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`pop-item${item.isRegister ? ' is-reg' : ''}${
                      pathname === item.to ? ' on' : ''
                    }`}
                    onClick={() => handleNavAction(item.to)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {searchOpen && (
          <div id="header-search-pop" className="pop-search">
            <form onSubmit={handleSubmit} className="pop-search-form">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="მაგ: კატენაჩო, ლაშა გოდუაძე..."
                aria-label="ძებნა გუნდებში და მოთამაშეებში"
              />
              {query && (
                <button
                  type="button"
                  className="pop-clear"
                  onClick={() => setQuery('')}
                  aria-label="გასუფთავება"
                >
                  ✕
                </button>
              )}
            </form>

            <div className="pop-results">
              {results.length > 0 ? (
                results.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="pop-result"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                    }}
                  >
                    <span className="pop-result-main">
                      <b>{item.title}</b>
                      <small>{item.meta}</small>
                    </span>
                    <span className="pop-kind">{item.kind}</span>
                  </Link>
                ))
              ) : (
                <div className="pop-empty">შედეგი ვერ მოიძებნა</div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
