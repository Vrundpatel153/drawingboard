import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RegistrationMarks from '../components/RegistrationMarks';
import StickyMobileCTA from '../components/StickyMobileCTA';
import ArrowIcon from '../components/ArrowIcon';
import BookCallLink from '../components/BookCallLink';
import { usePageAnimations } from '../hooks/usePageAnimations';
import { CONTACT_EMAIL, MAILTO_URL } from '../utils/siteConfig';
import { trackMetaFormSubmission } from '../utils/metaEvents';
import './ContactEditorial.css';

const FAQ_LIST = [
  {
    q: 'Can I enquire before my brand launches?',
    a: 'Yes. Early-stage founders are welcome to discuss their plans and requirements. We help clarify positioning, brand architecture, and launch timelines.'
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We collaborate remotely with ambitious brands worldwide across USA, UK, Australia, and India, with seamless asynchronous communication and sprint milestones.'
  },
  {
    q: 'Can I combine services across brand, web, and packaging?',
    a: 'Absolutely. Many of our strongest engagements cover connected scopes — brand identity, e-commerce web build, and packaging dielines designed as one cohesive system.'
  },
  {
    q: 'What is your typical turnaround time for a project?',
    a: 'Brand identity sprints typically take 3 to 4 weeks. Full custom web design and code builds take 4 to 6 weeks. Packaging design dielines take 2 to 3 weeks.'
  },
  {
    q: 'How are project payments structured?',
    a: 'We work on a transparent 50/50 sprint structure: 50% deposit upon contract sign-off to reserve your sprint slot, and 50% upon final delivery prior to master vector asset handoff.'
  },
  {
    q: 'Who owns the final design IP and vector source files?',
    a: 'You do. Upon final invoice settlement, 100% of intellectual property rights, master vector files, typography licenses guidance, and code repositories belong entirely to your brand.'
  }
];

const SERVICES_LIST = [
  'Brand identity',
  'Packaging design',
  'Website design & development',
  'SaaS branding & UI/UX',
  'App design & development',
  'Spatial branding & commercial interiors',
  'Performance marketing',
  'Multiple services'
];

const BUDGET_RANGES = [
  'Under ₹1 lakh',
  '₹1–3 lakh',
  '₹3–5 lakh',
  '₹5–7 lakh',
  '₹7–10 lakh',
  '₹10 lakh+',
  'Monthly marketing engagement',
  'Need guidance'
];

