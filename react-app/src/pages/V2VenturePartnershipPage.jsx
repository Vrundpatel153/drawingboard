import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import EditorialFooter from '../components/EditorialFooter';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../utils/siteConfig';
import './V2VenturePartnershipPage.css';

const PILLARS = [
  {
    num: '01',
    tone: 'y',
    title: 'Senior-only studio',
    desc: 'Every portfolio brand is worked on directly by our principals. No junior delegation, no account layers.'
  },
  {
    num: '02',
    tone: 'v',
    title: 'Physical & digital under one roof',
    desc: 'From brand strategy and packaging to web, product UI and design systems — no handoffs between agencies.'
  },
  {
    num: '03',
    tone: '',
    title: 'Priority capacity & terms',
    desc: 'Reserved studio bandwidth for partner funds, with predictable turnaround and partner pricing.'
  }
];

const CLIENT_NAMES = [
  'After8®',
  'Dabbo Madrid',
  'Forte',
  'Bontà',
  'Gusto Pottery',
  'High Life',
  'Ajumma',
  'Orient'
];

const EXPERTISE_TRACKS = [
  {
    id: 'Consumer / D2C',
    tone: '',
    tag: 'Track A · Physical & retail',
    title: 'Consumer, D2C & F&B',
    desc: 'Founders going from prototype to shelf, launch or retail expansion — where the packaging, story and website have to earn attention in three seconds.',
    items: [
      'Positioning, naming & brand story',
      'Identity, colour & typography',
      'Packaging systems & structural direction',
      'Launch website & e-commerce',
      'Social, campaign & retail collateral'
    ],
    cta: 'Route a Consumer / D2C founder ↗'
  },
  {
    id: 'SaaS / Fintech / AI',
    tone: 'v',
    tag: 'Track B · Software & product',
    title: 'SaaS, Fintech & AI',
    desc: 'Technical founders whose product is ahead of how it looks and explains itself — where the brand, marketing site and product UI all need to speak the same language.',
    items: [
      'Category positioning & product messaging',
      'Identity & design tokens',
      'Marketing website & conversion flows',
      'Product UI/UX & Figma component systems',
      'Investor & sales collateral'
    ],
    cta: 'Route a SaaS / Fintech / AI founder ↗'
  }
];

const STAGES = [
  {
    num: '01',
    tone: 'y',
    title: 'Pre-seed to Seed',
    sub: 'Find the signal.',
    desc: 'For a founder who has built something real and needs to look like a category leader before their first major raise or public launch.'
  },
  {
    num: '02',
    tone: 'white',
    title: 'Seed to Series A',
    sub: 'Build the system.',
    desc: 'For a company whose early identity has stopped fitting — time to tighten the positioning, rebuild the site and hand the team a design system that scales.'
  },
  {
    num: '03',
    tone: 'white',
    title: 'Portfolio-wide',
    sub: 'Make it scale.',
    desc: 'For funds with multiple early-stage companies needing a reliable, founder-friendly design partner they can introduce without having to manage.'
  }
];

const CASE_STUDIES = [
  {
    slug: 'after8%C2%AE---reimagining-intimacy-for-a-new-generation.',
    sector: 'Wellness · Consumer',
    num: '01',
    title: 'After8®',
    desc: 'Intimate care for a generation that’s done whispering. Identity, packaging & digital.',
    tags: ['Identity', 'Packaging', 'Digital']
  },
  {
    slug: 'dabbo-madrid-hot-dog-coffee-branding',
    sector: 'F&B · Hospitality',
    num: '02',
    title: 'Dabbo',
    desc: 'Where hot dogs meet specialty coffee in Madrid. Identity, packaging & spatial.',
    tags: ['Identity', 'Packaging', 'Spatial']
  },
  {
    slug: 'bontà-gelato-luxury-packaging-identity',
    sector: 'Gelato · Packaging',
    num: '03',
    title: 'Bontà',
    desc: 'Packaging and brand world for an artisanal gelato house with global ambitions.',
    tags: ['Identity', 'Packaging', 'Web']
  }
];

