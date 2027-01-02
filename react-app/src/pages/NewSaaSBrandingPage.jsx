import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import '../styles/figmaV2Shared.css';
import './NewSaaSBrandingPage.css';

const PAIN_ROWS = [
  {
    title: 'Workflows are hard to follow',
    highlight: 'is-green',
    desc: 'We map tasks and navigation so people know what to do next.',
  },
  {
    title: 'The interface feels inconsistent',
    highlight: 'is-lavender',
    desc: 'We build reusable components and one visual language.',
  },
  {
    title: 'The idea is not ready to build',
    highlight: 'is-green',
    desc: 'We turn it into research, prototypes and developer documentation.',
  },
];

const PRODUCT_SERVICES = [
  {
    img: '/figma-v2/saas_flint.jpg',
    title: 'SaaS platforms',
    sub: 'Business tools and cloud software',
  },
  {
    img: '/figma-v2/saas_mobile.jpg',
    title: 'Mobile applications',
    sub: 'iOS, Android and cross-platform',
  },
  {
    img: '/figma-v2/saas_web.jpg',
    title: 'Web applications',
    sub: 'Portals, CRM and web tools',
  },
  {
    img: '/figma-v2/saas_dashboards.jpg',
    title: 'Dashboards & analytics',
    sub: 'Reporting and data visualisation',
  },
];

const BUSINESS_CASE = [
  {
    num: '01',
    variant: 'is-green',
    title: 'Make the value clear',
    desc: 'Translate technical complexity into a positioning and visual language buyers can understand.',
  },
  {
    num: '02',
    variant: 'is-lavender',
    title: 'Make the experience consistent',
    desc: 'Connect marketing, onboarding and product interfaces so they feel like the same company.',
  },
  {
    num: '03',
    variant: 'is-cream',
    title: 'Build for the next release.',
    desc: 'Document reusable components and design decisions so your team can extend the system rather than start over.',
  },
];

const PROCESS_STAGES = [
  {
    id: 'think',
    variant: 'is-green',
    title: 'Think / Product strategy',
    sub: 'Understand the user before designing.',
    panelTitle: 'Research / Product strategy',
    panelIntro: 'We understand your business, target audience and the problems your product needs to solve.',
    bullets: [
      'User research and audience insights',
      'user personas and journey mapping',
      'Competitor and product audits',
      'Product positioning',
      'UX strategy and requirements',
    ],
  },
  {
    id: 'structure',
    variant: 'is-lavender',
    title: 'Structure / UX architecture',
    sub: 'Make every interaction feel intuitive.',
    panelTitle: 'Experience architecture',
    panelIntro: 'We map how users navigate the product, complete tasks and move between different features.',
    bullets: [
      'User flows and task journeys',
      'Sitemap and navigation structure',
      'Low-fidelity wireframes',
      'Interaction and navigation logic',
      'Responsive layout planning',
    ],
  },
  {
    id: 'design',
    variant: 'is-white',
    title: 'Design / UI systems',
    sub: 'Give your product its visual language.',
    panelTitle: 'Interface design',
    panelIntro: 'We translate your brand and product structure into polished, consistent and scalable interfaces.',
    bullets: [
      'High-fidelity UI screens',
      'Typography and colour systems',
      'Reusable UI components',
      'Design tokens and variables',
      'Desktop, tablet and mobile screens',
    ],
  },
  {
    id: 'deliver',
    variant: 'is-indigo',
    title: 'Deliver / Product handoff',
    sub: 'Prepare your product for development.',
    panelTitle: 'Prototyping and handoff',
    panelIntro: 'We connect the screens into interactive experiences and organise teh design files for development.',
    bullets: [
      'Interactive Figma prototypes',
      'Micro-interaction specifications',
      'Developer documentation',
      'Component specifications',
      'Editable source files',
    ],
  },
];

const EXPERTISE_ITEMS = [
  { num: '01', label: 'Brand System' },
  { num: '02', label: 'UI System' },
  { num: '03', label: 'Product UI' },
  { num: '04', label: 'Digital Ecosystem' },
];

