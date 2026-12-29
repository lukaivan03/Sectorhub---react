import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../supabase.js';
import { ADMIN_EMAILS } from '../config.js';

const isAdmin = (u) => !!u && ADMIN_EMAILS.includes((u.email || '').toLowerCase());

const CSV_COLS = [
  'team_name',
  'captain_name',
  'captain_phone',
  'captain_email',
  'captain_social',
  'vice_captain_name',
  'other_members',
  'status',
  'created_at',
];

const VIEWS = [
  ['all', 'ყველა'],
  ['cap', 'კაპიტნები'],
  ['phone', 'ნომრები'],
  ['mail', 'მეილები'],
  ['players', 'მოთამაშეები'],
];

const BG_WATERMARK =
  `radial-gradient(circle at 50% 45%, rgba(11,18,32,.38) 0%, rgba(11,18,32,.88) 72%, rgba(11,18,32,.97) 100%),` +
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Cg fill='none' stroke='%23293a5c' stroke-width='26' opacity='0.42'%3E%3Ccircle cx='200' cy='200' r='148' stroke-dasharray='158 20'/%3E%3Cpath d='M200 52a148 148 0 0 1 128 74' stroke='%2389b316' opacity='0.55'/%3E%3Ccircle cx='200' cy='200' r='52' fill='%231b2944' stroke='none'/%3E%3C/g%3E%3C/svg%3E")`;

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
    </svg>
  );
}

function BrandLogo() {
  return (
    <div className="sh-admin-logo">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" strokeWidth="6" aria-hidden="true">
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeDasharray="13.5 1.6" />
        <path d="M16 4a12 12 0 0 1 10.4 6" stroke="#ccff33" />
        <circle cx="16" cy="16" r="4" fill="currentColor" />
      </svg>
      <span><b>Sector</b><i>Hub</i></span>
    </div>
  );
}

