import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import '../styles/figmaV2Shared.css';
import './NewDevelopmentPage.css';

const BUILD_TRACKS = [
  {
    id: 'commerce',
    num: '01',
    tag: 'COMMERCE',
    title: 'E-commerce &\nShopify',
    image: '/figma-v2/hcw_commerce.jpg',
    alt: 'Custom Shopify storefront UI on laptop showing organic spice brand',
    bullets: [
      'Custom Shopify themes & headless storefronts',
      'Conversion-led product & collection architecture',
      'Subscriptions, bundles, cart & checkout flows',
      'Core Web Vitals speed optimisation & QA',
    ],
  },
  {
    id: 'experience',
    num: '02',
    tag: 'EXPERIENCE',
    title: 'Interactive Websites',
    image: '/figma-v2/hcw_experience.jpg',
    alt: 'Interactive product editorial website mockup with bold typography',
    bullets: [
      'Editorial storytelling & bespoke visual systems',
      'Fluid transitions, scroll choreography & micro-interactions',
      'Structured CMS setup so teams can publish fast',
      'Responsive multi-device layouts & technical SEO',
    ],
  },
  {
    id: 'systems',
    num: '03',
    tag: 'SYSTEMS',
    title: 'App & custom\nplatforms',
    image: '/figma-v2/hcw_systems.jpg',
    alt: 'Mobile app and custom platform screens displayed side by side',
    bullets: [
      'React, Next.js & custom full-stack web applications',
      'Client portals, SaaS dashboards & internal tools',
      'REST/GraphQL APIs, auth & database integrations',
      'Maintainable component architecture & documentation',
    ],
  },
];

const GOALS = [
  {
    id: 'sell-online',
    title: 'Sell products online',
    sub: 'Store, catalogue, checkout',
    recTitle: 'Shopify or Custom Headless Commerce',
    recText: 'Fast product discovery, frictionless checkout, and a scalable storefront designed around conversion.',
  },
  {
    id: 'brand-site',
    title: 'Build a brand website',
    sub: 'Storytelling and presence',
    recTitle: 'Custom Editorial / Interactive Site',
    recText: 'Bespoke React or Webflow architecture that sets your positioning apart from template competitors.',
  },
  {
    id: 'dashboard',
    title: 'Create a dashboard',
    sub: 'Data and business tools',
    recTitle: 'React + Data Visualization Platform',
    recText: 'Structured information hierarchy, role-based permissions, and clean interfaces for daily operators.',
  },
  {
    id: 'portal',
    title: 'Build a customer portal',
    sub: 'Accounts and user journeys',
    recTitle: 'Authenticated Web Portal & APIs',
    recText: 'Self-serve account management, onboarding states, and connected CRM or billing webhooks.',
  },
  {
    id: 'saas',
    title: 'Launch a SaaS product',
    sub: 'Custom digital product',
    recTitle: 'Product UI System + Full-Stack MVP',
    recText: 'From validated clickable prototype to production-grade frontend with clean database models.',
  },
  {
    id: 'workflows',
    title: 'Automate workflows',
    sub: 'Integration and processes',
    recTitle: 'API Middleware & Operational Tooling',
    recText: 'Connected forms, ERPs, payment webhooks, and custom automations tailored around your team.',
  },
];

