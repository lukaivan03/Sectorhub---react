import { useEffect, useRef, useState } from 'react';
import { supabase } from '../supabase.js';
import CopyButton from './CopyButton.jsx';

const WEB3FORMS_KEY = '3cee2c63-214d-4ba1-ba68-98bc3d7d3b8f';
const w2 = (s) => s.trim().split(/\s+/).filter(Boolean).length >= 2;
const EMPTY = { team: '', cap: '', phone: '', email: '', social: '', vice: '' };

export default function RegistrationForm() {
  const [f, setF] = useState(EMPTY);
  const [mem, setMem] = useState(['']);
  const [bad, setBad] = useState({});
  const [state, setState] = useState('idle'); // idle | invalid | sending | ok | fail
  const [fallback, setFallback] = useState('');
  const resRef = useRef(null);
  useEffect(() => {
    if (state === 'ok' || state === 'fail') resRef.current?.scrollIntoView({ block: 'center' });
  }, [state]);

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    setBad((b) => ({ ...b, [k]: false }));
  };
  const setMember = (i, v) => {
    setMem(mem.map((m, j) => (j === i ? v : m)));
    setBad((b) => ({ ...b, mem: (b.mem || []).map((x, j) => (j === i ? false : x)) }));
  };
  const cls = (k) => (bad[k] ? 'bad' : '');

  const notifyEmail = async (row) => {
    const payload = {
      access_key: WEB3FORMS_KEY,
      subject: 'გუნდის რეგისტრაცია',
      from_name: 'SectorHub',
      reply_to: row.captain_email,
      'გუნდის სახელი': row.team_name,
      'კაპიტნის სახელი და გვარი': row.captain_name,
      'კაპიტნის ნომერი': row.captain_phone,
      'კაპიტნის ელ-ფოსტა': row.captain_email,
      ...(row.captain_social ? { 'კაპიტნის ლინკი': row.captain_social } : {}),
      'ვიცე-კაპიტანი': row.vice_captain_name,
      'გუნდის წევრები': row.other_members.join(', '),
    };

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error('Web3Forms notify:', e);
    }
  };

  const submit = async () => {
    const ph = f.phone.replace(/\D/g, '');
    const m = mem.map((x) => x.trim());
    const filled = m.filter(Boolean);
    const b = {
      team: f.team.trim().length < 2,
      cap: !w2(f.cap),
      phone: ph.length < 9 || ph.length > 15,
      email: !/^\S+@\S+\.\S+$/.test(f.email.trim()),
      vice: !w2(f.vice),
    };
    const mb = m.map((v, i) => (v ? !w2(v) : filled.length === 0 && i === 0));
    if (Object.values(b).some(Boolean) || mb.some(Boolean)) {
      setBad({ ...b, mem: mb });
      setState('invalid');
      return;
    }
    setBad({});
    setState('sending');
    const row = {
      team_name: f.team.trim(),
      captain_name: f.cap.trim(),
      captain_phone: f.phone.trim(),
      captain_email: f.email.trim(),
      captain_social: f.social.trim() || null,
      vice_captain_name: f.vice.trim(),
      other_members: filled,
    };
    let ok = false;
    try {
      const { error } = await supabase.from('registrations').insert(row);
      ok = !error;
      if (error) console.error('Supabase insert:', error);
    } catch (e) {
      console.error(e);
    }
    if (ok) {
      await notifyEmail(row);
      setF(EMPTY);
      setMem(['']);
      setState('ok');
      return;
    }
    setFallback(
      `გუნდის სახელი: ${row.team_name}\nკაპიტანი: ${row.captain_name}\nტელეფონი: ${row.captain_phone}\nელ-ფოსტა: ${row.captain_email}\nლინკი: ${row.captain_social || '-'}\nვიცე-კაპიტანი: ${row.vice_captain_name}\nწევრები: ${filled.join(', ')}`
    );
    setState('fail');
  };

  return (
    <>
      <div className="fg">
        <div><label>გუნდის სახელი <b>*</b></label><input className={cls('team')} value={f.team} onChange={set('team')} autoComplete="off" /></div>
        <div><label>კაპიტნის სახელი გვარი <b>*</b></label><input className={cls('cap')} value={f.cap} onChange={set('cap')} autoComplete="name" /></div>
        <div><label>კაპიტნის მობილურის ნომერი <b>*</b></label><input className={cls('phone')} value={f.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="5XX XXX XXX" /></div>
        <div><label>კაპიტნის ელ-ფოსტა <b>*</b></label><input className={cls('email')} value={f.email} onChange={set('email')} type="email" autoComplete="email" /></div>
        <div className="full"><label>გუნდის კაპიტნის Facebook Profile, ან ნებისმიერი საკომუნიკაციო ლინკი</label><input value={f.social} onChange={set('social')} /></div>
        <div className="full"><label>ვიცე - კაპიტნის სახელი გვარი <b>*</b></label><input className={cls('vice')} value={f.vice} onChange={set('vice')} /></div>
        <div className="full">
          <label>დანარჩენი გუნდის წევრების სახელი გვარი ( მაქსიმუმ 4 ) <b>*</b></label>
          {mem.map((m, i) => (
            <div className="mr" key={i}>
              <input className={bad.mem && bad.mem[i] ? 'bad' : ''} value={m} onChange={(e) => setMember(i, e.target.value)} />
              {mem.length > 1 && (
                <button type="button" className="btn g" onClick={() => setMem(mem.filter((_, j) => j !== i))}>წაშლა</button>
              )}
            </div>
          ))}
          {mem.length < 4 && (
            <button type="button" className="add" onClick={() => setMem([...mem, ''])}>+ წევრის დამატება</button>
          )}
        </div>
      </div>
      <button type="button" className="btn sub" onClick={submit} disabled={state === 'sending'}>
        {state === 'sending' ? 'იგზავნება...' : 'განაცხადის გაგზავნა'}
      </button>
      <div aria-live="polite" ref={resRef}>
        {state === 'invalid' && (
          <div className="err">შეასწორე მონიშნული ველები: სახელი და გვარი ორი სიტყვით, სწორი ელფოსტა და მობილურის ნომერი.</div>
        )}
        {state === 'ok' && (
          <div className="ok">
            <b>თქვენი განაცხადი მიღებულია!</b>
            <br />
            თქვენი გუნდის რეგისტრაცია წარმატებით გაიგზავნა. ორგანიზატორები გადაამოწმებენ მონაცემებს და მალე დაგიკავშირდებიან მითითებულ ნომერზე ან ელ-ფოსტაზე.
          </div>
        )}
        {state === 'fail' && (
          <>
            <div className="err">გაგზავნა ვერ მოხერხდა. დააკოპირეთ ტექსტი და გადაუგზავნეთ ორგანიზატორებს.</div>
            <pre>{fallback}</pre>
            <CopyButton text={fallback} label="ტექსტის კოპირება" />
          </>
        )}
      </div>
    </>
  );
}
