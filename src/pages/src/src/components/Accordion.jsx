import { Chev } from './Icons.jsx';

// open + onToggle = კონტროლირებადი; წინააღმდეგ შემთხვევაში defaultOpen
export default function Accordion({ title, children, defaultOpen = false, open, onToggle }) {
  return (
    <details open={open ?? defaultOpen} onToggle={(e) => onToggle && onToggle(e.currentTarget.open)}>
      <summary>
        {title}
        <span className="cv"><Chev /></span>
      </summary>
      <div className="in">{children}</div>
    </details>
  );
}
