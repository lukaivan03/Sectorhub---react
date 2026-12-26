import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TEAMS } from '../data.js';
import { Wordmark, TeamIcon, PlayerIcon } from './Icons.jsx';
import logo from '../../logo.png';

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

const norm = (s = '') => s.toLowerCase().trim();

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const top = () => window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  const on = (cond) => (cond ? 'on' : '');

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
  };

  useEffect(() => {
    closeSearch();
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;

    const focusTimer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);

    const onKey = (e) => {
      if (e.key === 'Escape') closeSearch();
    };

    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeSearch();
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [searchOpen]);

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
          : 2;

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
    closeSearch();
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
    closeSearch();
    navigate(first.to);
  };

  const handleSearchFocus = () => {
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

  const renderResultIcon = (kind) => {
    if (kind === 'გუნდი') return <TeamIcon size={18} />;
    if (kind === 'მოთამაშე') return <PlayerIcon size={18} />;
    return null;
  };

  return (
    <header ref={headerRef}>
      <div className="w hb">
        <Link className="lg" to="/" onClick={() => handleNavAction('/')}>
          <img src={logo} alt="SectorHub" />
          <Wordmark />
        </Link>

        <div className="hd-right">
          <button
            type="button"
            className={`hd-search-btn ${searchOpen ? 'is-open' : ''}`}
            onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
            aria-label="ძებნა"
            aria-expanded={searchOpen}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>

          <Link className="btn hd-reg" to="/#reg" onClick={() => handleNavAction('/#reg')}>
            რეგისტრაცია
          </Link>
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
          <Link to="/championship" className={on(pathname === '/championship')} onClick={() => handleNavAction('/championship')}>
            ჩემპიონატი
          </Link>
          <Link to="/gallery" className={on(pathname === '/gallery')} onClick={() => handleNavAction('/gallery')}>
            გალერეა
          </Link>
          <Link to="/about" className={on(pathname === '/about')} onClick={() => handleNavAction('/about')}>
            ჩვენს შესახებ
          </Link>
        </nav>

        {searchOpen && (
          <div className="pop-search">
            <form onSubmit={handleSubmit} className="pop-search-form" role="search">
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
              <button
                type="button"
                className="inline-search-clear"
                onClick={closeSearch}
                aria-label="დახურვა"
              >
                ✕
              </button>
            </form>

            {q.length > 0 && (
              <div className="pop-results">
                {results.length > 0 ? (
                  results.map((item) => (
                    <Link
                      key={item.id}
                      to={item.to}
                      className="pop-result"
                      onClick={closeSearch}
                    >
                      <span className="pop-result-main">
                        <span className="pop-result-title">
                          {renderResultIcon(item.kind)}
                          <b>{item.title}</b>
                        </span>
                        <small>{item.meta}</small>
                      </span>
                      <span className="pop-kind">{item.kind}</span>
                    </Link>
                  ))
                ) : (
                  <div className="pop-empty">შედეგი ვერ მოიძებნა</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
