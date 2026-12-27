import { NavLink } from "react-router-dom";

function Footer() {
  const navLinkClass = ({ isActive }) =>
    `footer-link${isActive ? " active" : ""}`;

  return (
    <>
      <style>{`
        body {
          margin: 0;
        }

        .site-footer {
          width: 100%;
          background: #f3f4f5;
          color: #697386;
          font-family: Arial, Helvetica, sans-serif;
          box-sizing: border-box;
        }

        .footer-main {
          max-width: 1180px;
          min-height: 215px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 55px;
          align-items: start;
          padding: 55px 35px 38px;
          box-sizing: border-box;
        }

        .footer-brand {
          color: #111111;
          font-size: 34px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
        }

        .footer-brand-accent {
          color: #d92d20;
        }

        .footer-column-title {
          margin: 0 0 25px;
          color: #111111;
          font-size: 15px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .footer-link {
          width: fit-content;
          color: #697386;
          font-size: 18px;
          text-decoration: none;
        }

        .footer-link:hover,
        .footer-link.active {
          color: #c93420;
        }

        .footer-bottom {
          min-height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #d8dde3;
          max-width: 1100px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .copyright {
          font-size: 15px;
        }

        .social-links {
          display: flex;
          align-items: center;
          gap: 17px;
        }

        .social-link {
          width: 18px;
          height: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #697386;
          text-decoration: none;
        }

        .social-link svg {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }

        .social-link:hover {
          color: #c93420;
        }

        @media (max-width: 800px) {
          .footer-main {
            grid-template-columns: 1fr 1fr;
          }

          .footer-bottom {
            margin: 0 25px;
            gap: 20px;
          }
        }

        @media (max-width: 520px) {
          .footer-main {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            padding: 18px 0;
          }
        }
      `}</style>

      <footer className="site-footer">
        <div className="footer-main">
          <NavLink className="footer-brand" to="/" aria-label="Home">
            your <span className="footer-brand-accent">logo</span>
          </NavLink>

          <div>
            <h3 className="footer-column-title">Resources</h3>
            <div className="footer-links">
              <NavLink to="/" end className={navLinkClass}>Home</NavLink>
              <NavLink to="/about" className={navLinkClass}>About</NavLink>
            </div>
          </div>

          <div>
            <h3 className="footer-column-title">Follow us</h3>
            <div className="footer-links">
              <a className="footer-link" href="https://github.com/" target="_blank" rel="noreferrer">Github</a>
              <a className="footer-link" href="https://discord.com/" target="_blank" rel="noreferrer">Discord</a>
            </div>
          </div>

          <div>
            <h3 className="footer-column-title">Legal</h3>
            <div className="footer-links">
              <a className="footer-link" href="#privacy">Privacy Policy</a>
              <a className="footer-link" href="#terms">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="copyright">© 2023 kartikpandey. All Rights Reserved.</span>
          <div className="social-links" aria-label="Social links">
            <a className="social-link" href="https://facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1z" /></svg>
            </a>
            <a className="social-link" href="https://discord.com/" aria-label="Discord" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 5.3A17 17 0 0 0 15.3 4l-.5 1a15 15 0 0 0-5.6 0l-.5-1a17 17 0 0 0-4.2 1.3C2 9.1 1.4 12.8 1.7 16.4A17 17 0 0 0 6.8 19l1.1-1.8a8 8 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 10.8 0l.4.3a8 8 0 0 1-1.7.8l1.1 1.8a17 17 0 0 0 5.1-2.6c.4-4.2-.7-7.8-2.8-10.8zM8.8 14.3c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z" /></svg>
            </a>
            <a className="social-link" href="https://twitter.com/" aria-label="Twitter" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1A4 4 0 0 0 12 8c0 .3 0 .6.1.9A11.5 11.5 0 0 1 3.8 4.7a4 4 0 0 0 1.2 5.4c-.7 0-1.3-.2-1.8-.5v.1c0 2 1.4 3.6 3.2 4-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.8A8.1 8.1 0 0 1 2 18.2a11.4 11.4 0 0 0 6.2 1.8c7.4 0 11.5-6.1 11.5-11.5v-.5c.8-.6 1.5-1.3 2.1-2.1z" /></svg>
            </a>
            <a className="social-link" href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.7 5 .4.3.7 1 .7 2V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" /></svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;