const PRICING_TIERS = [
  {
    id: 'brand',
    tabLabel: 'Brand Identity',
    inrTab: '₹ 4,75,000',
    usdTab: '$ 4,960',
    weeks: 'PROJECT INVESTMENT / 4 - 6 WEEKS',
    inrBig: '₹ 4,75,000',
    usdBig: '$ 4,960',
    eqUsd: '= $ 4,960 USD',
    eqInr: '= ₹ 4,75,000 INR',
    variant: 'is-indigo',
    title: 'Saas Brand identity',
    desc: 'For founders who need a credible, differentiated brand before launch or repositioning.',
    bullets: [
      'Market and competitor discovery',
      'Brand positioning and messaging',
      'Logo and visual identity',
      'Typography and colour system',
      'Brand applications',
      'Brand guidelines and source files',
    ],
    note: 'Brand identity only. Product UI and development are seperately scoped.',
    quoteService: 'saas-branding',
  },
  {
    id: 'uiux',
    tabLabel: 'Brand + UI/UX',
    inrTab: '₹ 7,25,000',
    usdTab: '$ 7,550',
    weeks: 'PROJECT INVESTMENT / 8 - 10 WEEKS',
    inrBig: '₹ 7,25,000',
    usdBig: '$ 7,550',
    eqUsd: '= $ 7,550 USD',
    eqInr: '= ₹ 7,25,000 INR',
    variant: 'is-green',
    title: 'Brand Identity + UI/UX',
    desc: 'For teams that need their brand and digital product to work as one experience.',
    bullets: [
      'Everything in Brand Identity',
      'Product discovery and user journeys',
      'Information architecture and wireframes',
      'Agreed priority UI screens',
      'Interactive Figma prototype',
      'Component library and design system',
      'Developer handoff',
    ],
    note: 'Screen count, modules, responsive variants and research depth are defined in the proposal.',
    quoteService: 'saas-branding',
  },
  {
    id: 'webapp',
    tabLabel: 'Brand + Web + App',
    inrTab: '₹ 10,00,000',
    usdTab: '$ 10,400',
    weeks: 'PROJECT INVESTMENT / 10 - 14 WEEKS',
    inrBig: '₹ 10,00,000',
    usdBig: '$ 10,400',
    eqUsd: '= $ 10,400 USD',
    eqInr: '= ₹ 10,00,000 INR',
    variant: 'is-lavender',
    title: 'Brand + Web + App Launch',
    desc: 'For founders who want a connected market-facing brand, website and product interface.',
    bullets: [
      'Everything in Brand + UI/UX',
      'Marketing website strategy and design',
      'Scoped website development',
      'Agreed web and mobile app UI',
      'Responsive design system',
      'Launch assets and engineering handoff',
    ],
    note: 'Production app development, backend engineering, hosting and third-party fees are not included unless seperately agreed.',
    quoteService: 'saas-branding',
  },
];

const RIGHT_FIT_ROWS = [
  {
    title: 'Brand Identity System',
    highlight: 'is-green',
    desc: 'Build the foundation of your brand through strategy, positioning and a complete visual identity.',
    btnVariant: 'outline',
  },
  {
    title: 'Brand + Product UI / UX',
    highlight: 'is-lavender',
    desc: 'Connect your brand identity with a clear, intuitive and cohesive digital product experience.',
    btnVariant: 'solid',
  },
  {
    title: 'Full Launch Ecosystem',
    highlight: 'is-green',
    desc: 'Bring brand, website, and product experiences together into one connected launch system.',
    btnVariant: 'outline',
  },
];

const FAQS = [
  {
    q: 'Do you design both web and mobile prducts?',
    a: 'Yes. We design responsive web applications, SaaS dashboards, iOS and Android apps, and marketing websites under one unified visual system.',
  },
  {
    q: 'Can you redesign an existing product?',
    a: 'Yes. We audit existing user flows, identify friction points, restructure information architecture, and upgrade the interface with a reusable Figma design system.',
  },
  {
    q: 'Do you provide Figma source files?',
    a: 'Yes. You receive clean, organised Figma files with design tokens, components, responsive breakpoints, and interactive prototypes.',
  },
  {
    q: 'Do you also handle development?',
    a: 'We build marketing websites in clean production code and prepare developer-ready handoff specs and Figma documentation for web and mobile app engineering teams.',
  },
  {
    q: 'Can you work with our developers?',
    a: 'Yes. We collaborate closely with your internal or external engineering team throughout sprint handoff, QA walkthroughs, and edge-case design states.',
  },
];

