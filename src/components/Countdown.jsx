import { useEffect, useState } from 'react';
import { EVENT_ISO } from '../config.js';

const target = new Date(EVENT_ISO).getTime();
const LABELS = ['დღე', 'სთ', 'წთ', 'წმ'];

export default function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const d = Math.max(0, Math.floor((target - now) / 1000));
  const v = [Math.floor(d / 86400), Math.floor((d % 86400) / 3600), Math.floor((d % 3600) / 60), d % 60];
  return (
    <div className="cd">
      {v.map((x, i) => (
        <div key={i}>
          <b>{String(x).padStart(2, '0')}</b>
          <small>{LABELS[i]}</small>
        </div>
      ))}
    </div>
  );
}
