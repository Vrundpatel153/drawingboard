import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import EditorialFooter from '../components/EditorialFooter';
import './NewSaaSBrandingPage.css';

const DEMOS = [
  {
    title: 'A brand with a point of view.',
    desc: 'Positioning, typography, colour and recognizable visual assets.',
    renderPreview: () => (
      <div style={{ padding: '12px 0' }}>
        <div style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontWeight: 900, fontSize: 'clamp(44px, 6vw, 72px)', lineHeight: 0.9 }}>
          formwork<span style={{ color: 'var(--orange)' }}>.</span>
        </div>
        <p style={{ marginTop: '8px', fontWeight: 700 }}>Make work flow.</p>
        <div className="swatches">
          <i style={{ background: 'var(--ink)' }} />
          <i style={{ background: 'var(--lav)' }} />
          <i style={{ background: 'var(--lime)' }} />
          <i style={{ background: 'var(--orange)' }} />
        </div>
      </div>
    )
  },
  {
    title: 'A website that explains the value.',
    desc: 'Translate the product into a clear message, purposeful page hierarchy and acquisition journey.',
    renderPreview: () => (
      <div className="screen">
        <div className="screenbar">
          <span>✳ formwork</span>
          <span>Product · Pricing</span>
        </div>
        <div style={{ padding: '24px 0' }}>
          <strong style={{ fontSize: '24px', display: 'block', lineHeight: 1.1 }}>Work flows better together.</strong>
          <p style={{ marginTop: '8px', opacity: 0.8 }}>One workspace for your team.</p>
          <span className="btn" style={{ marginTop: '16px', minHeight: '40px', padding: '8px 18px' }}>Explore the product ↗</span>
        </div>
      </div>
    )
  },
  {
    title: 'A product built to be used.',
    desc: 'Connect the brand to reusable components, clear workflows and a consistent interface.',
    renderPreview: () => (
      <div className="screen">
        <div className="screenbar">
          <span>✳ formwork</span>
          <span>Overview</span>
        </div>
        <div className="metrics">
          <div className="metric">Projects<strong>24</strong></div>
          <div className="metric">Active<strong>8</strong></div>
          <div className="metric">Done<strong>16</strong></div>
        </div>
        <div className="chart" aria-hidden="true">
          <i style={{ height: '40%' }} />
          <i style={{ height: '70%' }} />
          <i style={{ height: '55%' }} />
          <i style={{ height: '90%' }} />
          <i style={{ height: '75%' }} />
        </div>
      </div>
    )
  }
];

const TIERS = [
  {
    title: 'SaaS Brand Identity',
    inr: '₹4,75,000',
    usd: '$4,960',
    time: '4–6 weeks',
    desc: 'For founders who need a credible, differentiated brand before launch or repositioning.',
    items: [
      'Market and competitor discovery',
      'Brand positioning and messaging',
      'Logo and visual identity',
      'Typography and colour system',
      'Brand applications',
      'Brand guidelines and source files'
    ],
    scope: 'Brand identity only. Product UI and development are separately scoped.'
  },
  {
    title: 'Brand Identity + UI/UX',
    inr: '₹7,25,000',
    usd: '$7,550',
    time: '8–10 weeks',
    desc: 'For teams that need their brand and digital product to work as one experience.',
    items: [
      'Everything in Brand Identity',
      'Product discovery and user journeys',
      'Information architecture and wireframes',
      'Agreed priority UI screens',
      'Interactive Figma prototype',
      'Component library and design system',
      'Developer handoff'
    ],
    scope: 'Screen count, modules, responsive variants and research depth are defined in the proposal.'
  },
  {
    title: 'Brand + Web + App Launch',
    inr: '₹10,00,000',
    usd: '$10,400',
    time: '10–14 weeks',
    desc: 'For founders who want a connected market-facing brand, website and product interface.',
    items: [
      'Everything in Brand + UI/UX',
      'Marketing website strategy and design',
      'Scoped website development',
      'Agreed web and mobile app UI',
      'Responsive design system',
      'Launch assets and engineering handoff'
    ],
    scope: 'Production app development, backend engineering, hosting and third-party fees are not included unless separately agreed.'
  }
];

function detectInitialCurrency() {
  try {
    const saved = localStorage.getItem('tdb_currency');
    if (saved === 'inr' || saved === 'usd') return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = navigator.language || '';
    if (tz.includes('Kolkata') || tz.includes('Calcutta') || lang.endsWith('-IN')) {
      return 'inr';
    }
    return 'usd';
  } catch {
    return 'inr';
  }
}

