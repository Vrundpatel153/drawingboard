import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { PricingScopeIcon } from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewPricingPage.css';

const CURRENCIES = ['INR', 'USD', 'GBP'];

const SERVICE_TABS = [
  {
    id: 'brand-identity',
    tabLabel: 'Brand Identity',
    eyebrow: 'BRAND IDENTITY',
    theme: 'is-indigo',
    headline: 'Be chosen.\nNot compared.',
    desc: 'A distinctive brand built on strategic clarity, not decoration. Complete market positioning, mathematical marks, typography hierarchy, and brand guidelines.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: '₹ 3,50,000', USD: '$ 3,650', GBP: '£ 2,850' },
    sprint: '4 - 6 weeks sprint',
    scopeSummary: 'One comprehensive brand identity system; positioning, master logomarks, typography, colour tokens, and vector file handover.',
    sections: [
      {
        title: 'Discovery & Strategy',
        bullets: [
          'Founder workshop & vision alignment',
          'Market & competitor whitespace research',
          'Audience definition & customer profiling',
          'Positioning & brand narrative framework',
        ],
      },
      {
        title: 'Visual Identity',
        bullets: [
          'Primary and secondary mathematical logomarks',
          'Monogram, wordmark & responsive lockups',
          'Typography scale & art direction',
          'Colour system, token ratios & accessibility guidelines.',
        ],
      },
      {
        title: 'Brand Handover',
        bullets: [
          'Comprehensive digital brand guidelines (PDF / Web)',
          'Stationery, packaging direction & social visual system',
          '100% vector production source files (AI, SVG, PDF, EPS)',
        ],
      },
    ],
  },
  {
    id: 'brand-packaging-web',
    tabLabel: 'Brand+Packaging+Web',
    eyebrow: 'BRAND + PACKAGING + WEB',
    theme: 'is-lavender',
    headline: 'One connected\nbrand experience\nfrom shelf to screen.',
    desc: 'Our flagship end-to-end sprint: complete brand strategy and identity, master packaging system with up to 5 SKU adaptations, and a custom high-performance digital web experience.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: '₹ 4,75,000', USD: '$ 4,960', GBP: '£ 3,870' },
    sprint: '6 - 8 weeks sprint',
    scopeSummary: 'Complete brand architecture, master packaging with up to 5 SKU adaptations, and custom responsive web platform design & development.',
    sections: [
      {
        title: 'Strategy & Identity',
        bullets: [
          'Full market positioning & competitive audit',
          'Primary, secondary & monogram marks',
          'Typographic system & brand guidelines book',
        ],
      },
      {
        title: 'Structural packaging',
        bullets: [
          'Master packaging concept & shelf hierarchy',
          'Up to 5 SKU adaptations on approved dielines',
          'Print-ready vector artwork & finish specs',
          'Manufacturer prepress coordination',
        ],
      },
      {
        title: 'Digital web platform',
        bullets: [
          'Custom responsive UI/UX architecture',
          'Headless Shopify or React / Next.js frontend build',
          'Sub-second speed optimization & technical SEO',
          'Deployment, domain configuration & handover',
        ],
      },
    ],
  },
  {
    id: 'packaging-design',
    tabLabel: 'Packaging Design',
    eyebrow: 'PACKAGING DESIGN',
    theme: 'is-indigo',
    headline: 'Make the shelf\nyours.',
    desc: 'Packaging engineered to command retail shelves and unboxing moments. Making your product recognisable, desirable, and easy to navigate.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: '₹ 3,75,000', USD: '$ 3,920', GBP: '£ 3,060' },
    sprint: '4 - 6 weeks sprint',
    scopeSummary: 'One master packaging system; structural concept, up to 5 SKU adaptations, and print-ready production files.',
    sections: [
      {
        title: 'Packaging Strategy',
        bullets: [
          'Category & retail shelf whitespace analysis',
          'Competitor packaging audit',
          'Information hierarchy & compliance mapping',
        ],
      },
      {
        title: 'Design & prototyping',
        bullets: [
          'Primary packaging design direction',
          'Secondary packaging & unboxing sleeve design',
          'Variant system & flavor / shade differentiation',
          '3D photorealistic studio product renders',
        ],
      },
      {
        title: 'Production handover',
        bullets: [
          '100% print-ready vector dieline artwork',
          'Substrate, foil, embossing & finish specifications',
          'Direct manufacturer printer handover coordination',
        ],
      },
    ],
  },
  {
    id: 'web-development',
    tabLabel: 'Web Development',
    eyebrow: 'WEB DEVELOPMENT',
    theme: 'is-lavender',
    headline: 'Beyond the\nscreenshot.',
    desc: 'A custom digital experience engineered for sub-second speeds, flawless responsiveness, and high conversion without template bloat.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: '₹ 1,15,000', USD: '$ 1,250', GBP: '£ 980' },
    sprint: '4 - 6 weeks sprint',
    scopeSummary: 'Custom responsive frontend; page count, CMS / Shopify integration, and technical scope agreed in proposal.',
    sections: [
      {
        title: 'Digital Strategy',
        bullets: [
          'Information architecture & sitemap',
          'Wireframing & user journey mapping',
          'Conversion architecture & UX design',
        ],
      },
      {
        title: 'Design & engineering',
        bullets: [
          'Bespoke responsive UI / UX across all breakpoints',
          'Headless Shopify, React / Vite, or Framer build',
          'Interactive motion & micro-interactions',
        ],
      },
      {
        title: 'Launch & optimization',
        bullets: [
          'Sub-second Core Web Vitals optimization',
          'Technical SEO, OpenGraph & JSON-LD schemas',
          'Analytics (GA4, GTM) & deployment',
        ],
      },
    ],
  },
  {
    id: 'saas-branding',
    tabLabel: 'SaaS Branding',
    eyebrow: 'SAAS BRANDING & UI/UX',
    theme: 'is-indigo',
    headline: 'One brand.\nOne product.',
    desc: 'System-grade visual identity and tokenized Figma component libraries for B2B software, fintech, and venture-backed SaaS platforms.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: '₹ 4,75,000', USD: '$ 4,960', GBP: '£ 3,870' },
    sprint: '6 - 8 weeks sprint',
    scopeSummary: 'Core brand identity, master design tokens, marketing site foundation, and key product workflow surfaces.',
    sections: [
      {
        title: 'Brand foundation',
        bullets: [
          'Product discovery & positioning audit',
          'Software category whitespace definition',
          'Visual identity & brand tokens',
        ],
      },
      {
        title: 'Product experience',
        bullets: [
          'User journeys & multi-device interface flows',
          'Priority interface screens & dashboards',
          'Tokenized Figma design system & components',
        ],
      },
      {
        title: 'Developer handover',
        bullets: [
          'Component state documents & specs',
          'CSS / JSON variable export & tokens',
          'Interactive prototype for engineering handoff',
        ],
      },
    ],
  },
  {
    id: 'app-design',
    tabLabel: 'App Design & Development',
    eyebrow: 'APP DESIGN & DEVELOPMENT',
    theme: 'is-lavender',
    headline: 'Make complexity\nsimple.',
    desc: 'Intuitive digital products and native mobile applications engineered around verified user journeys and commercial performance.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: 'Custom Quote', USD: 'Custom Quote', GBP: 'Custom Quote' },
    isCustomQuote: true,
    sprint: 'Scope dependent',
    scopeSummary: 'Engineering tech stack, iOS / Android platforms, and screen counts quoted following discovery audit.',
    sections: [
      {
        title: 'Product discovery',
        bullets: [
          'Technical feasibility & requirements audit',
          'User persona & flow architecture',
          'Information architecture & wireframes',
        ],
      },
      {
        title: 'Interface engineering',
        bullets: [
          'High-fidelity UI systems for iOS & Android',
          'Interactive mobile prototype',
          'Design tokens & motion specifications',
        ],
      },
      {
        title: 'Development scope',
        bullets: [
          'Component specifications & API integrations',
          'Agreed engineering and cross-device testing requirements',
        ],
      },
    ],
  },
  {
    id: 'spatial-branding',
    tabLabel: 'Spatial Branding',
    eyebrow: 'SPATIAL BRANDING',
    theme: 'is-indigo',
    headline: 'Brands you can\nstep into.',
    desc: 'Translating brand identity into physical rooms, environmental graphics, material palettes, and connected commercial experiences.',
    investmentLabel: 'STARTING INVESTMENT',
    prices: { INR: 'Custom Quote', USD: 'Custom Quote', GBP: 'Custom Quote' },
    isCustomQuote: true,
    sprint: 'Scope dependent',
    scopeSummary: 'Commercial space planning, architectural graphic direction, and vendor coordination; construction costs separate.',
    sections: [
      {
        title: 'Spatial brand Strategy',
        bullets: [
          'Site audit & customer journey mapping',
          'Spatial brand principles & zoning',
          'Concept moodboards & narrative',
        ],
      },
      {
        title: 'Interior & environmental design',
        bullets: [
          'Architectural space planning & circulation',
          'Material palette, textures & lighting direction',
          '3D photorealistic architectural renders',
          'Signage, wayfinding & environmental graphics',
        ],
      },
      {
        title: 'Execution coordination',
        bullets: [
          'Detailed graphic specifications & dielines',
          'Vendor & contractor collaboration guidelines',
          'Implementation quality reviews',
        ],
      },
    ],
  },
  {
    id: 'performance-marketing',
    tabLabel: 'Performance Marketing',
    eyebrow: 'PERFORMANCE MARKETING',
    theme: 'is-lavender',
    isGrowthModel: true,
    headline: 'You grow.\nWe grow.',
    desc: 'Two performance growth models engineered around total monthly brand revenue, aligning our incentives directly with your scale.',
    investmentLabel: 'GROWTH PARTNERSHIPS',
    retainerPrices: { INR: '₹ 45,000 - 55,000', USD: '$ 550 - 680', GBP: '£ 430 - 530' },
    retainerThreshold: { INR: '₹4 lakh', USD: '$5,000', GBP: '£4,000' },
    scalingThreshold: { INR: '₹4 lakh and up to ₹50 lakh', USD: '$5,000 and up to $60,000', GBP: '£4,000 and up to £48,000' },
    finePrint: 'Media spend is separate. Revenue above ₹50 lakh is quoted individually. Revenue definition and reporting are agreed before commencement.',
    sections: [
      {
        title: 'Campaign Strategy',
        bullets: [
          'Audience segmentation & competitor research',
          'Funnel planning & ad angle strategy',
          'Creative direction & offer engineering',
        ],
      },
      {
        title: 'Growth management',
        bullets: [
          'Full-funnel Meta Ads campaign execution',
          'Continuous creative A/B testing',
          'Landing page conversion rate optimization',
        ],
      },
      {
        title: 'Reporting & iteration',
        bullets: [
          'Weekly performance tracking & attribution',
          'Monthly executive growth review',
          'Strategic scaling recommendations',
        ],
      },
    ],
  },
];

