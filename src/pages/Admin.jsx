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
  `radial-gradient(circle at 50% 45%, rgba(11,18,32,.36) 0%, rgba(11,18,32,.88) 72%, rgba(11,18,32,.97) 100%),` +
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cg opacity='0.14'%3E%3Cpath d='M100 12 A88 88 0 0 1 176.2 56 L146.8 73 A54 54 0 0 0 100 46 Z' fill='%23ccff33'/%3E%3Cpath d='M181 64.5 A88 88 0 0 1 181 135.5 L151.6 118.5 A54 54 0 0 0 151.6 81.5 Z' fill='%23f3f5f9'/%3E%3Cpath d='M176.2 144 A88 88 0 0 1 100 188 L100 154 A54 54 0 0 0 146.8 127 Z' fill='%23f3f5f9'/%3E%3Cpath d='M100 188 A88 88 0 0 1 23.8 144 L53.2 127 A54 54 0 0 0 100 154 Z' fill='%23f3f5f9'/%3E%3Cpath d='M19 135.5 A88 88 0 0 1 19 64.5 L48.4 81.5 A54 54 0 0 0 48.4 118.5 Z' fill='%23f3f5f9'/%3E%3Cpath d='M23.8 56 A88 88 0 0 1 100 12 L100 46 A54 54 0 0 0 53.2 73 Z' fill='%23f3f5f9'/%3E%3Ccircle cx='100' cy='100' r='32' fill='%230b1220'/%3E%3Cpolygon points='100,77 122,93 114,119 86,119 78,93' fill='%23f3f5f9'/%3E%3Cline x1='100' y1='77' x2='100' y2='68' stroke='%23f3f5f9' strokeWidth='4'/%3E%3Cline x1='122' y1='93' x2='131' y2='90' stroke='%23f3f5f9' strokeWidth='4'/%3E%3Cline x1='114' y1='119' x2='120' y2='127' stroke='%23f3f5f9' strokeWidth='4'/%3E%3Cline x1='86' y1='119' x2='80' y2='127' stroke='%23f3f5f9' strokeWidth='4'/%3E%3Cline x1='78' y1='93' x2='69' y2='90' stroke='%23f3f5f9' strokeWidth='4'/%3E%3C/g%3E%3C/svg%3E")`;

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
    </svg>
  );
}

function SectorHubLogo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M100 12 A88 88 0 0 1 176.2 56 L146.8 73 A54 54 0 0 0 100 46 Z" fill="#ccff33" />
      <path d="M181 64.5 A88 88 0 0 1 181 135.5 L151.6 118.5 A54 54 0 0 0 151.6 81.5 Z" fill="#f3f5f9" />
      <path d="M176.2 144 A88 88 0 0 1 100 188 L100 154 A54 54 0 0 0 146.8 127 Z" fill="#f3f5f9" />
      <path d="M100 188 A88 88 0 0 1 23.8 144 L53.2 127 A54 54 0 0 0 100 154 Z" fill="#f3f5f9" />
      <path d="M19 135.5 A88 88 0 0 1 19 64.5 L48.4 81.5 A54 54 0 0 0 48.4 118.5 Z" fill="#f3f5f9" />
      <path d="M23.8 56 A88 88 0 0 1 100 12 L100 46 A54 54 0 0 0 53.2 73 Z" fill="#f3f5f9" />
      <circle cx="100" cy="100" r="32" fill="#0b1220" />
      <polygon points="100,77 122,93 114,119 86,119 78,93" fill="#f3f5f9" />
      <line x1="100" y1="77" x2="100" y2="68" stroke="#f3f5f9" strokeWidth="4" />
      <line x1="122" y1="93" x2="131" y2="90" stroke="#f3f5f9" strokeWidth="4" />
      <line x1="114" y1="119" x2="120" y2="127" stroke="#f3f5f9" strokeWidth="4" />
      <line x1="86" y1="119" x2="80" y2="127" stroke="#f3f5f9" strokeWidth="4" />
      <line x1="78" y1="93" x2="69" y2="90" stroke="#f3f5f9" strokeWidth="4" />
    </svg>
  );
}

