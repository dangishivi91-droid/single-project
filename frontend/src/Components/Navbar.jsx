import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Product', to: '/product' },
  { label: 'Contant', to: '/contact' },
  { label: 'About', to: '/about' },
];

export default function Navbar({ cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="shop-navbar mero-navbar">
      <button
        className="mobile-menu"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <Link className="wordmark" to="/" onClick={closeMenu} aria-label="Mero home">
        MERO<span>.</span>
      </Link>

      <nav
        className={menuOpen ? 'top-links nav-expanded' : 'top-links'}
        aria-label="Main navigation"
      >
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? 'selected' : '')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <NavLink to="/product" aria-label="Search products">
          <Search size={19} />
        </NavLink>

        <NavLink
          to="/product"
          aria-label={`Shopping bag, ${cartCount} items`}
          className="bag-button"
        >
          <ShoppingBag size={19} />
          <span>{cartCount}</span>
        </NavLink>
      </div>

      <style>{`
        .mero-navbar {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          height: 78px;
          padding: 0 clamp(18px, 5.1vw, 72px);
          border-bottom: 1px solid #e7e6df;
          background: #f8f7f3;
          color: #282d26;
          font-family: 'DM Sans', sans-serif;
        }

        .mero-navbar .wordmark {
          justify-self: start;
          border: 0;
          background: none;
          padding: 0;
          color: #30352d;
          text-decoration: none;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .mero-navbar .wordmark span {
          color: #bd7755;
        }

        .mero-navbar .mobile-menu {
          display: none;
          align-items: center;
          justify-content: center;
          border: 0;
          background: none;
          color: #454940;
          padding: 4px;
        }

        .mero-navbar .top-links {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 34px;
        }

        .mero-navbar .top-links a {
          height: 100%;
          display: flex;
          align-items: center;
          position: relative;
          padding: 0 2px;
          color: #707269;
          text-decoration: none;
          font-size: 11px;
          transition: color 0.2s;
        }

        .mero-navbar .top-links a:hover,
        .mero-navbar .top-links a.selected {
          color: #30352d;
        }

        .mero-navbar .top-links a.selected::after {
          content: '';
          height: 1px;
          background: #43513e;
          position: absolute;
          bottom: 19px;
          left: 0;
          right: 0;
        }

        .mero-navbar .nav-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 16px;
        }

        .mero-navbar .nav-actions a {
          position: relative;
          display: inline-flex;
          padding: 4px;
          color: #454940;
          text-decoration: none;
        }

        .mero-navbar .nav-actions a:hover {
          color: #bd7755;
        }

        .mero-navbar .bag-button span {
          position: absolute;
          top: -5px;
          right: -5px;
          width: 14px;
          height: 14px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #43513e;
          color: #fff;
          font-size: 8px;
        }

        @media (max-width: 650px) {
          .mero-navbar {
            grid-template-columns: 38px 1fr auto;
            height: 65px;
            padding: 0 18px;
          }

          .mero-navbar .mobile-menu {
            display: flex;
            grid-column: 1;
            grid-row: 1;
          }

          .mero-navbar .wordmark {
            grid-column: 2;
            justify-self: start;
          }

          .mero-navbar .top-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            height: auto;
            padding: 8px 22px 14px;
            background: #f8f7f3;
            border-bottom: 1px solid #e7e6df;
            box-shadow: 0 12px 18px #2428200d;
            align-items: stretch;
            gap: 0;
          }

          .mero-navbar .top-links.nav-expanded {
            display: flex;
            flex-direction: column;
          }

          .mero-navbar .top-links a {
            height: auto;
            padding: 13px 0;
            border-bottom: 1px solid #eeede7;
            font-size: 12px;
          }

          .mero-navbar .top-links a:last-child {
            border-bottom: 0;
          }

          .mero-navbar .top-links a.selected::after {
            display: none;
          }

          .mero-navbar .nav-actions {
            grid-column: 3;
            grid-row: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mero-navbar * {
            transition: none !important;
          }
        }
      `}</style>
    </header>
  );
}