export default function NewSaaSBrandingPage() {
  useSEO({
    title: 'SaaS Branding & UI/UX Design | The Drawing Board',
    description:
      'We turn complex workflows into intuitive digital products. From SaaS platforms and dashboards to mobile applications, we connect strategy, experience and interface design.',
    canonical: 'https://drawingsboard.com/newsaasbranding',
  });

  const [openStageId, setOpenStageId] = useState(null);
  const [currency, setCurrency] = useState('INR');
  const [activeTierIdx, setActiveTierIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const activeTier = PRICING_TIERS[activeTierIdx];

  return (
    <div className="fv2-scope">
      <V2Navbar />

      <main className="newsaas-page">
        <div className="fv2-container">
        {/* Hero */}
        <section className="nsaas-hero-grid">
          <div className="nsaas-hero-copy">
            <div className="fv2-mono nsaas-eyebrow">SAAS UI/UX</div>
            <h1 className="nsaas-h1">
              Design beyond
              <br />
              the Interface.
            </h1>
            <p className="nsaas-lead">
              We turn complex workflows into intuitive digital products. From SaaS platforms and dashboards to mobile applications, we connect strategy, experience and interface design.
            </p>
            <div className="nsaas-hero-ctas">
              <Link to="/newquote?service=saas-branding" className="fv2-btn-primary">
                Get a quote <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/newwork" className="fv2-btn-outline">
                Explore our work <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>

          <div className="nsaas-hero-photo">
            <img
              src="/figma-v2/saas_radiance.jpg"
              alt="Radiance minimalist card photography on mossy wood"
              width="341"
              height="224"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </section>

        {/* Complex product? Make it feel clear */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">BRAND MEETS PRODUCT</div>
          <h2 className="nsaas-h2">
            Complex product ?
            <br />
            Make it feel clear.
          </h2>

          <div className="nsaas-pain-list">
            {PAIN_ROWS.map((row) => (
              <div key={row.title} className="nsaas-pain-row">
                <div className="nsaas-pain-title-wrap">
                  <span className={`nsaas-strike-bar ${row.highlight}`}>{row.title}</span>
                </div>
                <p className="nsaas-pain-desc">{row.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Digital products 2x2 Grid */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">OUR SERVICES</div>
          <h2 className="nsaas-h2">
            Digital products.
            <br />
            Designed with purpose.
          </h2>
          <p className="nsaas-lead">
            From the first interaction to the complete digital ecosystem, we design experiences that work beautifully and intuitively.
          </p>

          <div className="nsaas-products-grid">
            {PRODUCT_SERVICES.map((item) => (
              <article key={item.title} className="nsaas-product-card">
                <div className="nsaas-product-img">
                  <img src={item.img} alt={item.title} width="158" height="86" loading="lazy" decoding="async" />
                </div>
                <div className="nsaas-product-body">
                  <h3>{item.title}</h3>
                  <p>{item.sub}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Business Case 01 / 02 / 03 */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">THE BUSINESS CASE</div>
          <h2 className="nsaas-h2 is-tight">
            Good products deserve Better First Impressions.
          </h2>
          <p className="nsaas-lead">
            Your brand earns attention. Your website explains the value. Your product needs to deliver on that promise.
          </p>

          <div className="nsaas-case-list">
            {BUSINESS_CASE.map((item) => (
              <div key={item.num} className="nsaas-case-item">
                <div className="nsaas-case-num">{item.num}</div>
                <div className={`nsaas-case-card ${item.variant}`}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Process Folder Accordion */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">OUR PROCESS</div>
          <h2 className="nsaas-h2">
            From the First Thought
            <br />
            to the Final Product
          </h2>
          <p className="nsaas-lead">
            Four connected stages. One complete digital product experience. Open each folder to see the deliverables.
          </p>

          <div className="nsaas-process-stack">
            {PROCESS_STAGES.map((stage) => {
              const isOpen = openStageId === stage.id;
              return (
                <article key={stage.id} className={`nsaas-proc-card ${stage.variant}`}>
                  <button
                    type="button"
                    className="nsaas-proc-trigger"
                    onClick={() => setOpenStageId(isOpen ? null : stage.id)}
                    aria-expanded={isOpen}
                  >
                    <div className="nsaas-proc-head-row">
                      <h3>{stage.title}</h3>
                      <span className="nsaas-proc-toggle" aria-hidden="true">
                        {isOpen ? '×' : '+'}
                      </span>
                    </div>
                    <p className="nsaas-proc-sub">{stage.sub}</p>
                  </button>

                  {isOpen && (
                    <div className="nsaas-proc-drawer">
                      <h4>{stage.panelTitle}</h4>
                      <p>{stage.panelIntro}</p>
                      <ul>
                        {stage.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* One identity. Every interaction. + Bloom phone */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">OUR EXPERTISE</div>
          <h2 className="nsaas-h2">
            One identity.
            <br />
            Every interaction.
          </h2>
          <p className="nsaas-lead">
            We connect brand identity with product experience, ensuring every digital touchpoint feels like it belongs to the same world.
          </p>

          <div className="nsaas-expertise-row">
            <ul className="nsaas-expertise-list">
              {EXPERTISE_ITEMS.map((ex) => (
                <li key={ex.num}>
                  <span className="fv2-mono nsaas-exp-num">{ex.num}</span>
                  <span className="nsaas-exp-lbl">{ex.label}</span>
                </li>
              ))}
            </ul>
            <div className="nsaas-bloom-wrap">
              <img
                src="/figma-v2/saas_bloom.png"
                alt="Bloom mobile product UI showcase"
                width="180"
                height="347"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* Project Investment / Interactive Tier Selector */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">PROJECT INVESTMENT</div>
          <h2 className="nsaas-h2">
            Choose your
            <br />
            Next Chapter.
          </h2>
          <p className="nsaas-lead">
            Three engagement levels, depending on what your business needs to launch or change. Every proposal defines the scope before work begins.
          </p>

          <div className="fv2-currency-toggle nsaas-currency-pill" role="group" aria-label="Currency switcher">
            <button
              type="button"
              className={`fv2-currency-btn ${currency === 'INR' ? 'is-active' : ''}`}
              onClick={() => setCurrency('INR')}
            >
              ₹ INR
            </button>
            <button
              type="button"
              className={`fv2-currency-btn ${currency === 'USD' ? 'is-active' : ''}`}
              onClick={() => setCurrency('USD')}
            >
              $ USD
            </button>
          </div>

          <div className="nsaas-pricing-layout">
            <div className="nsaas-tier-tabs">
              {PRICING_TIERS.map((tier, idx) => {
                const isSelected = activeTierIdx === idx;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`nsaas-tier-tab ${idx === 2 ? 'is-wide' : ''} ${
                      isSelected ? `is-selected ${tier.variant}` : ''
                    }`}
                    onClick={() => setActiveTierIdx(idx)}
                    aria-pressed={isSelected}
                  >
                    <span className="nsaas-tier-tab-name">{tier.tabLabel}</span>
                    <span className="nsaas-tier-tab-price">
                      {currency === 'INR' ? tier.inrTab : tier.usdTab}
                    </span>
                  </button>
                );
              })}
            </div>

            <article className={`nsaas-tier-detail ${activeTier.variant}`}>
              <div className="fv2-mono nsaas-tier-weeks">{activeTier.weeks}</div>
              <div className="nsaas-tier-big-price">
                {currency === 'INR' ? activeTier.inrBig : activeTier.usdBig}
              </div>
              <div className="nsaas-tier-eq">
                {currency === 'INR' ? activeTier.eqUsd : activeTier.eqInr}
              </div>

              <h3 className="nsaas-tier-title">{activeTier.title}</h3>
              <p className="nsaas-tier-desc">{activeTier.desc}</p>

              <ul className="nsaas-tier-bullets">
                {activeTier.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="nsaas-tier-divider" />
              <p className="nsaas-tier-note">{activeTier.note}</p>

              <Link
                to={`/newquote?service=${activeTier.quoteService}`}
                className="nsaas-tier-cta"
              >
                Discuss this engagement <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>
        </section>

        {/* The Right Fit */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">THE RIGHT FIT</div>
          <h2 className="nsaas-h2">
            Build what comes
            <br />
            Next.
          </h2>
          <p className="nsaas-lead">
            Choose an engagement that matches the stage and ambition of your product.
          </p>

          <div className="nsaas-fit-list">
            {RIGHT_FIT_ROWS.map((row) => (
              <div key={row.title} className="nsaas-fit-row">
                <h3 className="nsaas-fit-title">
                  <span className={`nsaas-strike-bar ${row.highlight}`}>{row.title}</span>
                </h3>
                <p className="nsaas-fit-desc">{row.desc}</p>
                <Link
                  to="/newquote?service=saas-branding"
                  className={row.btnVariant === 'solid' ? 'fv2-btn-primary nsaas-fit-btn' : 'fv2-btn-outline nsaas-fit-btn'}
                >
                  Discuss your project
                </Link>
              </div>
            ))}
          </div>

          <p className="nsaas-fit-footnote">
            Final investment depends on product complexity, scope, number of screens and agreed deliverables. Development is quoted separately unless explicitly included.
          </p>
        </section>
        </div>

        <V2TestimonialsSection />

        <div className="nsaas-page fv2-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
        {/* Questions, answered. */}
        <section className="nsaas-section">
          <div className="fv2-mono nsaas-eyebrow">GOOD TO KNOW</div>
          <h2 className="nsaas-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="nsaas-lead">
            A few things clients often want to know before starting a SaaS UI/UX project.
          </p>

          <div className="nsaas-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="nsaas-faq-item">
                  <button
                    type="button"
                    className="nsaas-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="nsaas-faq-a">{item.a}</p>}
                </div>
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
