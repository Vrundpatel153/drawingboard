import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import {
  BinocularsIcon,
  LayersStackIcon,
  LaptopBoxIcon,
  RocketIcon,
  PromiseBadgeIcon,
  HandshakeIcon,
  SwatchesIcon,
  ShippingBoxIcon,
  LaptopCursorIcon,
} from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewServicesPage.css';

const SPECS_ITEMS = [
  {
    name: 'Brand Identity & Strategy',
    prices: { INR: 'From ₹3,50,000', USD: 'From $3,650', GBP: 'From £2,850' },
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
      </svg>
    ),
  },
  {
    name: 'SaaS Branding & UI/UX',
    prices: { INR: 'From ₹4,75,000', USD: 'From $4,960', GBP: 'From £3,700' },
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    name: 'High-Code Website & App Development',
    prices: { INR: 'From ₹1,43,145', USD: 'From $1,500', GBP: 'From £1,120' },
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M2 19h20" />
      </svg>
    ),
  },
  {
    name: 'Structural Packaging & Print',
    prices: { INR: 'From ₹3,25,000', USD: 'From $3,400', GBP: 'From £2,520' },
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    ),
  },
  {
    name: 'Statial Branding & Brand Environments',
    prices: { INR: 'From ₹5,45,000', USD: 'From $6,500', GBP: 'From £4,850' },
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-6-5.7-6-11a6 6 0 1 1 12 0c0 5.3-6 11-6 11z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    ),
  },
];

const DISCIPLINES = [
  {
    eyebrow: 'BRAND IDENTITY',
    num: '01',
    variant: 'is-green',
    image: '/figma-v2/svc_picco.jpg',
    title: 'PICCO',
    desc: 'We go beyond logos. Our strategy-driven branding process fuses market positioning with refined typography and visual architecture to build an eduring identity system that grows with your business.',
    pricePill: 'From ₹3,50,000 ( $3,650 )',
    quickTo: '/newbranding',
    exploreTo: '/newbranding',
    quoteParam: 'brand-identity',
  },
  {
    eyebrow: 'SAAS BRANDING & UI/UX',
    num: '02',
    variant: 'is-lavender',
    image: '/figma-v2/svc_saas.jpg',
    title: 'SAAS',
    desc: 'We bridge brand positioning with software reality - designing unified visual identifies, tokenized Figma component systems, and high - conversion web & app product surfaces built to scale.',
    pricePill: 'From ₹4,75,000 ( $4,960 )',
    quickTo: '/newsaas',
    exploreTo: '/newsaas',
    quoteParam: 'saas',
  },
  {
    eyebrow: 'FRONTEND & HIGH-CODE',
    num: '03',
    variant: 'is-white',
    image: 'https://framerusercontent.com/images/uDdH4r3dDH0e0oPRnTJg7WFpE.webp?width=2404&height=1938',
    title: 'WEBSITE',
    desc: 'From high-impact marketing websites to custom website applications,we engineer digital products that load fast,scale cleanly,and deliver sub-second performance without sacrificing design integrity.',
    pricePill: 'From ₹1,43,145 ( $1,500 )',
    quickTo: '/newquote?service=website-shopify',
    exploreTo: '/newwork',
    quoteParam: 'website-shopify',
  },
  {
    eyebrow: 'STRUCTURAL PACKAGING',
    num: '04',
    variant: 'is-green',
    image: 'https://framerusercontent.com/images/RQJI69utdAxFprNWe2HKz94CqO0.webp?width=2100&height=1183',
    title: 'PRINT SPEC',
    desc: 'We engineer physical packaging systems that command retail shelves and elevate unboxing moments. From structural dielines to tactile foil debossing, we ensure your physical product matches your brand prestige.',
    pricePill: 'From ₹3,25,000 ( $3,400 )',
    quickTo: '/newpackaging',
    exploreTo: '/newpackaging',
    quoteParam: 'packaging',
  },
  {
    eyebrow: 'SPATIAL BRANDING',
    num: '05',
    variant: 'is-white',
    image: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472759/drawingsboard/03-spatial-environments/spatial-general/spatial_general_cafe_interior.jpg',
    title: 'SPACES',
    desc: 'From the first sketch on paper to the spaces people remember. We translate brand identity into physical rooms,environmental graphics,material palettes,signage systems, and cohesive commercial experiences.',
    pricePill: 'From ₹5,45,000 ( $6,500 )',
    quickTo: '/newspatial-work',
    exploreTo: '/newspatial-work',
    quoteParam: 'guidance',
  },
];