/**
 * განაცხადის სტრუქტურის მიხედვით (მაქსიმუმ 6 მოთამაშე):
 * 1. კაპიტანი
 * 2. ვიცე-კაპიტანი
 * 3-6. დანარჩენი წევრები (other_members)
 */
function getRosterSlots(r) {
  const slots = [];
  const cap = String(r.captain_name || '').trim();
  const vice = String(r.vice_captain_name || '').trim();
  const others = Array.isArray(r.other_members)
    ? r.other_members.map((m) => String(m || '').trim()).filter(Boolean)
    : [];

  slots.push({ role: 'კაპიტანი', name: cap || '—' });
  slots.push({ role: 'ვიცე-კაპ.', name: vice || '—' });

  for (let i = 0; i < 4; i++) {
    slots.push({ role: 'მოთამაშე', name: others[i] || '—' });
  }
  return slots;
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
    <section className="pg on sh-l4-pg" style={{ backgroundImage: BG_WATERMARK }}>
      <style>{`
        .sh-l4-pg {
          position: relative;
          background-repeat: no-repeat;
          background-position: center 240px;
          background-size: min(92vw, 520px);
          border-radius: 20px;
          padding-bottom: 48px;
        }
        .sh-l4-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 10px;
        }
        .sh-l4-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }
        .sh-l4-brand h1 {
          margin: 0;
          font-size: 16.5px;
          line-height: 1.2;
          font-family: 'Noto Sans Georgian', sans-serif;
          white-space: nowrap;
        }
        .sh-l4-brand b { font-family: Poppins, sans-serif; font-weight: 700; }
        .sh-l4-brand i { font-style: normal; font-family: Poppins, sans-serif; color: #ccff33; }

        .sh-l4-logout {
          flex: none;
          min-height: 32px;
          padding: 0 12px;
          border-radius: 12px;
          border: 1.5px solid rgba(154, 166, 189, .45);
          background: rgba(17, 26, 44, .92);
          color: #f3f5f9;
          font-size: 11.5px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
        }
        .sh-l4-logout:hover { border-color: #ccff33; color: #ccff33; }

        .sh-l4-toolbar {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 8px;
        }
        .sh-l4-search {
          flex: 1;
          min-width: 0;
          height: 35px;
          border-radius: 14px;
          border: 1px solid rgba(154, 166, 189, .32);
          background: rgba(17, 26, 44, .92);
          padding: 0 12px;
          font-size: 12px;
          color: #ffffff;
        }

        .sh-l4-views {
          display: flex;
          flex-wrap: nowrap;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .sh-l4-views::-webkit-scrollbar { display: none; }

        .sh-l4-divider {
          height: 1px;
          background: rgba(154, 166, 189, .28);
          margin: 9px 0;
        }

        .sh-l4-chip {
          flex: none;
          min-height: 29px;
          padding: 0 7.5px;
          border-radius: 12px;
          border: 1.5px solid rgba(154, 166, 189, .32);
          background: rgba(17, 26, 44, .92);
          font-size: 10px;
          font-weight: 700;
          color: #ffffff;
          white-space: nowrap;
          cursor: pointer;
        }
        .sh-l4-chip[aria-pressed="true"] {
          background: rgba(204, 255, 51, .14);
          color: #ccff33;
          border-color: #ccff33;
        }

        .sh-l4-pay-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .sh-l4-pay-chip {
          flex: 1 1 auto;
          min-height: 37px;
          padding: 0 11px;
          border-radius: 13px;
          border: 1.5px solid rgba(154, 166, 189, .38);
          background: rgba(17, 26, 44, .94);
          font-size: 13.5px;
          font-weight: 800;
          color: #ffffff;
          white-space: nowrap;
          cursor: pointer;
        }
        .sh-l4-pay-chip[aria-pressed="true"] {
          background: rgba(204, 255, 51, .16);
          color: #ccff33;
          border-color: #ccff33;
        }

        .sh-l4-csv {
          flex: none;
          min-height: 35px;
          padding: 0 12px;
          border-radius: 12px;
          border: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .9);
          color: #ccff33;
          font-size: 11.5px;
          font-weight: 800;
          white-space: nowrap;
          cursor: pointer;
        }
        .sh-l4-csv:hover {
          background: #ccff33;
          color: #0b1220;
        }

        .sh-l4-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-top: 10px;
        }
        @media (min-width: 860px) {
          .sh-l4-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }

        .sh-l4-card {
          position: relative;
          overflow: hidden;
          background: rgba(17, 26, 44, .95);
          border: 1.5px solid #ccff33;
          border-radius: 4px 22px 4px 22px;
          padding: 0 9px 9px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          backdrop-filter: blur(4px);
        }

        /* ზედა მარჯვენა „რეგისტრაცია“ ღილაკის სტილში */
        .sh-l4-name {
          border: 0;
          border-bottom: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .96);
          color: #ccff33;
          margin: 0 -9px;
          padding: 9px 11px;
          border-radius: 4px 20px 0 0;
          font-weight: 800;
          font-size: 12.5px;
          line-height: 1.25;
          text-align: left;
          cursor: pointer;
          overflow-wrap: anywhere;
        }
        .sh-l4-name:hover {
          background: rgba(204, 255, 51, .14);
        }

        .sh-l4-num {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 6px;
          padding-top: 2px;
          font-family: Poppins, sans-serif;
          font-weight: 700;
          font-size: 24px;
          line-height: 1;
          color: #ccff33;
        }
        .sh-l4-num small {
          font-family: 'Noto Sans Georgian', sans-serif;
          font-size: 10px;
          font-weight: 600;
          color: #f3f5f9;
        }
        .sh-l4-field {
          display: flex;
          align-items: center;
          gap: 4px;
          min-width: 0;
        }
        .sh-l4-field > span,
        .sh-l4-field > a {
          flex: 1;
          min-width: 0;
          font-size: 11px;
          color: #ffffff;
          text-decoration: none;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .sh-l4-field > a {
          background: rgba(27, 39, 64, .95);
          border-radius: 9px;
          padding: 5px 7px;
          font-weight: 700;
        }
        .sh-l4-copy {
          flex: none;
          width: 26px;
          height: 26px;
          border-radius: 8px;
          border: 1px solid rgba(204, 255, 51, .45);
          background: transparent;
          color: #ccff33;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .sh-l4-copy:hover { background: rgba(204, 255, 51, .16); }

        .sh-l4-members {
          font-size: 10px;
          line-height: 1.45;
          color: #ffffff;
          background: rgba(11, 18, 32, .88);
          border: 1px solid rgba(243, 245, 249, .16);
          border-radius: 9px;
          padding: 6px 7px;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .sh-l4-members-list {
          margin: 0;
          padding-left: 16px;
        }
        .sh-l4-members-list li {
          margin-bottom: 2px;
        }
        .sh-l4-role {
          color: #ccff33;
          font-size: 9px;
          font-weight: 700;
          margin-left: 4px;
        }

        .sh-l4-status {
          min-height: 31px;
          border-radius: 15px;
          border: 1.5px solid #ffb454;
          background: transparent;
          color: #ffb454;
          font-size: 11px;
          font-weight: 800;
          margin-top: auto;
          cursor: pointer;
        }
        .sh-l4-status.paid {
          border-color: #ccff33;
          background: rgba(204, 255, 51, .12);
          color: #ccff33;
        }

        .sh-l4-backdrop {
          position: fixed;
          inset: 0;
          z-index: 60;
          background: rgba(4, 8, 16, .76);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
        }
        .sh-l4-sheet {
          width: 100%;
          max-width: 520px;
          max-height: 88vh;
          overflow: auto;
          background: #111a2c;
          border: 1.5px solid #ccff33;
          border-radius: 4px 22px 4px 22px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          color: #f3f5f9;
        }
        .sh-l4-sheet-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid rgba(204, 255, 51, .28);
          padding-bottom: 10px;
        }
        .sh-l4-close {
          border: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .9);
          color: #ccff33;
          border-radius: 10px;
          padding: 5px 10px;
          font-size: 11.5px;
          font-weight: 800;
          cursor: pointer;
        }
        .sh-l4-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .sh-l4-meta-box {
          background: rgba(11, 18, 32, .85);
          border: 1px solid rgba(243, 245, 249, .14);
          border-radius: 10px;
          padding: 8px 10px;
          font-size: 12px;
          overflow-wrap: anywhere;
        }
        .sh-l4-meta-box small {
          display: block;
          font-size: 10px;
          color: #9aa6bd;
          margin-bottom: 2px;
        }
      `}</style>

      <div className="sh-l4-head">
        <div className="sh-l4-brand">
          <SectorHubLogo size={24} />
          <h1>
            <b>Sector</b><i>Hub</i> · {admin ? 'ადმინი' : 'შესვლა'}
          </h1>
        </div>
        {admin && (
          <button
            className="sh-l4-logout"
            type="button"
            onClick={() => supabase.auth.signOut()}
          >
            გასვლა
          </button>
        )}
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

  const updateStatus = async (r, nextStatus) => {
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
          esc(h === 'other_members' ? (r[h] || []).slice(0, 4).join('; ') : r[h])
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
        <div className="sh-l4-field">
          <span>{r.captain_name || '-'}</span>
          <button
            type="button"
            className="sh-l4-copy"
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
        <div className="sh-l4-field">
          <a href={`tel:${r.captain_phone}`}>{r.captain_phone || '-'}</a>
          <button
            type="button"
            className="sh-l4-copy"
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
        <div className="sh-l4-field">
          <a href={`mailto:${r.captain_email}`} title={r.captain_email}>
            {r.captain_email || '-'}
          </a>
          <button
            type="button"
            className="sh-l4-copy"
            onClick={() => copyText(r.captain_email, `${r.id}-mail`)}
            aria-label="ელ-ფოსტის კოპირება"
          >
            {copiedKey === `${r.id}-mail` ? '✓' : <CopyIcon />}
          </button>
        </div>
      );
    }

    const slots = getRosterSlots(r);
    const copyValue = slots.map((s, i) => `${i + 1}. ${s.name} (${s.role})`).join('\n');

    return (
      <>
        <div className="sh-l4-members">
          <ol className="sh-l4-members-list">
            {slots.map((s, i) => (
              <li key={i}>
                {s.name}
                {s.role !== 'მოთამაშე' && <span className="sh-l4-role">· {s.role}</span>}
              </li>
            ))}
          </ol>
        </div>
        <div className="sh-l4-field">
          <span />
          <button
            type="button"
            className="sh-l4-copy"
            onClick={() => copyText(copyValue, `${r.id}-players`)}
            aria-label="წევრების კოპირება"
          >
            {copiedKey === `${r.id}-players` ? '✓' : <CopyIcon />}
          </button>
        </div>
      </>
    );
  };

  const selectedSlots = selected ? getRosterSlots(selected) : [];
  const selectedIndex = selected
    ? shown.findIndex((x) => x.id === selected.id) + 1
    : 0;

  return (
    <>
      <div className="sh-l4-toolbar">
        <input
          className="sh-l4-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ძებნა: გუნდი, კაპიტანი, ტელეფონი..."
        />
        <button type="button" className="sh-l4-csv" onClick={exportCsv}>
          CSV ექსპორტი
        </button>
      </div>

      <div className="sh-l4-views">
        {VIEWS.map(([k, label]) => (
          <button
            key={k}
            type="button"
            className="sh-l4-chip"
            aria-pressed={view === k}
            onClick={() => setView(k)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="sh-l4-divider" />

      <div className="sh-l4-pay-row">
        <button
          type="button"
          className="sh-l4-pay-chip"
          aria-pressed={payFilter === 'all'}
          onClick={() => setPayFilter('all')}
        >
          სულ {rows.length}
        </button>
        <button
          type="button"
          className="sh-l4-pay-chip"
          aria-pressed={payFilter === 'unpaid'}
          onClick={() => setPayFilter('unpaid')}
        >
          გადაუხდელია {rows.length - paidCount}
        </button>
        <button
          type="button"
          className="sh-l4-pay-chip"
          aria-pressed={payFilter === 'paid'}
          onClick={() => setPayFilter('paid')}
        >
          გადახდილია {paidCount}
        </button>
      </div>

      {err && <div className="err">{err}</div>}

      <div className="sh-l4-grid">
        {shown.map((r, idx) => {
          const isPaid = r.status === 'paid';
          return (
            <article className="sh-l4-card" key={r.id}>
              <button
                type="button"
                className="sh-l4-name"
                onClick={() => setSelected(r)}
              >
                {r.team_name}
              </button>

              <div className="sh-l4-num">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <small>გუნდი</small>
              </div>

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
                className={`sh-l4-status ${isPaid ? 'paid' : ''}`}
                onClick={() => updateStatus(r, isPaid ? 'pending' : 'paid')}
              >
                {isPaid ? '✓ გადახდილია' : 'გადაუხდელია'}
              </button>
            </article>
          );
        })}
      </div>

      {selected && (
        <div
          className="sh-l4-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div className="sh-l4-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sh-l4-sheet-top">
              <div>
                <div style={{ fontSize: 11, color: '#9aa6bd', fontWeight: 700 }}>
                  გუნდი #{String(selectedIndex || 1).padStart(2, '0')} ·{' '}
                  <span style={{ color: selected.status === 'paid' ? '#ccff33' : '#ffb454' }}>
                    {selected.status === 'paid' ? 'გადახდილია' : 'გადაუხდელია'}
                  </span>
                </div>
                <strong style={{ fontSize: 20, color: '#ccff33' }}>
                  {selected.team_name}
                </strong>
              </div>
              <button
                type="button"
                className="sh-l4-close"
                onClick={() => setSelected(null)}
              >
                ✕ დახურვა
              </button>
            </div>

            <div className="sh-l4-meta-grid">
              <div className="sh-l4-meta-box">
                <small>კაპიტანი</small>
                <b>{selected.captain_name || '-'}</b>
              </div>
              <div className="sh-l4-meta-box">
                <small>ვიცე-კაპიტანი</small>
                <b>{selected.vice_captain_name || '-'}</b>
              </div>
              <div className="sh-l4-meta-box">
                <small>ტელეფონი</small>
                <a href={`tel:${selected.captain_phone}`} style={{ color: '#fff', textDecoration: 'none' }}>
                  {selected.captain_phone || '-'}
                </a>
              </div>
              <div className="sh-l4-meta-box">
                <small>ელ-ფოსტა</small>
                <a href={`mailto:${selected.captain_email}`} style={{ color: '#fff', textDecoration: 'none' }}>
                  {selected.captain_email || '-'}
                </a>
              </div>
              <div className="sh-l4-meta-box">
                <small>საკომუნიკაციო ლინკი</small>
                <b>{selected.captain_social || '-'}</b>
              </div>
              <div className="sh-l4-meta-box">
                <small>რეგისტრაციის თარიღი</small>
                <b>
                  {selected.created_at
                    ? new Date(selected.created_at).toLocaleString('ka-GE')
                    : '-'}
                </b>
              </div>
            </div>

            <div className="sh-l4-members" style={{ padding: '10px 12px', fontSize: 12.5 }}>
              <div style={{ color: '#ccff33', fontWeight: 800, marginBottom: 6 }}>
                განაცხადი (1–6)
              </div>
              <ol className="sh-l4-members-list">
                {selectedSlots.map((s, i) => (
                  <li key={i}>
                    <b>{s.name}</b>
                    <span className="sh-l4-role">· {s.role}</span>
                  </li>
                ))}
              </ol>
            </div>

            <label style={{ marginTop: 2 }}>გადახდის სტატუსი</label>
            <select
              value={selected.status || 'pending'}
              onChange={(e) => updateStatus(selected, e.target.value)}
            >
              <option value="pending">გადაუხდელია (pending)</option>
              <option value="paid">გადახდილია (paid)</option>
            </select>

            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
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