export default function Admin() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  const admin = isAdmin(user);

  return (
    <section className="pg on sh-admin-pg" style={{ backgroundImage: BG_WATERMARK }}>
      <style>{`
        .sh-admin-pg {
          position: relative;
          background-repeat: no-repeat;
          background-position: center 220px;
          background-size: min(92vw, 540px);
          border-radius: 20px;
          padding-bottom: 48px;
        }
        .sh-admin-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .sh-admin-logo {
          font-family: Poppins, sans-serif;
          font-size: 19px;
          font-weight: 300;
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }
        .sh-admin-logo b { font-weight: 700; }
        .sh-admin-logo i { font-style: normal; color: #ccff33; }
        .sh-admin-search {
          flex: 1;
          min-width: 200px;
          max-width: 360px;
          margin-left: auto;
          height: 40px;
          border-radius: 20px;
          border: 1px solid var(--line, #22304a);
          background: rgba(17, 26, 44, .92);
          padding: 0 14px;
          font-size: 15px;
          color: inherit;
        }
        .sh-admin-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 10px;
        }
        .sh-admin-chip {
          min-height: 36px;
          padding: 0 12px;
          border-radius: 18px;
          border: 1px solid var(--line, #22304a);
          background: rgba(17, 26, 44, .92);
          font-size: 12.5px;
          font-weight: 700;
          color: inherit;
          cursor: pointer;
        }
        .sh-admin-chip[aria-pressed="true"] {
          background: #ccff33;
          color: #0b1220;
          border-color: #ccff33;
        }
        .sh-admin-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }
        .sh-csv-btn {
          min-height: 38px;
          padding: 0 16px;
          border-radius: 14px;
          border: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .88);
          color: #ccff33;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
        }
        .sh-csv-btn:hover {
          background: #ccff33;
          color: #0b1220;
        }
        .sh-admin-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 12px;
        }
        .sh-team-card {
          position: relative;
          overflow: hidden;
          background: rgba(17, 26, 44, .92);
          border: 1.5px solid var(--line, #22304a);
          border-radius: 18px;
          padding: 0 12px 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          backdrop-filter: blur(4px);
        }
        .sh-team-name {
          border: 0;
          background: #ccff33;
          color: #0b1220;
          margin: 0 -12px;
          padding: 10px 12px;
          border-radius: 15px 15px 0 0;
          font-weight: 800;
          font-size: 15px;
          line-height: 1.3;
          text-align: left;
          cursor: pointer;
          overflow-wrap: anywhere;
        }
        .sh-field {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }
        .sh-field > span,
        .sh-field > a {
          flex: 1;
          min-width: 0;
          font-size: 12.5px;
          color: inherit;
          text-decoration: none;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .sh-field > a {
          background: rgba(27, 39, 64, .95);
          border-radius: 10px;
          padding: 7px 9px;
          font-weight: 700;
        }
        .sh-copy-btn {
          flex: none;
          width: 32px;
          height: 32px;
          border-radius: 10px;
          border: 1px solid var(--line, #22304a);
          background: transparent;
          color: inherit;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .sh-copy-btn:hover { border-color: #ccff33; }
        .sh-members-box {
          font-size: 12.5px;
          line-height: 1.65;
          color: var(--mute, #9aa6bd);
          background: rgba(27, 39, 64, .75);
          border-radius: 10px;
          padding: 8px 10px;
          overflow-wrap: anywhere;
        }
        .sh-status-btn {
          min-height: 34px;
          border-radius: 16px;
          border: 1.5px solid #ffb454;
          background: transparent;
          color: #ffb454;
          font-size: 12px;
          font-weight: 800;
          margin-top: auto;
          cursor: pointer;
        }
        .sh-status-btn.paid {
          border-color: #ccff33;
          color: #ccff33;
        }
        .sh-sheet-backdrop {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: rgba(0, 0, 0, .68);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 12px;
        }
        .sh-sheet {
          width: 100%;
          max-width: 520px;
          max-height: 84vh;
          overflow: auto;
          background: #111a2c;
          border: 1px solid #22304a;
          border-radius: 22px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
      `}</style>

      <div className="sh-admin-top">
        <BrandLogo />
        <h1 style={{ margin: 0, fontSize: 20 }}>
          {admin ? 'ადმინის პანელი' : 'ადმინის შესვლა'}
        </h1>
      </div>

      {user === undefined ? (
        <p>იტვირთება...</p>
      ) : admin ? (
        <Panel />
      ) : (
        <Login />
      )}
    </section>
  );
}

function Login() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: pass,
    });
    if (error || !isAdmin(data.user)) {
      if (!error) await supabase.auth.signOut();
      setErr('არასწორი ელ-ფოსტა ან პაროლი');
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }}>
      <label>ელ-ფოსტა</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="username"
        required
      />
      <label>პაროლი</label>
      <input
        type="password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        autoComplete="current-password"
        required
      />
      <button className="btn sub" type="submit" disabled={busy}>
        {busy ? 'შესვლა...' : 'შესვლა'}
      </button>
      {err && <div className="err">{err}</div>}
    </form>
  );
}

