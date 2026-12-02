import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import EditorialFooter from '../components/EditorialFooter';
import './NewContactPage.css';

export default function NewContactPage() {
  useSEO({
    title: 'Contact The Drawing Board — Got a project? Or just hello?',
    description: 'Tell us what you’re building. 15-minute discovery calls, briefs welcome, fixed-scope sprints.',
    canonical: 'https://drawingsboard.com/newcontact'
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    phone: '',
    website: '',
    service: '',
    budget: '',
    timeline: 'Flexible',
    brief: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const buildBrief = () => {
    return [
      `Name: ${formData.name}`,
      `Brand / company: ${formData.brand}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone || 'N/A'}`,
      `Website or Instagram: ${formData.website || 'N/A'}`,
      `What do you need: ${formData.service}`,
      `Estimated investment: ${formData.budget}`,
      `Timeline: ${formData.timeline}`,
      `\nProject Brief:\n${formData.brief}`
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.brand.trim() || !/\S+@\S+\.\S+/.test(formData.email) || !formData.service || !formData.budget || !formData.brief.trim()) {
      setFormStatus('Please fill in all required fields marked with * so we can reply.');
      return;
    }

    const body = buildBrief();
    setFormStatus('Opening your email app with your project brief ready...');
    window.location.href = `mailto:dandelionpa7@gmail.com?subject=${encodeURIComponent(`New project enquiry — ${formData.brand}`)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyBrief = async () => {
    if (!formData.name.trim() || !formData.brand.trim() || !/\S+@\S+\.\S+/.test(formData.email) || !formData.service || !formData.budget || !formData.brief.trim()) {
      setFormStatus('Please fill in all required fields marked with * before copying.');
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBrief());
      setFormStatus('✓ Brief copied to clipboard.');
    } catch {
      setFormStatus('Clipboard unavailable. Use Prepare my enquiry instead.');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="newcontact-root">
      {/* Cat Mascot SVG definition */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <symbol id="newcontact-penn" viewBox="0 0 250 340">
          <path d="M168 305Q226 306 220 252Q217 226 234 212" fill="none" stroke="#2B2675" strokeWidth="16" strokeLinecap="round" />
          <path d="M120 130C62 140 50 240 55 290Q58 316 90 316H150Q182 316 185 290C190 240 178 140 120 130Z" fill="#2B2675" />
          <ellipse cx="120" cy="232" rx="22" ry="42" fill="#FCFAEF" />
          <ellipse cx="97" cy="312" rx="19" ry="9" fill="#FCFAEF" />
          <ellipse cx="143" cy="312" rx="19" ry="9" fill="#FCFAEF" />
          <path d="M76 84L70 32L110 62ZM164 84L170 32L130 62Z" fill="#2B2675" />
          <path d="M81 75L78 46L99 62ZM159 75L162 46L141 62Z" fill="#A99BF7" />
          <ellipse cx="120" cy="102" rx="53" ry="44" fill="#2B2675" />
          <circle cx="100" cy="102" r="11" fill="#D1D84E" />
          <circle cx="140" cy="102" r="11" fill="#D1D84E" />
          <ellipse cx="100" cy="106" rx="3" ry="6" fill="#2B2675" />
          <ellipse cx="140" cy="106" rx="3" ry="6" fill="#2B2675" />
          <path d="M88 102A12 12 0 0 1 112 102ZM128 102A12 12 0 0 1 152 102Z" fill="#2B2675" />
          <path d="M114 118H126L120 125Z" fill="#FCFAEF" />
          <path d="M120 125Q114 133 107 128M120 125Q126 133 133 128M90 120L58 113M90 126L56 130M150 120L182 113M150 126L184 130" fill="none" stroke="#FCFAEF" strokeWidth="2" strokeLinecap="round" />
          <path d="M120 150L94 138V162ZM120 150L146 138V162Z" fill="#A99BF7" />
          <circle cx="120" cy="150" r="7" fill="#A99BF7" stroke="#2B2675" strokeWidth="2" />
        </symbol>
      </svg>

      {/* Navigation */}
      <nav>
        <div className="wrap">
          <Link to="/" className="logo">
            <i>TDB</i>The Drawing Board
          </Link>
          <div className="links mono">
            <Link to="/work">Work</Link>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/brand-readiness">Brand Readiness</Link>
          </div>
          <div className="nav-actions">
            <Link className="btn" to="/brand-readiness">
              Let’s talk ↗
            </Link>
            <button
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
            <Link to="/work" onClick={() => setMenuOpen(false)}>Work</Link>
            <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/brand-readiness" onClick={() => setMenuOpen(false)}>Brand Readiness</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      {/* Hero Header */}
      <header className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="mono" style={{ marginBottom: '16px' }}>Contact · 15-minute calls · Briefs welcome</p>
              <h1 className="d">
                Got a project?<span className="l2">Or just <span className="hl">hello?</span></span>
              </h1>
              <div className="row">
                <p>Tell us what you’re building. A senior designer reads every message and replies personally.</p>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  <Link className="btn" to="/brand-readiness">
                    Send a brief ↗
                  </Link>
                  <a
                    className="btn y"
                    href="https://wa.me/919428859768?text=Hello%20The%20Drawing%20Board%2C%20I%20am%20interested%20in%20discussing%20a%20project!"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Discuss on WhatsApp ↗
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-mascot" aria-hidden="true">
              <div className="pen">
                <span className="bub">Kern. Ring ring. I’ll pick up.</span>
                <svg viewBox="0 0 250 340"><use href="#newcontact-penn" /></svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Marquee */}
      <div className="mq" aria-hidden="true">
        <div>
          Say hello <b>✺</b> Send a brief <b>✺</b> Book a call <b>✺</b> Bring the mess <b>✺</b> Say hello <b>✺</b> Send a brief <b>✺</b> Book a call <b>✺</b> Bring the mess <b>✺</b> Say hello <b>✺</b> Send a brief <b>✺</b> Book a call <b>✺</b> Bring the mess <b>✺</b>&nbsp;
        </div>
      </div>

      {/* Option Cards */}
      <section>
        <div className="wrap">
          <div className="head">
            <h2 className="d">Pick your<br /><span className="blue">way in</span></h2>
          </div>
          <div className="grid">
            <a
              className="c s4"
              style={{ '--b': '#D1D84E', '--t': '#2B2675' }}
              href="mailto:hello@drawingsboard.com?subject=15-minute%20discovery%20call&body=Hi%20Drawing%20Board%2C%20I%27d%20like%20a%2015-minute%20call.%20A%20bit%20about%20what%20I%27m%20building%3A%20"
            >
              <span className="mono"><span>Option 01</span><span>→</span></span>
              <div>
                <h3>Book a 15-minute call</h3>
                <p>Not sure where to start? Talk it through with a senior designer. No pitch, no pressure.</p>
                <div className="tg">
                  <b>Book the call ↗</b>
                </div>
              </div>
            </a>

            <Link
              className="c s4"
              style={{ '--b': '#A99BF7', '--t': '#2B2675' }}
              to="/brand-readiness"
            >
              <span className="mono"><span>Option 02</span><span>→</span></span>
              <div>
                <h3>Send your brief</h3>
                <p>Know what you need? The quick form takes a few minutes and gets you a clear number.</p>
                <div className="tg">
                  <b>Start the brief ↗</b>
                </div>
              </div>
            </Link>

            <a
              className="c s4"
              style={{ '--b': '#FCFAEF', '--t': '#2B2675' }}
              href="mailto:hello@drawingsboard.com?subject=Hello"
            >
              <span className="mono"><span>Option 03</span><span>→</span></span>
              <div>
                <h3>Just say hello</h3>
                <p>Collab, press or a very good idea? Write to us. We read everything.</p>
                <div className="tg">
                  <b>Email us ↗</b>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 02 / Your Project — Editorial Brief Section */}
      <section className="yel brief-section" id="write">
        <div className="wrap brief-layout">
          <div className="brief-intro">
            <span className="mono" style={{ display: 'block', marginBottom: '12px' }}>02 / YOUR PROJECT</span>
            <h2 className="d" style={{ fontSize: 'clamp(36px, 5.4vw, 68px)', lineHeight: 0.94, marginBottom: '18px' }}>
              Tell us what<br />you’re building.
            </h2>
            <p className="brief-lead">
              A few details help us make our first conversation useful. You don’t need to have everything figured out.
            </p>
            <p className="mono brief-geo">
              India-based. Open to working with ambitious brands worldwide.
            </p>
          </div>

          <form className="brief-grid" onSubmit={handleSubmit} noValidate>
            <label>
              Name *
              <input
                className="fi"
                name="name"
                required
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>

            <label>
              Brand / company *
              <input
                className="fi"
                name="brand"
                required
                autoComplete="organization"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              />
            </label>

            <label>
              Email *
              <input
                className="fi"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>

            <label>
              Phone / WhatsApp
              <input
                className="fi"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </label>

            <label className="wide">
              Website or Instagram
              <input
                className="fi"
                name="website"
                placeholder="Optional"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </label>

            <label>
              What do you need? *
              <select
                className="fi"
                name="service"
                required
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              >
                <option value="">Select service</option>
                <option>Brand identity</option>
                <option>Packaging design</option>
                <option>Website design &amp; development</option>
                <option>SaaS branding &amp; UI/UX</option>
                <option>App design &amp; development</option>
                <option>Spatial branding &amp; commercial interiors</option>
                <option>Performance marketing</option>
                <option>Multiple services</option>
              </select>
            </label>

            <label>
              Estimated investment *
              <select
                className="fi"
                name="budget"
                required
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              >
                <option value="">Select range</option>
                <option>Under ₹1 lakh</option>
                <option>₹1–3 lakh</option>
                <option>₹3–5 lakh</option>
                <option>₹5–7 lakh</option>
                <option>₹7–10 lakh</option>
                <option>₹10 lakh+</option>
                <option>Monthly marketing engagement</option>
                <option>Need guidance</option>
              </select>
            </label>

            <label className="wide">
              When are you looking to start?
              <select
                className="fi"
                name="timeline"
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
              >
                <option>Flexible</option>
                <option>Immediately</option>
                <option>Within a month</option>
                <option>Within 3 months</option>
              </select>
            </label>

            <label className="wide">
              Tell us about your project *
              <textarea
                className="fi"
                name="brief"
                required
                placeholder="What are you building? What would success look like?"
                value={formData.brief}
                onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
              />
            </label>

            <div className="wide">
              <p className="brief-privacy">
                Your details will be used to respond to this enquiry.{' '}
                <Link to="/privacy-policy" style={{ textDecoration: 'underline' }}>Privacy policy</Link>.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '14px' }}>
                <button className="btn" type="submit">
                  Prepare my enquiry ↗
                </button>
                <button className="btn y" type="button" onClick={handleCopyBrief}>
                  Copy brief
                </button>
              </div>
              {formStatus && (
                <p className="mono" style={{ marginTop: '14px', color: '#2B2675' }} role="status">
                  {formStatus}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Roadmap 01-04 */}
      <section>
        <div className="wrap">
          <div className="head">
            <h2 className="d">What happens<br />next</h2>
          </div>
          <div className="rg">
            <div>
              <b>01</b>
              <h3>We read it</h3>
              <p>Properly, and by a senior designer, not an inbox robot.</p>
            </div>
            <div>
              <b>02</b>
              <h3>We reply</h3>
              <p>With sharp questions, or a quick call to talk it through.</p>
            </div>
            <div>
              <b>03</b>
              <h3>You get a number</h3>
              <p>A clear fixed scope and price. No mystery, no meter.</p>
            </div>
            <div>
              <b>04</b>
              <h3>We start</h3>
              <p>Your sprint begins, and your brand gets our full attention.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Links */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <svg className="draw" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40H300C330 40 330 10 360 10H520C550 10 550 70 580 70H760C790 70 790 40 820 40H1200" />
          </svg>
          <div style={{ marginTop: '36px' }}>
            <a className="lk" href="mailto:hello@drawingsboard.com">
              <b>hello@drawingsboard.com</b>
              <span className="mono">Email ↗</span>
            </a>
            <a className="lk" href="https://linkedin.com/company/thedrawingboard" target="_blank" rel="noreferrer">
              <b>LinkedIn</b>
              <span className="mono">Follow ↗</span>
            </a>
            <a className="lk" href="https://twitter.com/thedrawingboard" target="_blank" rel="noreferrer">
              <b>Twitter / X</b>
              <span className="mono">Follow ↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Details */}
      <section className="yel" style={{ background: '#FCFAEF' }}>
        <div className="wrap faq">
          <h2 className="d" style={{ fontSize: 'clamp(44px, 7vw, 110px)' }}>
            Before you<br />write
          </h2>
          <div>
            <details>
              <summary>What should I put in a brief?</summary>
              <p>What you’re making, who it’s for, what isn’t working and roughly when you need it. Rough is completely fine.</p>
            </details>
            <details>
              <summary>How soon can we start?</summary>
              <p>We run only a few sprints at a time, so tell us your timeline and we’ll give you an honest start date.</p>
            </details>
            <details>
              <summary>Do you work with clients outside India?</summary>
              <p>Yes. Our pricing is published in rupees and dollars, and projects run remotely.</p>
            </details>
            <details>
              <summary>What does it cost?</summary>
              <p>Fixed-scope sprints start from ₹3,50,000 for brand identity. Platform and SaaS work is quoted by scope.</p>
            </details>
            <details>
              <summary>Is it okay if I’m not sure what I need yet?</summary>
              <p>That’s what the 15-minute call is for. Bring the mess and we’ll sort it together.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fab">
        <button className="g" onClick={scrollToTop} data-l="Scroll to top" aria-label="Scroll to top">
          ↑
        </button>
        <Link className="l" to="/brand-readiness" data-l="Get a quote" aria-label="Get a quote">
          ↗
        </Link>
        <a
          className="i"
          href="https://wa.me/919428859768?text=Hello%20The%20Drawing%20Board%2C%20I%20am%20interested%20in%20discussing%20a%20project!"
          target="_blank"
          rel="noopener noreferrer"
          data-l="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          ↗
        </a>
      </div>

      {/* Editorial Global Footer */}
      <EditorialFooter />
    </div>
  );
}
