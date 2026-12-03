import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import EditorialFooter from './EditorialFooter';
import { WHATSAPP_URL } from '../utils/siteConfig';
import './V2Theme.css';

const ROUTE_MAP = {
  '/': '/newhome',
  '/studio': '/newstudio',
  '/about': '/newstudio',
  '/work': '/newwork',
  '/works': '/newwork',
  '/spatial-work': '/newspatial-work',
  '/spatial-works': '/newspatial-work',
  '/interior-work': '/newspatial-work',
  '/interior-works': '/newspatial-work',
  '/spatial-portfolio': '/newspatial-work',
  '/services': '/newservices',
  '/service': '/newservices',
  '/branding': '/newbranding',
  '/services/branding': '/newbranding',
  '/service/branding': '/newbranding',
  '/packaging': '/newpackaging',
  '/packaging-design': '/newpackaging',
  '/services/packaging': '/newpackaging',
  '/services/packaging-design': '/newpackaging',
  '/web-development': '/newdevelopment',
  '/development': '/newdevelopment',
  '/services/development': '/newdevelopment',
  '/services/web-development': '/newdevelopment',
  '/saas-branding': '/newsaas',
  '/services/saas-branding': '/newsaas',
  '/services/design': '/newsaas',
  '/services/ui-ux': '/newsaas',
  '/services/ui-ux-design': '/newsaas',
  '/ui-ux': '/newsaas',
  '/ui-ux-design': '/newsaas',
  '/spatial-branding': '/newspatial',
  '/services/spatial-branding': '/newspatial',
  '/spatial': '/newspatial',
  '/services/spatial': '/newspatial',
  '/brand-environments': '/newspatial',
  '/insights': '/newinsights',
  '/blog': '/newinsights',
  '/pricing': '/newpricing',
  '/investment': '/newpricing',
  '/contact': '/newcontact',
  '/brand-readiness': '/newquote',
  '/get-quote': '/newquote',
  '/quote': '/newquote',
  '/thank-you': '/newthank-you',
  '/privacy-policy': '/newprivacy',
  '/privacy': '/newprivacy',
  '/terms-of-service': '/newterms',
  '/terms': '/newterms',
  '/terms-and-conditions': '/newterms'
};

export function mapToNewRoute(pathname) {
  if (!pathname || pathname.startsWith('/new') || pathname.startsWith('#') || pathname.startsWith('http') || pathname.startsWith('mailto:') || pathname.startsWith('tel:')) {
    return pathname;
  }
  const [cleanPath, hash] = pathname.split('#');
  const normalized = cleanPath.endsWith('/') && cleanPath.length > 1 ? cleanPath.slice(0, -1) : cleanPath;

  let mapped = ROUTE_MAP[normalized];
  if (!mapped) {
    if (normalized.startsWith('/work/')) mapped = normalized.replace('/work/', '/newwork/');
    else if (normalized.startsWith('/works/')) mapped = normalized.replace('/works/', '/newwork/');
    else if (normalized.startsWith('/insights/')) mapped = normalized.replace('/insights/', '/newinsights/');
    else if (normalized.startsWith('/blog/')) mapped = normalized.replace('/blog/', '/newinsights/');
    else if (normalized.startsWith('/services/')) mapped = normalized.replace('/services/', '/newservices/');
    else if (normalized.startsWith('/service/')) mapped = normalized.replace('/service/', '/newservices/');
    else if (normalized.startsWith('/legal/')) mapped = normalized.replace('/legal/', '/newlegal/');
  }

  if (!mapped) return pathname;
  return hash ? `${mapped}#${hash}` : mapped;
}

export default function V2PageShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Keep all internal navigation inside /new... V2 routes without touching legacy components
  const handleInternalLinkCapture = (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
      return;
    }
    if (href.startsWith('/') && !href.startsWith('/new')) {
      const target = mapToNewRoute(href);
      if (target && target !== href) {
        e.preventDefault();
        e.stopPropagation();
        navigate(target);
      }
    }
  };

  const isActive = (prefix) => location.pathname.startsWith(prefix);

  return (
    <div className="v2-shell-root" onClickCapture={handleInternalLinkCapture}>
      {/* Unified V2 Navigation */}
      <nav className="v2-nav" aria-label="V2 Navigation">
        <div className="v2-nav-wrap">
          <Link to="/newhome" className="v2-logo">
            <i>TDB</i>The Drawing Board
          </Link>
          <div className="v2-links">
            <Link to="/newwork" className={isActive('/newwork') ? 'active' : ''}>Work</Link>
            <Link to="/newservices" className={isActive('/newservices') ? 'active' : ''}>Services</Link>
            <Link to="/newbranding" className={isActive('/newbranding') ? 'active' : ''}>Identity</Link>
            <Link to="/newpricing" className={isActive('/newpricing') ? 'active' : ''}>Pricing</Link>
            <Link to="/newstudio" className={isActive('/newstudio') ? 'active' : ''}>Studio</Link>
            <Link to="/newcontact" className={isActive('/newcontact') ? 'active' : ''}>Contact</Link>
          </div>
          <div className="v2-nav-actions">
            <Link className="v2-nav-btn" to="/newquote">
              Let’s talk ↗
            </Link>
            <button
              type="button"
              className="v2-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? 'Close −' : 'Menu +'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="v2-mobile-links">
            <Link to="/newhome" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/newwork" onClick={() => setMenuOpen(false)}>Work</Link>
            <Link to="/newservices" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/newbranding" onClick={() => setMenuOpen(false)}>Brand Identity</Link>
            <Link to="/newsprint" onClick={() => setMenuOpen(false)}>Brand Sprint</Link>
            <Link to="/newpricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/newstudio" onClick={() => setMenuOpen(false)}>Studio</Link>
            <Link to="/newinsights" onClick={() => setMenuOpen(false)}>Insights</Link>
            <Link to="/newcontact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link to="/newquote" onClick={() => setMenuOpen(false)}>Get Quote ↗</Link>
          </div>
        )}
      </nav>

      {/* Wrapped Page Content */}
      <main className="v2-shell-content">
        {children}
      </main>

      {/* V2 Floating Action Stack */}
      <div className="v2-fab">
        <button
          type="button"
          className="g"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          ↑
        </button>
        <Link className="l" to="/newquote" aria-label="Get a quote" title="Get a quote">
          ↗
        </Link>
        <a
          className="i"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          ↗
        </a>
      </div>

      {/* Unified V2 Footer */}
      <EditorialFooter />
    </div>
  );
}
