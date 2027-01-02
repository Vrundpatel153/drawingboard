import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import { optImg, optVideo } from '../utils/optimizeMedia';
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
    iconSrc: '/figma-v2/icons/spec_brand.png',
    iconW: 62,
    iconH: 64,
  },
  {
    name: 'SaaS Branding & UI/UX',
    prices: { INR: 'From ₹4,75,000', USD: 'From $4,960', GBP: 'From £3,700' },
    iconSrc: '/figma-v2/icons/spec_saas.png',
    iconW: 62,
    iconH: 64,
  },
  {
    name: 'Website & App Development',
    prices: { INR: 'From ₹1,43,145', USD: 'From $1,500', GBP: 'From £1,120' },
    iconSrc: '/figma-v2/icons/spec_web.png',
    iconW: 62,
    iconH: 64,
  },
  {
    name: 'Structural Packaging & Print',
    prices: { INR: 'From ₹3,25,000', USD: 'From $3,400', GBP: 'From £2,520' },
    iconSrc: '/figma-v2/icons/spec_pkg.png',
    iconW: 62,
    iconH: 64,
  },
  {
    name: 'Spatial Branding & Brand Environments',
    prices: { INR: 'From ₹5,45,000', USD: 'From $6,500', GBP: 'From £4,850' },
    iconSrc: '/figma-v2/icons/spec_spatial.png',
    iconW: 62,
    iconH: 62,
  },
];

const DISCIPLINES = [
  {
    eyebrow: 'BRAND IDENTITY',
    num: '01',
    variant: 'is-green',
    image: '/figma-v2/svc_picco.jpg',
    w: 284,
    h: 123,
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
    w: 280,
    h: 119,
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
    image: optImg('https://framerusercontent.com/images/uDdH4r3dDH0e0oPRnTJg7WFpE.webp?width=2404&height=1938', 720),
    w: 428,
    h: 345,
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
    image: optImg('https://framerusercontent.com/images/RQJI69utdAxFprNWe2HKz94CqO0.webp?width=2100&height=1183', 720),
    w: 428,
    h: 241,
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
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472759/drawingsboard/03-spatial-environments/spatial-general/spatial_general_cafe_interior.jpg', 720),
    w: 428,
    h: 285,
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
    desc: 'Custom website and app development that performs seamlessly.',
    linkTo: '/newdevelopment',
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
                <svg
                  className="nsvc-specs-corner"
                  viewBox="0 0 36 36"
                  width="31"
                  height="31"
                  aria-hidden="true"
                >
                  <path
                    d="M 4.5,1.0 L 31.5,1.1 Q 35.5,1.1 34.8,5.0 L 28.6,32.2 Q 27.6,36.2 25.0,33.0 L 1.6,4.8 Q -0.6,1.2 4.5,1.0 Z"
                    fill="#CCDF28"
                  />
                </svg>
                {SPECS_ITEMS.map((item) => (
                  <div key={item.name} className="nsvc-spec-row">
                    <div className="nsvc-spec-left">
                      <img src={item.iconSrc} alt="" aria-hidden="true" width={item.iconW} height={item.iconH} loading="lazy" decoding="async" className="nsvc-spec-icon" style={{ background: 'transparent', objectFit: 'contain' }} />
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
                poster={optImg('https://res.cloudinary.com/f4xvzpqg/video/upload/so_0/drawingsboard/07-site-meta/ambient-video/site_ambient_services_reel_loop.jpg', 900)}
                src={optVideo('https://res.cloudinary.com/f4xvzpqg/video/upload/v1795473027/drawingsboard/07-site-meta/ambient-video/site_ambient_services_reel_loop.mp4', 960)}
                preload="metadata"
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
                <svg
                  className="nsvc-principle-corner"
                  viewBox="0 0 36 36"
                  width="31"
                  height="31"
                  aria-hidden="true"
                >
                  <path
                    d="M 4.5,1.0 L 31.5,1.1 Q 35.5,1.1 34.8,5.0 L 28.6,32.2 Q 27.6,36.2 25.0,33.0 L 1.6,4.8 Q -0.6,1.2 4.5,1.0 Z"
                    fill="#B091FD"
                  />
                </svg>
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
                        <img src={item.image} alt={item.title} width={item.w} height={item.h} loading="lazy" decoding="async" className="nsvc-card-img" />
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

        <V2TestimonialsSection />
      </main>
      <EditorialFooter />
    </div>
  );
}
