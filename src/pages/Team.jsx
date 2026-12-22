      <div className="g2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2 style={{ fontSize: 20 }}>ისტორია და მიღწევები</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            <div className="stat" style={{ margin: 0 }}>
              <div><small>ტიტული</small><b>{wins}</b></div>
              <div><small>Top 3</small><b>{podiums}</b></div>
            </div>
          </div>
          {history.map((h) => (
            <div className="tr" key={h.id} style={{ marginTop: 8 }}>
              <span className={`sq ${medal(h.rank)}`}>#{h.rank}</span>
              <span className="n">
                <b>{h.title.split(' · ')[0]}</b>
                <small>{h.title.split(' · ')[1]}</small>
              </span>
              <span className="s">
                <b>{h.score}/{h.max}</b>
              </span>
            </div>
          ))}
        </div>

        <div className="card">
          <h2 style={{ fontSize: 20 }}>შემადგენლობა</h2>
          {players.length > 0 ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 8, marginBottom: 14 }}>
                {players.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    className={`btn ${selectedPlayer?.id === p.id ? '' : 'o'}`}
                    style={{ justifyContent: 'space-between', padding: '0 12px' }}
                    onClick={() => setSelectedPlayerId(p.id)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                    {p.role !== 'მოთამაშე' && (
                      <small style={{ opacity: 0.85, fontSize: 11 }}>
                        {p.role === 'კაპიტანი' ? 'C' : 'VC'}
                      </small>
                    )}
                  </button>
                ))}
              </div>

              {selectedPlayer && (
                <div className="card">
                  <div className="rr" style={{ marginBottom: 10 }}>
                    <b style={{ fontSize: 16 }}>{selectedPlayer.name}</b>
                    <span>{selectedPlayer.role}</span>
                  </div>
                  <div className="stat" style={{ gridTemplateColumns: '1fr 1fr', margin: 0 }}>
                    <div><small>ტურნირი</small><b>{selectedPlayer.tournamentsPlayed}</b></div>
                    <div><small>Top 3 / ტიტული</small><b>{selectedPlayer.podiums} / {selectedPlayer.wins}</b></div>
                    <div><small>გუნდური ქულა</small><b>{selectedPlayer.totalPoints}</b></div>
                    <div><small>საუკეთესო</small><b>{selectedPlayer.bestRound.split(' (')[0]}</b></div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <p style={{ color: 'var(--mut)' }}>შემადგენლობა ჯერ არ დამატებულა.</p>
          )}
        </div>
      </div>
