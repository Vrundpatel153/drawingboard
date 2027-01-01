import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './V2Navbar.css';

const DESKTOP_LINKS = [
  { to: '/newwork', label: 'Work' },
  { to: '/newservices', label: 'Services' },
  { to: '/newbranding', label: 'Identity' },
  { to: '/newventure-partnership', label: 'Venture' },
  { to: '/newpricing', label: 'Pricing' },
  { to: '/newcontact', label: 'Contact' }
];

const DRAWER_LINKS = [
  { to: '/newhome', label: 'Home' },
  { to: '/newwork', label: 'Work' },
  { to: '/newservices', label: 'Services' },
  { to: '/newbranding', label: 'Brand identity' },
  { to: '/newpackaging', label: 'Packaging Design' },
  { to: '/newdevelopment', label: 'Website & app development' },
  { to: '/newventure-partnership', label: 'Venture Partnerships' },
  { to: '/newspatial', label: 'Spatial Branding' },
  { to: '/newsaasbranding', label: 'SaaS UI/UX' },
  { to: '/newhospitality', label: 'Hospitality' },
  { to: '/newstudio', label: 'Studio' },
  { to: '/newpricing', label: 'Pricing' }
];

export default function V2Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const isActive = (prefix) => location.pathname.startsWith(prefix);

  return (
    <>
      <nav className="v2-global-nav" aria-label="V2 Navigation">
        <div className="v2-global-nav-wrap">
          <Link to="/newhome" className="v2-global-logo">
            <i>TDB</i>The Drawing Board
          </Link>

          <div className="v2-global-links">
            {DESKTOP_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={isActive(item.to) ? 'active' : ''}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="v2-global-actions">
            <Link className="v2-global-cta" to="/newquote">
              Let’s talk ↗
            </Link>
            <button
              type="button"
              className="v2-burger-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
                <path d="M1 1.5H19M1 7H19M1 12.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {drawerOpen && (
        <>
          <div
            className="v2-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="v2-drawer v2-figma-menu" aria-label="Mobile Navigation Menu">
            <div className="v2-drawer-head">
              <Link to="/newhome" className="v2-global-logo" onClick={() => setDrawerOpen(false)}>
                <i>TDB</i>The Drawing Board
              </Link>
              <button
                type="button"
                className="v2-drawer-close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="v2-drawer-body">
              <img
                src="/figma-v2/icons/menu_characters.png"
                alt=""
                aria-hidden="true"
                className="v2-drawer-art"
              />
              <div className="v2-drawer-links">
                {DRAWER_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`v2-menu-pill ${isActive(item.to) ? 'active' : ''}`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
                <Link
                  to="/newcontact"
                  className="v2-menu-cta"
                  onClick={() => setDrawerOpen(false)}
                >
                  <span>Let’s talk</span>
                  <span className="v2-menu-cta-badge" aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