function Panel() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [view, setView] = useState('all');
  const [payFilter, setPayFilter] = useState('all');
  const [err, setErr] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [selected, setSelected] = useState(null);
  const [armedId, setArmedId] = useState(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setErr(error.message);
    else {
      setErr('');
      setRows(data || []);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const paidCount = useMemo(
    () => rows.filter((r) => r.status === 'paid').length,
    [rows]
  );

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (payFilter === 'paid' && r.status !== 'paid') return false;
      if (payFilter === 'unpaid' && r.status === 'paid') return false;
      if (!s) return true;
      const members = Array.isArray(r.other_members) ? r.other_members.join(' ') : '';
      return [
        r.team_name,
        r.captain_name,
        r.captain_phone,
        r.captain_email,
        r.captain_social,
        r.vice_captain_name,
        members,
      ]
        .join(' ')
        .toLowerCase()
        .includes(s);
    });
  }, [rows, q, payFilter]);

  const copyText = async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(String(text));
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1200);
    } catch {
      setErr('კოპირება ვერ მოხერხდა');
    }
  };

  const toggleStatus = async (r) => {
    const nextStatus = r.status === 'paid' ? 'pending' : 'paid';
    const { error } = await supabase
      .from('registrations')
      .update({ status: nextStatus })
      .eq('id', r.id);
    if (error) {
      setErr(error.message);
      return;
    }
    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: nextStatus } : x)));
    setSelected((prev) => (prev && prev.id === r.id ? { ...prev, status: nextStatus } : prev));
  };

  const setStatusDirect = async (r, nextStatus) => {
    const { error } = await supabase
      .from('registrations')
      .update({ status: nextStatus })
      .eq('id', r.id);
    if (error) {
      setErr(error.message);
      return;
    }
    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: nextStatus } : x)));
    setSelected((prev) => (prev && prev.id === r.id ? { ...prev, status: nextStatus } : prev));
  };

  const remove = async (r) => {
    if (armedId !== r.id) {
      setArmedId(r.id);
      setTimeout(() => setArmedId((prev) => (prev === r.id ? null : prev)), 3000);
      return;
    }
    const { error } = await supabase.from('registrations').delete().eq('id', r.id);
    if (error) {
      setErr(error.message);
      return;
    }
    setRows((prev) => prev.filter((x) => x.id !== r.id));
    setArmedId(null);
    setSelected((prev) => (prev && prev.id === r.id ? null : prev));
  };

  const exportCsv = () => {
    const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const body = shown
      .map((r) =>
        CSV_COLS.map((h) =>
          esc(h === 'other_members' ? (r[h] || []).join('; ') : r[h])
        ).join(',')
      )
      .join('\n');
    const blob = new Blob(['\ufeff' + CSV_COLS.join(',') + '\n' + body], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'registrations.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const renderField = (r, type) => {
    if (type === 'cap') {
      return (
        <div className="sh-field">
          <span>{r.captain_name || '-'}</span>
          <button
            type="button"
            className="sh-copy-btn"
            onClick={() => copyText(r.captain_name, `${r.id}-cap`)}
            aria-label="კაპიტნის კოპირება"
          >
            {copiedKey === `${r.id}-cap` ? '✓' : <CopyIcon />}
          </button>
        </div>
      );
    }
    if (type === 'phone') {
      return (
        <div className="sh-field">
          <a href={`tel:${r.captain_phone}`}>{r.captain_phone || '-'}</a>
          <button
            type="button"
            className="sh-copy-btn"
            onClick={() => copyText(r.captain_phone, `${r.id}-phone`)}
            aria-label="ნომრის კოპირება"
          >
            {copiedKey === `${r.id}-phone` ? '✓' : <CopyIcon />}
          </button>
        </div>
      );
    }
    if (type === 'mail') {
      return (
        <div className="sh-field">
          <a href={`mailto:${r.captain_email}`} title={r.captain_email}>
            {r.captain_email || '-'}
          </a>
          <button
            type="button"
            className="sh-copy-btn"
            onClick={() => copyText(r.captain_email, `${r.id}-mail`)}
            aria-label="ელ-ფოსტის კოპირება"
          >
            {copiedKey === `${r.id}-mail` ? '✓' : <CopyIcon />}
          </button>
        </div>
      );
    }
    const members = Array.isArray(r.other_members) ? r.other_members : [];
    const text = [
      r.vice_captain_name ? `ვიცე-კაპ.: ${r.vice_captain_name}` : '',
      ...members,
    ]
      .filter(Boolean)
      .join(', ');
    return (
      <>
        <div className="sh-members-box">
          {r.vice_captain_name && <div><b>ვიცე-კაპ.:</b> {r.vice_captain_name}</div>}
          <div>{members.length ? members.join(', ') : 'წევრები მითითებული არ არის'}</div>
        </div>
        <div className="sh-field">
          <span />
          <button
            type="button"
            className="sh-copy-btn"
            onClick={() => copyText(text, `${r.id}-players`)}
            aria-label="წევრების კოპირება"
          >
            {copiedKey === `${r.id}-players` ? '✓' : <CopyIcon />}
          </button>
        </div>
      </>
    );
  };

  return (
    <>
      <div className="sh-admin-top">
        <input
          className="sh-admin-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ძებნა: გუნდი, კაპიტანი, ტელეფონი, ელ-ფოსტა"
        />
        <button className="btn g" type="button" onClick={() => supabase.auth.signOut()}>
          გასვლა
        </button>
      </div>

      <div className="sh-admin-tabs">
        {VIEWS.map(([k, label]) => (
          <button
            key={k}
            type="button"
            className="sh-admin-chip"
            aria-pressed={view === k}
            onClick={() => setView(k)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="sh-admin-actions">
        <button
          type="button"
          className="sh-admin-chip"
          aria-pressed={payFilter === 'all'}
          onClick={() => setPayFilter('all')}
        >
          სულ {rows.length}
        </button>
        <button
          type="button"
          className="sh-admin-chip"
          aria-pressed={payFilter === 'unpaid'}
          onClick={() => setPayFilter('unpaid')}
        >
          გადაუხდელია {rows.length - paidCount}
        </button>
        <button
          type="button"
          className="sh-admin-chip"
          aria-pressed={payFilter === 'paid'}
          onClick={() => setPayFilter('paid')}
        >
          გადახდილია {paidCount}
        </button>
        <button type="button" className="sh-csv-btn" onClick={exportCsv}>
          CSV ექსპორტი
        </button>
      </div>

      {err && <div className="err">{err}</div>}

      <div className="sh-admin-grid">
        {shown.map((r) => {
          const isPaid = r.status === 'paid';
          return (
            <article className="sh-team-card" key={r.id}>
              <button
                type="button"
                className="sh-team-name"
                onClick={() => setSelected(r)}
              >
                {r.team_name}
              </button>

              {view === 'all' ? (
                <>
                  {renderField(r, 'cap')}
                  {renderField(r, 'phone')}
                  {renderField(r, 'mail')}
                </>
              ) : (
                renderField(r, view)
              )}

              <button
                type="button"
                className={`sh-status-btn ${isPaid ? 'paid' : ''}`}
                onClick={() => toggleStatus(r)}
              >
                {isPaid ? '✓ გადახდილია' : 'გადაუხდელია'}
              </button>
            </article>
          );
        })}
      </div>

      {selected && (
        <div
          className="sh-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div className="sh-sheet" onClick={(e) => e.stopPropagation()}>
            <strong style={{ fontSize: 21, color: '#ccff33' }}>{selected.team_name}</strong>
            <div><b>კაპიტანი:</b> {selected.captain_name || '-'}</div>
            <div><b>ტელეფონი:</b> {selected.captain_phone || '-'}</div>
            <div><b>ელ-ფოსტა:</b> {selected.captain_email || '-'}</div>
            <div><b>ბმული:</b> {selected.captain_social || '-'}</div>
            <div><b>ვიცე-კაპიტანი:</b> {selected.vice_captain_name || '-'}</div>
            <div>
              <b>წევრები:</b>{' '}
              {(selected.other_members || []).length
                ? (selected.other_members || []).join(', ')
                : '-'}
            </div>
            <div>
              <b>თარიღი:</b>{' '}
              {selected.created_at
                ? new Date(selected.created_at).toLocaleString('ka-GE')
                : '-'}
            </div>

            <label style={{ marginTop: 4 }}>სტატუსი</label>
            <select
              value={selected.status || 'pending'}
              onChange={(e) => setStatusDirect(selected, e.target.value)}
            >
              <option value="pending">pending</option>
              <option value="paid">paid</option>
            </select>

            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button
                type="button"
                className="btn g"
                style={{ flex: 1 }}
                onClick={() => remove(selected)}
              >
                {armedId === selected.id ? 'დადასტურება' : 'წაშლა'}
              </button>
              <button
                type="button"
                className="btn sub"
                style={{ flex: 1 }}
                onClick={() => setSelected(null)}
              >
                დახურვა
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
