import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { VENTURE_LOGOS } from '../data/ventureLogos';
import { CONTACT_EMAIL } from '../utils/siteConfig';
import { optImg } from '../utils/optimizeMedia';
import './V2VenturePartnershipPage.css';

export default function V2VenturePartnershipPage() {
  useSEO({
    title: 'The Drawing Board — Venture Partnerships',
    description: 'A brand and digital product design partner for venture capital firms, accelerators and the ambitious founders they back.',
    canonical: 'https://drawingsboard.com/v2venture-partnership'
  });

  const [formState, setFormState] = useState({
    name: '',
    org: '',
    email: '',
    role: '',
    track: '',
    message: ''
  });
  const [statusMsg, setStatusMsg] = useState('');
  const introRef = useRef(null);

  const handleRouteTrack = (e, trackName) => {
    e.preventDefault();
    setFormState((prev) => ({ ...prev, track: trackName }));
    introRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.org.trim() || !formState.email.trim() || !formState.track) {
      setStatusMsg('Please complete all required fields (*) so we can send your introduction.');
      return;
    }
    setStatusMsg('Sending your introduction...');
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Venture Partnership Introduction — ${formState.org.trim()}`,
          _replyto: formState.email.trim(),
          'Client Name': formState.name.trim(),
          'Brand Name or Website': formState.org.trim(),
          'Email Address': formState.email.trim(),
          'Role': formState.role || 'Not specified',
          'Services Requested': `Venture Partnership (${formState.track})`,
          'Project Overview': formState.message.trim() || 'None',
          'Source Page': '/v2venture-partnership',
        }),
      });
      setStatusMsg('✓ Introduction sent! A copy has been CC’d to ' + formState.email.trim() + '.');
    } catch {
      const subject = `Venture Partnership Introduction — ${formState.org}`;
      const body = [
        `Name: ${formState.name}`,
        `Organisation: ${formState.org}`,
        `Work email: ${formState.email}`,
        `Role: ${formState.role || 'Not specified'}`,
        `Portfolio focus: ${formState.track}`,
        `Notes: ${formState.message || 'None'}`
      ].join('\n');
      setStatusMsg('Opening your email app with a prepared introduction...');
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <div className="v2vp-root">
      {/* Global V2 Navbar with side burger drawer */}
      <V2Navbar />

      <main>
      {/* Hero */}
      <section className="vp-hero">
        <div className="wrap">
          <p className="mono" style={{ marginBottom: '20px' }}>
            Venture partnerships · India / Global
          </p>
          <h1 className="d">
            You invest in<br />their potential.
            <span className="l2">
              We design<br />for their growth.
            </span>
          </h1>
          <div className="row">
            <p>
              A brand and digital product design partner for venture capital firms, accelerators and the ambitious founders they back.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a className="btn" href="#connect">Explore a partnership ↗</a>
              <a className="btn y" href="#work">See our work</a>
            </div>
          </div>
          <div className="eq" aria-label="Capital plus design equals growth">
            <span>Your capital</span>
            <i>+</i>
            <span>Our design</span>
            <i>=</i>
            <span className="g">Founders ready for market</span>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section style={{ paddingBlock: 'clamp(40px, 6vw, 80px)' }}>
        <div className="wrap">
          <div className="grid">
            <div className="c nm s4" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">01 / Relationship</span>
              <h3 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}>Non-exclusive partnership</h3>
            </div>
            <div className="c nm s4" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">02 / Commercial model</span>
              <h3 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}>No financial commitment from your fund</h3>
            </div>
            <div className="c nm s4" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">03 / Engagement</span>
              <h3 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}>Direct, founder-led project delivery</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Clients */}
      <section className="trust" id="trusted">
        <div className="wrap">
          <span className="mono">Selected clients</span>
        </div>
        <div className="lgrow">
          {VENTURE_LOGOS.map(([name, src]) => (
            <img key={name} src={src} alt={name} loading="lazy" />
          ))}
        </div>
      </section>

      {/* 01 Portfolio expertise */}
      <section style={{ paddingTop: 'clamp(56px, 9vw, 120px)' }}>
        <div className="wrap">
          <span className="mono">/ 01 Portfolio expertise</span>
          <div className="head" style={{ marginTop: '14px' }}>
            <h2 className="d">
              Two portfolio tracks.<br />
              <span className="blue">One design partner.</span>
            </h2>
          </div>
          <p className="note" style={{ margin: '0 0 26px', fontSize: 'clamp(17px, 2vw, 22px)' }}>
            From a consumer product on the shelf to a complex digital product on the screen. We help founders make their next step feel considered, coherent and ready for market.
          </p>
          <div className="grid">
            <div className="c nm s6" style={{ '--b': '#E4DEFC', '--t': '#2B2675' }}>
              <span className="mono">
                <span>01 — Consumer / D2C</span>
                <span>Shelf</span>
              </span>
              <div>
                <h3>Brands built<br />to be chosen.</h3>
                <p>
                  For consumer investors backing food &amp; beverage, beauty, personal care, wellness and lifestyle businesses.
                </p>
                <ul className="ul">
                  <li>Brand strategy &amp; positioning</li>
                  <li>Visual identity &amp; brand guidelines</li>
                  <li>Packaging systems &amp; SKU extensions</li>
                  <li>Shopify &amp; e-commerce experiences</li>
                  <li>Retail launch &amp; repositioning</li>
                </ul>
              </div>
              <div>
                <a
                  className="btn routecta"
                  href="#connect"
                  onClick={(e) => handleRouteTrack(e, 'Consumer / D2C')}
                >
                  Discuss consumer portfolios ↗
                </a>
              </div>
            </div>

            <div className="c nm s6" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">
                <span>02 — SaaS / Fintech / AI</span>
                <span>Screen</span>
              </span>
              <div>
                <h3>Products built<br />to be understood.</h3>
                <p>
                  For technology investors backing SaaS, fintech, AI, enterprise software and digital platforms.
                </p>
                <ul className="ul">
                  <li>Technology brand strategy &amp; identity</li>
                  <li>Product UI/UX &amp; user journeys</li>
                  <li>Figma design systems</li>
                  <li>Marketing websites &amp; development</li>
                  <li>Web and mobile application design</li>
                </ul>
              </div>
              <div>
                <a
                  className="btn routecta"
                  href="#connect"
                  onClick={(e) => handleRouteTrack(e, 'SaaS / Fintech / AI')}
                >
                  Discuss technology portfolios ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 When to bring us in */}
      <section className="yel">
        <div className="wrap">
          <span className="mono">/ 02 When to bring us in</span>
          <div className="head" style={{ marginTop: '14px' }}>
            <h2 className="d">
              Design at the<br />right moment.
            </h2>
          </div>
          <p className="note" style={{ margin: '0 0 26px', fontSize: 'clamp(17px, 2vw, 22px)' }}>
            Funding is one milestone. Turning it into a credible, differentiated market presence is another.
          </p>
          <div className="grid">
            <div className="c nm s4" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">
                <span>Seed / Launch</span>
                <span>Stage</span>
              </span>
              <div className="big">01</div>
              <div>
                <h3>Find the signal.</h3>
                <p>
                  Define the positioning, create an identity and establish a consistent first impression before going to market.
                </p>
              </div>
            </div>
            <div className="c nm s4" style={{ '--b': '#E4DEFC', '--t': '#2B2675' }}>
              <span className="mono">
                <span>Pre-Series A / Series A</span>
                <span>Stage</span>
              </span>
              <div className="big">02</div>
              <div>
                <h3>Build the system.</h3>
                <p>
                  Unify packaging, product interfaces and digital experiences as new channels, users and teams enter the business.
                </p>
              </div>
            </div>
            <div className="c nm s4" style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}>
              <span className="mono">
                <span>Growth / Expansion</span>
                <span>Stage</span>
              </span>
              <div className="big">03</div>
              <div>
                <h3>Make it scale.</h3>
                <p>
                  Refresh an existing brand, support category expansion or modernise the product experience without losing what already works.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Selected studio work */}
      <section id="work">
        <div className="wrap">
          <span className="mono">/ 03 Selected studio work</span>
          <div className="head" style={{ marginTop: '14px' }}>
            <h2 className="d">
              Selected<br />studio work.
            </h2>
            <Link className="btn y" to="/newwork">All projects ↗</Link>
          </div>
          <p className="note" style={{ margin: '0 0 26px', fontSize: 'clamp(17px, 2vw, 22px)' }}>
            Selected projects from our existing portfolio. Different categories, different challenges, one commitment to thoughtful design.
          </p>
          <div className="grid">
            <Link
              className="c pj s4"
              style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}
              to="/newwork/after8%C2%AE---reimagining-intimacy-for-a-new-generation."
            >
              <span className="im hat">
                <img
                  loading="lazy"
                  decoding="async"
                  src={optImg('https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', 800)}
                  alt="After8® by The Drawing Board"
                />
              </span>
              <div>
                <h3>After8®</h3>
                <p>Wellness · Identity &amp; packaging</p>
              </div>
            </Link>

            <Link
              className="c pj s4"
              style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}
              to="/newwork/dabbo-madrid-hot-dog-coffee-branding"
            >
              <span className="im hat">
                <img
                  loading="lazy"
                  decoding="async"
                  src={optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', 800)}
                  alt="Dabbo by The Drawing Board"
                />
              </span>
              <div>
                <h3>Dabbo</h3>
                <p>Food &amp; beverage · Brand system</p>
              </div>
            </Link>

            <Link
              className="c pj s4"
              style={{ '--b': '#FFFFFF', '--t': '#2B2675' }}
              to="/newwork/bontà-gelato-luxury-packaging-identity"
            >
              <span className="im hat">
                <img
                  loading="lazy"
                  decoding="async"
                  src={optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', 800)}
                  alt="Bontà by The Drawing Board"
                />
              </span>
              <div>
                <h3>Bontà</h3>
                <p>Food &amp; beverage · Packaging</p>
              </div>
            </Link>
          </div>

          <div className="tl">
            <div>
              <span className="mono">Technology design / Capabilities</span>
              <h3>From brand to interface.</h3>
              <p style={{ marginTop: '8px', marginBottom: 0 }}>
                Explore our SaaS branding, UI/UX and product design systems.
              </p>
            </div>
            <Link className="btn" to="/newsaas">Explore technology design ↗</Link>
          </div>

          <p className="note mono">
            Portfolio examples demonstrate studio capabilities. They do not imply an existing VC partnership or independently verified business results.
          </p>
        </div>
      </section>

      {/* 04 The relationship */}
      <section className="yel">
        <div className="wrap">
          <span className="mono">/ 04 The relationship</span>
          <h2 className="d" style={{ margin: '14px 0 14px', fontSize: 'clamp(32px, 4.6vw, 64px)' }}>
            A complement<br />to your platform.
          </h2>
          <p className="note" style={{ margin: '0 0 26px', fontSize: 'clamp(17px, 2vw, 22px)' }}>
            A design resource for your portfolio, not a fundraising pitch. A professional service partnership that puts founders first.
          </p>
          <div className="rg">
            <div>
              <b>01</b>
              <h3>No investment request.</h3>
              <p>We are not seeking funding for The Drawing Board. Our proposal is to support the companies you already back.</p>
            </div>
            <div>
              <b>02</b>
              <h3>No cost to your fund.</h3>
              <p>Under the proposed model, each founder engages us directly for a defined project. The fund has no obligation to pay our fees.</p>
            </div>
            <div>
              <b>03</b>
              <h3>No exclusivity.</h3>
              <p>Remain free to recommend other partners. Introduce us only when our capabilities fit the company’s needs.</p>
            </div>
            <div>
              <b>04</b>
              <h3>Direct accountability.</h3>
              <p>We manage scope, commercial terms, timelines, delivery and communication directly with the founder and their team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 How it works */}
      <section>
        <div className="wrap">
          <span className="mono">/ 05 How it works</span>
          <h2 className="d" style={{ margin: '14px 0 14px', fontSize: 'clamp(32px, 4.6vw, 64px)' }}>
            One relationship.<br />Individual engagements.
          </h2>
          <p className="note" style={{ margin: '0 0 26px', fontSize: 'clamp(17px, 2vw, 22px)' }}>
            One relationship. Individual engagements. No unnecessary layers between our studio and your founders.
          </p>
          <div className="rg">
            <div>
              <b>01</b>
              <h3>Get to know us.</h3>
              <p>A short conversation with your platform, investment or portfolio support team.</p>
            </div>
            <div>
              <b>02</b>
              <h3>Identify a fit.</h3>
              <p>When a founder has a design requirement, introduce us if our expertise is relevant.</p>
            </div>
            <div>
              <b>03</b>
              <h3>Agree the brief.</h3>
              <p>We speak with the founder and define outcomes, scope and fees before any work begins.</p>
            </div>
            <div>
              <b>04</b>
              <h3>Build together.</h3>
              <p>Our team executes the project and shares progress with the people directly involved.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Frequently asked */}
      <section className="yel">
        <div className="wrap faq">
          <div>
            <span className="mono">/ 06 Frequently asked</span>
            <h2 className="d" style={{ marginTop: '14px', fontSize: 'clamp(32px, 4.6vw, 64px)' }}>
              Frequently<br />asked.
            </h2>
          </div>
          <div>
            <details open>
              <summary>Are you looking for investment in your studio?</summary>
              <p>No. We are looking to establish a service relationship with venture firms and accelerators so we can support their portfolio companies with brand and product design.</p>
            </details>
            <details>
              <summary>Does the VC need to sign a retainer or pay for design?</summary>
              <p>No retainer or financial commitment is proposed for the VC. The portfolio company contracts with us directly and agrees its own project scope and commercial terms.</p>
            </details>
            <details>
              <summary>Do we have to recommend The Drawing Board exclusively?</summary>
              <p>No. The proposed arrangement is non-exclusive. You can introduce us when appropriate, without restricting a founder’s choice of design partner.</p>
            </details>
            <details>
              <summary>Can you support only one part of a founder’s design needs?</summary>
              <p>Yes. We can scope an identity, packaging project, website or product design engagement independently, or combine services where that makes sense.</p>
            </details>
            <details>
              <summary>How are confidentiality and intellectual property handled?</summary>
              <p>Confidentiality, usage rights, source file delivery and intellectual property terms are agreed with each company in its project contract. We can discuss NDA requirements before receiving sensitive material.</p>
            </details>
            <details>
              <summary>Who should get in touch?</summary>
              <p>Portfolio support leads, platform teams, investment professionals, accelerator programme managers and founders can contact us directly.</p>
            </details>
          </div>
        </div>
      </section>

      {/* 07 Contact */}
      <section id="connect" ref={introRef}>
        <div className="wrap cg">
          <div>
            <span className="mono">/ 07 Contact</span>
            <h2 className="d" style={{ marginTop: '14px', fontSize: 'clamp(32px, 4.6vw, 64px)' }}>
              Start a<br />conversation.
            </h2>
            <p>We would welcome a short conversation about how The Drawing Board could support your portfolio companies.</p>
            <p>
              <strong>Vinayak Agarwal</strong><br />
              Founder, The Drawing Board
            </p>
            <p style={{ fontSize: '15px' }}>
              Prefer a direct conversation?{' '}
              <Link to="/newcontact" style={{ textDecoration: 'underline' }}>
                Visit our studio contact page ↗
              </Link>
            </p>
          </div>

          <form className="fm" id="intro" onSubmit={handleSubmit} noValidate>
            <h3>Introduce your firm.</h3>
            <p className="fine">A simple first step. No commitment required.</p>
            <div className="two">
              <div>
                <label htmlFor="name">Your name *</label>
                <input
                  className="fi"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Full name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="org">Organisation *</label>
                <input
                  className="fi"
                  id="org"
                  name="org"
                  autoComplete="organization"
                  required
                  placeholder="Fund / accelerator"
                  value={formState.org}
                  onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label htmlFor="email">Work email *</label>
              <input
                className="fi"
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                placeholder="name@organisation.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>
            <div className="two">
              <div>
                <label htmlFor="role">Your role</label>
                <input
                  className="fi"
                  id="role"
                  name="role"
                  autoComplete="organization-title"
                  placeholder="Portfolio / investment"
                  value={formState.role}
                  onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="track">Portfolio focus *</label>
                <select
                  className="fi"
                  id="track"
                  name="track"
                  required
                  value={formState.track}
                  onChange={(e) => setFormState({ ...formState, track: e.target.value })}
                >
                  <option value="">Select focus</option>
                  <option value="Consumer / D2C">Consumer / D2C</option>
                  <option value="SaaS / Fintech / AI">SaaS / Fintech / AI</option>
                  <option value="Both / Generalist">Both / Generalist</option>
                  <option value="Incubator / Accelerator">Incubator / Accelerator</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message">Anything you’d like us to know?</label>
              <textarea
                className="fi"
                id="message"
                name="message"
                placeholder="Portfolio needs, potential collaboration or an introduction"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>
            <div>
              <button className="btn" type="submit">Prepare introduction email ↗</button>
            </div>
            <p className="fine">This opens your email app with a prepared introduction. Nothing is sent automatically.</p>
            {statusMsg && <p className="mono" id="status" role="status">{statusMsg}</p>}
          </form>
        </div>
      </section>
      </main>

      <EditorialFooter />
    </div>
  );
}
