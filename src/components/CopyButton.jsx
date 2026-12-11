import { useState } from 'react';

export default function CopyButton({ text, label = 'კოპირება', className = 'btn g' }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const x = document.createElement('textarea');
      x.value = text;
      document.body.appendChild(x);
      x.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      x.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };
  return (
    <button type="button" className={className} onClick={copy}>
      {done ? 'დაკოპირდა' : label}
    </button>
  );
}
