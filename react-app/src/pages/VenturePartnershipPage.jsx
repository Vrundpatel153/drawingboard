import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RegistrationMarks from '../components/RegistrationMarks';
import StickyMobileCTA from '../components/StickyMobileCTA';
import ArrowIcon from '../components/ArrowIcon';
import useSEO from '../hooks/useSEO';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../utils/siteConfig';

const PILLARS = [
  {
    num: '01',
    title: 'Senior-only studio',
    desc: 'Every portfolio brand is worked on directly by our principals. No junior delegation, no account layers.'
  },
  {
    num: '02',
    title: 'Physical & digital under one roof',
    desc: 'From brand strategy and packaging to web, product UI and design systems — no handoffs between agencies.'
  },
  {
    num: '03',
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
    cta: 'Route a Consumer / D2C founder'
  },
  {
    id: 'SaaS / Fintech / AI',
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
    cta: 'Route a SaaS / Fintech / AI founder'
  }
];

const STAGES = [
  {
    num: '01',
    title: 'Pre-seed to Seed',
    sub: 'Find the signal.',
    desc: 'For a founder who has built something real and needs to look like a category leader before their first major raise or public launch.'
  },
  {
    num: '02',
    title: 'Seed to Series A',
    sub: 'Build the system.',
    desc: 'For a company whose early identity has stopped fitting — time to tighten the positioning, rebuild the site and hand the team a design system that scales.'
  },
  {
    num: '03',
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

export default function VenturePartnershipPage() {
  useSEO({
    title: 'Venture Partnerships | The Drawing Board — Design Partner for Funds & Accelerators',
    description: 'Dedicated senior brand, packaging, web & product UI/UX design partner for venture funds, accelerators and their portfolio founders.',
    canonical: 'https://drawingsboard.com/venture-partnership'
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setFormStatus('Please add your name and email so we can reply.');
      return;
    }
    setFormStatus('Sending your introduction...');
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Venture Partnership Intro — ${formState.org || formState.name}`,
          _replyto: formState.email.trim(),
          'Client Name': formState.name.trim(),
          'Brand Name or Website': formState.org.trim() || 'Not provided',
          'Email Address': formState.email.trim(),
          'Role': formState.role,
          'Services Requested': `Venture Partnership (${formState.track})`,
          'Project Overview': formState.message.trim() || 'Not provided',
          'Source Page': '/venture-partnership',
        }),
      });
      setFormStatus('✓ Introduction sent! A copy has been CC’d to ' + formState.email.trim() + '.');
    } catch {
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
    }
  };

  return (
    <>
      <style>{`
        .vp-main-page { background: var(--paper); color: var(--ink); }
        .vp-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
        .vp-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
        .vp-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
        .vp-eq-grid { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 16px; align-items: center; margin-top: 32px; }
        .vp-eq-box { border: 1px solid var(--paper-line); background: var(--card); padding: 24px 20px; border-radius: 8px; }
        .vp-eq-box.vp-eq-result { background: var(--ink); color: var(--paper); border-color: var(--ink); }
        .vp-eq-op { font-family: 'Fraunces', serif; font-size: 32px; font-weight: 700; color: var(--pine); text-align: center; }
        .vp-card { border: 1px solid var(--paper-line); background: var(--card); border-radius: 10px; padding: 28px 24px; display: flex; flex-direction: column; justify-content: space-between; }
        .vp-card-dark { background: var(--ink); color: var(--paper); border-color: var(--ink); }
        .vp-logo-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 24px; }
        .vp-logo-cell { border: 1px solid var(--paper-line); background: var(--card); border-radius: 6px; padding: 16px 14px; text-align: center; font-family: 'Fraunces', serif; font-weight: 600; font-size: 17px; color: var(--ink); }
        .vp-list { list-style: none; padding: 0; margin: 18px 0 24px; display: flex; flex-direction: column; gap: 10px; }
        .vp-list li { padding-left: 18px; position: relative; font-size: 14px; line-height: 1.5; color: var(--ink-soft); }
        .vp-list li::before { content: '→'; position: absolute; left: 0; color: var(--pine); font-weight: 700; }
        .vp-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; }
        .vp-tag { font-family: 'IBM Plex Mono', monospace; font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 10px; border: 1px solid var(--paper-line); border-radius: 999px; color: var(--ink-soft); }
        .vp-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .vp-field label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-soft); margin-bottom: 6px; }
        .vp-field input, .vp-field select, .vp-field textarea {
          width: 100%; padding: 12px 14px; border: 1px solid var(--paper-line); border-radius: 6px;
          background: var(--paper); color: var(--ink); font-family: inherit; font-size: 14px;
        }
        .vp-field input:focus, .vp-field select:focus, .vp-field textarea:focus {
          outline: none; border-color: var(--pine);
        }
        @media (max-width: 960px) {
          .vp-eq-grid { grid-template-columns: 1fr; text-align: left; }
          .vp-eq-op { text-align: left; font-size: 24px; padding-left: 8px; }
          .vp-grid-3, .vp-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .vp-grid-3, .vp-grid-2, .vp-grid-4, .vp-form-grid, .vp-logo-strip { grid-template-columns: 1fr; }
        }
      `}</style>

      <Navbar />

      <div className="vp-main-page">
        {/* Hero */}
        <section className="hero-lite" style={{ position: 'relative', paddingBottom: '72px' }}>
          <RegistrationMarks />
          <div className="wrap">
            <span className="sheet-label">VENTURE PARTNERSHIPS · DESIGN PARTNER FOR FUNDS &amp; ACCELERATORS</span>
            <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 1.02, margin: '18px 0 22px', maxWidth: '14ch' }}>
              Your capital + Our design = <em style={{ fontStyle: 'italic', color: 'var(--pine)' }}>Founders ready for market.</em>
            </h1>
            <p className="lede" style={{ maxWidth: '62ch' }}>
              We partner with venture funds, accelerators and studio networks to turn early-stage portfolio companies into category leaders — across brand identity, packaging, websites and product UI/UX.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
              <a href="#intro" className="btn-primary">
                <span>Start a partner intro</span>
                <ArrowIcon />
              </a>
              <a href="#expertise" className="btn-secondary-cta">
                <span>Explore portfolio tracks</span>
              </a>
            </div>

            <div className="vp-eq-grid">
              <div className="vp-eq-box">
                <span className="eyebrow" style={{ marginBottom: '8px', display: 'block' }}>01 / YOUR PORTFOLIO</span>
                <strong style={{ fontSize: '18px', fontFamily: "'Fraunces', serif" }}>Product conviction &amp; backing</strong>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '6px' }}>Founders with technical edge, distribution hunger and fresh runway.</p>
              </div>
              <div className="vp-eq-op">+</div>
              <div className="vp-eq-box">
                <span className="eyebrow" style={{ marginBottom: '8px', display: 'block' }}>02 / OUR STUDIO</span>
                <strong style={{ fontSize: '18px', fontFamily: "'Fraunces', serif" }}>Senior brand &amp; product craft</strong>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '6px' }}>Strategy, identity, packaging, web &amp; UI/UX built together in 4–6 weeks.</p>
              </div>
              <div className="vp-eq-op">=</div>
              <div className="vp-eq-box vp-eq-result">
                <span className="eyebrow" style={{ marginBottom: '8px', display: 'block', color: 'var(--marker)' }}>03 / OUTCOME</span>
                <strong style={{ fontSize: '18px', fontFamily: "'Fraunces', serif", color: 'var(--paper)' }}>Category-defining launch</strong>
                <p style={{ fontSize: '13px', color: 'rgba(245,241,234,0.78)', marginTop: '6px' }}>Brands that command pricing, win shelf space and convert enterprise buyers.</p>
              </div>
            </div>

            <div className="vp-grid-3" style={{ marginTop: '32px' }}>
              {PILLARS.map((p) => (
                <div className="vp-card" key={p.num}>
                  <div>
                    <span className="eyebrow">{p.num}</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '22px', margin: '10px 0 8px' }}>{p.title}</h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--ink-soft)' }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Clients Strip */}
        <section style={{ borderTop: '1px solid var(--paper-line)', borderBottom: '1px solid var(--paper-line)', padding: '52px 0' }}>
          <div className="wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
              <span className="eyebrow">SELECTED CLIENTS</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', color: 'var(--ink-soft)' }}>Consumer · SaaS · Architecture · Hospitality</span>
            </div>
            <div className="vp-logo-strip">
              {CLIENT_NAMES.map((name) => (
                <div className="vp-logo-cell" key={name}>{name}</div>
              ))}
            </div>
          </div>
        </section>

        {/* 01 Portfolio Expertise */}
        <section id="expertise" style={{ padding: '80px 0' }}>
          <div className="wrap">
            <span className="eyebrow">01 / PORTFOLIO EXPERTISE</span>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', margin: '12px 0 14px' }}>Two tracks. One studio.</h2>
            <p className="lede" style={{ maxWidth: '58ch', marginBottom: '36px' }}>
              Whether your fund backs physical consumer brands or B2B software teams, founders work with one integrated team from positioning to launch.
            </p>
            <div className="vp-grid-2">
              {EXPERTISE_TRACKS.map((track) => (
                <div className="vp-card" key={track.id}>
                  <div>
                    <span className="eyebrow" style={{ color: 'var(--pine)' }}>{track.tag}</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '28px', margin: '10px 0 10px' }}>{track.title}</h3>
                    <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--ink-soft)' }}>{track.desc}</p>
                    <ul className="vp-list">
                      {track.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => handleRouteTrack(track.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <span>{track.cta}</span>
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 When to bring us in */}
        <section style={{ padding: '72px 0', borderTop: '1px solid var(--paper-line)', background: 'var(--card)' }}>
          <div className="wrap">
            <span className="eyebrow">02 / WHEN TO BRING US IN</span>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', margin: '12px 0 32px' }}>Three inflection points where design compounds capital.</h2>
            <div className="vp-grid-3">
              {STAGES.map((s) => (
                <div className="vp-card" key={s.num} style={{ background: 'var(--paper)' }}>
                  <div>
                    <span className="eyebrow">{s.num} · {s.title}</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '24px', margin: '10px 0 10px' }}>{s.sub}</h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink-soft)' }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 Selected Studio Work */}
        <section style={{ padding: '80px 0', borderTop: '1px solid var(--paper-line)' }}>
          <div className="wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
              <div>
                <span className="eyebrow">03 / SELECTED STUDIO WORK</span>
                <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', marginTop: '10px' }}>Proof over pitch decks.</h2>
              </div>
              <Link to="/work" className="btn-secondary-cta">
                <span>View all work</span>
                <ArrowIcon />
              </Link>
            </div>

            <div className="vp-grid-3">
              {CASE_STUDIES.map((c) => (
                <Link
                  to={`/work/${c.slug}`}
                  key={c.num}
                  className="vp-card"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="eyebrow">{c.sector}</span>
                      <span className="eyebrow">{c.num}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '28px', margin: '14px 0 8px' }}>{c.title}</h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--ink-soft)' }}>{c.desc}</p>
                  </div>
                  <div className="vp-tags">
                    {c.tags.map((t) => (
                      <span className="vp-tag" key={t}>{t}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>

            <div className="vp-card vp-card-dark" style={{ marginTop: '28px', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
              <div style={{ flex: '1 1 320px' }}>
                <span className="eyebrow" style={{ color: 'var(--marker)' }}>SAAS &amp; PRODUCT CAPABILITY</span>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '26px', margin: '8px 0 6px', color: 'var(--paper)' }}>From brand to interface.</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'rgba(245,241,234,0.78)' }}>
                  See how we translate brand strategy into design tokens, product UI and marketing systems for software founders.
                </p>
              </div>
              <Link to="/services/saas-branding" className="btn-primary" style={{ background: 'var(--marker)', color: 'var(--ink)' }}>
                <span>See SaaS &amp; UI/UX</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* 04 The Relationship */}
        <section style={{ padding: '72px 0', borderTop: '1px solid var(--paper-line)', background: 'var(--card)' }}>
          <div className="wrap">
            <span className="eyebrow">04 / THE RELATIONSHIP</span>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', margin: '12px 0 32px' }}>Built for how funds actually operate.</h2>
            <div className="vp-grid-2">
              {RELATIONSHIP_ITEMS.map((item) => (
                <div className="vp-card" key={item.num} style={{ background: 'var(--paper)' }}>
                  <div>
                    <span className="eyebrow">{item.num}</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '22px', margin: '10px 0 8px' }}>{item.title}</h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink-soft)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 How it works */}
        <section style={{ padding: '80px 0', borderTop: '1px solid var(--paper-line)' }}>
          <div className="wrap">
            <span className="eyebrow">05 / HOW IT WORKS</span>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', margin: '12px 0 32px' }}>Simple from first intro to launch.</h2>
            <div className="vp-grid-4">
              {PROCESS_STEPS.map((p) => (
                <div className="vp-card" key={p.step}>
                  <div>
                    <span className="eyebrow" style={{ color: 'var(--pine)' }}>{p.step}</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '20px', margin: '10px 0 8px' }}>{p.title}</h3>
                    <p style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--ink-soft)' }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 Frequently asked */}
        <section style={{ padding: '72px 0', borderTop: '1px solid var(--paper-line)', background: 'var(--card)' }}>
          <div className="wrap">
            <span className="eyebrow">06 / FREQUENTLY ASKED</span>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 48px)', margin: '12px 0 28px' }}>Questions from partners &amp; founders.</h2>
            <div style={{ maxWidth: '820px' }}>
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="faq-item" style={{ borderBottom: '1px solid var(--paper-line)', padding: '18px 0' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '16px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: 'var(--ink)',
                        fontFamily: "'Fraunces', serif",
                        fontSize: '20px',
                        fontWeight: 600
                      }}
                    >
                      <span>{faq.q}</span>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '18px', color: 'var(--pine)' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.65, color: 'var(--ink-soft)' }}>
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 07 Contact / Partner Intro */}
        <section id="intro" ref={introRef} style={{ padding: '80px 0 96px', borderTop: '1px solid var(--paper-line)' }}>
          <div className="wrap">
            <div className="vp-grid-2" style={{ alignItems: 'start' }}>
              <div>
                <span className="eyebrow">07 / PARTNER INTRODUCTION</span>
                <h2 style={{ fontSize: 'clamp(34px, 5vw, 56px)', margin: '12px 0 16px' }}>Start a conversation.</h2>
                <p className="lede" style={{ maxWidth: '46ch' }}>
                  Introduce a portfolio founder, request our partner rate card, or schedule a 30-minute walkthrough with Vinayak Agarwal.
                </p>

                <div className="vp-card" style={{ marginTop: '28px' }}>
                  <div>
                    <span className="eyebrow">DIRECT PARTNER DESK</span>
                    <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '22px', margin: '8px 0 4px' }}>Vinayak Agarwal</h3>
                    <p style={{ fontSize: '14px', color: 'var(--ink-soft)', marginBottom: '16px' }}>
                      Founder &amp; Principal — The Drawing Board
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Venture Partnership Inquiry')}`} className="btn-secondary-cta">
                        <span>Email Vinayak</span>
                        <ArrowIcon />
                      </a>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary-cta">
                        <span>WhatsApp</span>
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <form className="vp-card" onSubmit={handleSubmit} noValidate>
                <div className="vp-form-grid">
                  <div className="vp-field">
                    <label htmlFor="vp-name">Your name *</label>
                    <input
                      id="vp-name"
                      type="text"
                      required
                      placeholder="Aarav Mehta"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="vp-field">
                    <label htmlFor="vp-org">Fund / Accelerator</label>
                    <input
                      id="vp-org"
                      type="text"
                      placeholder="Peak / Seed Studio"
                      value={formState.org}
                      onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                    />
                  </div>
                  <div className="vp-field">
                    <label htmlFor="vp-email">Work email *</label>
                    <input
                      id="vp-email"
                      type="email"
                      required
                      placeholder="name@fund.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                  <div className="vp-field">
                    <label htmlFor="vp-role">Role</label>
                    <select
                      id="vp-role"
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

                <div className="vp-field" style={{ marginTop: '16px' }}>
                  <label htmlFor="vp-track">Portfolio focus</label>
                  <select
                    id="vp-track"
                    value={formState.track}
                    onChange={(e) => setFormState({ ...formState, track: e.target.value })}
                  >
                    <option value="Consumer / D2C">Consumer / D2C</option>
                    <option value="SaaS / Fintech / AI">SaaS / Fintech / AI</option>
                    <option value="Both / Multi-sector fund">Both / Multi-sector fund</option>
                  </select>
                </div>

                <div className="vp-field" style={{ marginTop: '16px' }}>
                  <label htmlFor="vp-msg">Context or founder intro</label>
                  <textarea
                    id="vp-msg"
                    rows={4}
                    placeholder="Tell us about your fund, a portfolio company, or what you're looking for."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
                  <button type="submit" className="btn-primary" style={{ cursor: 'pointer' }}>
                    <span>Send partner intro</span>
                    <ArrowIcon />
                  </button>
                  {formStatus && (
                    <span style={{ fontSize: '13px', color: 'var(--pine)', fontWeight: 500 }}>{formStatus}</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
