import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { LaptopCursorIcon } from '../components/FigmaV2Illustrations';
import { WHATSAPP_NUMBER } from '../utils/siteConfig';
import { trackMetaFormSubmission } from '../utils/metaEvents';
import useSEO from '../hooks/useSEO';
import '../styles/figmaV2Shared.css';
import './NewQuotePage.css';

const SERVICE_OPTIONS = [
  {
    value: 'brand-identity',
    title: 'Brand Strategy & Identity',
    priceINR: 'From ₹3,50,000',
    priceUSD: 'From $3,650',
    selectedVariant: 'green',
  },
  {
    value: 'packaging',
    title: 'Packaging Design',
    priceINR: 'From ₹3,75,000',
    priceUSD: 'From $3,925',
    selectedVariant: 'green',
  },
  {
    value: 'website-shopify',
    title: 'Website / Shopify',
    priceINR: 'From ₹1,15,000',
    priceUSD: 'From $1,200',
    selectedVariant: 'green',
  },
  {
    value: 'saas',
    title: 'SaaS Branding, UI/UX & app',
    priceINR: 'From ₹4,75,000',
    priceUSD: 'From $4,960',
    note: 'scope-dependent',
    selectedVariant: 'lavender',
  },
];

const COUNTRY_CODES = [
  '+91', '+1', '+44', '+971', '+65', '+61', '+49', '+33', '+34', '+81',
];

const CATEGORIES = [
  { value: 'food-snacks', label: 'Food & snacks' },
  { value: 'beverages', label: 'Beverages, tea & coffee' },
  { value: 'spices-pantry', label: 'Spices, condiments & pantry essentials' },
  { value: 'hospitality', label: 'Restaurants, cafés & hospitality' },
  { value: 'skincare-beauty', label: 'Skincare, beauty & personal care' },
  { value: 'health-wellness', label: 'Health & wellness' },
  { value: 'fashion-accessories', label: 'Fashion, jewellery & accessories' },
  { value: 'home-lifestyle', label: 'Home & lifestyle' },
  { value: 'tech-saas', label: 'Technology / SaaS' },
  { value: 'something-else', label: 'Something else' },
  { value: 'still-exploring', label: 'Still exploring' },
];

const TIMELINES = [
  { value: 'asap', label: 'As soon as possible' },
  { value: 'within-1-month', label: 'Within a month' },
  { value: '1-3-months', label: 'In 1–3 months' },
  { value: 'over-3-months', label: 'More than 3 months from now' },
  { value: 'exploring', label: 'Exploring for now' },
];

const BUDGETS = {
  website: [
    { value: 'below-1.15l', INR: 'Below ₹1,15,000', USD: 'Below $1,200' },
    { value: '1.15l-2l', INR: '₹1,15,000 to under ₹2,00,000', USD: '$1,200 to under $2,100' },
    { value: '2l-3.75l', INR: '₹2,00,000 to under ₹3,75,000', USD: '$2,100 to under $3,925' },
    { value: '3.75l-plus', INR: '₹3,75,000+', USD: '$3,925+' },
  ],
  packaging: [
    { value: 'below-3.75l', INR: 'Below ₹3,75,000', USD: 'Below $3,925' },
    { value: '3.75l-5l', INR: '₹3,75,000 to under ₹5,00,000', USD: '$3,925 to under $5,250' },
    { value: '5l-7.5l', INR: '₹5,00,000 to under ₹7,50,000', USD: '$5,250 to under $7,850' },
    { value: '7.5l-plus', INR: '₹7,50,000+', USD: '$7,850+' },
  ],
  'brand-identity': [
    { value: 'below-3l', INR: 'Below ₹3,00,000', USD: 'Below $3,150' },
    { value: '3.5l-4l', INR: '₹3,50,000 to under ₹4,00,000', USD: '$3,650 to under $4,200' },
    { value: '4.5l-5.75l', INR: '₹4,50,000 to under ₹5,75,000', USD: '$4,700 to under $6,000' },
    { value: '5.75l-6l', INR: '₹5,75,000 to under ₹6,00,000', USD: '$6,000 to under $6,250' },
    { value: '6l-plus', INR: '₹6,00,000+', USD: '$6,250+' },
  ],
  saas: [
    { value: 'below-4.75l', INR: 'Below ₹4,75,000', USD: 'Below $4,960' },
    { value: '4.75l-7l', INR: '₹4,75,000 to under ₹7,00,000', USD: '$4,960 to under $7,325' },
    { value: '7l-10l', INR: '₹7,00,000 to under ₹10,00,000', USD: '$7,325 to under $10,500' },
    { value: '10l-plus', INR: '₹10,00,000+', USD: '$10,500+' },
  ],
  multiple: [
    { value: 'below-3.5l', INR: 'Below ₹3,50,000', USD: 'Below $3,650' },
    { value: '3.5l-4.75l', INR: '₹3,50,000 to under ₹4,75,000', USD: '$3,650 to under $4,960' },
    { value: '4.75l-7l', INR: '₹4,75,000 to under ₹7,00,000', USD: '$4,960 to under $7,325' },
    { value: '7l-10l', INR: '₹7,00,000 to under ₹10,00,000', USD: '$7,325 to under $10,500' },
    { value: '10l-plus', INR: '₹10,00,000+', USD: '$10,500+' },
  ],
};

