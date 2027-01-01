import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import { VpSignalIcon, VpSystemIcon, VpScaleIcon } from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewVenturePage.css';

const STAGES = [
  {
    id: 'early',
    num: '01',
    tabTitle: 'Early\nidea',
    tabSub: 'Explore &\nValidate',
    activeClass: 'is-green',
    heading: 'Turn the idea into\na direction.',
    desc: 'You’re exploring a new opportunity, testing a concept or deciding what to build first.',
    bullets: [
      'Clarify the audience and problem',
      'Define positioning and the first experience',
      'Prioritise what needs to be validated before launch',
    ],
  },
  {
    id: 'building',
    num: '02',
    tabTitle: 'Building',
    tabSub: 'Shape &\nLaunch',
    activeClass: 'is-lavender',
    heading: 'Give the venture\nits shape.',
    desc: 'You have a direction and need to turn it into a coherent brand, product or service people can understand and use.',
    bullets: [
      'Build the identity and core communication',
      'Design the key product or customer journeys',
      'Prepare the essential digital and launch touchpoints',
    ],
  },
  {
    id: 'growing',
    num: '03',
    tabTitle: 'Growing',
    tabSub: 'Scale &\nEvolve',
    activeClass: 'is-green',
    heading: 'Make the next stage\nfeel joined up.',
    desc: 'Your venture is moving and needs a consistent partner to extend, improve and connect what already exists.',
    bullets: [
      'Strengthen the brand and experience system',
      'Improve the product and add new capabilities',
      'Support new launches, campaigns and evolving priorities',
    ],
  },
];

const SKILLS = [
  {
    tag: 'THINK',
    title: 'Strategy &\ndirection',
    desc: 'Opportunity framing, audience understanding, positioning and a clear roadmap.',
    variant: 'is-indigo',
  },
  {
    tag: 'DEFINE',
    title: 'Brand &\nidentity',
    desc: 'Naming direction, identity systems, messaging and brand guidelines.',
    variant: 'is-cream',
  },
  {
    tag: 'DESIGN',
    title: 'Product\nexperience',
    desc: 'UX research, user journeys, interface design, prototypes and design systems.',
    variant: 'is-lavender',
  },
  {
    tag: 'BUILD',
    title: 'Digital\nDevelopment',
    desc: 'Websites, web applications and digital experiences, scoped to the product.',
    variant: 'is-green',
  },
  {
    tag: 'LAUNCH',
    title: 'Go-to-market\nassets',
    desc: 'Launch communication, campaign assets and the touchpoints that introduce your venture.',
    variant: 'is-cream',
  },
  {
    tag: 'GROWTH',
    title: 'Ongoing\nevolution',
    desc: 'Iteration, new features, brand extensions and design support as needs change.',
    variant: 'is-indigo',
  },
];

const PARTNER_MODELS = [
  {
    eyebrow: 'DEFINE THE SCOPE',
    title: 'Project\npartnership',
    variant: 'is-green',
    model: 'project-partnership',
  },
  {
    eyebrow: 'ONGOING SUPPORT',
    title: 'Retain\npartnership',
    variant: 'is-lavender',
    model: 'retain-partnership',
  },
  {
    eyebrow: 'DEEPER COLLABORATION',
    title: 'Venture co-\nbuilding',
    variant: 'is-indigo',
    model: 'venture-co-building',
  },
];

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Get to know\nus.',
    desc: 'A short conversation with your platform, investment or portfolio support team.',
    variant: 'is-indigo',
  },
  {
    num: '02',
    title: 'Identify a\nfit.',
    desc: 'When a founder has a design requirement, introduce us if our expertise is relevant.',
    variant: 'is-cream',
  },
  {
    num: '03',
    title: 'Agree the\nbrief.',
    desc: 'We speak with the founder and define outcomes, scope and fees before any work begins.',
    variant: 'is-lavender',
  },
  {
    num: '04',
    title: 'Build\ntogether.',
    desc: 'Our team executes the project and shares progress with the people directly involved.',
    variant: 'is-green',
  },
];

const FAQS = [
  {
    q: 'Are you looking for investment in your studio?',
    a: 'No. We work as a dedicated design and product partner for founders, venture studios, and VC-backed portfolio companies rather than raising outside capital.',
  },
  {
    q: 'Does the VC need to sign a retainer or pay for design?',
    a: 'Not necessarily. Engagements can be contracted directly with the portfolio founder or coordinated through the fund’s platform support team—we define the cleanest commercial setup upfront.',
  },
  {
    q: 'Do we have to recommend The Drawing Board exclusively?',
    a: 'No exclusivity is required. Introduce us whenever a founder needs strategic branding, packaging, high-code web, or SaaS UI/UX support where our team is a strong fit.',
  },
  {
    q: 'Can you support only one part of a founder’s design needs?',
    a: 'Yes. Founders can engage us for a single focused sprint—such as positioning & identity, packaging, or a product MVP—and expand later only if needed.',
  },
  {
    q: 'How are confidentiality and intellectual property handled?',
    a: 'All work is covered by mutual NDA from day one, and 100% of final IP, source files, Figma systems, and repositories transfer to the venture upon completion.',
  },
  {
    q: 'Who should get in touch?',
    a: 'Founders, venture builders, VC platform leads, or angel operators looking for a senior, hands-on design and engineering partner.',
  },
];

