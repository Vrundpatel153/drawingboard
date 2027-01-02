import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_URL } from '../utils/siteConfig';
import './EditorialFooter.css';

export default function EditorialFooter() {
  const location = useLocation();
  const isV2 = location.pathname.startsWith('/new') || location.pathname.startsWith('/pricing') || location.pathname.startsWith('/v2');
  const to = (oldPath, newPath) => (isV2 ? newPath : oldPath);

  return (
    <footer className="tdb-footer" aria-label="Studio information and website directory">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <small className="footer-kicker">THE NEXT CHAPTER / 01</small>
            <h2>Make it worth<br /><em>choosing.</em></h2>
          </div>
          <div>
            <p>Launching a brand, entering a new market or ready to rethink what already exists? Start with a conversation.</p>
            <Link className="footer-cta" to={to('/contact', '/newcontact')}>
              Discuss your project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-about">
            <h3>The Drawing Board.</h3>
            <p>Independent, founder-led branding and design studio based in India. We build brand identities, packaging, digital products and commercial brand experiences for ambitious businesses.</p>
            <Link to={to('/contact', '/newcontact')}>Contact the studio ↗</Link>
          </div>

          <nav aria-label="Design services">
            <h3>Our expertise</h3>
            <ul>
              <li><Link to={to('/branding', '/newbranding')}>Brand strategy &amp; identity</Link></li>
              <li><Link to={to('/packaging', '/newpackaging')}>Packaging design &amp; development</Link></li>
              <li><Link to={to('/web-development', '/newdevelopment')}>Website design &amp; development</Link></li>
              <li><Link to={to('/saas-branding', '/newsaas')}>SaaS branding &amp; UI/UX</Link></li>
              <li><Link to={to('/spatial-branding', '/newspatial')}>Spatial branding &amp; commercial interiors</Link></li>
            </ul>
          </nav>

          <div>
            <h3>Who we work with</h3>
            <ul>
              <li>Food &amp; beverage</li>
              <li>Beauty &amp; wellness</li>
              <li>Consumer &amp; DTC brands</li>
              <li>Hospitality &amp; retail</li>
              <li>SaaS &amp; technology</li>
            </ul>
            <h3 style={{ marginTop: '24px' }}>Markets we serve</h3>
            <p>India · USA · UK · Australia · Canada</p>
          </div>

          <nav aria-label="Explore the studio">
            <h3>Explore</h3>
            <ul>
              <li><Link to={to('/work', '/newwork')}>Selected work</Link></li>
              <li><Link to={to('/studio', '/newstudio')}>About the studio</Link></li>
              <li><Link to={to('/pricing', '/newpricing')}>Services &amp; pricing</Link></li>
              <li><Link to={to('/brand-readiness', '/newquote')}>Brand Readiness</Link></li>
              <li><Link to={to('/contact', '/newcontact')}>Contact us</Link></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp us ↗</a></li>
            </ul>
          </nav>
        </div>

        <div className="footer-faq">
          <h3>Good to know</h3>
          <details>
            <summary>What does The Drawing Board do?</summary>
            <p>We combine brand strategy, visual identity, packaging design, website development, SaaS product design and commercial spatial branding.</p>
          </details>
          <details>
            <summary>Do you work with international clients?</summary>
            <p>Yes. We are based in India and work remotely with businesses internationally, including the USA, UK, Australia and Canada.</p>
          </details>
          <details>
            <summary>Do you design restaurants and retail spaces?</summary>
            <p>Yes. Our commercial spatial offering includes brand experience, interior design and execution coordination through our collaboration model. We do not offer residential interior design.</p>
          </details>
        </div>

        <div className="footer-bottom">
          <span>© 2026 The Drawing Board.</span>
          <a href="#top" onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>Back to top ↑</a>
          <span>Independent by design. <span className="footer-mark">✳</span></span>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          <svg
            viewBox="0 0 1142 126"
            width="100%"
            preserveAspectRatio="xMinYMid meet"
            role="presentation"
            aria-hidden="true"
            className="footer-wordmark-svg"
          >
            <text
              x="0"
              y="102"
              fill="#A99BF7"
              fillOpacity="0.35"
              fontFamily="'Bricolage Grotesque', Arial, sans-serif"
              fontWeight="800"
              fontSize="106"
              letterSpacing="-7.5"
            >
              THE DRAWING BOARD.
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
