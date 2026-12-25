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
  const [query, setQuery] = useState('');

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const top = () => window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  const on = (cond) => (cond ? 'on' : '');

  useEffect(() => {
    setMenuOpen(false);
    setQuery('');
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !query) return;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setQuery('');
      }
    };

    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [menuOpen, query]);

  const searchIndex = useMemo(() => {
    const items = [];
    const seenTeams = new Set();
    const seenPlayers = new Set();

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
      const teamKey = norm(e.name);
      if (!seenTeams.has(teamKey)) {
        seenTeams.add(teamKey);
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
        const playerKey = `${teamKey}::${norm(p.name)}::${norm(p.role)}`;
        if (seenPlayers.has(playerKey)) return;
        seenPlayers.add(playerKey);

        items.push({
          id: `player-${e.key}-${p.name}-${p.role}`,
          title: p.name,
          kind: 'მოთამაშე',
          meta: `${e.name} · ${p.role}`,
          to: `/team/${e.key}`,
        });
      });
    });

    items.push(
      { id: 'tour-1', title: 'ტურნირი I', kind: 'ტურნირი', meta: '30 ნოემბერი 2026', to: '/tournament' },
      { id: 'tour-2', title: 'ტურნირი II', kind: 'ტურნირი', meta: '21 დეკემბერი 2026', to: '/tournament' }
    );

    [...RN, ...T2_ROUNDS].forEach(([rName, pts], idx) => {
      items.push({
        id: `round-${idx}-${rName}`,
        title: rName,
        kind: 'რაუნდი',
        meta: `${pts} ქულა`,
        to: '/tournament',
      });
    });

    return items;
  }, []);

  const q = norm(query);
  const results = useMemo(() => {
    if (!q) return [];

    const scoreItem = (item) => {
      const title = norm(item.title);
      const words = title.split(/[\s\-–—/·(),.]+/).filter(Boolean);
      const meta = norm(item.meta);
      const kind = norm(item.kind);

      let rank = -1;
      if (title.startsWith(q)) rank = 0;
      else if (words.some((w) => w.startsWith(q))) rank = 1;
      else if (title.includes(q)) rank = 2;
      else if (kind.includes(q) || meta.includes(q)) rank = 3;

      if (rank === -1) return null;

      const kindOrder =
        item.kind === 'გუნდი'
          ? 0
          : item.kind === 'მოთამაშე'
          ? 1
          : item.kind === 'ტურნირი'
          ? 2
          : 3;

      return { item, rank, kindOrder, title };
    };

    return searchIndex
      .map(scoreItem)
      .filter(Boolean)
      .sort(
        (a, b) =>
          a.rank - b.rank ||
          a.kindOrder - b.kindOrder ||
          a.title.localeCompare(b.title, 'ka')
      )
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [q, searchIndex]);

  const handleNavAction = (to) => {
    setMenuOpen(false);
    setQuery('');
    if (to === '/#reg') {
      const el = document.getElementById('reg');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    top();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const first = results[0];
    if (!first) return;
    setQuery('');
    navigate(first.to);
  };

  const handleSearchFocus = () => {
    setMenuOpen(false);
    const resetX = () => {
      window.scrollTo({ top: window.scrollY, left: 0, behavior: 'auto' });
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
    };
    requestAnimationFrame(() => {
      resetX();
      setTimeout(resetX, 120);
    });
  };

  return (
    <header ref={headerRef}>
      <div className="w hb">
        <Link className="lg" to="/" onClick={() => handleNavAction('/')}>
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>

        <div className="hd-right">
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
              onClick={() => setMenuOpen((prev) => !prev)}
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

        <nav className="sub-nav" aria-label="ნავიგაცია">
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

          <form onSubmit={handleSubmit} className="inline-search" role="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
            <input
              ref={searchInputRef}
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              value={query}
              onFocus={handleSearchFocus}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ძებნა..."
              aria-label="ძებნა"
            />
            {query && (
              <button
                type="button"
                className="inline-search-clear"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="გასუფთავება"
              >
                ✕
              </button>
            )}
          </form>
        </nav>

        {q.length > 0 && (
          <div className="pop-search">
            <div className="pop-results">
              {results.length > 0 ? (
                results.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="pop-result"
                    onClick={() => setQuery('')}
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