export default function NewSaaSBrandingPage() {
  useSEO({
    title: 'SaaS Branding & Product UI/UX Design | The Drawing Board',
    description: 'Founder-led SaaS branding and product design studio in India. Brand strategy, visual identity, UI/UX, design systems and marketing websites. Engagements from ₹4.75 lakh.',
    canonical: 'https://drawingsboard.com/newsaasbranding'
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState(0);
  const [activeTier, setActiveTier] = useState(1);
  const [currency, setCurrency] = useState(detectInitialCurrency);
  const [briefForm, setBriefForm] = useState({
    name: '',
    email: '',
    company: '',
    stage: '',
    timeline: '',
    engagement: '1',
    budget: '',
    details: ''
  });
  const [briefOutput, setBriefOutput] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copy brief');

  const handleCurrencyChange = (next) => {
    setCurrency(next);
    try {
      localStorage.setItem('tdb_currency', next);
    } catch {
      // ignore
    }
  };

  const handleTierSelectForInquiry = (idx) => {
    setBriefForm((prev) => ({ ...prev, engagement: String(idx) }));
  };

  const handleBriefSubmit = (e) => {
    e.preventDefault();
    const tierObj = TIERS[Number(briefForm.engagement)] || TIERS[1];
    const formatted = [
      'SaaS & Product Inquiry',
      `Name: ${briefForm.name}`,
      `Email: ${briefForm.email}`,
      `Company / Product: ${briefForm.company}`,
      `Stage: ${briefForm.stage}`,
      `Timeline: ${briefForm.timeline}`,
      `Engagement: ${tierObj.title} (${currency === 'inr' ? tierObj.inr : tierObj.usd})`,
      `Budget: ${briefForm.budget}`,
      `Brief: ${briefForm.details}`
    ].join('\n');
    setBriefOutput(formatted);
    setCopyLabel('Copy brief');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefOutput);
      setCopyLabel('Copied ✓');
    } catch {
      setCopyLabel('Select & copy above');
    }
  };

  const currentTier = TIERS[activeTier];
  const currentDemo = DEMOS[activeDemo];

  return (
    <div className="newsaas-root">
      {/* Consistent V2 Navbar */}
      <nav aria-label="V2 Navigation">
        <div className="wrap">
          <Link to="/newhome" className="logo">
            <i>TDB</i>The Drawing Board
          </Link>
          <div className="links mono">
            <Link to="/newwork">Work</Link>
            <Link to="/newservices">Services</Link>
            <Link to="/newsaasbranding" className="active">SaaS &amp; UI/UX</Link>
            <Link to="/newbranding">Identity</Link>
            <Link to="/newpricing">Pricing</Link>
            <Link to="/newcontact">Contact</Link>
          </div>
          <div className="nav-actions">
            <a className="btn" style={{ minHeight: '42px', padding: '8px 18px' }} href="#inquiry">
              Discuss your product ↗
            </a>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? 'Close −' : 'Menu +'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-links mono">
            <Link to="/newhome" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/newwork" onClick={() => setMenuOpen(false)}>Work</Link>
            <Link to="/newservices" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/newsaasbranding" onClick={() => setMenuOpen(false)}>SaaS &amp; UI/UX</Link>
            <Link to="/newbranding" onClick={() => setMenuOpen(false)}>Brand Identity</Link>
            <Link to="/newpricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/newcontact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      <main>
        {/* Hero */}
        <section className="hero wrap" id="top">
          <div className="hero-top">
            <span className="eyebrow">Independent design studio / SaaS &amp; technology</span>
            <span className="eyebrow">India · Working globally</span>
          </div>
          <h1>
            <span>Great software.</span>
            <span>Greater</span>
            <span className="accent">perception.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              We build the brand, website and product experience your software deserves. One connected design system, from the first impression to the everyday user.
            </p>
            <div className="actions">
              <a className="btn" href="#inquiry">Discuss your product ↗</a>
              <a className="btn out" href="#work">See selected work ↘</a>
            </div>
          </div>

          <div className="hero-art">
            <div className="arthead eyebrow">
              <span>01 / Brand meets product</span>
              <span>Illustrative concept — not client work</span>
            </div>
            <div className="artgrid">
              <div className="brandtile">
                <strong>
                  FORM<br />FOLLOWS<br />FUNCTION<span style={{ color: 'var(--lime)' }}>.</span>
                </strong>
                <div className="swatches">
                  <i style={{ background: 'var(--paper)' }} />
                  <i style={{ background: 'var(--lav)' }} />
                  <i style={{ background: 'var(--lime)' }} />
                  <i style={{ background: 'var(--orange)' }} />
                </div>
                <p>Identity / Interface / Design system</p>
              </div>
              <div className="screen">
                <div className="screenbar">
                  <span>✳ formwork</span>
                  <span>Workspace ◉</span>
                </div>
                <div className="dash">
                  <div className="side">
                    <span>Overview</span>
                    <span>Projects</span>
                    <span>Activity</span>
                    <span>Team</span>
                    <span>Settings</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px' }}>Workspace overview</h3>
                    <p style={{ fontSize: '11.5px', opacity: 0.72 }}>Illustrative product interface</p>
                    <div className="metrics">
                      <div className="metric">Projects<strong>24</strong></div>
                      <div className="metric">In progress<strong>08</strong></div>
                      <div className="metric">Completed<strong>16</strong></div>
                    </div>
                    <b style={{ display: 'block', marginBottom: '4px' }}>Project activity</b>
                    <div className="chart" aria-hidden="true">
                      <i style={{ height: '35%' }} />
                      <i style={{ height: '60%' }} />
                      <i style={{ height: '45%' }} />
                      <i style={{ height: '80%' }} />
                      <i style={{ height: '65%' }} />
                      <i style={{ height: '94%' }} />
                      <i style={{ height: '76%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="strip eyebrow">
            <span>Brand strategy &amp; identity</span>
            <span>Product UI/UX</span>
            <span>Design systems</span>
            <span>Engagements from {currency === 'inr' ? '₹4.75 lakh' : '$4,960'}</span>
          </div>
        </section>

        {/* 02 / Selected Projects */}
        <section className="section" id="work">
          <div className="wrap">
            <div className="intro">
              <div>
                <div className="eyebrow">02 / Selected projects</div>
                <h2>Designed beyond<br />the logo.</h2>
              </div>
              <p>
                Technology products that illustrate how identity can extend into the interfaces and workflows customers actually use.
              </p>
            </div>

            <div className="casegrid">
              {/* Case 1: FleetFlow AI */}
              <article className="case">
                <Link to="/newwork/fleetflow-ai" className="caseart fleetflow">
                  <img
                    src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/9b0004257967745.6ae980f0df705.png"
                    alt="FleetFlow AI — Logistics CRM with AI Agents"
                    loading="lazy"
                  />
                </Link>
                <div className="casebody">
                  <div className="eyebrow">01 / AI Logistics CRM</div>
                  <h3>FleetFlow AI</h3>
                  <p>
                    End-to-end logistics CRM where six autonomous AI agents watch every load and draft fixes with human-in-the-loop dispatcher approvals.
                  </p>
                  <dl>
                    <dt>Challenge</dt>
                    <dd>Unify agentic automation with transparent operator guardrails.</dd>
                    <dt>Approach</dt>
                    <dd>197-component Figma system across desktop, tablet &amp; mobile.</dd>
                    <dt>Scope</dt>
                    <dd>249 responsive screens in English (LTR) &amp; Arabic (RTL).</dd>
                  </dl>
                  <div style={{ marginTop: '18px' }}>
                    <Link className="btn out" style={{ minHeight: '40px', padding: '8px 16px', fontSize: '13px' }} to="/newwork/fleetflow-ai">
                      View case study ↗
                    </Link>
                  </div>
                </div>
              </article>

              {/* Case 2: Flint */}
              <article className="case">
                <div className="caseart flint">
                  <div className="flintmark">
                    FLINT<span>TECHNOLOGY / IDENTITY STUDY</span>
                  </div>
                </div>
                <div className="casebody">
                  <div className="eyebrow">02 / Technology brand</div>
                  <h3>Flint</h3>
                  <p>
                    Building a recognizable visual language that could travel across digital and physical brand applications.
                  </p>
                  <dl>
                    <dt>Challenge</dt>
                    <dd>Create a coherent technology identity.</dd>
                    <dt>Approach</dt>
                    <dd>Wordmark, symbol construction, pattern and colour system.</dd>
                    <dt>Scope</dt>
                    <dd>Stationery, credentials, website, social and app icon applications.</dd>
                  </dl>
                  <p className="note">Illustrative typography panel; full identity specs inside portfolio.</p>
                </div>
              </article>

              {/* Case 3: Rizza */}
              <article className="case">
                <div className="caseart rizza">
                  <div className="phone">
                    <b>rizza.</b>
                    <p>Find your next move.</p>
                    <div className="job">Discover roles<br />✳ Explore</div>
                    <div className="job">Your profile<br />Tell your story</div>
                  </div>
                  <div className="phone">
                    <b>Opportunities</b>
                    <div className="job">Product designer<br />View role ↗</div>
                    <div className="job">Brand designer<br />View role ↗</div>
                  </div>
                </div>
                <div className="casebody">
                  <div className="eyebrow">03 / Hiring platform · In development</div>
                  <h3>Rizza</h3>
                  <p>
                    Exploring a more coherent brand and product experience for a hiring platform focused on younger talent.
                  </p>
                  <dl>
                    <dt>Challenge</dt>
                    <dd>Connect candidate-facing experiences with operational workflows.</dd>
                    <dt>Approach</dt>
                    <dd>Identity, interface language and key user journeys.</dd>
                    <dt>Scope</dt>
                    <dd>Mobile, web and administrative UI design work in progress.</dd>
                  </dl>
                  <p className="note">Conceptual screen composition, product UI/UX study.</p>
                </div>
              </article>
            </div>

            <Link className="btn out" style={{ marginTop: '28px' }} to="/newwork#saas-branding">
              Explore all 20 SaaS systems in portfolio ↗
            </Link>
          </div>
        </section>

        {/* 03 / The Business Case */}
        <section className="section dark">
          <div className="wrap">
            <div className="split">
              <div>
                <div className="eyebrow">03 / The business case</div>
                <h2>
                  Good products<br />deserve <em>better<br />first impressions.</em>
                </h2>
              </div>
              <p className="statement">
                Your brand earns attention. Your website explains the value. Your product needs to deliver on that promise.
              </p>
            </div>
            <div className="listrows">
              <article>
                <span className="eyebrow">01</span>
                <h3>Make the value clear.</h3>
                <p>Translate technical complexity into a positioning and visual language buyers can understand.</p>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <h3>Make the experience consistent.</h3>
                <p>Connect marketing, onboarding and product interfaces so they feel like the same company.</p>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <h3>Build for the next release.</h3>
                <p>Document reusable components and design decisions so your team can extend the system rather than start over.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 04 / Our Expertise */}
        <section className="section" id="expertise">
          <div className="wrap">
            <div className="intro">
              <div>
                <div className="eyebrow">04 / Our expertise</div>
                <h2>One system.<br />Three surfaces.</h2>
              </div>
              <p>
                Explore how the same design language can work across identity, acquisition and the product itself.
              </p>
            </div>

            <div className="tabs" role="tablist" aria-label="Design surfaces">
              <button type="button" className="tab" role="tab" aria-selected={activeDemo === 0} onClick={() => setActiveDemo(0)}>
                01 Brand identity
              </button>
              <button type="button" className="tab" role="tab" aria-selected={activeDemo === 1} onClick={() => setActiveDemo(1)}>
                02 Marketing website
              </button>
              <button type="button" className="tab" role="tab" aria-selected={activeDemo === 2} onClick={() => setActiveDemo(2)}>
                03 Product UI/UX
              </button>
            </div>

            <div className="demo" role="tabpanel">
              <div>
                <div className="eyebrow">Illustrative / 0{activeDemo + 1}</div>
                <h3>{currentDemo.title}</h3>
                <p style={{ marginTop: '14px' }}>{currentDemo.desc}</p>
              </div>
              <div>{currentDemo.renderPreview()}</div>
            </div>

            <p className="note">Interactive demonstration using a fictional product. Not a client result.</p>

            <div className="listrows">
              <article>
                <span className="eyebrow">01</span>
                <h3>Strategy &amp; identity</h3>
                <p>Positioning, messaging, visual identity, brand guidelines and launch assets.</p>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <h3>UX &amp; interface design</h3>
                <p>User journeys, information architecture, wireframes, responsive UI and prototypes.</p>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <h3>Systems &amp; handoff</h3>
                <p>Reusable Figma components, design tokens, documentation and engineering collaboration.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 05 / Project Investment */}
        <section className="section" id="investment">
          <div className="wrap">
            <div className="intro">
              <div>
                <div className="eyebrow">05 / Project investment</div>
                <h2>Choose your<br />next chapter.</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
                <p>
                  Three engagement levels, depending on what your business needs to launch or change. Every proposal defines the scope before work begins.
                </p>
                <div className="currency-switch" role="group" aria-label="Select currency">
                  <button type="button" className={currency === 'inr' ? 'on' : ''} onClick={() => handleCurrencyChange('inr')}>
                    ₹ INR
                  </button>
                  <button type="button" className={currency === 'usd' ? 'on' : ''} onClick={() => handleCurrencyChange('usd')}>
                    $ USD
                  </button>
                </div>
              </div>
            </div>

            <div className="pricegrid">
              <div className="pricechoices" role="tablist" aria-label="Engagements">
                {TIERS.map((tier, idx) => (
                  <button
                    key={tier.title}
                    type="button"
                    className="pricechoice"
                    role="tab"
                    aria-selected={activeTier === idx}
                    onClick={() => setActiveTier(idx)}
                  >
                    0{idx + 1} / {idx === 0 ? 'Brand identity' : idx === 1 ? 'Brand + UI/UX' : 'Brand + Web + App'}
                    <span>{currency === 'inr' ? tier.inr : tier.usd}</span>
                  </button>
                ))}
              </div>

              <div className="pricedetail" role="tabpanel">
                <div className="eyebrow">Project investment / Indicative {currentTier.time}</div>
                <div className="price">{currency === 'inr' ? currentTier.inr : currentTier.usd}</div>
                <p className="mono" style={{ opacity: 0.7, marginBottom: '12px' }}>
                  {currency === 'inr' ? `≈ ${currentTier.usd} USD` : `≈ ${currentTier.inr} INR`}
                </p>
                <h3>{currentTier.title}</h3>
                <p style={{ marginTop: '10px' }}>{currentTier.desc}</p>
                <ul className="checks">
                  {currentTier.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="scope">{currentTier.scope}</p>
                <a className="btn" href="#inquiry" onClick={() => handleTierSelectForInquiry(activeTier)}>
                  Discuss this engagement ↗
                </a>
              </div>
            </div>
            <p className="note">
              Indicative project investments. Final deliverables, taxes if applicable, third-party fees and payment milestones are confirmed in the proposal.
            </p>
          </div>
        </section>

        {/* 06 / How We Work */}
        <section className="section" id="process">
          <div className="wrap">
            <div className="intro">
              <div>
                <div className="eyebrow">06 / How we work</div>
                <h2>Clarity before<br />creativity.</h2>
              </div>
              <p>A collaborative process with decisions, deliverables and review points agreed in advance.</p>
            </div>
            <div className="steps">
              <article className="step"><b>01</b><h3>Discover</h3><p>Understand the product, users, market and business objectives.</p></article>
              <article className="step"><b>02</b><h3>Define</h3><p>Agree positioning, creative direction, scope and priority journeys.</p></article>
              <article className="step"><b>03</b><h3>Design &amp; validate</h3><p>Develop the identity and interfaces; review prototypes against agreed requirements.</p></article>
              <article className="step"><b>04</b><h3>Deliver</h3><p>Organize source files, guidelines and components for implementation.</p></article>
            </div>
          </div>
        </section>

        {/* 07 / The Right Fit */}
        <section className="section">
          <div className="wrap split">
            <div>
              <div className="eyebrow">07 / The right fit</div>
              <h2>Built for<br />the builders.</h2>
            </div>
            <div>
              <p className="statement">For founders and product teams who see design as a business investment.</p>
              <div className="listrows">
                <article style={{ gridTemplateColumns: '1fr' }}>
                  <h3>Launching a new SaaS product</h3>
                  <p>Establish positioning and a recognizable design language before go-to-market.</p>
                </article>
                <article style={{ gridTemplateColumns: '1fr' }}>
                  <h3>Repositioning an existing platform</h3>
                  <p>Bring brand perception and product experience in line with the maturity of your business.</p>
                </article>
                <article style={{ gridTemplateColumns: '1fr' }}>
                  <h3>Preparing to scale</h3>
                  <p>Build a reusable system for growing product and marketing teams.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 08 / FAQ */}
        <section className="section faq">
          <div className="wrap split">
            <div>
              <div className="eyebrow">08 / Founder questions</div>
              <h2>Before we<br />get started.</h2>
            </div>
            <div>
              <details><summary>What does SaaS branding include?</summary><p>Positioning, messaging direction, logo and visual identity, brand applications and guidelines. Product UI/UX is included in the second and third engagement levels.</p></details>
              <details><summary>Do you design both web and mobile applications?</summary><p>Yes, within an agreed set of modules, journeys and screens. Responsive variants and platform-specific requirements are scoped before kickoff.</p></details>
              <details><summary>Is application development included?</summary><p>The full launch engagement includes scoped marketing website development and app interface design with engineering handoff. Backend engineering, production app development and deployment are separately scoped.</p></details>
              <details><summary>Can you work with our engineering team?</summary><p>Yes. We can align components, interaction specifications and handoff with your existing technology stack and team.</p></details>
              <details><summary>How long does a project take?</summary><p>Indicative planning windows are 4–6 weeks for identity, 8–10 weeks for brand and UI/UX, and 10–14 weeks for full launch. Final schedules depend on scope, feedback and dependencies.</p></details>
              <details><summary>Do you work with international founders?</summary><p>We are an India-based independent studio and work remotely with clients in India, the USA, UK, Australia and Canada.</p></details>
            </div>
          </div>
        </section>

        {/* 09 / Start a Conversation */}
        <section className="section qual" id="inquiry">
          <div className="wrap split">
            <div>
              <div className="eyebrow">09 / Start a conversation</div>
              <h2>Tell us what<br />you’re building.</h2>
              <p style={{ marginTop: '20px' }}>
                Share your product stage, priorities and investment range. A useful first conversation starts with understanding the business, not just the brief.
              </p>
              <p style={{ marginTop: '22px', fontWeight: 800 }}>
                Brand engagements from {currency === 'inr' ? '₹4,75,000' : '$4,960'}.
              </p>
            </div>

            <form onSubmit={handleBriefSubmit}>
              <div className="fields">
                <label>
                  Your name
                  <input required value={briefForm.name} onChange={(e) => setBriefForm({ ...briefForm, name: e.target.value })} />
                </label>
                <label>
                  Work email
                  <input type="email" required value={briefForm.email} onChange={(e) => setBriefForm({ ...briefForm, email: e.target.value })} />
                </label>
              </div>
              <label>
                Company / product name
                <input required value={briefForm.company} onChange={(e) => setBriefForm({ ...briefForm, company: e.target.value })} />
              </label>
              <div className="fields">
                <label>
                  Product stage
                  <select required value={briefForm.stage} onChange={(e) => setBriefForm({ ...briefForm, stage: e.target.value })}>
                    <option value="">Select stage</option>
                    <option>Idea / pre-launch</option>
                    <option>MVP / early users</option>
                    <option>Live product / growth</option>
                    <option>Rebrand / expansion</option>
                  </select>
                </label>
                <label>
                  Desired launch
                  <select required value={briefForm.timeline} onChange={(e) => setBriefForm({ ...briefForm, timeline: e.target.value })}>
                    <option value="">Select timing</option>
                    <option>Within 2 months</option>
                    <option>2–4 months</option>
                    <option>4+ months</option>
                    <option>Exploring options</option>
                  </select>
                </label>
              </div>
              <label>
                Engagement
                <select required value={briefForm.engagement} onChange={(e) => setBriefForm({ ...briefForm, engagement: e.target.value })}>
                  <option value="">Select engagement</option>
                  <option value="0">Brand Identity — {currency === 'inr' ? '₹4,75,000' : '$4,960'}</option>
                  <option value="1">Brand + UI/UX — {currency === 'inr' ? '₹7,25,000' : '$7,550'}</option>
                  <option value="2">Brand + Web + App — {currency === 'inr' ? '₹10,00,000' : '$10,400'}</option>
                </select>
              </label>
              <label>
                Budget range
                <select required value={briefForm.budget} onChange={(e) => setBriefForm({ ...briefForm, budget: e.target.value })}>
                  <option value="">Select range</option>
                  <option>Below ₹4.75 lakh</option>
                  <option>₹4.75–7.25 lakh</option>
                  <option>₹7.25–10 lakh</option>
                  <option>₹10 lakh and above</option>
                </select>
              </label>
              <label>
                What are you building?
                <textarea
                  required
                  placeholder="Product, users, key challenges and what you need from us"
                  value={briefForm.details}
                  onChange={(e) => setBriefForm({ ...briefForm, details: e.target.value })}
                />
              </label>
              <button className="btn" type="submit">Prepare project brief ↗</button>

              {briefOutput && (
                <>
                  <div className="status" role="status">{briefOutput}</div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn out" onClick={handleCopy}>{copyLabel}</button>
                    <Link className="btn dark-btn" to="/newquote">Open live inquiry ↗</Link>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <EditorialFooter />
    </div>
  );
}
