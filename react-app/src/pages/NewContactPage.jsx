import React, { useState, useRef } from 'react';
import useSEO from '../hooks/useSEO';
import { WHATSAPP_NUMBER } from '../utils/siteConfig';
import { trackMetaFormSubmission } from '../utils/metaEvents';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { ContactUploadIcon, ContactEmailIcon, ContactPhoneIcon } from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewContactPage.css';

const BUILD_AREAS = [
  'Brand strategy & Identity',
  'Packaging design & development',
  'SaaS UI/UX & digital products',
  'Web design & development',
  'Hospitality branding & experiences',
  'Venture Partnership',
];

const STAGES = [
  'Just an idea — pre-launch',
  'Launching in the next 3 months',
  'Existing brand looking to rebrand / scale',
  'Established business needing new digital product',
  'Still exploring',
];

const BUDGET_RANGES = [
  'Under ₹1,15,000 (Under $1,200)',
  '₹1,15,000 – ₹3,50,000 ($1,200 – $3,650)',
  '₹3,50,000 – ₹4,75,000 ($3,650 – $4,960)',
  '₹4,75,000 – ₹7,00,000 ($4,960 – $7,325)',
  '₹7,00,000 – ₹10,00,000 ($7,325 – $10,500)',
  '₹10,00,000+ ($10,500+) / Connected Sprint',
  'Monthly marketing engagement',
  'I need guidance on scope',
];

const TIMELINES = [
  'Immediately / As soon as possible',
  'Within a month',
  'In 1–3 months',
  'More than 3 months from now',
  'Exploring for now',
  'Flexible',
];

const CONNECT_METHODS = [
  'Email',
  'Video call',
  'Phone call',
  'WhatsApp',
];

const AFTER_REACH_STEPS = [
  {
    num: '01',
    variant: 'is-green',
    title: 'We review',
    desc: 'We read through your enquiry, goals and the details you’ve shared.',
  },
  {
    num: '02',
    variant: 'is-lavender',
    title: 'We connect',
    desc: 'We arrange a short discovery call to understand the project in more depth.',
  },
  {
    num: '03',
    variant: 'is-indigo',
    title: 'We plan',
    desc: 'We recommend a suitable scope, deliverables, timeline and investment.',
  },
];

const FAQS = [
  {
    q: 'Do i need a complete brief before contacting you?',
    a: 'Not at all. Share whatever clarity you have right now—even a rough idea or stage—and we will help shape the brief and scope during our first conversation.',
  },
  {
    q: 'Can i enquire about more than one service?',
    a: 'Yes. Select all relevant services in the form above—many clients engage us for connected sprints combining Brand Identity, Packaging, and Website development.',
  },
  {
    q: 'What happens after i submit the form?',
    a: 'Our directors review every brief within 24 hours, send an email confirmation directly to you, and suggest times for a focused 15-minute discovery call.',
  },
  {
    q: 'Can we start with one service and add more later?',
    a: 'Yes. You can begin with Brand Identity or a Brand Sprint and expand into packaging, website, or product UI/UX as your roadmap progresses.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. We collaborate seamlessly across India, the USA, UK, Australia, UAE, and Canada with clear milestone reviews and async-friendly processes.',
  },
];

