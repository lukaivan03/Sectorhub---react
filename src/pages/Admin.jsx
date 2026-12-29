import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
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

const LOGO_SVG_INNER =
  `<path d="M120 12 A108 108 0 0 1 213.5 66 L176 87.6 A65 65 0 0 0 120 55 Z" fill="#b8ff00"/>` +
  `<path d="M219.5 76.4 A108 108 0 0 1 219.5 163.6 L182 142 A65 65 0 0 0 182 98 Z" fill="#ffffff"/>` +
  `<path d="M213.5 174 A108 108 0 0 1 120 228 L120 185 A65 65 0 0 0 176 152.4 Z" fill="#ffffff"/>` +
  `<path d="M109.6 228 A108 108 0 0 1 26.5 174 L64 152.4 A65 65 0 0 0 109.6 185 Z" fill="#ffffff"/>` +
  `<path d="M20.5 163.6 A108 108 0 0 1 20.5 76.4 L58 98 A65 65 0 0 0 58 142 Z" fill="#ffffff"/>` +
  `<path d="M26.5 66 A108 108 0 0 1 109.6 12 L109.6 55 A65 65 0 0 0 64 87.6 Z" fill="#ffffff"/>` +
  `<circle cx="120" cy="120" r="57" fill="#0b1220"/>` +
  `<circle cx="120" cy="120" r="39" fill="#ffffff"/>` +
  `<polygon points="120,97 141,112 133,137 107,137 99,112" fill="#0b1220"/>` +
  `<line x1="120" y1="97" x2="120" y2="81" stroke="#0b1220" stroke-width="5.5" stroke-linecap="round"/>` +
  `<line x1="141" y1="112" x2="157" y2="107" stroke="#0b1220" stroke-width="5.5" stroke-linecap="round"/>` +
  `<line x1="133" y1="137" x2="143" y2="151" stroke="#0b1220" stroke-width="5.5" stroke-linecap="round"/>` +
  `<line x1="107" y1="137" x2="97" y2="151" stroke="#0b1220" stroke-width="5.5" stroke-linecap="round"/>` +
  `<line x1="99" y1="112" x2="83" y2="107" stroke="#0b1220" stroke-width="5.5" stroke-linecap="round"/>`;

const BG_WATERMARK =
  `radial-gradient(circle at 50% 45%, rgba(11,18,32,.36) 0%, rgba(11,18,32,.88) 72%, rgba(11,18,32,.97) 100%),` +
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cg opacity='0.14'%3E${encodeURIComponent(LOGO_SVG_INNER)}%3C/g%3E%3C/svg%3E")`;

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

function CrossIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function SectorHubLogo({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 240 240" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <path d="M120 12 A108 108 0 0 1 213.5 66 L176 87.6 A65 65 0 0 0 120 55 Z" fill="#b8ff00" />
      <path d="M219.5 76.4 A108 108 0 0 1 219.5 163.6 L182 142 A65 65 0 0 0 182 98 Z" fill="#ffffff" />
      <path d="M213.5 174 A108 108 0 0 1 120 228 L120 185 A65 65 0 0 0 176 152.4 Z" fill="#ffffff" />
      <path d="M109.6 228 A108 108 0 0 1 26.5 174 L64 152.4 A65 65 0 0 0 109.6 185 Z" fill="#ffffff" />
      <path d="M20.5 163.6 A108 108 0 0 1 20.5 76.4 L58 98 A65 65 0 0 0 58 142 Z" fill="#ffffff" />
      <path d="M26.5 66 A108 108 0 0 1 109.6 12 L109.6 55 A65 65 0 0 0 64 87.6 Z" fill="#ffffff" />
      <circle cx="120" cy="120" r="57" fill="#0b1220" />
      <circle cx="120" cy="120" r="39" fill="#ffffff" />
      <polygon points="120,97 141,112 133,137 107,137 99,112" fill="#0b1220" />
      <line x1="120" y1="97" x2="120" y2="81" stroke="#0b1220" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="141" y1="112" x2="157" y2="107" stroke="#0b1220" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="133" y1="137" x2="143" y2="151" stroke="#0b1220" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="107" y1="137" x2="97" y2="151" stroke="#0b1220" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="99" y1="112" x2="83" y2="107" stroke="#0b1220" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

function splitMemberChunk(raw) {
  return String(raw || '')
    .split(/[\n\r,;|•]+/g)
    .map((s) => s.replace(/^\s*\d+[\).\-\s]+/, '').trim())
    .filter(Boolean);
}

function getRosterSlots(r) {
  const cap = String(r.captain_name || '').trim();
  const vice = String(r.vice_captain_name || '').trim();

  const rawList = Array.isArray(r.other_members)
    ? r.other_members.flatMap(splitMemberChunk)
    : splitMemberChunk(r.other_members);

  const slots = [
    { role: 'კაპიტანი', name: cap || '—' },
    { role: 'ვიცე-კაპ.', name: vice || '—' },
  ];

  for (let i = 0; i < 4; i++) {
    slots.push({
      role: '',
      name: rawList[i] || '—',
    });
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
          border: 1px solid rgba(154, 166, 189, .35);
          background: rgba(17, 26, 44, .92);
          padding: 0 12px;
          font-size: 12px;
          color: #ffffff;
        }

        .sh-l4-views {
          display: flex;
          align-items: center;
          flex-wrap: nowrap;
          gap: 0;
          width: 100%;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 4px 0;
        }
        .sh-l4-views::-webkit-scrollbar { display: none; }

        .sh-l4-divider {
          height: 1px;
          background: rgba(154, 166, 189, .28);
          margin: 8px 0 9px;
        }

        .sh-l4-chip {
          flex: 1 0 auto;
          border: 0;
          border-right: 1px solid rgba(154, 166, 189, .34);
          border-radius: 0;
          background: transparent;
          padding: 3px 8px;
          font-size: 11.5px;
          font-weight: 700;
          color: #dce3f0;
          white-space: nowrap;
          cursor: pointer;
          line-height: 1.25;
        }
        .sh-l4-chip:last-child {
          border-right: 0;
        }
        @media (min-width: 640px) {
          .sh-l4-chip {
            flex: 1 1 0;
            font-size: 13px;
            padding: 4px 10px;
          }
        }
        .sh-l4-chip:hover {
          color: #ffffff;
        }
        .sh-l4-chip[aria-pressed="true"] {
          color: #ccff33;
          font-weight: 800;
        }

        .sh-l4-pay-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .sh-l4-pay-chip {
          flex: 1 1 auto;
          min-height: 38px;
          padding: 0 11px;
          border-radius: 13px;
          border: 1.5px solid rgba(154, 166, 189, .4);
          background: rgba(17, 26, 44, .94);
          font-size: 13px;
          font-weight: 800;
          color: #ffffff;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
        }
        .sh-l4-pay-chip[aria-pressed="true"] {
          background: rgba(11, 18, 32, .92);
          color: #ccff33;
          border-color: #ccff33;
        }
        .sh-l4-pay-icon-ok { color: #22ff55; display: inline-flex; align-items: center; }
        .sh-l4-pay-icon-no { color: #ff3b30; display: inline-flex; align-items: center; }

        .sh-l4-csv {
          flex: none;
          min-height: 35px;
          padding: 0 11px;
          border-radius: 12px;
          border: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .92);
          color: #ccff33;
          font-size: 11px;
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
          border: 1.5px solid rgba(154, 166, 189, .55);
          border-radius: 4px 22px 4px 22px;
          padding: 0 8px 9px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          backdrop-filter: blur(4px);
        }

        .sh-l4-name {
          border: 0;
          border-bottom: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .96);
          color: #ccff33;
          margin: 0 -8px;
          padding: 9px 10px;
          border-radius: 4px 20px 0 0;
          font-weight: 800;
          font-size: 12px;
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
          font-size: 10.5px;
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
          border: 1px solid rgba(154, 166, 189, .4);
          background: rgba(11, 18, 32, .75);
          color: #cfd7e6;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .sh-l4-copy:hover {
          border-color: #ccff33;
          color: #ccff33;
          background: rgba(204, 255, 51, .12);
        }

        .sh-l4-members {
          font-size: 10px;
          line-height: 1.4;
          color: #ffffff;
          background: rgba(11, 18, 32, .9);
          border: 1px solid rgba(154, 166, 189, .24);
          border-radius: 9px;
          padding: 6px 7px;
          overflow-wrap: anywhere;
        }
        .sh-l4-members-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .sh-l4-members-row {
          display: grid;
          grid-template-columns: 15px minmax(0, 1fr);
          align-items: baseline;
          gap: 2px;
        }
        .sh-l4-members-idx {
          color: #9aa6bd;
          font-weight: 700;
          font-size: 9.5px;
          font-variant-numeric: tabular-nums;
        }
        .sh-l4-members-text {
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .sh-l4-role {
          color: #ccff33;
          font-size: 8.5px;
          font-weight: 700;
          margin-left: 3px;
          white-space: nowrap;
        }

        .sh-l4-status {
          min-height: 31px;
          border-radius: 15px;
          border: 1.5px solid #ff3b30;
          background: rgba(255, 59, 48, .08);
          color: #ff5c52;
          font-size: 11px;
          font-weight: 800;
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
        }
        .sh-l4-status.paid {
          border-color: #22ff55;
          background: rgba(34, 255, 85, .12);
          color: #22ff55;
        }

        .sh-l4-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(4, 8, 16, .84);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          padding: calc(env(safe-area-inset-top, 0px) + 28px) 12px calc(env(safe-area-inset-bottom, 0px) + 28px);
        }
        .sh-l4-sheet {
          width: 100%;
          max-width: 520px;
          max-height: calc(100dvh - 56px);
          overflow-y: auto;
          margin: auto;
          background: #111a2c;
          border: 1.5px solid rgba(154, 166, 189, .6);
          border-radius: 4px 22px 4px 22px;
          padding: 13px 14px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          color: #f3f5f9;
          box-shadow: 0 20px 50px rgba(0, 0, 0, .65);
        }
        .sh-l4-sheet-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1.5px solid #ccff33;
          padding-bottom: 7px;
        }
        .sh-l4-close {
          flex-shrink: 0;
          border: 1.5px solid #ccff33;
          background: rgba(11, 18, 32, .9);
          color: #ccff33;
          border-radius: 10px;
          padding: 5px 9px;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }
        .sh-l4-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .sh-l4-meta-box {
          min-width: 0;
          background: rgba(11, 18, 32, .85);
          border: 1px solid rgba(154, 166, 189, .26);
          border-radius: 9px;
          padding: 6px 9px;
          font-size: 11px;
          overflow-wrap: anywhere;
          word-break: break-word;
        }
        .sh-l4-meta-box small {
          display: block;
          font-size: 9.5px;
          color: #9aa6bd;
          margin-bottom: 1px;
        }
        .sh-l4-sheet-actions {
          display: flex;
          gap: 8px;
          margin-top: 2px;
        }
        .sh-l4-sheet-actions .btn {
          min-height: 36px;
          padding: 0 12px;
          font-size: 12.5px;
        }
      `}</style>

      <div className="sh-l4-head">
        <div className="sh-l4-brand">
          <SectorHubLogo size={26} />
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

function RosterList({ slots, bold = false }) {
  return (
    <div className="sh-l4-members-list">
      {slots.map((s, i) => (
        <div className="sh-l4-members-row" key={i}>
          <span className="sh-l4-members-idx">{i + 1}.</span>
          <span className="sh-l4-members-text">
            {bold ? <b>{s.name}</b> : s.name}
            {s.role && <span className="sh-l4-role">· {s.role}</span>}
          </span>
        </div>
      ))}
    </div>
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

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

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
          esc(h === 'other_members' ? getRosterSlots(r).map((s) => s.name).join('; ') : r[h])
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
            {copiedKey === `${r.id}-cap` ? <CheckIcon /> : <CopyIcon />}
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
            {copiedKey === `${r.id}-phone` ? <CheckIcon /> : <CopyIcon />}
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
            {copiedKey === `${r.id}-mail` ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      );
    }

    const slots = getRosterSlots(r);
    const copyValue = slots.map((s, i) => `${i + 1}. ${s.name}`).join('\n');

    return (
      <>
        <div className="sh-l4-members">
          <RosterList slots={slots} />
        </div>
        <div className="sh-l4-field">
          <span />
          <button
            type="button"
            className="sh-l4-copy"
            onClick={() => copyText(copyValue, `${r.id}-players`)}
            aria-label="წევრების კოპირება"
          >
            {copiedKey === `${r.id}-players` ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
      </>
    );
  };

  const selectedSlots = selected ? getRosterSlots(selected) : [];
  const selectedIndex = selected
    ? shown.findIndex((x) => x.id === selected.id) + 1
    : 0;

  const modal = selected
    ? createPortal(
        <div
          className="sh-l4-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div className="sh-l4-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sh-l4-sheet-top">
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 10.5, color: '#9aa6bd', fontWeight: 700 }}>
                  გუნდი #{String(selectedIndex || 1).padStart(2, '0')} ·{' '}
                  <span style={{ color: selected.status === 'paid' ? '#22ff55' : '#ff3b30' }}>
                    {selected.status === 'paid' ? 'გადახდილია' : 'გადაუხდელია'}
                  </span>
                </div>
                <strong style={{ fontSize: 18, color: '#ccff33', overflowWrap: 'anywhere' }}>
                  {selected.team_name}
                </strong>
              </div>
              <button
                type="button"
                className="sh-l4-close"
                onClick={() => setSelected(null)}
              >
                <CrossIcon size={11} /> დახურვა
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

            <div className="sh-l4-members" style={{ padding: '8px 10px', fontSize: 11.5 }}>
              <div style={{ color: '#ccff33', fontWeight: 800, marginBottom: 4 }}>
                განაცხადი (1–6)
              </div>
              <RosterList slots={selectedSlots} bold />
            </div>

            <div>
              <label style={{ margin: 0, fontSize: 11.5 }}>გადახდის სტატუსი</label>
              <select
                value={selected.status || 'pending'}
                onChange={(e) => updateStatus(selected, e.target.value)}
                style={{ minHeight: 38, marginTop: 4 }}
              >
                <option value="pending">გადაუხდელია (pending)</option>
                <option value="paid">გადახდილია (paid)</option>
              </select>
            </div>

            <div className="sh-l4-sheet-actions">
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
        </div>,
        document.body
      )
    : null;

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
          aria-pressed={payFilter === 'paid'}
          onClick={() => setPayFilter('paid')}
        >
          <span>გადახდილია</span>
          <span className="sh-l4-pay-icon-ok"><CheckIcon size={14} /></span>
          <span>{paidCount}</span>
        </button>
        <button
          type="button"
          className="sh-l4-pay-chip"
          aria-pressed={payFilter === 'unpaid'}
          onClick={() => setPayFilter('unpaid')}
        >
          <span>გადაუხდელია</span>
          <span className="sh-l4-pay-icon-no"><CrossIcon size={13} /></span>
          <span>{rows.length - paidCount}</span>
        </button>
        <button
          type="button"
          className="sh-l4-pay-chip"
          aria-pressed={payFilter === 'all'}
          onClick={() => setPayFilter('all')}
        >
          სულ {rows.length}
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
                {isPaid ? (
                  <>
                    <CheckIcon size={13} /> გადახდილია
                  </>
                ) : (
                  <>
                    <CrossIcon size={12} /> გადაუხდელია
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>

      {modal}
    </>
  );
}
