import { Link } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import { LINKS } from '../config.js';
import logo from '../../logo.png';

export default function Footer() {
  return (
    <footer>
      <div className="w fw">
        <Link className="lg" to="/" onClick={() => window.scrollTo(0, 0)}>
          <img src={logo} alt="" />
          <Wordmark />
        </Link>
        <span className="t">სპორტული ვიქტორინა · 16 გუნდი · გუნდში მაქსიმუმ 6 მოთამაშე</span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <div className="so">
            <a target="_blank" rel="noopener noreferrer" aria-label="Instagram" href={LINKS.instagram}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="Facebook" href={LINKS.facebook}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4.2 1.8-4.2 4.2V8H7.5v3.5h2.3V22H14V11.5h2.8L17.5 8Z" />
              </svg>
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="TikTok" href={LINKS.tiktok}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.5 2h-3.2v13.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .5 0 .8.1V9.2a6 6 0 1 0 5.2 5.9V8.7A7 7 0 0 0 20.5 10V6.8a4.3 4.3 0 0 1-4-4.8Z" />
              </svg>
            </a>
          </div>
          <a
            className="t"
            href="mailto:sectorhub.03@gmail.com"
            style={{ marginLeft: 'auto', textAlign: 'right' }}
          >
            sectorhub.03@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