const BUILD_LAYERS = [
  {
    num: '01',
    title: 'Strategy & structure',
    subtitle: 'A clear foundation before design or development begins.',
    bg: 'green',
    bullets: [
      'Business and audience goals',
      'Sitemap and information architecture',
      'Requirements and feature definition',
      'User journeys and content structure',
    ],
  },
  {
    num: '02',
    title: 'UX & Interface design',
    subtitle: 'A useful, intuitive experience shaped around real users.',
    bg: 'indigo',
    bullets: [
      'Wireframes and page flows',
      'Responsive interface design',
      'Interactive prototypes',
      'Design system and UI components',
    ],
  },
  {
    num: '03',
    title: 'Development & integrations',
    subtitle: 'The approved experience brought to life with the right technology.',
    bg: 'white',
    bullets: [
      'Frontend and backend development',
      'CMS and content setup',
      'APIs and third-party integrations',
      'Database and user functionality',
    ],
  },
  {
    num: '04',
    title: 'Testing & optimization',
    subtitle: 'Quality checks before your audience sees the final product.',
    bg: 'lavender',
    bullets: [
      'Responsive and cross-browser testing',
      'Functioning and form testing',
      'Performance optimisation',
      'Accessibility and technical SEO foundations',
    ],
  },
  {
    num: '05',
    title: 'Launch & handover',
    subtitle: 'A clear handover so your team can confidently take things forward.',
    bg: 'green',
    bullets: [
      'Deployment and launch support',
      'Source files and agreed credentials',
      'Documentation and walkthrough',
      'Agreed post-launch support',
    ],
  },
];

const PROCESS_STEPS = [
  {
    title: 'Understand',
    desc: 'Align on your business, audience, goals and requirements.',
    variant: 'is-indigo',
  },
  {
    title: 'Architect',
    desc: 'Map the structure, features, technology & user journey.',
    variant: 'is-cream',
  },
  {
    title: 'Design',
    desc: 'Shape the wireframes, visual interface and prototype.',
    variant: 'is-lavender',
  },
  {
    title: 'Develop',
    desc: 'Build the approved experience and connect the required systems.',
    variant: 'is-green',
  },
  {
    title: 'Test',
    desc: 'Check usability, responsiveness, functionality and performance.',
    variant: 'is-cream',
  },
  {
    title: 'Launch',
    desc: 'Deploy, hand over and support the agreed next steps.',
    variant: 'is-indigo',
  },
];

const FAQS = [
  {
    q: 'How much does a custom website or application cost?',
    a: 'High-code editorial sites start around ₹2,20,000 ($2,300), custom Shopify stores around ₹2,75,000 ($2,900), and full SaaS platforms or custom web apps are scoped based on features, integrations, and timeline.',
  },
  {
    q: 'What is the difference between Shopify and a custom-built website?',
    a: 'Shopify excels at product catalogues, inventory, and battle-tested checkout. Custom React/Next.js builds give unrestricted UX, custom data models, portals, and bespoke interactive storytelling.',
  },
  {
    q: 'Can you redesign or migrate my existing website?',
    a: 'Yes. We preserve your SEO authority, handle clean 301 redirects, migrate structured CMS or store data safely, and upgrade both visual quality and page load speed.',
  },
  {
    q: 'Can you build a SaaS product or custom web application?',
    a: 'Yes — we design and engineer end-to-end interfaces, authentication flows, multi-step dashboards, API integrations, and production frontends ready to scale.',
  },
  {
    q: 'Will I own the website, source code and credentials?',
    a: '100%. Upon milestone completion, all Git repositories, Figma design systems, cloud hosting accounts, domains, and source assets are transferred directly into your ownership.',
  },
  {
    q: 'Do you provide maintenance and support after launch?',
    a: 'Yes. Every project includes agreed post-launch QA support and training, with optional ongoing retainers for feature sprints, performance monitoring, and CRO.',
  },
];

