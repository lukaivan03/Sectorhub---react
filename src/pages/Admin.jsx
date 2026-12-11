import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../supabase.js';
import { ADMIN_EMAILS } from '../config.js';

const isAdmin = (u) => !!u && ADMIN_EMAILS.includes((u.email || '').toLowerCase());

export default function Admin() {
  const [user, setUser] = useState(undefined); // undefined = იტვირთება

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  const admin = isAdmin(user);
  return (
    <section className="pg on">
      <h1>{admin ? 'ადმინის პანელი' : 'ადმინის შესვლა'}</h1>
      {user === undefined ? <p>იტვირთება...</p> : admin ? <Panel /> : <Login />}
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
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pass });
    if (error || !isAdmin(data.user)) {
      if (!error) await supabase.auth.signOut();
      setErr('არასწორი ელ-ფოსტა ან პაროლი');
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }}>
      <label>ელ-ფოსტა</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
      <label>პაროლი</label>
      <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" required />
      <button className="btn sub" type="submit" disabled={busy}>{busy ? 'შესვლა...' : 'შესვლა'}</button>
      {err && <div className="err">{err}</div>}
    </form>
  );
}

const CSV_COLS = ['team_name', 'captain_name', 'captain_phone', 'captain_email', 'captain_social', 'vice_captain_name', 'other_members', 'status', 'created_at'];

function Panel() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [err, setErr] = useState('');
  const [armed, setArmed] = useState(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('registrations').select('*').order('created_at', { ascending: false });
    if (error) setErr(error.message);
    else { setErr(''); setRows(data); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const shown = useMemo(() => {
    const s = q.toLowerCase();
    return rows.filter((r) =>
      [r.team_name, r.captain_name, r.captain_phone, r.captain_email, r.vice_captain_name].join(' ').toLowerCase().includes(s)
    );
  }, [rows, q]);
  const paid = rows.filter((r) => r.status === 'paid').length;

  const setStatus = async (r, status) => {
    const { error } = await supabase.from('registrations').update({ status }).eq('id', r.id);
    if (error) setErr(error.message);
    else setRows(rows.map((x) => (x.id === r.id ? { ...x, status } : x)));
  };

  const remove = async (r) => {
    if (armed !== r.id) {
      setArmed(r.id);
      setTimeout(() => setArmed((a) => (a === r.id ? null : a)), 3000);
      return;
    }
    const { error } = await supabase.from('registrations').delete().eq('id', r.id);
    if (error) setErr(error.message);
    else setRows(rows.filter((x) => x.id !== r.id));
    setArmed(null);
  };

  const exportCsv = () => {
    const c = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const body = rows.map((r) => CSV_COLS.map((h) => c(h === 'other_members' ? (r[h] || []).join('; ') : r[h])).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + CSV_COLS.join(',') + '\n' + body], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'registrations.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <div className="tb">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ძებნა: გუნდი, კაპიტანი, ტელეფონი, ელ-ფოსტა" />
        <b className="p">{paid} / 16 გადახდილი</b>
        <button className="btn o" type="button" onClick={exportCsv}>CSV ექსპორტი</button>
        <button className="btn g" type="button" onClick={() => supabase.auth.signOut()}>გასვლა</button>
      </div>
      {err && <div className="err">{err}</div>}
      <div style={{ overflowX: 'auto' }}>
        <table className="at">
          <thead>
            <tr>
              <th>გუნდი</th><th>კაპიტანი</th><th>ტელეფონი</th><th>ელ-ფოსტა</th><th>ბმული</th>
              <th>ვიცე-კაპიტანი</th><th>წევრები</th><th>სტატუსი</th><th>თარიღი</th><th></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <td><b>{r.team_name}</b></td>
                <td>{r.captain_name}</td>
                <td>{r.captain_phone}</td>
                <td>{r.captain_email}</td>
                <td>{r.captain_social || '-'}</td>
                <td>{r.vice_captain_name}</td>
                <td>{(r.other_members || []).join(', ')}</td>
                <td>
                  <select value={r.status} onChange={(e) => setStatus(r, e.target.value)}>
                    <option value="pending">pending</option>
                    <option value="paid">paid</option>
                  </select>
                </td>
                <td>{new Date(r.created_at).toLocaleString('ka-GE')}</td>
                <td>
                  <button className="btn g" type="button" onClick={() => remove(r)}>
                    {armed === r.id ? 'დადასტურება' : 'წაშლა'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