const RELATIONSHIP_ITEMS = [
  {
    num: '01',
    title: 'A warm bench, not a cold RFP',
    desc: 'When a portfolio founder needs a brand, packaging or product overhaul, you introduce us directly. No procurement theatre.'
  },
  {
    num: '02',
    title: 'Priority sprint slots',
    desc: 'Partner-referred companies move straight to the front of our studio calendar — typically kicking off within 10 days of intro.'
  },
  {
    num: '03',
    title: 'Partner economics',
    desc: 'Preferred studio rates for your active portfolio, whether settled by the company or structured as part of your value-add.'
  },
  {
    num: '04',
    title: 'One team, zero handoff loss',
    desc: 'Because strategy, identity, packaging, web and product UI sit under one roof, founders don’t lose momentum bridging multiple vendors.'
  }
];

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: '30-minute partner call',
    desc: 'Meet Vinayak & team. See recent portfolio-relevant work and align on the kinds of founders you back.'
  },
  {
    step: 'Step 02',
    title: 'Simple partner setup',
    desc: 'We set up a preferred-partner rate card and dedicated intro channel for your investment & platform team.'
  },
  {
    step: 'Step 03',
    title: 'Route a founder',
    desc: 'Send a quick WhatsApp or email intro when a portfolio company is ready. We take it from there within 24 hours.'
  },
  {
    step: 'Step 04',
    title: 'Launch-ready in 4–6 weeks',
    desc: 'Fixed-scope sprint from positioning to final production files, live website or Figma design system.'
  }
];

const FAQS = [
  {
    q: 'What stages do you typically work with?',
    a: 'Most of our portfolio work sits between Pre-seed and Series A — the moment a founder has product conviction and needs the brand, packaging or product experience to match.'
  },
  {
    q: 'Do you work across both consumer and B2B SaaS?',
    a: 'Yes. Roughly half our studio works on physical consumer brands (F&B, wellness, D2C, retail) and half on digital products (SaaS, fintech, AI tools). Having both under one roof is rare and keeps our thinking sharp.'
  },
  {
    q: 'How quickly can a referred founder start?',
    a: 'We reserve sprint capacity for venture partners, so referred founders typically have a scoping call within 48 hours and kick off within 10 business days.'
  },
  {
    q: 'Can you work on a project-by-project basis or a portfolio retainer?',
    a: 'Both. Most funds start with a single founder introduction to test the fit, then move into a preferred-partner arrangement or quarterly capacity block.'
  },
  {
    q: 'What geographies do you support?',
    a: 'We are based in India and work daily with founders across India, the US, the UK, Europe, the Middle East and Singapore — in async-friendly sprints with overlapping live working sessions.'
  },
  {
    q: 'Do you take equity or fees?',
    a: 'Primarily fixed project fees with partner-preferred rates. For select early-stage companies we occasionally structure a cash + equity hybrid when the fund co-sponsors it.'
  }
];