export default function NewVenturePage() {
  const [activeStage, setActiveStage] = useState('early');
  const [openFaq, setOpenFaq] = useState(null);

  useSEO({
    title: 'Venture Partnership — The Drawing Board',
    description:
      'We work alongside ambitious founders and venture funds to shape ideas, build brands, and create digital products ready for what comes next.',
    canonical: 'https://drawingsboard.com/newventure-partnership',
  });

  const stageObj = STAGES.find((s) => s.id === activeStage) || STAGES[0];

  return (
    <div className="fv2-scope newvp-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="nvp-hero fv2-container">
          <div className="nvp-eyebrow fv2-mono">VENTURE PARTNERSHIP</div>
          <h1 className="nvp-h1">
            Good ideas need
            <br />
            more than
            <br />
            A Service
            <br />
            they need a partner.
          </h1>
          <p className="nvp-lead">
            We work alongside ambitious founders to shape ideas, build brands and
            create digital products ready for what comes next.
          </p>

          <div className="nvp-cta-row">
            <Link to="/newquote?service=guidance" className="fv2-btn-primary">
              Get a quote <span aria-hidden="true">↗</span>
            </Link>
            <a href="#portfolio-tracks" className="fv2-btn-outline">
              Explore our work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* ── TWO PORTFOLIO TRACKS ── */}
        <section id="portfolio-tracks" className="nvp-section fv2-container">
          <h2 className="nvp-h2">
            Two portfolio tracks.
            <br />
            One design partner.
          </h2>
          <p className="nvp-sec-lead">
            From a consumer product on the shelf to a complex digital product on
            the screen. We help founders make their next step feel considered,
            coherent and ready for market.
          </p>

          <div className="nvp-tracks-grid">
            <article className="nvp-track-card is-green">
              <div className="nvp-track-kicker fv2-mono">01 &nbsp; CONSUMER / D2C</div>
              <h3 className="nvp-track-title">
                Brands built
                <br />
                to be chosen.
              </h3>
              <p className="nvp-track-desc">
                For consumer investors backing food &amp; beverage, beauty, personal
                care, wellness and lifestyle businesses.
              </p>
              <ul className="nvp-track-list">
                <li>Brand strategy &amp; positioning</li>
                <li>Visual identity &amp; brand guidelines</li>
                <li>Packaging systems &amp; SKU extensions</li>
                <li>Shopify &amp; e-commerce experiences</li>
                <li>Retail launch &amp; repositioning</li>
              </ul>
            </article>

            <article className="nvp-track-card is-lavender">
              <div className="nvp-track-kicker fv2-mono">02 &nbsp; SAAS / FINTECH / AI</div>
              <h3 className="nvp-track-title">
                Products built
                <br />
                to be understood.
              </h3>
              <p className="nvp-track-desc">
                For technology investors backing SaaS, fintech, AI, enterprise
                software and digital platforms.
              </p>
              <ul className="nvp-track-list">
                <li>Technology brand strategy &amp; identity</li>
                <li>Product UI/UX &amp; user journeys</li>
                <li>Figma design systems</li>
                <li>Marketing websites &amp; development</li>
                <li>Web and mobile application design</li>
              </ul>
            </article>
          </div>
        </section>

        {/* ── WHEN TO BRING US IN ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">WHEN TO BRING US IN</div>
          <h2 className="nvp-h2">
            Design at the
            <br />
            right moment.
          </h2>
          <p className="nvp-sec-lead">
            Funding is one milestone. Turning it into a credible, differentiated
            market presence is another.
          </p>

          <div className="nvp-moments">
            <div className="nvp-moment-row">
              <div className="nvp-moment-copy">
                <div className="nvp-moment-kicker fv2-mono">01 SEED / LAUNCH</div>
                <h3 className="nvp-moment-title">
                  Find the
                  <br />
                  signal.
                </h3>
                <p className="nvp-moment-desc">
                  Define the positioning, create an identity and establish a
                  consistent first impression before going to market.
                </p>
              </div>
              <div className="nvp-moment-icon">
                <VpSignalIcon className="nvp-moment-img" />
              </div>
            </div>

            <div className="nvp-moment-row is-flipped">
              <div className="nvp-moment-icon">
                <VpSystemIcon className="nvp-moment-img" />
              </div>
              <div className="nvp-moment-copy is-right">
                <div className="nvp-moment-kicker fv2-mono">02 PRE-SERIES A / SERIES A</div>
                <h3 className="nvp-moment-title">
                  Build the
                  <br />
                  system.
                </h3>
                <p className="nvp-moment-desc">
                  Unify packaging, product interfaces and digital experiences as
                  new channels, users and teams enter the business.
                </p>
              </div>
            </div>

            <div className="nvp-moment-row">
              <div className="nvp-moment-copy">
                <div className="nvp-moment-kicker fv2-mono">03 GROWTH / EXPANSION</div>
                <h3 className="nvp-moment-title">
                  Make it
                  <br />
                  scale.
                </h3>
                <p className="nvp-moment-desc">
                  Refresh an existing brand, support category expansion or
                  modernise the product experience without losing what already works.
                </p>
              </div>
              <div className="nvp-moment-icon">
                <VpScaleIcon className="nvp-moment-img" />
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT WE BRING ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">WHAT WE BRING</div>
          <h2 className="nvp-h2">
            The right skills
            <br />
            at the right stage.
          </h2>
          <p className="nvp-sec-lead">
            We connect the pieces a growing venture needs. The exact mix is shaped
            around your goals, team and stage - not a fixed bundle.
          </p>

          <div className="nvp-skills-grid">
            {SKILLS.map((sk) => (
              <article key={sk.tag} className={`nvp-skill-card ${sk.variant}`}>
                <div className="nvp-skill-tag fv2-mono">{sk.tag}</div>
                <h3 className="nvp-skill-title">{sk.title}</h3>
                <p className="nvp-skill-desc">{sk.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── WHERE YOU ARE (INTERACTIVE STAGE SELECTOR) ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">WHERE YOU ARE</div>
          <h2 className="nvp-h2">
            Built around your
            <br />
            next big move.
          </h2>
          <p className="nvp-sec-lead">
            Choose the stage closest to where you are. The partnership starts with
            the problem in front of you - not a one-size-fits-all package.
          </p>

          <div className="nvp-stage-tabs" role="tablist" aria-label="Venture stage">
            {STAGES.map((st) => {
              const isActive = activeStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`nvp-stage-tab ${isActive ? st.activeClass : ''}`}
                  onClick={() => setActiveStage(st.id)}
                >
                  <span className="nvp-stage-tab-title">{st.tabTitle}</span>
                  <span className="nvp-stage-tab-sub">{st.tabSub}</span>
                </button>
              );
            })}
          </div>

          <div className="nvp-stage-detail" role="tabpanel" aria-live="polite">
            <div className="nvp-stage-num fv2-mono">{stageObj.num}</div>
            <h3 className="nvp-stage-heading">{stageObj.heading}</h3>
            <p className="nvp-stage-desc">{stageObj.desc}</p>
            <ul className="nvp-stage-bullets">
              {stageObj.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── HOW WE PARTNER ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">HOW WE PARTNER</div>
          <h2 className="nvp-h2">
            A working model
            <br />
            that fits the
            <br />
            ambition.
          </h2>
          <p className="nvp-sec-lead">
            We agree on the scope, responsibilities and commercial structure before
            work begins. These are possible ways to collaborate - the right fit
            depends on the venture.
          </p>

          <div className="nvp-partner-row">
            {PARTNER_MODELS.map((pm) => (
              <Link
                key={pm.model}
                to={`/newquote?service=guidance&model=${pm.model}`}
                className={`nvp-partner-card ${pm.variant}`}
              >
                <span className="nvp-partner-eyebrow fv2-mono">{pm.eyebrow}</span>
                <span className="nvp-partner-title">{pm.title}</span>
                <span className="nvp-partner-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">HOW IT WORKS</div>
          <h2 className="nvp-h2">
            One relationship.
            <br />
            Individual engagements.
          </h2>
          <p className="nvp-sec-lead">
            One relationship. Individual engagements. No unnecessary layers between
            our studio and your founders.
          </p>

          <div className="nvp-steps-stack">
            {HOW_IT_WORKS.map((st) => (
              <article key={st.num} className={`nvp-step-card ${st.variant}`}>
                <div className="nvp-step-num fv2-mono">{st.num}</div>
                <h3 className="nvp-step-title">{st.title}</h3>
                <p className="nvp-step-desc">{st.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <V2TestimonialsSection />

        {/* ── FAQ ── */}
        <section className="nvp-section fv2-container">
          <div className="nvp-eyebrow fv2-mono">GOOD TO KNOW</div>
          <h2 className="nvp-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="nvp-sec-lead">
            A few things clients often want to know before starting a venture
            partnership project.
          </p>

          <div className="nvp-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="nvp-faq-item">
                  <button
                    type="button"
                    className="nvp-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="nvp-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="nvp-faq-a">{item.a}</p>}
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