export default function NewContactPage() {
  useSEO({
    title: 'Contact · The Drawing Board — Good Ideas Start with a Conversation',
    description: 'Tell us what you are building. Start a brand, packaging, web, SaaS, or hospitality design conversation with The Drawing Board Studio.',
    canonical: 'https://drawingsboard.com/newcontact',
  });

  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    website: '',
    areas: ['Brand strategy & Identity', 'Web design & development'],
    stage: '',
    budget: '',
    timeline: '',
    preferredConnect: '',
    brief: '',
    referenceLink: '',
    fileName: '',
    notes: '',
    agreed: false,
    _honey: '',
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const toggleArea = (area) => {
    setFormData((prev) => {
      const exists = prev.areas.includes(area);
      return {
        ...prev,
        areas: exists ? prev.areas.filter((a) => a !== area) : [...prev.areas, area],
      };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFormData((prev) => ({ ...prev, fileName: file ? file.name : '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const missingTarget =
      (!formData.name.trim() && 'ncon-name') ||
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) && 'ncon-email') ||
      (!formData.company.trim() && 'ncon-company') ||
      (!formData.role.trim() && 'ncon-role') ||
      (!formData.stage && 'ncon-stage') ||
      (!formData.budget && 'ncon-budget') ||
      (!formData.timeline && 'ncon-timeline') ||
      (!formData.brief.trim() && 'ncon-brief') ||
      null;

    if (missingTarget || !formData.agreed) {
      if (missingTarget) {
        const el = document.getElementById(missingTarget);
        el?.focus();
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      setStatus({ type: 'error', msg: 'Please complete all required fields (*) and accept the contact agreement.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'pending', msg: 'Sending your enquiry...' });

    const servicesJoined = formData.areas.join(', ') || 'General Consultation';
    const compiledMessage = [
      formData.brief.trim(),
      formData.role ? `Role: ${formData.role.trim()}` : '',
      formData.stage ? `Stage: ${formData.stage}` : '',
      formData.preferredConnect ? `Preferred Connect: ${formData.preferredConnect.trim()}` : '',
      formData.website ? `Website / Social: ${formData.website.trim()}` : '',
      formData.referenceLink ? `Reference Link: ${formData.referenceLink.trim()}` : '',
      formData.fileName ? `Attached Reference Filename: ${formData.fileName}` : '',
      formData.notes ? `Additional Notes: ${formData.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New Project Enquiry: ${formData.company.trim()} — ${formData.name.trim()}`,
          _replyto: formData.email.trim(),
          _honey: formData._honey,
          'Client Name': formData.name.trim(),
          'Email Address': formData.email.trim(),
          'Brand Name or Website': formData.company.trim(),
          'Your Role': formData.role.trim(),
          'Current Stage': formData.stage,
          'Services Requested': servicesJoined,
          'Approximate Budget': formData.budget,
          'Target Timeline': formData.timeline,
          'Preferred Way to Connect': formData.preferredConnect || 'Not specified',
          'Website / Social Link': formData.website.trim() || 'Not provided',
          'Reference / Inspiration Link': formData.referenceLink.trim() || 'Not provided',
          'Attached File Reference': formData.fileName || 'None',
          'Project Overview': compiledMessage,
          'Source Page': '/newcontact',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        trackMetaFormSubmission({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          services: servicesJoined,
          budget: formData.budget,
          timeline: formData.timeline,
          source: '/newcontact',
        });
        setStatus({
          type: 'success',
          msg: `✓ Enquiry sent! We have emailed our studio and CC’d ${formData.email.trim()}.`,
        });
      } else {
        setStatus({
          type: 'error',
          msg: data.error || 'Could not dispatch enquiry right now. Please try again shortly or email hello@drawingsboard.com.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        msg: 'Network interruption. Please try again or reach us directly via email below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappBriefUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello The Drawing Board! I would like to book a 15-minute discovery call to discuss my project.'
  )}`;

  return (
    <div className="fv2-scope newcontact-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="fv2-container ncon-hero">
          <div className="ncon-eyebrow fv2-mono">CONTACT</div>
          <h1 className="ncon-h1">
            Good Ideas
            <br />
            Start with a
            <br />
            <span className="ncon-hl">Conver</span>sation
          </h1>

          <p className="ncon-hero-p">
            Tell us what you’re building. We’ll help you figure out what comes next.
          </p>
          <p className="ncon-hero-p">
            A new brand, a better digital experience or a big idea taking shape - there’s a good place to start.
          </p>

          <div className="ncon-hero-steps">
            <div className="ncon-hero-step">
              <span className="ncon-step-num">01</span>
              <span className="ncon-step-label">Tell us the Idea</span>
            </div>
            <div className="ncon-hero-step">
              <span className="ncon-step-num">02</span>
              <span className="ncon-step-label">Find the Direction</span>
            </div>
            <div className="ncon-hero-step">
              <span className="ncon-step-num">03</span>
              <span className="ncon-step-label">Make it Matter</span>
            </div>
          </div>
        </section>

        {/* ── PROJECT ENQUIRY FORM ── */}
        <section className="fv2-container ncon-form-section">
          <div className="ncon-eyebrow fv2-mono">PROJECT ENQUIRY</div>
          <h2 className="ncon-h2">
            Let’s get to know
            <br />
            the idea.
          </h2>
          <p className="ncon-lead">
            Share a few details so we can understand what you need and prepare for a meaningful first conversation.
          </p>

          <hr className="ncon-rule" />

          <form onSubmit={handleSubmit} className="ncon-form" noValidate>
            <input
              type="text"
              name="_honey"
              value={formData._honey}
              onChange={(e) => setFormData({ ...formData, _honey: e.target.value })}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="ncon-eyebrow fv2-mono">YOUR DETAILS</div>
            <h3 className="ncon-h2">
              First ,
              <br />
              the introductions.
            </h3>
            <p className="ncon-form-sub">Tell us who we’re speaking with.</p>

            <div className="ncon-details-grid">
              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-name">
                  Your Name <span className="ncon-req">*</span>
                </label>
                <input
                  id="ncon-name"
                  type="text"
                  className="ncon-input"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-email">
                  Work email <span className="ncon-req">*</span>
                </label>
                <input
                  id="ncon-email"
                  type="email"
                  className="ncon-input"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-company">
                  Company / Brand <span className="ncon-req">*</span>
                </label>
                <input
                  id="ncon-company"
                  type="text"
                  className="ncon-input"
                  placeholder="Your brand name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-role">
                  Your Role <span className="ncon-req">*</span>
                </label>
                <input
                  id="ncon-role"
                  type="text"
                  className="ncon-input"
                  placeholder="Founder / Head of Brand"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  required
                />
              </div>

              <div className="ncon-field is-full">
                <label className="ncon-label" htmlFor="ncon-website">
                  Website or social link
                </label>
                <input
                  id="ncon-website"
                  type="url"
                  className="ncon-input"
                  placeholder="https://"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
            </div>

            <div className="ncon-project-block">
              <div className="ncon-eyebrow fv2-mono">PROJECT DETAILS</div>
              <h3 className="ncon-h2">
                What are you looking
                <br />
                to build?
              </h3>
              <p className="ncon-form-sub">Select all the areas you’d like us to help with.</p>

              <div className="ncon-area-grid">
                {BUILD_AREAS.map((area) => {
                  const checked = formData.areas.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      className={`ncon-area-card ${checked ? 'is-checked' : ''}`}
                      aria-pressed={checked}
                      onClick={() => toggleArea(area)}
                    >
                      <span className="ncon-area-box" aria-hidden="true">
                        {checked ? '✓' : ''}
                      </span>
                      <span className="ncon-area-label">{area}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ncon-selects-grid">
                <div className="ncon-field">
                  <label className="ncon-label" htmlFor="ncon-stage">
                    Where are you right now? <span className="ncon-req">*</span>
                  </label>
                  <select
                    id="ncon-stage"
                    className={`ncon-input ncon-select ${!formData.stage ? 'is-placeholder' : ''}`}
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                    required
                  >
                    <option value="">Choose a stage</option>
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ncon-field">
                  <label className="ncon-label" htmlFor="ncon-budget">
                    Estimated Investment <span className="ncon-req">*</span>
                  </label>
                  <select
                    id="ncon-budget"
                    className={`ncon-input ncon-select ${!formData.budget ? 'is-placeholder' : ''}`}
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    required
                  >
                    <option value="">Choose an investment range</option>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ncon-field">
                  <label className="ncon-label" htmlFor="ncon-timeline">
                    When would you like to start? <span className="ncon-req">*</span>
                  </label>
                  <select
                    id="ncon-timeline"
                    className={`ncon-input ncon-select ${!formData.timeline ? 'is-placeholder' : ''}`}
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    required
                  >
                    <option value="">Choose a timeframe</option>
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ncon-field">
                  <label className="ncon-label" htmlFor="ncon-connect">
                    Preferred way to connect
                  </label>
                  <select
                    id="ncon-connect"
                    className={`ncon-input ncon-select ${!formData.preferredConnect ? 'is-placeholder' : ''}`}
                    value={formData.preferredConnect}
                    onChange={(e) => setFormData({ ...formData, preferredConnect: e.target.value })}
                  >
                    <option value="">Email / Video call / Phone call</option>
                    {CONNECT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-brief">
                  Tell us a little about your project <span className="ncon-req">*</span>
                </label>
                <textarea
                  id="ncon-brief"
                  className="ncon-input ncon-textarea"
                  placeholder="What are you building, what do you want to achieve, and what would success look like?"
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  required
                />
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-ref">
                  Reference / Inspiration link
                </label>
                <input
                  id="ncon-ref"
                  type="url"
                  className="ncon-input"
                  placeholder="Paste a link for references or a moodboard"
                  value={formData.referenceLink}
                  onChange={(e) => setFormData({ ...formData, referenceLink: e.target.value })}
                />
              </div>

              <div className="ncon-field">
                <div className="ncon-label">Upload a brief or Reference file</div>
                <div className="ncon-upload-row">
                  <button
                    type="button"
                    className="ncon-upload-icon-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ContactUploadIcon className="ncon-upload-img" />
                    <span>Upload</span>
                  </button>
                  <button
                    type="button"
                    className="ncon-upload-box"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {formData.fileName || 'Add a PDF, image or document (optional)'}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,image/*,.doc,.docx"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              <div className="ncon-field">
                <label className="ncon-label" htmlFor="ncon-notes">
                  Anything else we should know?
                </label>
                <input
                  id="ncon-notes"
                  type="text"
                  className="ncon-input"
                  placeholder="Additional context, questions or notes..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <label className="ncon-agree-row">
                <input
                  type="checkbox"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                />
                <span>
                  I agree to be contacted about this enquiry. <span className="ncon-req">*</span>
                </span>
              </label>

              <button
                type="submit"
                className="fv2-btn-primary ncon-submit-btn"
                disabled={submitting}
              >
                <span>{submitting ? 'Sending...' : 'Send your Enquiry'}</span>
                <span aria-hidden="true">↗</span>
              </button>

              {status.msg && (
                <div className={`ncon-status is-${status.type}`} role="status">
                  {status.msg}
                </div>
              )}
            </div>
          </form>
        </section>

        {/* ── AFTER YOU REACH OUT ── */}
        <section className="fv2-container ncon-section">
          <div className="ncon-eyebrow fv2-mono">AFTER YOU REACH OUT</div>
          <h2 className="ncon-h2">
            From first hello to
            <br />
            a clear plan.
          </h2>
          <p className="ncon-lead">
            No complicated process. Just a thoughtful first conversation and a practical way forward.
          </p>

          <div className="ncon-reach-grid">
            {AFTER_REACH_STEPS.map((st) => (
              <div key={st.num} className="ncon-reach-item">
                <div className="ncon-reach-num">{st.num}</div>
                <article className={`ncon-reach-card ${st.variant}`}>
                  <h3 className="ncon-reach-title">{st.title}</h3>
                  <p className="ncon-reach-desc">{st.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* ── PREFER A DIRECT HELLO ── */}
        <section className="fv2-container ncon-section">
          <div className="ncon-eyebrow fv2-mono">PREFER A DIRECT HELLO?</div>
          <h2 className="ncon-h2">
            There’s more than
            <br />
            one way to start.
          </h2>
          <p className="ncon-lead">
            Not ready to fill out the form? Reach out in the way that feels easiest.
          </p>

          <div className="ncon-direct-grid">
            <article className="ncon-direct-card">
              <ContactEmailIcon className="ncon-direct-icon" />
              <div className="ncon-direct-body">
                <h3 className="ncon-direct-title">Email the studio</h3>
                <p className="ncon-direct-desc">For project briefs, questions and general enquiries.</p>
                <a href="mailto:hello@drawingsboard.com" className="ncon-direct-link">
                  <span className="ncon-link-ul">hello@drawingsboard.com</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="ncon-direct-card">
              <ContactPhoneIcon className="ncon-direct-icon" />
              <div className="ncon-direct-body">
                <h3 className="ncon-direct-title">Book a discovery call</h3>
                <p className="ncon-direct-desc">
                  A short introduction to discuss your idea and see if we’re a good fit.
                </p>
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ncon-direct-link"
                >
                  <span className="ncon-link-ul">Request a call</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="fv2-container ncon-section">
          <div className="ncon-eyebrow fv2-mono">GOOD TO KNOW</div>
          <h2 className="ncon-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="ncon-lead">Quick answers to make the first step feel straightforward.</p>

          <div className="ncon-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ncon-faq-item">
                  <button
                    type="button"
                    className="ncon-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="ncon-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="ncon-faq-a">{item.a}</div>}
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
