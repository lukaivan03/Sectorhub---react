import { useState } from 'react';
import { Chev } from './Icons.jsx';

export default function Accordion({ title, children, defaultOpen = false, open, onToggle }) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = typeof open === 'boolean';
  const isOpen = isControlled ? open : internalOpen;

  const handleToggle = (e) => {
    const nextOpen = e.currentTarget.open;
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    if (onToggle) {
      onToggle(nextOpen);
    }
  };

  return (
    <details {...(isOpen ? { open: true } : {})} onToggle={handleToggle}>
      <summary>
        {title}
        <span className="cv"><Chev /></span>
      </summary>
      <div className="in">{children}</div>
    </details>
  );
}
