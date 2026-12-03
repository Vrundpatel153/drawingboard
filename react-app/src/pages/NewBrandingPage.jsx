import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import EditorialFooter from '../components/EditorialFooter';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../utils/siteConfig';
import './NewBrandingPage.css';

const ROW1_LOGOS = [
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473008/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_clip_path_group.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473009/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000001687.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473009/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000001964.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473010/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000001965.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473010/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000001966.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473011/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000002217.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473012/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000002324.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473012/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000003522.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473013/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000003523.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473014/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000004603.png'
];

const ROW2_LOGOS = [
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473014/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_13.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473014/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_17_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473015/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_18_4.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473015/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_19_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473016/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_2_6.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473017/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_20_3.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473017/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_24_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473017/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_25_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473018/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_26_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473019/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_30_1.png'
];

const ROW3_LOGOS = [
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473019/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_4_6.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473019/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5_5.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473020/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5137_1.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473020/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5138_2.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473021/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5139_1.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473021/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5140_3.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473021/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5141_3.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473022/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5145.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473022/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_5148.png',
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473023/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_6_9.png'
];

const SELECTED_WORK = [
  { title: 'After8® Wellness', img: 'https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', slug: 'after8%C2%AE---reimagining-intimacy-for-a-new-generation.' },
  { title: 'Dabbo Madrid', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', slug: 'dabbo-madrid-hot-dog-coffee-branding' },
  { title: 'Forte Architecture', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471000/drawingsboard/01-case-studies/forte-luxury-architecture/forte_02.png', slug: 'forte-luxury-architecture-brand-identity' },
  { title: 'Bonta Gelato', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', slug: 'bontà-gelato-luxury-packaging-identity' },
  { title: 'Gusto Pottery', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471270/drawingsboard/01-case-studies/gusto-pottery/gusto_01.png', slug: 'gusto-pottery' },
  { title: 'High Life Residences', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471469/drawingsboard/01-case-studies/high-life-residences/high_life_04.jpg', slug: 'high-life-residences' },
  { title: 'Ajumma Kitchen', img: 'https://framerusercontent.com/images/lDJGRw6ojn1T4R3Kty0DiGRtA.jpg', slug: 'ajumma-kitchen-modern-asian-bistro' },
  { title: 'Orient Developers', img: 'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472304/drawingsboard/01-case-studies/orient-developers/orient_page_04.jpg', slug: 'orient-developers' }
];

const STAGES = [
  {
    id: 'st01',
    num: '01',
    title: 'Think',
    sub: 'Understand the business before anything is drawn.',
    bg: '#D1D84E',
    items: [
      { name: 'Brand discovery', what: 'A structured deep-dive into your business, goals, customers and ambitions.', get: 'Clear direction for every decision that follows.' },
      { name: 'Competitive analysis', what: 'A review of the brands you compete with: how they look, sound and position themselves.', get: 'A clear view of where your brand can stand apart.' },
      { name: 'Brand positioning', what: 'The space you want to own in your customers’ minds, and why you’re different.', get: 'A positioning statement the whole brand is built on.' },
      { name: 'Ideal buyer persona', what: 'A detailed profile of the customer you most want to win.', get: 'Who they are, what they want and what makes them choose you.' },
      { name: 'Brand persona', what: 'Your brand’s personality, described as if it were a person.', get: 'Character traits that shape how the brand looks, speaks and behaves.' },
      { name: 'Brand story', what: 'Why your brand exists and what it stands for.', get: 'A written story you can use on your website, in decks and at launch.' }
    ]
  },
  {
    id: 'st02',
    num: '02',
    title: 'Name & say',
    sub: 'Find the words people will remember and repeat.',
    bg: '#A99BF7',
    items: [
      { name: 'Brand names', what: 'Name ideas for a new brand.', get: 'A curated shortlist of naming options, where naming is in scope.' },
      { name: 'Taglines', what: 'Short lines that sum up your brand’s promise.', get: 'Tagline options aligned with positioning.' },
      { name: 'Brand messaging', what: 'The key messages you use to explain your brand to customers.', get: 'Clear messaging for headlines, introductions and pitches.' },
      { name: 'Brand voice & tone', what: 'How your brand sounds, and how that shifts from one situation to another.', get: 'Guidance so every post, email and page sounds like you.' }
    ]
  },
  {
    id: 'st03',
    num: '03',
    title: 'Look & feel',
    sub: 'Decide how the brand looks, then design it.',
    bg: '#FFFFFF',
    items: [
      { name: 'Look & feel', what: 'The overall visual direction of your brand: mood, style and imagery.', get: 'A clear visual direction, agreed before design begins.' },
      { name: 'Moodboards', what: 'Collages of colour, style and imagery that show a possible direction.', get: 'Creative directions to evaluate against the strategy.' },
      { name: 'Logo designs', what: 'Original logo designs created for your brand.', get: 'Identity concepts developed against the agreed direction.' },
      { name: 'Brand colours + fonts', what: 'Your colour palette and the typefaces your brand uses.', get: 'A defined palette and font set, with guidance on how to use them.' }
    ]
  },
  {
    id: 'st04',
    num: '04',
    title: 'Apply',
    sub: 'See the brand working in the real world.',
    bg: '#E4DEFC',
    items: [
      { name: 'Website header mockup', what: 'Your brand applied to the top section of a website.', get: 'A designed header showing your logo, navigation and first impression.' },
      { name: 'Social media mockup', what: 'Your brand applied to social media profiles and posts.', get: 'A realistic view of how your brand appears in the feed.' },
      { name: 'Stationery mockup', what: 'Your brand applied to everyday stationery.', get: 'A realistic view of your brand on printed business items.' },
      { name: 'Marketing ad mockup', what: 'Your brand applied to an advertisement.', get: 'A view of how your brand looks in marketing.' },
      { name: 'Presentation mockups', what: 'Your brand applied to presentation slides.', get: 'Presentation mockups showing your brand in slide format.' },
      { name: 'Packaging mockups', what: 'Your brand applied to packaging, shown as realistic mockups.', get: 'Packaging mockups to demonstrate the identity in context.' }
    ]
  },
  {
    id: 'st05',
    num: '05',
    title: 'Finish',
    sub: 'Pull everything into one document your team can use.',
    bg: '#D1D84E',
    items: [
      { name: 'Comprehensive brand guidelines', what: 'The complete rulebook for using your brand.', get: 'Everything above gathered in one guide, so your team and suppliers always use the brand correctly.' }
    ]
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

export default function NewBrandingPage() {
  useSEO({
    title: 'Brand Strategy & Identity Studio | The Drawing Board',
    description: 'Founder-led brand strategy and identity studio in India for consumer brands, hospitality and ambitious businesses. Strategic branding engagements from ₹4,75,000.',
    canonical: 'https://drawingsboard.com/newbranding'
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [currency, setCurrency] = useState(detectInitialCurrency);
  const [formState, setFormState] = useState({ name: '', email: '', company: '', category: '', budget: '', brief: '' });
  const [statusMsg, setStatusMsg] = useState('');
  const portfolioRef = useRef(null);

  const handleCurrencyChange = (next) => {
    setCurrency(next);
    try {
      localStorage.setItem('tdb_currency', next);
    } catch {
      // ignore
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setStatusMsg('Please add your name and a valid email so we can reply.');
      return;
    }
    const body = Object.entries(formState).map(([k, v]) => `${k}: ${v}`).join('\n');
    setStatusMsg('Opening your email app with the enquiry ready...');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Brand Identity Enquiry — ${formState.company || formState.name}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="newbranding-root">
      {/* Consistent V2 Navbar */}
      <nav>
        <div className="wrap">
          <Link to="/newhome" className="logo">
            <i>TDB</i>The Drawing Board
          </Link>
          <div className="links mono">
            <Link to="/newwork">Work</Link>
            <Link to="/newbranding" className="active">Brand Identity</Link>
            <Link to="/newsprint">Sprint</Link>
            <Link to="/newpricing">Pricing</Link>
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
            >
              {menuOpen ? 'Close −' : 'Menu +'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-links mono">
            <Link to="/newhome" onClick={() => setMenuOpen(false)}>Home V2</Link>
            <Link to="/newbranding" onClick={() => setMenuOpen(false)}>Brand Identity</Link>
            <Link to="/newsprint" onClick={() => setMenuOpen(false)}>Brand Sprint</Link>
            <Link to="/newpricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link to="/newcontact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="hero">
        <div className="wrap">
          <p className="mono">Independent branding studio / Brand strategy &amp; identity</p>
          <h1 className="d">
            Chosen.<span className="l2">Not <span className="hl">compared.</span></span>
          </h1>
          <div className="row">
            <p>
              We build distinctive brands for ambitious founders. From positioning and verbal identity to a complete visual system, we make every design decision accountable to your business ambition.
            </p>
            <div>
              <p className="mono" style={{ marginBottom: '14px' }}>
                Brand identity engagements from {currency === 'inr' ? '₹4,75,000' : '$4,960'}
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a className="btn y" href="#enquire">Discuss your project ↗</a>
                <a className="btn" href="#work">See our work ↗</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Marquee */}
      <div className="mq" aria-hidden="true">
        <div>
          Strategy first <b>✺</b> Distinctive identity <b>✺</b> Built for the real world <b>✺</b> Strategy first <b>✺</b> Distinctive identity <b>✺</b> Built for the real world <b>✺</b>
        </div>
      </div>

      {/* Trusted By Ambitious Brands Global (3-Row Marquee from Existing Site) */}
      <section className="bp-logo-marquee-section" aria-label="Trusted by ambitious brands globally">
        <div className="bp-marquee-title">TRUSTED BY AMBITIOUS BRANDS GLOBAL</div>
        <div className="bp-marquee-row">
          <div className="bp-marquee-track fast">
            {ROW1_LOGOS.concat(ROW1_LOGOS).map((logo, i) => (
              <div key={i} className="bp-marquee-item">
                <img src={logo} alt={`Trusted brand ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <div className="bp-marquee-row">
          <div className="bp-marquee-track rtl">
            {ROW2_LOGOS.concat(ROW2_LOGOS).map((logo, i) => (
              <div key={i} className="bp-marquee-item">
                <img src={logo} alt={`Trusted brand ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <div className="bp-marquee-row">
          <div className="bp-marquee-track slow">
            {ROW3_LOGOS.concat(ROW3_LOGOS).map((logo, i) => (
              <div key={i} className="bp-marquee-item">
                <img src={logo} alt={`Trusted brand ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work — Horizontal Scrolling */}
      <section id="work">
        <div className="wrap">
          <div className="head">
            <h2 className="d">Selected work.</h2>
            <div className="portfolio-controls">
              <button
                type="button"
                className="work-nav-btn"
                aria-label="Scroll left"
                onClick={() => portfolioRef.current?.scrollBy({ left: -380, behavior: 'smooth' })}
              >
                ←
              </button>
              <button
                type="button"
                className="work-nav-btn"
                aria-label="Scroll right"
                onClick={() => portfolioRef.current?.scrollBy({ left: 380, behavior: 'smooth' })}
              >
                →
              </button>
              <Link className="btn" to="/newwork">Explore case studies ↗</Link>
            </div>
          </div>

          <div className="portfolio" ref={portfolioRef}>
            {SELECTED_WORK.map((item, idx) => (
              <article key={idx}>
                <Link to={`/newwork/${item.slug}`}>
                  <img loading="lazy" src={item.img} alt={`${item.title} — selected studio portfolio`} />
                  <h3>{item.title}</h3>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="man">
        <div className="wrap story">
          <h2 className="stmt">Design is a business decision.</h2>
          <div>
            <p>
              When your category is crowded, looking good is not enough. Your brand needs a clear reason to exist, a recognisable point of view and a system that can grow with the business.
            </p>
            <p>
              We connect commercial context with creative direction, so your team can launch, communicate and expand with consistency.
            </p>
          </div>
        </div>
      </section>

      {/* What we build together */}
      <section id="inbox">
        <div className="wrap">
          <div className="head">
            <h2 className="d">What we<br />build together.</h2>
            <Link className="btn y" to="/newsprint">View Sprint Packages ↗</Link>
          </div>
          <p className="note">
            Five connected stages, one coherent brand system. Explore the scope below. Exact outputs and review milestones are agreed in your proposal.
          </p>
          <div className="chips">
            {STAGES.map((st) => (
              <a key={st.id} className="chip" href={`#${st.id}`}>{st.num} {st.title}</a>
            ))}
          </div>

          {STAGES.map((st) => (
            <div key={st.id} className="stage" id={st.id} style={{ '--sb': st.bg }}>
              <div className="sh">
                <span className="num">{st.num}</span>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.sub}</p>
                </div>
              </div>
              <details open={st.id === 'st01'}>
                <summary>Explore deliverables</summary>
                <div className="items">
                  {st.items.map((it) => (
                    <div key={it.name} className="it">
                      <h4><span>{it.name}</span></h4>
                      <p><span className="mono">What it is</span><br />{it.what}</p>
                      <p><span className="mono">What you get</span><br />{it.get}</p>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* Investment */}
      <section className="yel" id="pricing">
        <div className="wrap">
          <div className="head">
            <h2 className="d">Invest in<br />distinction.</h2>
            <div className="currency-switch" role="group" aria-label="Select currency">
              <button
                type="button"
                className={currency === 'inr' ? 'on' : ''}
                onClick={() => handleCurrencyChange('inr')}
              >
                ₹ INR
              </button>
              <button
                type="button"
                className={currency === 'usd' ? 'on' : ''}
                onClick={() => handleCurrencyChange('usd')}
              >
                $ USD
              </button>
            </div>
          </div>
          <div className="investment">
            <div>
              <p className="mono">Brand strategy &amp; identity</p>
              <h3 className="stmt">{currency === 'inr' ? '₹4.75–7 lakh' : '$4,960–$7,300'}</h3>
              <p className="mono" style={{ opacity: 0.78, marginTop: '4px' }}>
                {currency === 'inr' ? '≈ $4,960–$7,300 USD' : '≈ ₹4.75–7 lakh INR'}
              </p>
              <p>
                Indicative investment for a complete branding engagement. Final fees depend on research depth, naming requirements, brand architecture and the complexity of the identity system.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a className="btn y" href="#enquire">Request a tailored proposal ↗</a>
                <Link className="btn" to="/newsprint">See Sprint Breakdown ↗</Link>
              </div>
            </div>
            <div>
              <h3>One strategic engagement. Not a menu of logos.</h3>
              <p>Discovery and positioning · Verbal identity · Visual identity system · Brand applications · Guidelines and handover.</p>
              <p>Packaging production artwork, website development and spatial design are separately scoped. Application mockups demonstrate the identity, not production-ready packaging.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="wrap">
          <div className="head">
            <h2 className="d">From hello to<br />guidelines</h2>
          </div>
          <div className="rg">
            <div><b>01</b><h3>Discover</h3><p>Understand the business, category and audience.</p></div>
            <div><b>02</b><h3>Define</h3><p>Agree positioning and creative direction before design.</p></div>
            <div><b>03</b><h3>Design</h3><p>Develop and refine a coherent identity system.</p></div>
            <div><b>04</b><h3>Deliver</h3><p>Handover agreed assets and guidelines.</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="yel" style={{ background: '#FCFAEF' }}>
        <div className="wrap faq">
          <h2 className="d" style={{ fontSize: 'clamp(36px, 5vw, 68px)' }}>Questions<br />founders ask.</h2>
          <div>
            <details><summary>What does branding include?</summary><p>Strategy, verbal and visual identity, agreed applications and guidelines. The exact scope is documented in your proposal.</p></details>
            <details><summary>How long does it take?</summary><p>We establish a timeline after discovery, based on scope and feedback milestones.</p></details>
            <details><summary>Is packaging or website included?</summary><p>Identity application mockups may be included. Production packaging and website design and development are separately scoped.</p></details>
            <details><summary>Do you work with international brands?</summary><p>Yes, we work remotely with founders in India and internationally. International fees are quoted separately.</p></details>
          </div>
        </div>
      </section>

      {/* Enquire */}
      <section className="yel" id="enquire">
        <div className="wrap">
          <h2 className="stmt">Tell us what<br />you’re building.</h2>
          <p style={{ marginTop: '12px', maxWidth: '580px' }}>Share your ambition, category and investment range. We can then discuss whether the studio is the right fit.</p>
          <form className="fm" onSubmit={handleFormSubmit}>
            <div className="two">
              <label>Your name<input className="fi" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} /></label>
              <label>Email<input className="fi" type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} /></label>
            </div>
            <label>Brand / company<input className="fi" required value={formState.company} onChange={(e) => setFormState({ ...formState, company: e.target.value })} /></label>
            <div className="two">
              <label>Category
                <select className="fi" required value={formState.category} onChange={(e) => setFormState({ ...formState, category: e.target.value })}>
                  <option value="">Select category</option>
                  <option>Food &amp; beverage</option>
                  <option>Beauty &amp; wellness</option>
                  <option>Hospitality &amp; retail</option>
                  <option>Consumer products</option>
                  <option>Technology / SaaS</option>
                  <option>Other</option>
                </select>
              </label>
              <label>Branding investment
                <select className="fi" required value={formState.budget} onChange={(e) => setFormState({ ...formState, budget: e.target.value })}>
                  <option value="">Select range</option>
                  <option>Below ₹4.75 lakh</option>
                  <option>₹4.75–5.5 lakh</option>
                  <option>₹5.5–7 lakh</option>
                  <option>Above ₹7 lakh</option>
                  <option>International / discuss</option>
                </select>
              </label>
            </div>
            <label>What are you building?<textarea className="fi" required value={formState.brief} onChange={(e) => setFormState({ ...formState, brief: e.target.value })} /></label>
            <div><button className="btn" type="submit">Continue to email ↗</button></div>
            {statusMsg && <p className="mono" role="status">{statusMsg}</p>}
          </form>
        </div>
      </section>

      {/* FAB */}
      <div className="fab">
        <button type="button" className="g" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-l="Scroll to top" aria-label="Scroll to top">↑</button>
        <Link className="l" to="/newquote" data-l="Get a quote" aria-label="Get a quote">↗</Link>
        <a className="i" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-l="Chat on WhatsApp" aria-label="Chat on WhatsApp">↗</a>
      </div>

      <EditorialFooter />
    </div>
  );
}
