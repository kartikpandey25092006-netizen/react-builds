
import { NavLink } from "react-router-dom";
function Header() {
  return (
    <>
      <style>{`
        .site-header {
          width: 100%;
          background: #ffffff;
          border-top: 20px solid #6f2a18;
          border-bottom: 1px solid #e1e1e1;
          box-sizing: border-box;
          font-family: Arial, Helvetica, sans-serif;
        }

        .header-inner {
          height: 64px;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .brand {
          color: #111111;
          font-size: 30px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
        }

        .brand-accent {
          color: #d92d20;
        }

        .main-nav {
          display: flex;
          align-items: center;
          gap: 27px;
          height: 100%;
        }

        .nav-link {
          position: relative;
          color: #111111;
          font-size: 16px;
          line-height: 64px;
          text-decoration: none;
        }

        .nav-link.active,
        .nav-link:hover,
        .nav-link:focus-visible {
          color: #c93420;
        }

        .nav-link.active::after,
        .nav-link:hover::after,
        .nav-link:focus-visible::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          background: #d92d20;
        }

        .header-actions {
          display: flex;
          align-items: center;
          justify-self: end;
          gap: 20px;
        }

        .login-link {
          color: #111111;
          font-size: 15px;
          text-decoration: none;
        }

        .get-started {
          height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0 18px;
          border-radius: 4px;
          background: #a92b18;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
        }

        @media (max-width: 620px) {
          .header-inner {
            grid-template-columns: 1fr auto;
          }

          .main-nav {
            display: none;
          }
        }
      `}</style>

      <header className="site-header">

        <div className="header-inner">

          <NavLink className="brand" to="/" aria-label="Home">
          
            your <span className="brand-accent">logo</span>
          </NavLink>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Contact
            </NavLink>
            <NavLink
              to="/github"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Github
            </NavLink>
          </nav>

          <div className="header-actions">
            <a className="login-link" href="#login">Log in</a>
            <a className="get-started" href="#get-started">Get started</a>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
                         