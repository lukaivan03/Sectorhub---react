import { Link } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import { LINKS } from '../config.js';
import logo from '../../logo.png';

export default function Footer() {
  return (
    <footer className="sh-footer">
      <style>{`
        .sh-footer {
          border-top: 1px solid rgba(154, 166, 189, .24);
          padding: 20px 0 calc(24px + env(safe-area-inset-bottom, 0px));
          margin-top: 28px;
        }
        .sh-footer-inner {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sh-footer-meta {
          margin: 0 0 2px;
          font-size: 13px;
          line-height: 1.5;
          color: #b8c3d6;
        }
        .sh-footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          width: 100%;
        }
        .sh-footer .so {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sh-footer .so a {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          border: 1px solid rgba(154, 166, 189, .35);
          background: rgba(17, 26, 44, .92);
          color: #e6ecf7;
          display: grid;
          place-items: center;
          transition: border-color .15s ease, color .15s ease, background-color .15s ease;
        }
        .sh-footer .so a:hover {
          border-color: #ccff33;
          color: #ccff33;
          background: rgba(204, 255, 51, .08);
        }
        .sh-footer .so svg {
          width: 17px;
          height: 17px;
        }
        .sh-footer-mail {
          color: #dce3f0;
          font-size: 13px;
          text-decoration: none;
          overflow-wrap: anywhere;
          padding: 4px 2px;
          transition: color .15s ease;
        }
        .sh-footer-mail:hover {
          color: #ccff33;
        }
      `}</style>

      <div className="w fw sh-footer-inner">
        <Link className="lg" to="/" onClick={() => window.scrollTo(0, 0)}>
          <img src={logo} alt="" />
          <Wordmark />
        </Link>

        <p className="t sh-footer-meta">
          სპორტული ვიქტორინა · 16 გუნდი · გუნდში მაქსიმუმ 6 მოთამაშე
        </p>

        <div className="sh-footer-row">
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

          <a className="t sh-footer-mail" href="mailto:sectorhub.03@gmail.com">
            sectorhub.03@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