const TIMELINE_LIST = [
  'Flexible',
  'Immediately',
  'Within a month',
  'Within 3 months'
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [showChannelModal, setShowChannelModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const pageRef = useRef(null);
  const leadTrackedRef = useRef(false);
  const navigate = useNavigate();

  const [formError, setFormError] = useState('');
  const formRef = useRef(null);

  // Controlled form state matching the editorial brief structure
  const [form, setForm] = useState({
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

  usePageAnimations(pageRef);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.brand.trim() || !form.email.trim() || !form.service || !form.budget || !form.brief.trim()) {
      if (formRef.current && !formRef.current.reportValidity()) {
        return;
      }
      setFormError('Please fill in all required fields marked with *');
      return;
    }
    setFormError('');
    setShowChannelModal(true);
  };

  // Structured brief builder for clipboard & emails
  const buildBriefText = (channel = 'whatsapp') => {
    if (channel === 'whatsapp') {
      return [
        `*PROJECT INQUIRY BRIEF — THE DRAWING BOARD*`,
        ``,
        `*Client Name:* ${form.name}`,
        `*Brand / Company:* ${form.brand}`,
        `*Work Email:* ${form.email}`,
        `*Phone / WhatsApp:* ${form.phone || 'N/A'}`,
        `*Website / Social:* ${form.website || 'N/A'}`,
        ``,
        `*Service Needed:* ${form.service}`,
        `*Estimated Investment:* ${form.budget}`,
        `*Start Timeline:* ${form.timeline}`,
        ``,
        `*Project Brief:*`,
        form.brief,
        ``,
        `---`,
        `Sent via drawingsboard.com/contact`
      ].join('\n');
    }

    return [
      `PROJECT INQUIRY BRIEF — THE DRAWING BOARD`,
      `========================================`,
      ``,
      `[CLIENT DETAILS]`,
      `Name: ${form.name}`,
      `Brand / Company: ${form.brand}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone || 'N/A'}`,
      `Website / Instagram: ${form.website || 'N/A'}`,
      ``,
      `[PROJECT SCOPE]`,
      `Service Needed: ${form.service}`,
      `Estimated Investment: ${form.budget}`,
      `Start Timeline: ${form.timeline}`,
      ``,
      `[BRIEF / OBJECTIVES]`,
      form.brief,
      ``,
      `----------------------------------------`,
      `Submitted via drawingsboard.com/contact`
    ].join('\n');
  };

  const dispatchFormSubmitLead = (channel) => {
    try {
      fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry: ${form.name} — ${form.brand}`,
          _template: 'table',
          _replyto: form.email,
          'Client Name': form.name,
          'Company / Brand': form.brand,
          'Client Email': form.email,
          'Phone / WhatsApp': form.phone || 'N/A',
          'Website / Instagram': form.website || 'N/A',
          'Service Needed': form.service,
          'Allocated Budget': form.budget,
          'Project Start Timeline': form.timeline,
          'Message / Brief': form.brief,
          'Preferred Channel': channel,
          'Source Page': '/contact'
        })
      }).catch((err) => console.warn('Background pipeline dispatch error:', err));
    } catch (e) {
      // non-blocking
    }
  };

  const handleSendWhatsApp = () => {
    const msg = buildBriefText('whatsapp');
    const waUrl = `https://wa.me/919428859768?text=${encodeURIComponent(msg)}`;

    dispatchFormSubmitLead('WhatsApp');

    if (!leadTrackedRef.current) {
      leadTrackedRef.current = true;
      trackMetaFormSubmission({
        name: form.name,
        phone: form.phone,
        email: form.email,
        channel: 'WhatsApp',
        services: form.service,
        budget: form.budget,
        timeline: form.timeline,
        company: form.brand,
        message: form.brief
      });
    }

    setShowChannelModal(false);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    navigate('/thank-you');
  };

  const handleSendMail = () => {
    const body = buildBriefText('mail');
    const subject = `Project Inquiry: ${form.name} — ${form.brand}`;
    const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    dispatchFormSubmitLead('Email');

    if (!leadTrackedRef.current) {
      leadTrackedRef.current = true;
      trackMetaFormSubmission({
        name: form.name,
        phone: form.phone,
        email: form.email,
        channel: 'Email',
        services: form.service,
        budget: form.budget,
        timeline: form.timeline,
        company: form.brand,
        message: form.brief
      });
    }

    setShowChannelModal(false);
    window.location.href = mailUrl;

    setTimeout(() => {
      navigate('/thank-you');
    }, 250);
  };

  const handleCopyBrief = async () => {
    if (!form.name.trim() || !form.brand.trim() || !form.email.trim() || !form.service || !form.budget || !form.brief.trim()) {
      if (formRef.current && !formRef.current.reportValidity()) {
        return;
      }
      setCopyStatus('Please fill in required fields first.');
      setTimeout(() => setCopyStatus(''), 4000);
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBriefText('mail'));
      setCopyStatus('✓ Brief copied to clipboard!');
      setTimeout(() => setCopyStatus(''), 4500);
    } catch (err) {
      setCopyStatus('Clipboard unavailable. Please click "Prepare my enquiry" instead.');
      setTimeout(() => setCopyStatus(''), 4500);
    }
  };

  return (
    <div className="editorial-contact-root" ref={pageRef}>
      <RegistrationMarks />
      <Navbar />

      {/* ── Channel Choice Modal ──────────────────── */}
      {showChannelModal && (
        <div className="editorial-modal-overlay" onClick={() => setShowChannelModal(false)}>
          <div className="editorial-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="editorial-modal-head">// TRANSMISSION READY · SELECT CHANNEL</div>
            <h3 className="editorial-modal-title">How would you like to continue?</h3>
            <p className="editorial-modal-desc">
              Your project brief has been formatted. Choose your preferred channel to transmit directly to our team:
            </p>

            <button type="button" className="editorial-modal-btn whatsapp" onClick={handleSendWhatsApp}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>Continue with WhatsApp</div>
                <div style={{ fontSize: '12px', opacity: 0.85, marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>
                  Direct studio chat · +91 94288 59768
                </div>
              </div>
              <span style={{ fontSize: '18px', fontWeight: 700 }}>→</span>
            </button>

            <button type="button" className="editorial-modal-btn email" onClick={handleSendMail}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>Continue with Email</div>
                <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>
                  Open pre-filled draft to {CONTACT_EMAIL}
                </div>
              </div>
              <span style={{ fontSize: '18px', fontWeight: 700 }}>→</span>
            </button>

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => setShowChannelModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--tdb-indigo)',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  textDecoration: 'underline',
                  opacity: 0.75
                }}
              >
                ← Back to review form details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 00 / Hero Section ──────────────────── */}
      <section className="editorial-section hero">
        <div className="wrap">
          <span className="editorial-eyebrow">INDEPENDENT STRATEGY &amp; DESIGN STUDIO // CONTACT</span>
          <h1 className="editorial-title" style={{ fontSize: 'clamp(44px, 7vw, 92px)', maxWidth: '920px' }}>
            Good things start with a conversation.
          </h1>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', margin: '14px 0 20px 0' }}>
            <span className="editorial-tag lime">Founder-led studio</span>
            <span className="editorial-tag lavender">Good thinking included</span>
          </div>
          <p className="editorial-sub" style={{ maxWidth: '640px' }}>
            Launching something new? Rethinking an existing brand? Tell us where you want to go. We’ll figure out whether we’re the right studio to help you get there.
          </p>
          <div className="editorial-btn-group" style={{ marginTop: '24px' }}>
            <a href="#brief" className="editorial-btn-primary">
              Tell us about your project ↗
            </a>
            <a href="#connect" className="editorial-btn-outline">
              Contact us directly ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── 01 / Get in touch ──────────────────── */}
      <section id="connect" className="editorial-section">
        <div className="wrap">
          <div className="editorial-grid-2col">
            <div>
              <span className="editorial-eyebrow">01 / Get in touch</span>
              <h2 className="editorial-title" style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}>
                Let’s talk.
              </h2>
              <p className="editorial-sub">
                Choose the way that works for you. For a detailed project, the brief below is the best place to begin.
              </p>
            </div>

            <div>
              <div className="editorial-contact-rows">
                <div className="editorial-contact-row">
                  <h3>WhatsApp Direct</h3>
                  <p>A quick question before you start? Connect with the studio directly.</p>
                  <a
                    href="https://wa.me/919428859768?text=Hi%20The%20Drawing%20Board%2C%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn-outline"
                    style={{ padding: '10px 20px', fontSize: '14px' }}
                  >
                    WhatsApp us (+91 94288 59768) ↗
                  </a>
                </div>

                <div className="editorial-contact-row">
                  <h3>Email the studio.</h3>
                  <p>Reach out directly with your RFP, deck, or collaborative proposal.</p>
                  <a href={MAILTO_URL} className="direct-link">
                    {CONTACT_EMAIL} ↗
                  </a>
                </div>

                <div className="editorial-contact-row">
                  <h3>15-minute discovery call.</h3>
                  <p>A short conversation to understand your objectives, scope, and fit.</p>
                  <BookCallLink className="editorial-btn-outline" style={{ padding: '10px 20px', fontSize: '14px' }}>
                    Request a call ↗
                  </BookCallLink>
                </div>
              </div>

              {/* Physical Locations */}
              <div className="editorial-locations-grid">
                <div className="editorial-loc-box">
                  <span className="editorial-loc-badge lime">INDIA STUDIO</span>
                  <h4>Kolkata Studio</h4>
                  <p>25, Netaji Subhas Rd, Fairley Place, B.B.D. Bagh, Kolkata, West Bengal 700001</p>
                </div>
                <div className="editorial-loc-box">
                  <span className="editorial-loc-badge">USA ATELIER</span>
                  <h4>New York Atelier</h4>
                  <p>Brooklyn, New York 123 Wythe Avenue, Suite 4B, Brooklyn, NY 11249</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 / Your project (Editorial Brief Form) ──────────────────── */}
      <section id="brief" className="editorial-section" style={{ background: 'rgba(255, 255, 255, 0.45)' }}>
        <div className="wrap">
          <div className="editorial-grid-2col">
            
            {/* Left Column: Heading & Editorial Subtext */}
            <div>
              <span className="editorial-eyebrow">02 / YOUR PROJECT</span>
              <h2 className="editorial-title" style={{ fontSize: 'clamp(36px, 5.5vw, 64px)' }}>
                Tell us what you’re building.
              </h2>
              <p className="editorial-sub">
                A few details help us make our first conversation useful. You don’t need to have everything figured out.
              </p>
              <p className="editorial-note" style={{ marginTop: '20px' }}>
                India-based. Open to working with ambitious brands worldwide.
              </p>
            </div>

            {/* Right Column: Clean Editorial Form Grid */}
            <form ref={formRef} className="editorial-formgrid" onSubmit={handleSubmit}>
              
              {/* Name */}
              <div className="editorial-field">
                <label htmlFor="field-name">Name *</label>
                <input
                  id="field-name"
                  name="name"
                  required
                  placeholder="Jane Doe"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              {/* Brand */}
              <div className="editorial-field">
                <label htmlFor="field-brand">Brand / company *</label>
                <input
                  id="field-brand"
                  name="brand"
                  required
                  placeholder="Acme Studio"
                  autoComplete="organization"
                  value={form.brand}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="editorial-field">
                <label htmlFor="field-email">Email *</label>
                <input
                  id="field-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              {/* Phone / WhatsApp */}
              <div className="editorial-field">
                <label htmlFor="field-phone">Phone / WhatsApp</label>
                <input
                  id="field-phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 ... / +1 ..."
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Website or Instagram */}
              <div className="editorial-field wide">
                <label htmlFor="field-website">Website or Instagram</label>
                <input
                  id="field-website"
                  name="website"
                  placeholder="Optional"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              {/* Service Selection */}
              <div className="editorial-field">
                <label htmlFor="field-service">What do you need? *</label>
                <select
                  id="field-service"
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select service</option>
                  {SERVICES_LIST.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Estimated Investment */}
              <div className="editorial-field">
                <label htmlFor="field-budget">Estimated investment *</label>
                <select
                  id="field-budget"
                  name="budget"
                  required
                  value={form.budget}
                  onChange={handleChange}
                >
                  <option value="">Select range</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Timeline */}
              <div className="editorial-field wide">
                <label htmlFor="field-timeline">When are you looking to start?</label>
                <select
                  id="field-timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                >
                  {TIMELINE_LIST.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brief Message */}
              <div className="editorial-field wide">
                <label htmlFor="field-brief">Tell us about your project *</label>
                <textarea
                  id="field-brief"
                  name="brief"
                  required
                  placeholder="What are you building? What would success look like?"
                  value={form.brief}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Submission Buttons */}
              <div className="wide">
                <p className="editorial-note" style={{ marginBottom: '14px' }}>
                  Your details will be used to respond to this enquiry. <Link to="/privacy-policy" style={{ color: 'var(--tdb-indigo)', textDecoration: 'underline' }}>Privacy policy</Link>.
                </p>

                <div className="editorial-btn-group">
                  <button type="submit" className="editorial-btn-primary">
                    Prepare my enquiry ↗
                  </button>
                  <button type="button" className="editorial-btn-outline" onClick={handleCopyBrief}>
                    Copy brief
                  </button>
                </div>

                {formError && (
                  <div
                    style={{
                      marginTop: '12px',
                      padding: '10px 14px',
                      borderRadius: '6px',
                      background: 'rgba(237, 145, 60, 0.18)',
                      border: '1.5px solid var(--tdb-orange)',
                      color: 'var(--tdb-indigo)',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                  >
                    ⚠️ {formError}
                  </div>
                )}

                {copyStatus && (
                  <div
                    style={{
                      marginTop: '12px',
                      padding: '10px 14px',
                      borderRadius: '6px',
                      background: 'rgba(209, 216, 78, 0.28)',
                      border: '1px solid var(--tdb-lime)',
                      color: 'var(--tdb-indigo)',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                  >
                    {copyStatus}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── 03 / What happens next ──────────────────── */}
      <section className="editorial-section">
        <div className="wrap">
          <div className="editorial-grid-2col">
            <div>
              <span className="editorial-eyebrow">03 / WHAT HAPPENS NEXT</span>
              <h2 className="editorial-title" style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}>
                No guesswork.
              </h2>
            </div>

            <div className="editorial-steps">
              <div className="editorial-step">
                <span className="editorial-step-num">01.</span>
                <div className="editorial-step-content">
                  <h3>We review your brief.</h3>
                  <p>We consider your objectives, requirements, and whether our studio’s expertise is the ideal fit.</p>
                </div>
              </div>

              <div className="editorial-step">
                <span className="editorial-step-num">02.</span>
                <div className="editorial-step-content">
                  <h3>We have a conversation.</h3>
                  <p>We discuss the project, clarify priorities, and establish the right creative and strategic direction.</p>
                </div>
              </div>

              <div className="editorial-step">
                <span className="editorial-step-num">03.</span>
                <div className="editorial-step-content">
                  <h3>We define the engagement.</h3>
                  <p>You receive a tailored scope, sprint timeline, and commercial proposal before making any commitments.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 / FAQ: Before we begin ──────────────────── */}
      <section className="editorial-section" style={{ background: 'rgba(255, 255, 255, 0.35)' }}>
        <div className="wrap">
          <div className="editorial-grid-2col">
            <div>
              <span className="editorial-eyebrow">COMMON QUESTIONS</span>
              <h2 className="editorial-title" style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}>
                Before we begin.
              </h2>
              <p className="editorial-sub">
                Everything you need to know about our engagement model, intellectual property, and sprint schedules.
              </p>
            </div>

            <div>
              {FAQ_LIST.map((faq, idx) => (
                <div key={idx} className={`editorial-faq-item ${openFaq === idx ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="editorial-faq-q"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={openFaq === idx}
                  >
                    <span>{faq.q}</span>
                    <span className="editorial-faq-plus">{openFaq === idx ? '×' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="editorial-faq-a">
                      <p style={{ margin: 0 }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final Call to Action ──────────────────── */}
      <section className="editorial-section compact" style={{ textAlign: 'center', background: 'var(--tdb-ivory)' }}>
        <div className="wrap">
          <h2 className="editorial-title" style={{ fontSize: 'clamp(32px, 5vw, 54px)', margin: '0 auto 12px' }}>
            Prefer to talk live on a video call?
          </h2>
          <p className="editorial-sub" style={{ margin: '0 auto 24px', maxWidth: '520px' }}>
            Pick a slot directly on our studio calendar for a quick 15-minute intro chat with a senior designer.
          </p>
          <BookCallLink className="editorial-btn-primary" style={{ margin: '0 auto' }}>
            Schedule Calendar Call ↗
          </BookCallLink>
        </div>
      </section>

      <StickyMobileCTA
        title="Contact Studio"
        subtitle="Direct Studio Enquiry"
        buttonText="WhatsApp Us"
        link="https://wa.me/919428859768?text=Hello%20The%20Drawing%20Board%2C%20I%20am%20interested%20in%20discussing%20a%20project!"
      />
      <Footer />
    </div>
  );
}
