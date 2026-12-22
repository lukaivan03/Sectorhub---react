import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Accordion from '../components/Accordion.jsx';
import Countdown from '../components/Countdown.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';
import BankDetails from '../components/BankDetails.jsx';
import { Pin } from '../components/Icons.jsx';
import { EVENT_TIME, LINKS } from '../config.js';
import { TOURNAMENT_2_RESULTS } from '../data/tournament2.js';

export default function Home() {
  const { hash, key } = useLocation();
  const [regOpen, setRegOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(TOURNAMENT_2_RESULTS[0] || null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    if (hash === '#reg') {
      setRegOpen(true);
      const t = setTimeout(() => document.getElementById('reg')?.scrollIntoView(), 50);
      return () => clearTimeout(t);
    }
  }, [hash, key]);

  const handleSelectTeam = (team) => {
    setSelectedTeam(team);
    setSelectedPlayer(null);
  };

  const getTeamPlayers = (team) => {
    if (!team) return [];
    const list = [
      { name: team.captain, role: 'კაპიტანი' },
      { name: team.vice, role: 'ვიცე-კაპიტანი' },
      ...team.members.map((name) => ({ name, role: 'მოთამაშე' })),
    ];
    return list.map((p, idx) => ({
      ...p,
      teamName: team.team,
      teamRank: team.rank,
      teamFinal: team.final,
      tournamentsPlayed: 1,
      wins: team.rank === 1 ? 1 : 0,
      podiums: team.rank <= 3 ? 1 : 0,
      bestRound: Object.entries(team.rounds).sort((a, b) => b[1] - a[1])[0],
      id: `${team.slug}-${idx}`,
    }));
  };

  const players = getTeamPlayers(selectedTeam);

  return (
    <section className="pg on">
      <div className="hero">
        <div>
          <div className="meta">
            <span className="tag">21 დეკემბერი 2026 · ორშაბათი, {EVENT_TIME}</span>
            <span className="pin"><Pin />PUB 44</span>
          </div>
          <h1 className="ht">
            Sector<i>Hub</i>
            <em>სპორტული ვიქტორინა</em>
          </h1>
          <Link className="btn big" to="/#reg">დაარეგისტრირე გუნდი</Link>
        </div>
        <Countdown />
      </div>

      <div className="mt" id="results">
        <h2>მე-2 ტურნირის შედეგები</h2>
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="tbl" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>#</th>
                <th>გუნდი</th>
                <th>ვინ ვარ მე?</th>
                <th>VAR-ის ჯიხური</th>
                <th>სატიტულო გზა</th>
                <th>ჰეთ-თრიკი</th>
                <th>ჯამი</th>
              </tr>
            </thead>
            <tbody>
              {TOURNAMENT_2_RESULTS.map((t) => {
                const active = selectedTeam?.slug === t.slug;
                return (
                  <tr
                    key={t.slug}
                    onClick={() => handleSelectTeam(t)}
                    style={{
                      cursor: 'pointer',
                      background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                    }}
                  >
                    <td>{t.rank}</td>
                    <td><strong>{t.team}</strong></td>
                    <td>{t.rounds['ვინ ვარ მე?']}</td>
                    <td>{t.rounds['VAR-ის ჯიხური']}</td>
                    <td>{t.rounds['სატიტულო გზა']}</td>
                    <td>{t.rounds['ჰეთ-თრიკი']}</td>
                    <td><strong>{t.final}</strong></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedTeam && (
          <div className="g2 mt">
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <h3 style={{ margin: 0 }}>{selectedTeam.team}</h3>
                  <small style={{ color: 'var(--soft)' }}>
                    მე-{selectedTeam.rank} ადგილი · საბოლოო ქულა: {selectedTeam.final} (ჯამი: {selectedTeam.total})
                  </small>
                </div>
              </div>

              {selectedTeam.achievements.length > 0 && (
                <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selectedTeam.achievements.map((a, i) => (
                    <span className="tag" key={i}>{a}</span>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 16 }}>
                <small style={{ color: 'var(--soft)', display: 'block', marginBottom: 8 }}>
                  შემადგენლობა (დააჭირე მოთამაშეს პროფილის სანახავად)
                </small>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {players.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      className={`btn ${selectedPlayer?.id === p.id ? 'big' : 'o'}`}
                      onClick={() => setSelectedPlayer(p)}
                    >
                      {p.name} · {p.role}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              {selectedPlayer ? (
                <>
                  <h3 style={{ marginTop: 0 }}>{selectedPlayer.name}</h3>
                  <p style={{ color: 'var(--soft)', marginTop: 4 }}>
                    {selectedPlayer.role} · <strong>{selectedPlayer.teamName}</strong>
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'grid', gap: 8 }}>
                    <li>ჩატარებული ტურნირები: <strong>{selectedPlayer.tournamentsPlayed}</strong></li>
                    <li>პოდიუმები (Top 3): <strong>{selectedPlayer.podiums}</strong></li>
                    <li>ტიტულები: <strong>{selectedPlayer.wins}</strong></li>
                    <li>გუნდის საბოლოო ქულა: <strong>{selectedPlayer.teamFinal}</strong></li>
                    {selectedPlayer.bestRound && (
                      <li>
                        საუკეთესო რაუნდი: <strong>{selectedPlayer.bestRound[0]}</strong> ({selectedPlayer.bestRound[1]} ქულა)
                      </li>
                    )}
                  </ul>
                </>
              ) : (
                <>
                  <h3 style={{ marginTop: 0 }}>მოთამაშის პროფილი</h3>
                  <p style={{ color: 'var(--soft)' }}>
                    აირჩიე მოთამაშე გუნდის შემადგენლობიდან, რომ ნახო მისი სტატისტიკა და წარმატებები.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt" id="reg">
        <h2>რეგისტრაცია</h2>
        <div className="fee">
          <p>საწევრო: <em>150 ₾</em> გუნდზე - <em>50 ₾</em> ბარის ანგარიშზე გიბრუნდებათ.</p>
          <small>16 გუნდი · გუნდში მაქსიმუმ 6 მოთამაშე</small>
        </div>
        <Accordion title="გუნდის რეგისტრაცია" open={regOpen} onToggle={setRegOpen}>
          <RegistrationForm />
        </Accordion>
        <Accordion title="საბანკო რეკვიზიტები">
          <BankDetails />
        </Accordion>
      </div>

      <div className="g2 mt">
        <div className="card">
          <h2>პრიზები</h2>
          <div className="md"><div className="g1">1</div><div className="g2c">2</div><div className="g3">3</div></div>
          <p style={{ color: 'var(--soft)' }}>საუკეთესო 3 გუნდი დაჯილდოვდება ფულადი პრიზითა და სპონსორებისგან საჩუქრებით.</p>
        </div>
        <div className="card">
          <h2>ლოკაცია</h2>
          <div className="pin" style={{ color: 'var(--snow)', fontSize: 20, marginBottom: 6 }}><Pin size={24} />PUB 44</div>
          <p style={{ color: 'var(--soft)', marginBottom: 16 }}>ზანდუკელის ქ. 1/22, თბილისი</p>
          <a className="btn o" target="_blank" rel="noopener noreferrer" href={LINKS.maps}>Google Maps-ში გახსნა</a>
        </div>
      </div>
    </section>
  );
}
