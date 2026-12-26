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

export const TeamIcon = ({ size = 18, className = 'pop-result-ico' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#c6ff2e"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" />
    <path d="M4 11l8-4 8 4" />
  </svg>
);

export const PlayerIcon = ({ size = 18, className = 'pop-result-ico' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#c6ff2e"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="7.5" r="4.5" />
    <path d="M4 21v-1c0-7 16-7 16 0v1" />
  </svg>
);
