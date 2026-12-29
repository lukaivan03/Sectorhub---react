import { Link } from 'react-router-dom';
import { Wordmark } from './Icons.jsx';
import { LINKS } from '../config.js';
import logo from '../../logo.png';

export default function Footer() {
  return (
    <footer className="sh-footer">
      <style>{`
        footer.sh-footer {
          border-top: 1px solid rgba(154, 166, 189, .24) !important;
          padding: 20px 0 calc(26px + env(safe-area-inset-bottom, 0px)) !important;
          margin-top: 28px !important;
        }
        footer.sh-footer .w.fw.sh-footer-inner {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 12px !important;
        }
        footer.sh-footer .sh-footer-meta {
          margin: 0 !important;
          font-size: 12px !important;
          line-height: 1.45 !important;
          color: #b8c3d6 !important;
          white-space: nowrap !important;
          max-width: 100% !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
        }
        footer.sh-footer .sh-footer-row {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 14px !important;
          flex-wrap: wrap !important;
          width: 100% !important;
        }
        footer.sh-footer .so {
          display: flex !important;
          align-items: center !important;
          gap: 8px !important;
        }
        footer.sh-footer .so a {
          width: 38px !important;
          height: 38px !important;
          border-radius: 11px !important;
          border: 1px solid rgba(154, 166, 189, .35) !important;
          background: rgba(17, 26, 44, .92) !important;
          color: #e6ecf7 !important;
          display: grid !important;
          place-items: center !important;
        }
        footer.sh-footer .so a:hover {
          border-color: #ccff33 !important;
          color: #ccff33 !important;
        }
        footer.sh-footer .so svg {
          width: 17px !important;
          height: 17px !important;
        }
        footer.sh-footer .sh-footer-mail {
          margin-left: 0 !important;
          text-align: left !important;
          color: #dce3f0 !important;
          font-size: 13px !important;
          text-decoration: none !important;
          overflow-wrap: anywhere !important;
        }
        footer.sh-footer .sh-footer-mail:hover {
          color: #ccff33 !important;
        }
      `}</style>

      <div className="w fw sh-footer-inner">
        <Link className="lg" to="/" onClick={() => window.scrollTo(0, 0)}>
          <img src={logo} alt="" />
          <Wordmark />
        </Link>

        <p className="t sh-footer-meta">
          სპორტული ვიქტორინა · 16 გუნდი · მაქს. 6 მოთამაშე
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
