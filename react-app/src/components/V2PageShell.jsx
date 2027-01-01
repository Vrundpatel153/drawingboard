import React from 'react';
import { useNavigate } from 'react-router-dom';
import V2Navbar from './V2Navbar';
import EditorialFooter from './EditorialFooter';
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
  '/venture-partnership': '/newventure-partnership',
  '/venture-partnerships': '/newventure-partnership',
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
  if (!pathname || pathname.startsWith('/new') || pathname.startsWith('/v2') || pathname.startsWith('#') || pathname.startsWith('http') || pathname.startsWith('mailto:') || pathname.startsWith('tel:')) {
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
  const navigate = useNavigate();

  // Keep all internal navigation inside /new... V2 routes without touching legacy components
  const handleInternalLinkCapture = (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
      return;
    }
    if (href.startsWith('/') && !href.startsWith('/new') && !href.startsWith('/v2')) {
      const target = mapToNewRoute(href);
      if (target && target !== href) {
        e.preventDefault();
        e.stopPropagation();
        navigate(target);
      }
    }
  };

  return (
    <div className="v2-shell-root" onClickCapture={handleInternalLinkCapture}>
      {/* Unified V2 Navigation */}
      <V2Navbar />

      {/* Wrapped Page Content */}
      <main className="v2-shell-content">
        {children}
      </main>

      {/* Unified V2 Footer */}
      <EditorialFooter />
    </div>
  );
}