export default function V2VenturePartnershipPage() {
  useSEO({
    title: 'Venture Partnerships | The Drawing Board',
    description: 'Dedicated senior brand, packaging, web & product UI/UX design partner for venture funds, accelerators and their portfolio founders.',
    canonical: 'https://drawingsboard.com/v2venture-partnership'
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    org: '',
    email: '',
    role: 'Partner / GP',
    track: 'Consumer / D2C',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const introRef = useRef(null);

  const handleRouteTrack = (trackName) => {
    setFormState((prev) => ({ ...prev, track: trackName }));
    introRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setFormStatus('Please add your name and email so we can reply.');
      return;
    }
    const subject = `Venture Partnership Intro — ${formState.org || formState.name}`;
    const body = [
      `Name: ${formState.name}`,
      `Fund / Organisation: ${formState.org}`,
      `Email: ${formState.email}`,
      `Role: ${formState.role}`,
      `Portfolio Focus: ${formState.track}`,
      `Context: ${formState.message}`
    ].join('\n');
    setFormStatus('Opening your email app with the introduction ready...');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="v2vp-root">
      {/* Consistent V2 Navbar */}
      <nav aria-label="V2 Navigation">
        <div className="wrap">
          <Link to="/newhome" className="logo">
            <i>TDB</i>The Drawing Board
          </Link>
          <div className="links mono">
            <Link to="/newwork">Work</Link>
            <Link to="/newbranding">Brand Identity</Link>
            <Link to="/newpricing">Pricing</Link>
            <Link to="/v2venture-partnership" className="active">Venture</Link>
            <Link to="/newcontact">Contact</Link>
          </div>
          <div className="nav-actions">
            <Link className="btn" to="/newquote">
              Let’s talk ↗
            </Link>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? 'Close −' : 'Menu +'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-links mono">
            <Link to="/newhome" onClick={() => setMenuOpen(false)}>Home V2</Link>
            <Link to="/newwork" onClick={() => setMenuOpen(false)}>Work</Link>
            <Link to="/newservices" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/newbranding" onClick={() => setMenuOpen(false)}>Brand Identity</Link>
            <Link to="/newsaas" onClick={() => setMenuOpen(false)}>SaaS &amp; UI/UX</Link>
            <Link to="/v2venture-partnership" onClick={() => setMenuOpen(false)}>Venture</Link>
            <Link to="/newpricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/newcontact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="vp-hero">
        <div className="wrap">
          <div className="vp-kicker mono">
            Venture partnerships · Design partner for funds &amp; accelerators
          </div>
          <h1>
            Your capital + Our design = <span className="hl">Founders ready for market.</span>
          </h1>
          <p className="vp-hero-lede">
            We partner with venture funds, accelerators and studio networks to turn early-stage portfolio companies into category leaders — across brand identity, packaging, websites and product UI/UX.
          </p>
          <div className="vp-hero-actions">
            <a className="btn" href="#intro">Start a partner intro ↗</a>
            <a className="btn alt" href="#expertise">Explore portfolio tracks</a>
          </div>

          <div className="eq">
            <div className="eq-box">
              <span className="mono">01 / Your portfolio</span>
              <h3>Product conviction &amp; backing</h3>
              <p>Founders with technical edge, distribution hunger and fresh runway.</p>
            </div>
            <div className="eq-op" aria-hidden="true">+</div>
            <div className="eq-box">
              <span className="mono">02 / Our studio</span>
              <h3>Senior brand &amp; product craft</h3>
              <p>Strategy, identity, packaging, web &amp; UI/UX built together in 4–6 weeks.</p>
            </div>
            <div className="eq-op" aria-hidden="true">=</div>
            <div className="eq-box res">
              <span className="mono" style={{ color: '#D1D84E' }}>03 / Outcome</span>
              <h3>Category-defining launch</h3>
              <p>Brands that command pricing, win shelf space and convert enterprise buyers.</p>
            </div>
          </div>

          <div className="pillars">
            {PILLARS.map((p) => (
              <div className={`pcard ${p.tone}`} key={p.num}>
                <div className="num">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          Consumer &amp; D2C <b>✺</b> SaaS &amp; Fintech <b>✺</b> Priority sprint slots <b>✺</b> Senior-only craft <b>✺</b> Consumer &amp; D2C <b>✺</b> SaaS &amp; Fintech <b>✺</b> Priority sprint slots <b>✺</b> Senior-only craft <b>✺</b>
        </div>
      </div>

      {/* Selected Clients Strip */}
      <section className="clients-strip" aria-label="Selected clients">
        <div className="wrap">
          <div className="clients-head">
            <span className="mono">Selected clients</span>
            <span className="mono" style={{ opacity: 0.7 }}>Consumer · SaaS · Architecture · Hospitality</span>
          </div>
          <div className="lgrow">
            {CLIENT_NAMES.map((name) => (
              <div className="lgcell" key={name}>{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 Portfolio Expertise */}
      <section id="expertise" className="vp-sec">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">01 / Portfolio expertise</span>
              <h2 className="d">Two tracks. One studio.</h2>
              <p className="sec-sub">
                Whether your fund backs physical consumer brands or B2B software teams, founders work with one integrated team from positioning to launch.
              </p>
            </div>
          </div>
          <div className="tracks">
            {EXPERTISE_TRACKS.map((track) => (
              <div className={`tcard ${track.tone}`} key={track.id}>
                <div>
                  <span className="mono">{track.tag}</span>
                  <h3>{track.title}</h3>
                  <p>{track.desc}</p>
                  <ul className="tlist">
                    {track.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <button
                    type="button"
                    className={`btn ${track.tone === 'v' ? 'dark' : ''}`}
                    onClick={() => handleRouteTrack(track.id)}
                  >
                    {track.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 When to bring us in */}
      <section className="vp-sec alt-bg">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">02 / When to bring us in</span>
              <h2 className="d">Three inflection points where design compounds capital.</h2>
            </div>
          </div>
          <div className="grid-3">
            {STAGES.map((s) => (
              <div className={`scard ${s.tone}`} key={s.num}>
                <div className="big-num">{s.num}</div>
                <div className="mono" style={{ marginTop: '10px' }}>{s.title}</div>
                <h3>{s.sub}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Selected Studio Work */}
      <section className="vp-sec">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">03 / Selected studio work</span>
              <h2 className="d">Proof over pitch decks.</h2>
            </div>
            <Link to="/newwork" className="btn alt">View all work ↗</Link>
          </div>
          <div className="grid-3">
            {CASE_STUDIES.map((c) => (
              <Link to={`/newwork/${c.slug}`} className="wcard" key={c.num}>
                <div>
                  <div className="wcard-top mono">
                    <span>{c.sector}</span>
                    <span>{c.num}</span>
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
                <div className="tags">
                  {c.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div className="saas-banner">
            <div>
              <span className="mono" style={{ color: '#D1D84E' }}>SaaS &amp; product capability</span>
              <h3>From brand to interface.</h3>
              <p>
                See how we translate brand strategy into design tokens, product UI and marketing systems for software founders.
              </p>
            </div>
            <Link to="/newsaas" className="btn">See SaaS &amp; UI/UX ↗</Link>
          </div>
        </div>
      </section>

      {/* 04 The Relationship */}
      <section className="vp-sec alt-bg">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">04 / The relationship</span>
              <h2 className="d">Built for how funds actually operate.</h2>
            </div>
          </div>
          <div className="grid-2">
            {RELATIONSHIP_ITEMS.map((item) => (
              <div className="scard white" key={item.num}>
                <span className="mono">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 How it works */}
      <section className="vp-sec">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">05 / How it works</span>
              <h2 className="d">Simple from first intro to launch.</h2>
            </div>
          </div>
          <div className="grid-4">
            {PROCESS_STEPS.map((p) => (
              <div className="scard" key={p.step}>
                <span className="mono">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Frequently asked */}
      <section className="vp-sec alt-bg">
        <div className="wrap">
          <div className="vp-sec-head">
            <div>
              <span className="mono">06 / Frequently asked</span>
              <h2 className="d">Questions from partners &amp; founders.</h2>
            </div>
          </div>
          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={faq.q}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="mono">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-a">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07 Contact */}
      <section id="intro" ref={introRef} className="vp-sec" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <span className="mono">07 / Partner introduction</span>
              <h2 className="d">Start a conversation.</h2>
              <p className="sec-sub">
                Introduce a portfolio founder, request our partner rate card, or schedule a 30-minute walkthrough with Vinayak Agarwal.
              </p>

              <div className="desk-card">
                <span className="mono">Direct partner desk</span>
                <h3>Vinayak Agarwal</h3>
                <p style={{ margin: '0 0 18px', fontSize: '14px', color: 'var(--ink2)' }}>
                  Founder &amp; Principal — The Drawing Board
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Venture Partnership Inquiry')}`}
                    className="btn dark"
                  >
                    Email Vinayak ↗
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn alt"
                    style={{ background: '#FFFFFF' }}
                  >
                    WhatsApp ↗
                  </a>
                </div>
              </div>
            </div>

            <form className="fm" onSubmit={handleSubmit} noValidate>
              <div className="fm-row">
                <div className="fld">
                  <label htmlFor="v2vp-name">Your name *</label>
                  <input
                    id="v2vp-name"
                    type="text"
                    required
                    placeholder="Aarav Mehta"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="fld">
                  <label htmlFor="v2vp-org">Fund / Accelerator</label>
                  <input
                    id="v2vp-org"
                    type="text"
                    placeholder="Peak / Seed Studio"
                    value={formState.org}
                    onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                  />
                </div>
              </div>

              <div className="fm-row">
                <div className="fld">
                  <label htmlFor="v2vp-email">Work email *</label>
                  <input
                    id="v2vp-email"
                    type="email"
                    required
                    placeholder="name@fund.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
                <div className="fld">
                  <label htmlFor="v2vp-role">Role</label>
                  <select
                    id="v2vp-role"
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                  >
                    <option value="Partner / GP">Partner / GP</option>
                    <option value="Platform / Portfolio Ops">Platform / Portfolio Ops</option>
                    <option value="Principal / Investor">Principal / Investor</option>
                    <option value="Portfolio Founder">Portfolio Founder</option>
                  </select>
                </div>
              </div>

              <div className="fld">
                <label htmlFor="v2vp-track">Portfolio focus</label>
                <select
                  id="v2vp-track"
                  value={formState.track}
                  onChange={(e) => setFormState({ ...formState, track: e.target.value })}
                >
                  <option value="Consumer / D2C">Consumer / D2C</option>
                  <option value="SaaS / Fintech / AI">SaaS / Fintech / AI</option>
                  <option value="Both / Multi-sector fund">Both / Multi-sector fund</option>
                </select>
              </div>

              <div className="fld">
                <label htmlFor="v2vp-msg">Context or founder intro</label>
                <textarea
                  id="v2vp-msg"
                  rows={4}
                  placeholder="Tell us about your fund, a portfolio company, or what you're looking for."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginTop: '6px' }}>
                <button type="submit" className="btn">Send partner intro ↗</button>
                {formStatus && (
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{formStatus}</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