const CONNECTED_CARDS = [
  {
    eyebrow: 'START WITH CLARITY',
    title: 'Foundation',
    sub: 'For businesses establishing their identity.',
    dividerTitle: 'Brand identity + visual identity',
    items: ['Discovery and positioning', 'Visual identity system', 'Brand guidelines'],
    variant: 'is-green',
  },
  {
    eyebrow: 'BUILD FOR THE MARKET',
    title: 'Growth',
    sub: 'For brands preparing to launch and scale.',
    dividerTitle: 'Identity + packaging + digital',
    items: ['Brand identity', 'Master packaging design', 'Digital brand presence'],
    variant: 'is-lavender',
  },
  {
    eyebrow: 'BUILD WHAT’S NEXT',
    title: 'Partnership',
    sub: 'For businesses needing continuous design support.',
    dividerTitle: 'Ongoing creative collaboration',
    items: ['Creative direction', 'Agreed ongoing deliverables', 'Regular design reviews'],
    variant: 'is-indigo',
  },
];

const MILESTONES = [
  { pct: '50%', title: 'Project initiation', desc: 'Confirm the scope and begin the engagement.' },
  { pct: '25%', title: 'Design approval', desc: 'Review and approve the agreed creative direction.' },
  { pct: '25%', title: 'Final handover', desc: 'Complete payment and receive final deliverables.' },
];

