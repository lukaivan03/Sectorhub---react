export const Pin = ({ size = 20 }) => (
  <svg className="pi" style={{ width: size, height: size }} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
export const Chev = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const Wordmark = () => (
  <span>
    Sector<i>Hub</i>
  </span>
);