export default function NewDevelopmentPage() {
  const [openTrack, setOpenTrack] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState('sell-online');
  const [goalInteracted, setGoalInteracted] = useState(false);
  const [openLayer, setOpenLayer] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useSEO({
    title: 'High-Code Website & Custom Development — The Drawing Board',
    description:
      'High-performance editorial websites, custom React and Shopify platforms, and conversion-focused digital experiences designed around how your business works.',
  });

  const activeGoalObj = GOALS.find((g) => g.id === selectedGoal) || GOALS[0];

  return (
    <div className="fv2-scope newdev-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="ndev-hero fv2-container">
          <div className="ndev-eyebrow fv2-mono">HIGH-CODE WEBSITE</div>
          <h1 className="ndev-h1">
            Good ideas
            <br />
            deserve better
            <br />
            <span className="ndev-hl">Builds.</span>
          </h1>
          <p className="ndev-lead">
            High-performance editorial websites, custom React and Shopify platforms,
            and conversion-focused digital experiences which are designed around the
            way your business works.
          </p>

          <div className="ndev-cta-row">
            <Link to="/newquote?service=website-shopify" className="fv2-btn-primary">
              Get a quote <span aria-hidden="true">↗</span>
            </Link>
            <a href="#what-we-build" className="fv2-btn-outline">
              Explore our work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="ndev-hero-media">
            <img
              src="/figma-v2/hcw_hero.jpg"
              alt="Laptop displaying high-code editorial website design in studio environment"
              className="ndev-hero-img"
            />
          </div>
        </section>

        {/* ── WHAT WE BUILD ── */}
        <section id="what-we-build" className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">WHAT WE BUILD</div>
          <h2 className="ndev-h2">
            Three ways to
            <br />
            make it work.
          </h2>
          <p className="ndev-sec-lead">
            Choose the kind of digital experience your business needs. We shape the
            right scope, team and technology around it.
          </p>

          <div className="ndev-build-grid">
            {BUILD_TRACKS.map((track) => {
              const isOpen = openTrack === track.id;
              return (
                <article key={track.id} className="ndev-build-card">
                  <div className="ndev-build-media">
                    <img src={track.image} alt={track.alt} />
                  </div>
                  <div className="ndev-build-body">
                    <button
                      type="button"
                      className="ndev-build-toggle"
                      aria-expanded={isOpen}
                      onClick={() => setOpenTrack(isOpen ? null : track.id)}
                    >
                      <div className="ndev-build-copy">
                        <div className="ndev-build-kicker fv2-mono">
                          <span>{track.num}</span>
                          <span>{track.tag}</span>
                        </div>
                        <h3 className="ndev-build-title">{track.title}</h3>
                      </div>
                      <span className="ndev-plus" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <ul className="ndev-build-bullets">
                        {track.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── START WITH YOUR GOAL ── */}
        <section className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">START WITH YOUR GOAL</div>
          <h2 className="ndev-h2">
            What are you looking
            <br />
            to build?
          </h2>
          <p className="ndev-sec-lead">
            You don’t need to know the technology. Tell us what you want your
            digital product to do.
          </p>

          <div className="ndev-goal-grid">
            {GOALS.map((goal) => {
              const isActive = selectedGoal === goal.id;
              return (
                <button
                  key={goal.id}
                  type="button"
                  className={`ndev-goal-card ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedGoal(goal.id);
                    setGoalInteracted(true);
                  }}
                >
                  <span className="ndev-goal-title">{goal.title}</span>
                  <span className="ndev-goal-sub">{goal.sub}</span>
                </button>
              );
            })}
          </div>

          <div
            className={`ndev-goal-result ${goalInteracted ? 'has-content' : ''}`}
            aria-live="polite"
          >
            {goalInteracted && (
              <div className="ndev-goal-result-inner">
                <div className="ndev-goal-rec-label fv2-mono">RECOMMENDED APPROACH</div>
                <div className="ndev-goal-rec-title">{activeGoalObj.recTitle}</div>
                <p className="ndev-goal-rec-desc">{activeGoalObj.recText}</p>
                <Link
                  to={`/newquote?service=website-shopify&goal=${activeGoalObj.id}`}
                  className="ndev-goal-rec-link"
                >
                  Scope this build ↗
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ── WHAT GOES INTO THE BUILD (NOTCHED FOLDER STACK) ── */}
        <section className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">WHAT GOES INTO THE BUILD</div>
          <h2 className="ndev-h2">
            Every layer,
            <br />
            thought through.
          </h2>
          <p className="ndev-sec-lead">
            A considered build covers more than the screen. Explore the deliverables
            that bring your digital experience together.
          </p>

          <div className="ndev-folder-stack">
            {BUILD_LAYERS.map((layer, idx) => {
              const isOpen = openLayer === idx;
              return (
                <div
                  key={layer.num}
                  className={`ndev-folder is-${layer.bg} ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="ndev-folder-head"
                    aria-expanded={isOpen}
                    onClick={() => setOpenLayer(isOpen ? null : idx)}
                  >
                    <span className="ndev-folder-tab" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                    <div className="ndev-folder-title">
                      <span>{layer.num}</span>
                      <span>{layer.title}</span>
                    </div>
                    <p className="ndev-folder-sub">{layer.subtitle}</p>
                  </button>

                  {isOpen && (
                    <div className="ndev-folder-drawer">
                      <ul>
                        {layer.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── OUR PROCESS ── */}
        <section className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">OUR PROCESS</div>
          <h2 className="ndev-h2">
            From first brief
            <br />
            to live experience.
          </h2>
          <p className="ndev-sec-lead">
            A collaborative process keeps decisions connected, timelines clear and
            the build moving.
          </p>

          <div className="ndev-process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.title} className={`ndev-process-card ${step.variant}`}>
                <h3 className="ndev-process-title">{step.title}</h3>
                <p className="ndev-process-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── THE TECHNOLOGY ── */}
        <section className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">THE TECHNOLOGY</div>
          <h2 className="ndev-h2">
            The right tools
            <br />
            for the right job.
          </h2>
          <p className="ndev-sec-lead">
            Technology is selected around your goals, functionality and future needs -
            not added just to sound impressive.
          </p>

          <div className="ndev-tech-grid">
            <div className="ndev-tech-card is-corner-tr">
              <div className="ndev-tech-eyebrow fv2-mono">COMMERCE + CONTENT</div>
              <h3 className="ndev-tech-title">Manage your digital presence.</h3>
              <div className="ndev-tech-pills">
                <span>Shopify</span>
                <span>CMS</span>
                <span>Webflow</span>
                <span>Framer</span>
              </div>
              <p className="ndev-tech-desc">
                For storefronts, content-led websites and teams that need to update
                their own content.
              </p>
            </div>

            <div className="ndev-tech-card is-corner-tl">
              <div className="ndev-tech-eyebrow fv2-mono">CUSTOM DEVELOPMENT</div>
              <h3 className="ndev-tech-title">Build beyond the template.</h3>
              <div className="ndev-tech-pills">
                <span>React</span>
                <span>Next.js</span>
                <span>Vite</span>
                <span>APIs</span>
                <span>Databases</span>
              </div>
              <p className="ndev-tech-desc">
                For tailored interfaces, custom functionality, connected systems and
                scalable web products.
              </p>
            </div>
          </div>
        </section>

        {/* ── INVESTMENT & SCOPE ── */}
        <section className="ndev-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">INVESTMENT & SCOPE</div>
          <h2 className="ndev-h2">
            Clear scope.
            <br />
            No guesswork.
          </h2>
          <p className="ndev-sec-lead">
            Every build is scoped around its features, integrations, content and
            complexity. Share your brief for a tailored estimate.
          </p>

          <div className="ndev-proposal-box">
            <div className="ndev-strike-heading">
              <span>One considered proposal.</span>
            </div>
            <p className="ndev-proposal-desc">
              We’ll outline the recommended approach, deliverables, milestones,
              timeline and investment before work begins. No generic package pretending
              every project is the same.
            </p>
            <Link to="/newquote?service=website-shopify" className="ndev-proposal-cta">
              <span className="ndev-proposal-cta-text">Request a proposal</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        {/* ── GOOD TO KNOW (FAQs) ── */}
        <section className="ndev-section ndev-faq-section fv2-container">
          <div className="ndev-eyebrow fv2-mono">GOOD TO KNOW</div>
          <h2 className="ndev-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="ndev-sec-lead">
            A few things clients often want to know before starting a high-code
            development project.
          </p>

          <div className="ndev-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ndev-faq-item">
                  <button
                    type="button"
                    className="ndev-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="ndev-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="ndev-faq-a">{item.a}</p>}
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