const SPRINT_PHASES = [
  {
    week: '01 WEEK 1',
    title: 'Discovery & Strategy',
    desc: 'Deep-dive into brand positioning, competitive matrix and key requirements.',
    variant: 'is-green',
    Icon: BinocularsIcon,
  },
  {
    week: '02 WEEK 2-3',
    title: 'Discovery & Strategy',
    desc: 'Develop initial visual identities, packaging dielines or high-fidelity Figma prototypes.',
    variant: 'is-cream',
    Icon: LayersStackIcon,
  },
  {
    week: '03 WEEK 3-5',
    title: 'Engineering & Build',
    desc: 'Refine assets,write production-ready code, 3D renders or complete spatial specifications.',
    variant: 'is-lavender',
    Icon: LaptopBoxIcon,
  },
  {
    week: '04 WEEK 6',
    title: 'Launch & Handoff',
    desc: 'Deliver complete vector source files, launch digital platforms or send print specs to printers.',
    variant: 'is-green',
    Icon: RocketIcon,
  },
];

const MORE_SERVICES = [
  {
    title: 'Branding',
    desc: 'Bold, strategic visual identities that speak with purpose and scale with confidence.',
    linkTo: '/newbranding',
    variant: 'is-green',
    Icon: SwatchesIcon,
  },
  {
    title: 'Packaging Design',
    desc: 'Shelf - ready packaging systems built for retail and e-commerce scale.',
    linkTo: '/newpackaging',
    variant: 'is-cream',
    Icon: ShippingBoxIcon,
  },
  {
    title: 'Website & App Development',
    desc: 'High-code website and app development that performs seamlessly.',
    linkTo: '/newsaas',
    variant: 'is-lavender',
    Icon: LaptopCursorIcon,
  },
];

