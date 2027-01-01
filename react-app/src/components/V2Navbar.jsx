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
  { to: '/newbranding', label: 'Brand Identity' },
  { to: '/newpackaging', label: 'Packaging Design' },
  { to: '/newsprint', label: 'Brand Sprint' },
  { to: '/newsaas', label: 'SaaS & UI/UX' },
  { to: '/newdevelopment', label: 'Website & App Development' },
  { to: '/newspatial', label: 'Spatial Branding' },
  { to: '/newhospitality', label: 'Hospitality Branding' },
  { to: '/newventure-partnership', label: 'Venture Partnerships' },
  { to: '/newpricing', label: 'Pricing' },
  { to: '/newstudio', label: 'Studio' },
  { to: '/newinsights', label: 'Insights' },
  { to: '/newcontact', label: 'Contact' }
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
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                <path d="M1 1.5H17M1 7H17M1 12.5H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
          <aside className="v2-drawer" aria-label="Mobile Navigation Drawer">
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
                ×
              </button>
            </div>
            <div className="v2-drawer-links">
              {DRAWER_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={isActive(item.to) ? 'active' : ''}
                  onClick={() => setDrawerOpen(false)}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
              <Link
                to="/newquote"
                className="cta-link"
                onClick={() => setDrawerOpen(false)}
              >
                <span>Get Quote</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