const FAQS = [
  {
    q: 'Is the starting price the final price?',
    a: 'Starting fees reflect typical core engagements. Your final fixed-price proposal depends on the exact deliverables, SKU count, or platform scope agreed during discovery.',
  },
  {
    q: 'Can i combine services into a connected sprint?',
    a: 'Yes. Brand+Packaging+Web and Growth engagements combine strategy, visual identity, packaging, and web into one unified timeline with coherent art direction.',
  },
  {
    q: 'How many revisions and concepts are included?',
    a: 'Every milestone includes structured review and refinement rounds focused on strategic fit until your approved creative direction is ready for production handover.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. While our studio is based in India, we partner with founders across the USA, UK, Australia, UAE, and Canada with transparent USD, GBP, and INR proposals.',
  },
  {
    q: 'When can we start?',
    a: 'We onboard a limited number of sprints each month. Once scope and initiation terms are confirmed, discovery begins within 5 to 7 business days.',
  },
];

const CURRENCY_SYM = { INR: '₹', USD: '$', GBP: '£' };

export default function NewPricingPage() {
  useSEO({
    title: 'Pricing & Investment · The Drawing Board Studio',
    description: 'Good Design Clear Investment. Fixed-scope design sprints for Brand Identity, Packaging, SaaS UI/UX, Web Development, and Spatial Branding.',
    canonical: 'https://drawingsboard.com/newpricing',
  });

  const [currency, setCurrency] = useState('INR');
  const [activeTabId, setActiveTabId] = useState('brand-identity');
  const [deliverablesOpen, setDeliverablesOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const activeService = SERVICE_TABS.find((s) => s.id === activeTabId) || SERVICE_TABS[0];

  const handleTabSelect = (id) => {
    setActiveTabId(id);
  };

  return (
    <div className="fv2-scope newpricing-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="fv2-container nprc-hero">
          <div className="nprc-hero-top">
            <div className="nprc-hero-copy">
              <div className="nprc-eyebrow fv2-mono">PRICING</div>
              <h1 className="nprc-h1">
                Good
                <br />
                Design
                <br />
                <span className="nprc-hl">Clear</span>
                <br />
                Investment
              </h1>
            </div>
            <div className="nprc-hero-illus" aria-hidden="true">
              <PricingScopeIcon className="nprc-scope-img" />
            </div>
          </div>

          <p className="nprc-lead">Know what goes in. Know what comes out.</p>

          <div className="nprc-curr-toggle" role="group" aria-label="Display currency">
            {CURRENCIES.map((cur) => (
              <button
                key={cur}
                type="button"
                className={`nprc-curr-btn fv2-mono ${currency === cur ? 'is-active' : ''}`}
                onClick={() => setCurrency(cur)}
                aria-pressed={currency === cur}
              >
                {CURRENCY_SYM[cur]} {cur}
              </button>
            ))}
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="nprc-marquee" aria-hidden="true">
          <div className="nprc-marquee-track fv2-mono">
            {[0, 1].map((dup) => (
              <div key={dup} className="nprc-marquee-set">
                <span>GOOD THINKING INCLUDED</span>
                <span className="nprc-dot">•</span>
                <span>NO GUESSWORK</span>
                <span className="nprc-dot">•</span>
                <span>BUILT TO BE CHOSEN</span>
                <span className="nprc-dot">•</span>
                <span>FIXED SCOPE TRANSPARENCY</span>
                <span className="nprc-dot">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── INTERACTIVE SERVICE TABS + CARD + DRAWER ── */}
        <section className="fv2-container nprc-tabs-wrap">
          <div className="nprc-tab-strip" role="tablist" aria-label="Service pricing categories">
            {SERVICE_TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeTabId === item.id}
                className={`nprc-tab-btn ${activeTabId === item.id ? 'is-active' : ''}`}
                onClick={() => handleTabSelect(item.id)}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>

          <div className="nprc-card-stage">
            <article className={`nprc-card ${activeService.theme} ${deliverablesOpen ? 'has-drawer' : ''}`}>
              <div className="nprc-card-eyebrow fv2-mono">{activeService.eyebrow}</div>
              <h2 className="nprc-card-h2">
                {activeService.headline.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </h2>
              <p className="nprc-card-desc">{activeService.desc}</p>

              <div className="nprc-inv-label fv2-mono">
                {activeService.investmentLabel} / {currency}
              </div>

              {activeService.isGrowthModel ? (
                <div className="nprc-growth-models">
                  <div className="nprc-growth-block">
                    <div className="nprc-growth-kicker fv2-mono">01 EMERGING BRANDS</div>
                    <div className="nprc-price-display nprc-price-hl">
                      {activeService.retainerPrices[currency]}
                    </div>
                    <div className="nprc-sprint-label">Monthly retainer</div>
                    <p className="nprc-growth-note">
                      For brands generating up to {activeService.retainerThreshold[currency]} in monthly revenue.
                    </p>
                  </div>
                  <div className="nprc-growth-block">
                    <div className="nprc-growth-kicker fv2-mono">01 SCALING BRANDS</div>
                    <div className="nprc-price-display nprc-price-hl">15 %</div>
                    <div className="nprc-sprint-label">Of total monthly revenue</div>
                    <p className="nprc-growth-note">
                      For brands generating above {activeService.scalingThreshold[currency]} per month.
                    </p>
                  </div>
                  <p className="nprc-fine-print">{activeService.finePrint}</p>
                </div>
              ) : (
                <>
                  <div
                    className={`nprc-price-display ${
                      activeService.isCustomQuote
                        ? activeService.theme === 'is-lavender'
                          ? 'is-custom is-hl-green'
                          : 'is-custom'
                        : activeService.theme === 'is-lavender'
                        ? 'nprc-price-hl'
                        : ''
                    }`}
                  >
                    {activeService.prices[currency]}
                  </div>
                  <div className="nprc-sprint-label">{activeService.sprint}</div>
                  <p className="nprc-scope-summary">{activeService.scopeSummary}</p>
                </>
              )}

              <button
                type="button"
                className="nprc-deliv-trigger"
                onClick={() => setDeliverablesOpen((prev) => !prev)}
                aria-expanded={deliverablesOpen}
              >
                <span className="nprc-deliv-text">Deliverables</span>
                <span className="nprc-deliv-plus" aria-hidden="true">
                  {deliverablesOpen ? '−' : '+'}
                </span>
              </button>
            </article>

            {deliverablesOpen && (
              <div className="nprc-deliv-drawer">
                <h3 className="nprc-drawer-title">
                  What goes
                  <br />
                  into it.
                </h3>
                <div className="nprc-drawer-cols">
                  {activeService.sections.map((sec) => (
                    <div key={sec.title} className="nprc-drawer-group">
                      <h4 className="nprc-drawer-h4">{sec.title}</h4>
                      <ul className="nprc-drawer-list">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="nprc-drawer-cta-row">
                  <Link
                    to={`/newquote?service=${activeService.id}`}
                    className="fv2-btn-primary nprc-drawer-cta"
                  >
                    <span>Start with {activeService.tabLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── CONNECTED ENGAGEMENTS ── */}
        <section className="fv2-container nprc-section">
          <div className="nprc-eyebrow fv2-mono">CONNECTED ENGAGEMENTS</div>
          <h2 className="nprc-h2">
            More than one service.
            <br />
            One connected system.
          </h2>
          <p className="nprc-section-sub">
            Choose an engagement based on where your business is today. Each scope is tailored to your goals and the work required.
          </p>

          <div className="nprc-connected-grid">
            {CONNECTED_CARDS.map((card) => (
              <article key={card.title} className={`nprc-tier-card ${card.variant}`}>
                <div className="nprc-tier-eyebrow fv2-mono">{card.eyebrow}</div>
                <h3 className="nprc-tier-title">{card.title}</h3>
                <p className="nprc-tier-sub">{card.sub}</p>
                <div className="nprc-tier-rule-title">{card.dividerTitle}</div>
                <div className="nprc-tier-divider" />
                <ul className="nprc-tier-list">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ── PAYMENT STRUCTURE ── */}
        <section className="fv2-container nprc-section">
          <div className="nprc-eyebrow fv2-mono">PAYMENT STRUCTURE</div>
          <h2 className="nprc-h2">
            Clear milestones.
            <br />
            Confident decisions.
          </h2>
          <p className="nprc-section-sub">
            An illustrative payment structure. Exact terms are confirmed in your project proposal.
          </p>

          <div className="nprc-milestones">
            {MILESTONES.map((m) => (
              <div key={m.title} className="nprc-milestone-row">
                <div className="nprc-milestone-pct">
                  <span className="nprc-pct-bar">{m.pct}</span>
                </div>
                <div className="nprc-milestone-title">{m.title}</div>
                <div className="nprc-milestone-desc">{m.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="fv2-container nprc-section">
          <div className="nprc-eyebrow fv2-mono">GOOD TO KNOW</div>
          <h2 className="nprc-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="nprc-section-sub">
            A few things clients often want to know before starting a packaging project.
          </p>

          <div className="nprc-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="nprc-faq-item">
                  <button
                    type="button"
                    className="nprc-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="nprc-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="nprc-faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <EditorialFooter />
    </div>
  );
}