export default function NewServicesPage() {
  const [currency, setCurrency] = useState('INR');
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () => setActiveSlide((s) => (s === 0 ? DISCIPLINES.length - 1 : s - 1));
  const nextSlide = () => setActiveSlide((s) => (s === DISCIPLINES.length - 1 ? 0 : s + 1));

  return (
    <div className="fv2-scope">
      <V2Navbar />
      <main className="newservices-page">
        <div className="fv2-container">
          {/* Hero + Engagement Specs */}
          <section className="nsvc-hero-section">
            <div>
              <div className="fv2-mono nsvc-eyebrow">SERVICES &amp; PRACTICE AREAS / SCOPE &amp; CAPABILITIES</div>
              <h1 className="nsvc-h1">Specialized design engineering for ambitious brands.</h1>
              <p className="nsvc-hero-sub">
                We eliminate agency bloat and deliver high-impact branding, custom websites, physical packaging, spatial environments, and high-code digital systems under predictable fixed pricing.
              </p>
              <Link to="/newquote" className="fv2-btn-primary nsvc-hero-cta">
                Get Quote <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div>
              <div className="nsvc-specs-header">
                <h2 className="nsvc-h2">
                  Our
                  <br />
                  <span className="nsvc-eng-partial">Engagement</span>
                  <br />
                  <span className="nsvc-text-green">Specs.</span>
                </h2>
                <p className="nsvc-specs-sub">Clear scopes, transparent investment. Choose what fits your next move.</p>
                <div className="fv2-currency-toggle" role="group" aria-label="Currency selector">
                  {['USD', 'GBP', 'INR'].map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      className={`fv2-currency-btn ${currency === curr ? 'is-active' : ''}`}
                      onClick={() => setCurrency(curr)}
                      aria-pressed={currency === curr}
                    >
                      {curr === 'USD' ? '$ USD' : curr === 'GBP' ? '£ GBP' : '₹ INR'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="nsvc-specs-card">
                <div className="nsvc-specs-corner" aria-hidden="true" />
                {SPECS_ITEMS.map((item) => (
                  <div key={item.name} className="nsvc-spec-row">
                    <div className="nsvc-spec-left">
                      <span className="nsvc-spec-icon" aria-hidden="true">{item.icon}</span>
                      <span className="nsvc-spec-name">{item.name}</span>
                    </div>
                    <span className="nsvc-spec-price">{item.prices[currency]}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SENECA Motion Showcase */}
          <section className="nsvc-section">
            <div className="fv2-mono nsvc-eyebrow">DIGITAL MOTION &amp; CRAFT</div>
            <h2 className="nsvc-h2">High performance engineering in action.</h2>
            <p className="nsvc-specs-sub">Combining visual art direction with ultra - responsive frontend execution.</p>
            <div className="nsvc-seneca-frame">
              <video
                className="nsvc-seneca-video"
                src="https://res.cloudinary.com/f4xvzpqg/video/upload/v1795473027/drawingsboard/07-site-meta/ambient-video/site_ambient_services_reel_loop.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </section>

          {/* Core Challenge */}
          <section className="nsvc-section">
            <div className="nsvc-challenge-grid">
              <div>
                <div className="fv2-mono nsvc-eyebrow">THE CORE CHALLENGE</div>
                <h2 className="nsvc-h2">
                  Generic Design
                  <br />
                  Costs More Than
                  <br />
                  <span className="fv2-mark-lavender">Premium</span>
                  <br />
                  <span className="nsvc-text-green">Positioning</span>
                </h2>
                <p className="nsvc-challenge-p">Why conventional agencies fail modern founders.</p>
                <p className="nsvc-challenge-p">
                  <strong>Most design agencies operate on bloated hourly models</strong> that incentivize drag, endless revisions, and vague deliverables. Brands end up with template design that blends into the noise.
                </p>
                <p className="nsvc-challenge-p" style={{ marginBottom: 0 }}>
                  At <strong>The Drawing Board</strong>, we operate as an elite engineering studio. We build distinct visual identities, bespoke digital systems, physical packaging, and tactile visual assets that convert curiosity into market equity.
                </p>
              </div>

              <div className="nsvc-principle-card">
                <div className="nsvc-principle-corner" aria-hidden="true" />
                <span className="fv2-mono nsvc-principle-pill">STUDIO PRINCIPLE</span>
                <p className="nsvc-principle-quote">
                  “Design is not cosmetic decoration. It is the visual architecture of authority, trust, and perceived market value.”
                </p>
              </div>
            </div>
          </section>

          {/* Five specialized studio disciplines Carousel */}
          <section className="nsvc-section">
            <div className="fv2-mono nsvc-eyebrow">PRACTICE AREAS &amp; SUBPAGES</div>
            <h2 className="nsvc-h2">Five specialized studio disciplines</h2>
            <p className="nsvc-specs-sub">
              Click any service to view its detailed subpage, pricing models, and complete deliverables breakdown.
            </p>

            <div className="nsvc-carousel-bar">
              <span className="fv2-mono nsvc-carousel-counter">
                [ {String(activeSlide + 1).padStart(2, '0')} / 05 ]
              </span>
              <button type="button" className="nsvc-arrow-btn" onClick={prevSlide} aria-label="Previous discipline">
                ←
              </button>
              <button type="button" className="nsvc-arrow-btn" onClick={nextSlide} aria-label="Next discipline">
                →
              </button>
            </div>

            <div className="nsvc-cards-viewport">
              <div
                className="nsvc-cards-track"
                style={{ transform: `translateX(calc(-${activeSlide} * var(--slide-step, 100%)))` }}
              >
                {DISCIPLINES.map((item) => (
                  <div key={item.num} className="nsvc-discipline-slide">
                    <article className={`nsvc-discipline-card ${item.variant}`}>
                      <div className="fv2-mono nsvc-card-meta">
                        <span>{item.eyebrow}</span>
                        <span>{item.num}</span>
                      </div>
                      <div className="nsvc-card-img-wrap">
                        <img src={item.image} alt={item.title} className="nsvc-card-img" />
                      </div>
                      <div className="nsvc-card-title-row">
                        <h3 className="nsvc-card-title">{item.title}</h3>
                        <Link to={item.quickTo} className="fv2-mono nsvc-quick-view">
                          QUICK VIEW ↗
                        </Link>
                      </div>
                      <p className="nsvc-card-desc">{item.desc}</p>
                      <span className="nsvc-price-tag">{item.pricePill}</span>
                    </article>

                    <div className="nsvc-slide-actions">
                      <Link to={item.exploreTo} className="fv2-btn-primary">
                        Explore branding <span aria-hidden="true">→</span>
                      </Link>
                      <Link to={`/newquote?service=${item.quoteParam}`} className="fv2-btn-outline">
                        Book a call <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Our Methodology Sprint */}
          <section className="nsvc-section">
            <div className="fv2-mono nsvc-eyebrow">OUR METHODOLOGY</div>
            <h2 className="nsvc-h2">How we build from kick - off to launch.</h2>
            <p className="nsvc-specs-sub">Predictable 4-phase engineering sprint model.</p>

            <div className="nsvc-sprint-grid">
              {SPRINT_PHASES.map((phase) => {
                const IconComp = phase.Icon;
                return (
                  <article key={phase.week} className={`nsvc-sprint-card ${phase.variant}`}>
                    <div className="nsvc-sprint-top">
                      <div>
                        <div className="fv2-mono nsvc-sprint-week">{phase.week}</div>
                        <h3 className="nsvc-sprint-title">{phase.title}</h3>
                      </div>
                      <IconComp className="nsvc-sprint-icon" />
                    </div>
                    <p className="nsvc-sprint-desc">{phase.desc}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 100% Promise Guarantee */}
          <section className="nsvc-guarantee">
            <div className="nsvc-guarantee-inner">
              <PromiseBadgeIcon className="nsvc-promise-icon" />
              <div>
                <h2 className="nsvc-h2" style={{ marginBottom: 0 }}>
                  Transparent
                  <br />
                  Fixed Pricing
                  <br />
                  <span className="fv2-mark-lavender">Guarantee</span>
                </h2>
                <p className="nsvc-guarantee-copy">
                  No unexpected bills or scope creep. We provide a single fixed - price proposal detailing all deliverables, milestone schedules, and full IP ownership transfers before work begins.
                </p>
              </div>
              <div className="nsvc-handshake-row">
                <HandshakeIcon className="nsvc-handshake-icon" />
              </div>
            </div>
          </section>

          {/* More Services */}
          <section className="nsvc-section">
            <div className="fv2-mono nsvc-eyebrow">MORE SERVICES</div>
            <h2 className="nsvc-h2">
              Full - service,
              <br />
              if you <span className="fv2-mark-green">need it.</span>
            </h2>

            <div className="nsvc-more-grid">
              {MORE_SERVICES.map((svc) => {
                const IconComp = svc.Icon;
                return (
                  <article key={svc.title} className={`nsvc-more-card ${svc.variant}`}>
                    <div>
                      <h3 className="nsvc-more-title">{svc.title}</h3>
                      <p className="nsvc-more-desc">{svc.desc}</p>
                      <Link to={svc.linkTo} className="nsvc-more-link">
                        See branding <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <IconComp className="nsvc-more-icon" />
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <EditorialFooter />
    </div>
  );
}
