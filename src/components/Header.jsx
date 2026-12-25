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

        <div className="hd-bottom">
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
        </div>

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