function getBudgetKey(services) {
  if (!services.length) return null;
  if (services.length > 1 || services[0] === 'guidance') return 'multiple';
  if (services[0] === 'website-shopify') return 'website';
  return services[0];
}

export default function NewQuotePage() {
  useSEO({
    title: 'Get a Quote & Brand Readiness | The Drawing Board',
    description: 'Request a tailored project proposal for brand identity, packaging, SaaS UI/UX, or website & app development.',
    canonical: 'https://drawingsboard.com/newquote'
  });
  const location = useLocation();
  const [currency, setCurrency] = useState('INR');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [waCode, setWaCode] = useState('+91');
  const [waNumber, setWaNumber] = useState('');
  const [phoneCode, setPhoneCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [brandOrWebsite, setBrandOrWebsite] = useState('');
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const svcParam = params.get('service');
    if (svcParam) {
      const valid = [...SERVICE_OPTIONS.map((s) => s.value), 'guidance'];
      if (valid.includes(svcParam)) {
        setServices([svcParam]);
      }
    }
  }, [location.search]);

  const budgetKey = getBudgetKey(services);
  const budgetOptions = budgetKey
    ? [
        ...(BUDGETS[budgetKey] || []).map((b) => ({ value: b.value, label: b[currency] })),
        { value: 'guidance', label: 'I need guidance' },
      ]
    : [];

  const toggleService = (val) => {
    setServices((prev) => {
      const next = prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val];
      if (!next.length) setBudgetRange('');
      return next;
    });
    setErrors((e) => ({ ...e, services: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your name.';
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = 'Please enter a valid email address.';
    if (!waNumber.trim()) nextErrors.waNumber = 'Please enter your WhatsApp number.';
    if (!services.length) nextErrors.services = 'Please select at least one area.';
    if (!category) nextErrors.category = 'Please choose your category.';
    if (!budgetRange) nextErrors.budgetRange = 'Please select an approximate budget.';
    if (!projectDescription.trim()) nextErrors.projectDescription = 'Please share a brief note about your project.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const serviceLabels = services.map(
      (s) => SERVICE_OPTIONS.find((opt) => opt.value === s)?.title || 'Something else / I need guidance'
    );
    const catLabel = CATEGORIES.find((c) => c.value === category)?.label || category;
    const budgetLabel = budgetOptions.find((b) => b.value === budgetRange)?.label || budgetRange;
    const timelineLabel = TIMELINES.find((t) => t.value === timeline)?.label || 'Not specified';

    try {
      const res = await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New Project Quote Enquiry: ${brandOrWebsite || 'Brand'} — ${fullName}`,
          _template: 'table',
          _replyto: email.trim(),
          'Client Name': fullName.trim(),
          'Email Address': email.trim(),
          'WhatsApp Number': `${waCode} ${waNumber.trim()}`,
          'Phone Number': phoneNumber.trim() ? `${phoneCode} ${phoneNumber.trim()}` : 'Not provided',
          'Brand Name or Website': brandOrWebsite.trim() || 'Not provided',
          'Services Requested': serviceLabels.join(', '),
          'Business Category': catLabel,
          'Approximate Budget': budgetLabel,
          'Target Timeline': timelineLabel,
          'Project Overview': projectDescription.trim(),
          'Source Page': '/newquote',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        trackMetaFormSubmission({
          name: fullName.trim(),
          email: email.trim(),
          phone: `${waCode} ${waNumber.trim()}`,
          company: brandOrWebsite.trim(),
          services: serviceLabels.join(', '),
          budget: budgetLabel,
          timeline: timelineLabel,
          source: '/newquote',
        });
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrors({ submit: data.error || 'Could not send enquiry right now. Please try again shortly.' });
      }
    } catch {
      setErrors({ submit: 'Network error while sending. Please try again or reach us via WhatsApp.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setFullName('');
    setEmail('');
    setWaNumber('');
    setPhoneNumber('');
    setBrandOrWebsite('');
    setServices([]);
    setCategory('');
    setBudgetRange('');
    setTimeline('');
    setProjectDescription('');
  };

  const buildWhatsAppHref = () => {
    const serviceLabels = services.map(
      (s) => SERVICE_OPTIONS.find((opt) => opt.value === s)?.title || 'Guidance'
    );
    const msg = [
      `Hi The Drawing Board,`,
      `I just submitted a project brief on /newquote:`,
      `Name: ${fullName}`,
      `Brand: ${brandOrWebsite || 'TBD'}`,
      `Services: ${serviceLabels.join(', ')}`,
      `Project: ${projectDescription}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fv2-scope">
      <V2Navbar />
      <main className="newquote-page">
        <div className="fv2-container">
          <div className="newquote-layout">
            {/* Left Intro Column */}
            <div className="newquote-header">
              <div className="fv2-mono newquote-eyebrow">START A PROJECT</div>
              <div className="newquote-hero-row">
                <h1 className="newquote-h1">Tell us what you’re building.</h1>
                <LaptopCursorIcon className="newquote-laptop-icon" />
              </div>
              <p className="newquote-lead">
                Launching something new or taking your business further? Share a few details so we can understand your project.
              </p>

              <div className="newquote-divider" />

              <div className="newquote-desktop-highlights">
                <div className="newquote-highlight-item is-green">
                  <strong>Fixed-scope clarity</strong>
                  <span>Every proposal spells out exact deliverables, timelines, and transparent investment before we begin.</span>
                </div>
                <div className="newquote-highlight-item">
                  <strong>24-hour studio response</strong>
                  <span>Our design directors personally review every project brief and reply within one business day.</span>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <section className="newquote-form-panel" aria-label="Project Quote Form">
              {submitted ? (
                <div className="newquote-success-card">
                  <div className="fv2-mono newquote-eyebrow">BRIEF RECEIVED</div>
                  <h2>Thank you for sharing your project.</h2>
                  <p>
                    We’ve received your enquiry and will get in touch using the details you provided. Our design directors review briefs within 24 hours.
                  </p>
                  <div className="newquote-success-actions">
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fv2-btn-primary"
                      style={{ height: 48 }}
                    >
                      Chat on WhatsApp with this Brief →
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="fv2-btn-outline"
                      style={{ height: 46 }}
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="newquote-form" onSubmit={handleSubmit} noValidate>
                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-name">
                      Your Name <span className="newquote-req">*</span>
                    </label>
                    <input
                      id="nq-name"
                      type="text"
                      className="newquote-input"
                      placeholder="e.g. Shanaya Mehra"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrors((er) => ({ ...er, fullName: undefined }));
                      }}
                    />
                    {errors.fullName && <span className="newquote-error">{errors.fullName}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-email">
                      Email Address <span className="newquote-req">*</span>
                    </label>
                    <input
                      id="nq-email"
                      type="email"
                      className="newquote-input"
                      placeholder="e.g. shanaya@thedrawingboard.in"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((er) => ({ ...er, email: undefined }));
                      }}
                    />
                    {errors.email && <span className="newquote-error">{errors.email}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-wa">
                      Whatsapp Number <span className="newquote-req">*</span>
                    </label>
                    <div className="newquote-phone-row">
                      <select
                        aria-label="WhatsApp country code"
                        className="newquote-select"
                        value={waCode}
                        onChange={(e) => setWaCode(e.target.value)}
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c} value={c}>{c.replace('+', '+ ')}</option>
                        ))}
                      </select>
                      <input
                        id="nq-wa"
                        type="tel"
                        className="newquote-input"
                        placeholder="98765 43210"
                        value={waNumber}
                        onChange={(e) => {
                          setWaNumber(e.target.value);
                          setErrors((er) => ({ ...er, waNumber: undefined }));
                        }}
                      />
                    </div>
                    {errors.waNumber && <span className="newquote-error">{errors.waNumber}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-phone">
                      Phone Number <span className="newquote-opt">( optional )</span>
                    </label>
                    <div className="newquote-phone-row">
                      <select
                        aria-label="Phone country code"
                        className="newquote-select"
                        value={phoneCode}
                        onChange={(e) => setPhoneCode(e.target.value)}
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c} value={c}>{c.replace('+', '+ ')}</option>
                        ))}
                      </select>
                      <input
                        id="nq-phone"
                        type="tel"
                        className="newquote-input"
                        placeholder="98765 43210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-brand">
                      Brand Name or website <span className="newquote-opt">( optional )</span>
                    </label>
                    <input
                      id="nq-brand"
                      type="text"
                      className="newquote-input"
                      placeholder="e.g. Acme Studo or acme.com"
                      value={brandOrWebsite}
                      onChange={(e) => setBrandOrWebsite(e.target.value)}
                    />
                  </div>

                  <div className="newquote-field">
                    <div className="newquote-label">
                      What do you need help with? <span className="newquote-req">*</span>
                    </div>
                    <div className="newquote-sublabel">Select all that apply.</div>

                    <div className="newquote-services-grid">
                      {SERVICE_OPTIONS.map((svc) => {
                        const checked = services.includes(svc.value);
                        const selectedCls = checked
                          ? svc.selectedVariant === 'lavender'
                            ? 'is-selected-lavender'
                            : 'is-selected-green'
                          : '';
                        return (
                          <button
                            key={svc.value}
                            type="button"
                            className={`newquote-service-card ${selectedCls}`}
                            onClick={() => toggleService(svc.value)}
                            aria-pressed={checked}
                          >
                            <span className="newquote-checkbox-box">
                              {checked && (
                                <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
                                  <path d="M1 4.5L4 7.5L10 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </span>
                            <div>
                              <div className="newquote-service-title">{svc.title}</div>
                              <div className="newquote-service-price">
                                <span>{currency === 'USD' ? svc.priceUSD : svc.priceINR}</span>
                                {svc.note && <span className="newquote-service-note">{svc.note}</span>}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      className={`newquote-guidance-card ${services.includes('guidance') ? 'is-selected' : ''}`}
                      onClick={() => toggleService('guidance')}
                      aria-pressed={services.includes('guidance')}
                    >
                      <span className="newquote-checkbox-box">
                        {services.includes('guidance') && (
                          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
                            <path d="M1 4.5L4 7.5L10 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span>Something else / I need guidance</span>
                    </button>
                    {errors.services && <span className="newquote-error">{errors.services}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-category">
                      Which category is your business or idea in? <span className="newquote-req">*</span>
                    </label>
                    <select
                      id="nq-category"
                      className={`newquote-select ${!category ? 'is-placeholder' : ''}`}
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setErrors((er) => ({ ...er, category: undefined }));
                      }}
                    >
                      <option value="">Choose your category</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    {errors.category && <span className="newquote-error">{errors.category}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-budget">
                      What’s your approximate project budget? <span className="newquote-req">*</span>
                    </label>
                    <div className="newquote-budget-box">
                      <select
                        id="nq-budget"
                        className={`newquote-select newquote-budget-select ${!budgetRange ? 'is-placeholder' : ''}`}
                        value={budgetRange}
                        onChange={(e) => {
                          setBudgetRange(e.target.value);
                          setErrors((er) => ({ ...er, budgetRange: undefined }));
                        }}
                      >
                        <option value="">
                          {budgetKey ? 'Choose budget range' : 'Choose a service first'}
                        </option>
                        {budgetOptions.map((b) => (
                          <option key={b.value} value={b.value}>{b.label}</option>
                        ))}
                      </select>

                      <div className="newquote-curr-pill" role="group" aria-label="Budget currency">
                        <button
                          type="button"
                          className={`newquote-curr-opt ${currency === 'USD' ? 'is-active' : ''}`}
                          onClick={() => setCurrency('USD')}
                          aria-pressed={currency === 'USD'}
                        >
                          $ USD
                        </button>
                        <button
                          type="button"
                          className={`newquote-curr-opt ${currency === 'INR' ? 'is-active' : ''}`}
                          onClick={() => setCurrency('INR')}
                          aria-pressed={currency === 'INR'}
                        >
                          ₹ INR
                        </button>
                      </div>
                    </div>
                    {errors.budgetRange && <span className="newquote-error">{errors.budgetRange}</span>}
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-timeline">
                      When would you like to start? <span className="newquote-opt">( optional )</span>
                    </label>
                    <select
                      id="nq-timeline"
                      className={`newquote-select ${!timeline ? 'is-placeholder' : ''}`}
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                    >
                      <option value="">Choose a timeframe</option>
                      {TIMELINES.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="newquote-field">
                    <label className="newquote-label" htmlFor="nq-desc">
                      Tell us a little about your project <span className="newquote-req">*</span>
                    </label>
                    <div className="newquote-sublabel">
                      What are you building and where would you like our help?
                      <br />A sentence or two is enough.
                    </div>
                    <div className="newquote-textarea-wrap">
                      <textarea
                        id="nq-desc"
                        className="newquote-textarea"
                        maxLength={1000}
                        placeholder="We are launching a new consumer brand and need strategic packaging and brand identity design..."
                        value={projectDescription}
                        onChange={(e) => {
                          setProjectDescription(e.target.value);
                          setErrors((er) => ({ ...er, projectDescription: undefined }));
                        }}
                      />
                      <span className="fv2-mono newquote-char-count">
                        {projectDescription.length} / 1000
                      </span>
                    </div>
                    {errors.projectDescription && (
                      <span className="newquote-error">{errors.projectDescription}</span>
                    )}
                  </div>

                  <p className="newquote-privacy">
                    We'll use these details to respond to your project enquiry.
                  </p>

                  <button type="submit" className="newquote-submit-btn" disabled={submitting}>
                    <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  {errors.submit && <span className="newquote-error">{errors.submit}</span>}
                </form>
              )}
            </section>
          </div>
        </div>
      </main>
      <EditorialFooter />
    </div>
  );
}
