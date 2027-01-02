import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import { CoreIdentityIcon, AdditionalAppsIcon } from '../components/FigmaV2Illustrations';
import { optImg } from '../utils/optimizeMedia';
import '../styles/figmaV2Shared.css';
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
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473014/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_1000004603.png',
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
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473019/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_30_1.png',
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
  'https://res.cloudinary.com/f4xvzpqg/image/upload/v1795473023/drawingsboard/05-brand-logos/partner-and-client-marks/brand_logo_group_6_9.png',
];

const SELECTED_WORK = [
  { title: 'After8® Wellness', img: optImg('https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', 800), slug: 'after8%C2%AE---reimagining-intimacy-for-a-new-generation.' },
  { title: 'Dabbo Madrid', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', 800), slug: 'dabbo-madrid-hot-dog-coffee-branding' },
  { title: 'Forte Architecture', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471000/drawingsboard/01-case-studies/forte-luxury-architecture/forte_02.png', 800), slug: 'forte-luxury-architecture-brand-identity' },
  { title: 'Bonta Gelato', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', 800), slug: 'bontà-gelato-luxury-packaging-identity' },
  { title: 'Gusto Pottery', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471270/drawingsboard/01-case-studies/gusto-pottery/gusto_01.png', 800), slug: 'gusto-pottery' },
  { title: 'High Life Residences', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471469/drawingsboard/01-case-studies/high-life-residences/high_life_04.jpg', 800), slug: 'high-life-residences' },
  { title: 'Ajumma Kitchen', img: optImg('https://framerusercontent.com/images/lDJGRw6ojn1T4R3Kty0DiGRtA.jpg', 800), slug: 'ajumma-kitchen-modern-asian-bistro' },
  { title: 'Orient Developers', img: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472304/drawingsboard/01-case-studies/orient-developers/orient_page_04.jpg', 800), slug: 'orient-developers' },
];

const STAGES = [
  {
    id: 'think',
    num: '01',
    title: 'Think',
    sub: 'Understand the business before anything is drawn.',
    variant: 'is-green',
    items: [
      { name: 'Brand Discovery', what: 'A structured deep-dive into your business, goals, customers and ambitions.', get: 'Clear direction for every decision that follows.' },
      { name: 'Competitive Analysis', what: 'A review of the brands you compete with: how they look, sound and position themselves.', get: 'A clear view of where your brand can stand apart.' },
      { name: 'Brand Positioning', what: 'The space you want to own in your customer’s minds, and why you’re different.', get: 'A positioning statement the whole brand is built on.' },
      { name: 'Ideal Buyer Persona', what: 'A detailed profile of the customer you most want to win.', get: 'Who they are, what they want and what makes them choose you.' },
      { name: 'Brand Persona', what: 'Your brand’s personality, described as if it were a person.', get: 'Character traits that shape how the brand looks, speaks and behaves.' },
      { name: 'Brand Story', what: 'Why your brand exists and what it stands for.', get: 'A written story you can use on your website, in decks and at launch.' },
    ],
  },
  {
    id: 'name-say',
    num: '02',
    title: 'Name & Say',
    sub: 'Find the words people will remember and repeat.',
    variant: 'is-indigo',
    items: [
      { name: 'Brand Names', what: 'Name ideas for a new brand.', get: 'A curated shortlist of naming options, where naming is in scope.' },
      { name: 'Taglines', what: 'Short lines that sum up your brand’s promise.', get: 'Tagline options aligned with positioning.' },
      { name: 'Brand Messaging', what: 'The key messages you use to explain your brand to customers.', get: 'Clear messaging for headlines, introductions and pitches.' },
      { name: 'Brand Voice & Tone', what: 'How your brand sounds, and how that shifts from one situation to another.', get: 'Guidance so every post, email and page sounds like you.' },
    ],
  },
  {
    id: 'look-feel',
    num: '03',
    title: 'Look & Feel',
    sub: 'Decide how the brand looks, then design it.',
    variant: 'is-white',
    items: [
      { name: 'Look & Feel', what: 'The overall visual direction of your brand: mood, style and imagery.', get: 'A clear visual direction, agreed before design begins.' },
      { name: 'Moodboards', what: 'Collages of colour, style and imagery that show a possible direction.', get: 'Creative directions to evaluate against the strategy.' },
      { name: 'Logo Designs', what: 'Original logo designs created for your brand.', get: 'Identity concepts developed against the agreed direction.' },
      { name: 'Brand Colours + Fonts', what: 'Your colour palette and the typefaces your brand uses.', get: 'A defined palette and font set, with guidance on how to use them.' },
    ],
  },
  {
    id: 'apply',
    num: '04',
    title: 'Apply',
    sub: 'See the brand working in the real world.',
    variant: 'is-lavender',
    items: [
      { name: 'Website Header Mockup', what: 'Your brand applied to the top section of a website.', get: 'A designed header showing your logo, navigation and first impression.' },
      { name: 'Social Media Mockup', what: 'Your brand applied to social media profiles and posts.', get: 'A realistic view of how your brand appears in the feed.' },
      { name: 'Stationery Mockup', what: 'Your brand applied to everyday stationery.', get: 'A realistic view of your brand on printed business items.' },
      { name: 'Marketing Ad Mockup', what: 'Your brand applied to an advertisement.', get: 'A view of how your brand looks in marketing.' },
      { name: 'Presentation Mockups', what: 'Your brand applied to presentation slides.', get: 'Presentation mockups showing your brand in slide format.' },
      { name: 'Packaging Mockups', what: 'Your brand applied to packaging, shown as realistic mockups.', get: 'Packaging mockups to demonstrate the identity in context.' },
    ],
  },
  {
    id: 'finish',
    num: '05',
    title: 'Finish',
    sub: 'Pull everything into one document your team can use.',
    variant: 'is-green',
    items: [
      { name: 'Comprehensive Brand Guidelines', what: 'The complete rulebook for using your brand.', get: 'Everything above gathered in one guide, so your team and suppliers always use the brand correctly.' },
    ],
  },
];

const IDENTITY_ELEMENTS = [
  {
    img: '/figma-v2/brand_maki.jpg',
    title: 'Logo architecture',
    desc: 'Primary logo, secondary marks and monograms.',
  },
  {
    img: '/figma-v2/brand_typography.jpg',
    title: 'Typography',
    desc: 'Font families, hierarchy and type applications.',
  },
  {
    img: '/figma-v2/brand_colour.jpg',
    title: 'Colour system',
    desc: 'Primary, secondary and supporting palettes.',
  },
  {
    img: '/figma-v2/brand_visual.jpg',
    title: 'Visual language',
    desc: 'Patterns, graphics, icons and image direction.',
  },
];

const INITIAL_TOUCHPOINTS = ['Stationery', 'Marketing', 'Retail'];
const ALL_TOUCHPOINTS = ['Stationery', 'Packaging', 'Marketing', 'Digital', 'Retail'];

const PROCESS_TL = [
  {
    title: 'Discover & define',
    desc: 'Understand your business, audience, market and positioning.',
    variant: 'is-white',
  },
  {
    title: 'Conceptualise & create',
    desc: 'Develop the creative direction, logo architecture and visual identity.',
    variant: 'is-lavender',
  },
  {
    title: 'Build & refine',
    desc: 'Extend the identity across agreed applications and refine the system.',
    variant: 'is-green',
  },
  {
    title: 'Document & deliver',
    desc: 'Prepare brand guidelines, final assets and editable source files.',
    variant: 'is-dark',
  },
];

const BRAND_FAQS = [
  {
    q: 'What’s included in the price?',
    a: 'Every engagement covers strategy (discovery, positioning, buyer & brand persona, brand story), verbal identity, complete visual identity system, real-world mockups, editable source files, and brand guidelines.',
  },
  {
    q: 'What’s the difference between the two packages?',
    a: 'Brand-to-shelf (₹3,50,000 / $3,650) covers the complete brand strategy, naming/messaging, identity architecture, and mockups. Brand-to-market (₹4,65,000 / $4,850) adds a custom website designed and developed directly on your new brand system.',
  },
  {
    q: 'How long does it take?',
    a: 'Brand-to-shelf sprints take 4–6 weeks with structured weekly milestones. Brand-to-market engagements including custom website development take 6–8 weeks.',
  },
  {
    q: 'How many logo options do i get?',
    a: 'After aligning on moodboards and strategic positioning, we develop and present up to 3 distinct logo & identity directions with rationales and real-world applications.',
  },
  {
    q: 'Can i add the website later?',
    a: 'Yes — you can start with Brand-to-shelf now and add your custom website later as a clean phase 2 engagement once your visual identity is locked.',
  },
  {
    q: 'Are prices available in INR, USD and GBP?',
    a: 'Yes. We display ₹ INR (domestic billing), $ USD, and £ GBP (international billing) transparently so you can switch with one click.',
  },
];

const CURRENCY_OPTIONS = [
  { code: 'USD', label: '$ USD' },
  { code: 'GBP', label: '£ GBP' },
  { code: 'INR', label: '₹ INR' },
];

const BRANDING_PRICES = {
  INR: {
    heroFrom: '₹4,75,000',
    investMain: '₹ 4.75 – 7 LAKH',
    investEq: '= $ 4,960 - $ 7,300 USD · £ 3,870 - £ 5,700 GBP',
    shelf: '₹ 3,50,000',
    shelfEq: '= $ 3,650 USD · £ 2,850 GBP',
    market: '₹ 4,65,000',
    marketEq: '= $ 4,850 USD · £ 3,830 GBP',
    web: '₹ 1,15,000',
  },
  USD: {
    heroFrom: '$4,960',
    investMain: '$ 4,960 – 7,300',
    investEq: '= ₹ 4.75 - ₹ 7 lakh',
    shelf: '$ 3,650',
    shelfEq: '= ₹ 3,50,000 INR',
    market: '$ 4,850',
    marketEq: '= ₹ 4,65,000 INR',
    web: '$ 1,200',
  },
  GBP: {
    heroFrom: '£3,870',
    investMain: '£ 3,870 – 5,700',
    investEq: '= ₹ 4.75 - ₹ 7 lakh',
    shelf: '£ 2,850',
    shelfEq: '= ₹ 3,50,000 INR',
    market: '£ 3,830',
    marketEq: '= ₹ 4,65,000 INR',
    web: '£ 980',
  },
};

function CurrencyCapsuleToggle({ currency, onChange, ariaLabel, compact = false }) {
  return (
    <div
      className={`fv2-currency-toggle ${compact ? 'nbr-hero-currency-toggle' : ''}`}
      role="group"
      aria-label={ariaLabel}
    >
      {CURRENCY_OPTIONS.map((opt) => (
        <button
          key={opt.code}
          type="button"
          className={`fv2-currency-btn ${currency === opt.code ? 'is-active' : ''}`}
          onClick={() => onChange(opt.code)}
          aria-pressed={currency === opt.code}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function NewBrandingPage() {
  useSEO({
    title: 'Brand Strategy & Identity Studio | The Drawing Board',
    description:
      'Chosen. Not Compared. Strategic brand identities for ambitious founders — from ₹4,75,000.',
    canonical: 'https://drawingsboard.com/newbranding',
  });

  const [currency, setCurrency] = useState('INR');
  const [openStageId, setOpenStageId] = useState(null);
  const [activeTouchpoints, setActiveTouchpoints] = useState(INITIAL_TOUCHPOINTS);
  const [openFaq, setOpenFaq] = useState(null);
  const [sprintModalOpen, setSprintModalOpen] = useState(false);
  const workRailRef = useRef(null);

  const scrollWork = (dir) => {
    if (!workRailRef.current) return;
    workRailRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const toggleTouchpoint = (tp) => {
    setActiveTouchpoints((prev) =>
      prev.includes(tp) ? prev.filter((item) => item !== tp) : [...prev, tp]
    );
  };

  return (
    <div className="fv2-scope">
      <V2Navbar />
      <main className="newbranding-page">
        {/* Hero */}
        <div className="fv2-container">
        <section>
          <div className="fv2-mono nbr-eyebrow">
            INDEPENDENT BRANDING STUDIO / BRAND STRATEGY &amp; IDENTITY
          </div>
          <h1 className="nbr-hero-h1">
            CHOSEN.
            <br />
            NOT <span className="fv2-mark-green">COMPARED.</span>
          </h1>
          <p className="nbr-hero-copy">
            We build distinctive brands for ambitious founders. From positioning and verbal identity to a complete visual system, we make every design decision accountable to your business ambition.
          </p>
          <div className="nbr-hero-from-row">
            <div className="fv2-mono nbr-hero-from">
              BRAND IDENTITY ENGAGEMENTS FROM
              <br />
              {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).heroFrom}
            </div>
            <CurrencyCapsuleToggle
              currency={currency}
              onChange={setCurrency}
              ariaLabel="Hero currency toggle"
              compact
            />
          </div>
          <div className="nbr-hero-ctas">
            <Link to="/newquote?service=brand-identity" className="fv2-btn-lime">
              Discuss your project <span aria-hidden="true">↗</span>
            </Link>
            <a href="#brand-selected-work" className="fv2-btn-primary">
              See our work <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        </div>

        {/* Green Marquee Strip */}
        <div className="nbr-marquee-band" aria-hidden="true">
          <div className="nbr-marquee-track">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="nbr-marquee-item">
                <span>DISTINCTIVE IDENTITY</span>
                <span>☀</span>
                <span>BUILT FOR THE REAL WORLD</span>
                <span>☀</span>
                <span>STRATEGY TO EXECUTION</span>
                <span>☀</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted Brands Dark Indigo Block */}
        <section className="nbr-trusted-band" aria-label="Trusted by ambitious brands global">
          <div className="fv2-container">
            <div className="fv2-mono nbr-trusted-heading">
              TRUSTED BY AMBITIOUS BRANDS GLOBAL
            </div>
          </div>

          {[ROW1_LOGOS, ROW2_LOGOS, ROW3_LOGOS].map((row, idx) => (
            <div key={idx} className="nbr-logo-marquee">
              <div className={`nbr-logo-row ${idx === 1 ? 'is-reverse' : ''}`}>
                {[...row, ...row].map((src, i) => (
                  <img
                    key={`${idx}-${i}`}
                    src={optImg(src, { h: 52, upscale: true })}
                    alt="Client brand logo"
                    className="nbr-logo-img"
                    height="26"
                    decoding="async"
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Selected Work Carousel */}
        <div className="fv2-container">
        <section id="brand-selected-work" className="nbr-section">
          <h2 className="nbr-selected-h2">SELECTED WORK.</h2>
          <div className="nbr-work-controls">
            <button
              type="button"
              className="nbr-circle-arrow"
              onClick={() => scrollWork(-1)}
              aria-label="Scroll selected work left"
            >
              ←
            </button>
            <button
              type="button"
              className="nbr-circle-arrow"
              onClick={() => scrollWork(1)}
              aria-label="Scroll selected work right"
            >
              →
            </button>
            <Link to="/newwork" className="fv2-btn-primary nbr-work-explore">
              Explore case studies <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div ref={workRailRef} className="nbr-work-rail">
            {SELECTED_WORK.map((work) => (
              <Link key={work.title} to={`/newwork/${work.slug}`} className="nbr-work-card">
                <img src={work.img} alt={work.title} decoding="async" />
                <div className="nbr-work-card-title">{work.title}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Make your Brand Matter + Dabbo */}
        <section className="nbr-section">
          <div className="nbr-split-2col">
            <div>
              <div className="fv2-mono nbr-eyebrow">BRAND IDENTITY</div>
              <h2 className="nbr-h2">
                Make your Brand
                <br />
                <span className="nbr-matter-partial">Matter.</span>
              </h2>
              <p className="nbr-lead">
                We build thoughtful brand identifies that turn business ideas into distinctive, recognisable and consistent brand experiences.
              </p>
            </div>
            <div className="nbr-photo-card">
              <img
                src="/figma-v2/brand_dabbo.jpg"
                alt="Dabbo custom matchbook and packaging application"
              />
            </div>
          </div>
        </section>

        {/* What We Build Together + 5 Folder Tabs */}
        <section className="nbr-section">
          <div className="fv2-mono nbr-eyebrow">OUR SERVICES</div>
          <h2 className="nbr-h2">What we<br />Build Together.</h2>
          <p className="nbr-lead">
            Five connected stages, one coherent brand system. Explore the scope below. Exact outputs and review milestones are agreed in your proposal.
          </p>

          <div className="nbr-stages-stack">
            {STAGES.map((stage) => {
              const isOpen = openStageId === stage.id;
              return (
                <article key={stage.id} className={`nbr-stage-card ${stage.variant}`}>
                  <button
                    type="button"
                    className="nbr-stage-tab"
                    onClick={() => setOpenStageId(isOpen ? null : stage.id)}
                    aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${stage.title}`}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? '−' : '+'}
                  </button>

                  <button
                    type="button"
                    className="nbr-stage-header-btn"
                    onClick={() => setOpenStageId(isOpen ? null : stage.id)}
                    aria-expanded={isOpen}
                  >
                    <h3 className="nbr-stage-title">
                      {stage.num} &nbsp;{stage.title}
                    </h3>
                    <p className="nbr-stage-sub">{stage.sub}</p>
                  </button>

                  {isOpen && (
                    <div className="nbr-stage-items">
                      {stage.items.map((item) => (
                        <div key={item.name} className="nbr-stage-inner-card">
                          <h4>{item.name}</h4>
                          <div className="fv2-mono nbr-stage-lbl">WHAT IT IS</div>
                          <p className="nbr-stage-text">{item.what}</p>
                          <div className="fv2-mono nbr-stage-lbl">WHAT YOU GET</div>
                          <p className="nbr-stage-text">{item.get}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Identity System 2x2 Grid */}
        <section className="nbr-section">
          <div className="fv2-mono nbr-eyebrow">THE IDENTITY SYSTEM</div>
          <h2 className="nbr-h2">Every element<br />has a purpose.</h2>
          <p className="nbr-lead">
            A brand is more than a logo. It is a visual system built to work together.
          </p>

          <div className="nbr-elements-grid">
            {IDENTITY_ELEMENTS.map((el) => (
              <article key={el.title} className="nbr-element-card">
                <div className="nbr-element-img-wrap">
                  <img src={el.img} alt={el.title} />
                </div>
                <div className="nbr-element-body">
                  <h3>{el.title}</h3>
                  <p>{el.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Beyond The Logo + Real World Poster + Touchpoints */}
        <section className="nbr-section">
          <div className="nbr-split-2col">
            <div>
              <div className="fv2-mono nbr-eyebrow">BEYOND THE LOGO</div>
              <h2 className="nbr-h2">
                Made to live
                <br />
                in the <span className="fv2-mark-green">real world.</span>
              </h2>
              <p className="nbr-lead">
                We carry your identity into the places where people meet, use and remember your brand.
              </p>

              <div className="nbr-photo-card" style={{ marginBottom: 18 }}>
                <img
                  src="/figma-v2/brand_real_world.jpg"
                  alt="GET YOUR GREEN ON framed poster display"
                />
              </div>
            </div>

            <div>
              <h2 className="nbr-h2">
                One identity.
                <br />
                Many touchpoints.
              </h2>
              <p className="nbr-lead">
                From physical packaging to digital experiences, every application follows the same recognisable brand language.
              </p>

              <div className="nbr-touchpoints-wrap">
                {ALL_TOUCHPOINTS.map((tp) => {
                  const active = activeTouchpoints.includes(tp);
                  return (
                    <button
                      key={tp}
                      type="button"
                      className={`nbr-touchpoint-pill ${active ? 'is-active' : ''}`}
                      onClick={() => toggleTouchpoint(tp)}
                      aria-pressed={active}
                    >
                      {tp}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Project Scope */}
        <section className="nbr-section">
          <div className="fv2-mono nbr-eyebrow">PROJECT SCOPE</div>
          <h2 className="nbr-h2">Clear scope.<br />No surprises.</h2>
          <p className="nbr-lead">
            Know what sits inside the core identity and what can be added as your project grows.
          </p>

          <div className="nbr-scope-grid">
            <div>
              <h3 className="nbr-scope-title">Core identity</h3>
              <div className="nbr-scope-row">
                <CoreIdentityIcon className="nbr-scope-icon" />
                <div className="nbr-scope-bullets">
                  <ul>
                    <li>Branding discovery and strategy</li>
                    <li>One agreed logo identity system</li>
                    <li>Typography and colour palette</li>
                    <li>Visual language and key assets</li>
                    <li>Brand guideline document</li>
                    <li>Editable source files</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="nbr-scope-title">Additional applications</h3>
              <div className="nbr-scope-row">
                <AdditionalAppsIcon className="nbr-scope-icon" />
                <div className="nbr-scope-bullets">
                  <ul>
                    <li>Packaging design</li>
                    <li>Social media templates</li>
                    <li>Stationery and marketing collaterals</li>
                    <li>Website design and development</li>
                    <li>Photography and art direction</li>
                    <li>Retail and environmental branding</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Invest in Distinction */}
        <section className="nbr-section">
          <div className="nbr-invest-layout">
            <div>
              <div className="fv2-mono nbr-eyebrow">BRAND STRATEGY &amp; IDENTITY</div>
              <div className="nbr-invest-head">
                <h2 className="nbr-h2" style={{ marginBottom: 0 }}>
                  Invest in
                  <br />
                  Distinction.
                </h2>

                <CurrencyCapsuleToggle
                  currency={currency}
                  onChange={setCurrency}
                  ariaLabel="Investment currency toggle"
                />
              </div>

              <div className="nbr-price-banner">
                <div className="nbr-price-big">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).investMain}
                </div>
                <div className="nbr-price-eq">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).investEq}
                </div>
              </div>

              <p className="nbr-lead" style={{ marginTop: 16 }}>
                Indicative investment for a complete branding engagement. Final fees depend on research depth, naming requirements, brand architecture and the complexity of the identity system.
              </p>

              <div className="nbr-invest-actions">
                <Link to="/newquote?service=brand-identity" className="fv2-btn-primary">
                  Request a tailored proposal <span aria-hidden="true">↗</span>
                </Link>
                <button
                  type="button"
                  className="fv2-btn-outline"
                  onClick={() => setSprintModalOpen(true)}
                >
                  See Sprint Breakdown <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>

            <div className="nbr-not-menu-row">
              <h3>One strategic engagement.<br />Not a menu of logos.</h3>
              <ul className="nbr-not-menu-list">
                <li>Discovery &amp; positioning</li>
                <li>Verbal identity</li>
                <li>Visual identity system</li>
                <li>Brand applications</li>
                <li>Guidelines and handover</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="nbr-section">
          <div className="fv2-mono nbr-eyebrow">OUR PROCESS</div>
          <h2 className="nbr-h2">
            From First<br />Thought to<br />Final Identity.
          </h2>
          <p className="nbr-lead">
            A clear, collaborative process keeps your project moving and every decision connected.
          </p>

          <div className="nbr-timeline">
            {PROCESS_TL.map((step) => (
              <div key={step.title} className="nbr-tl-item">
                <span className="nbr-tl-dot" aria-hidden="true" />
                <article className={`nbr-tl-card ${step.variant}`}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="nbr-section">
          <div className="fv2-mono nbr-eyebrow">GOOD TO KNOW</div>
          <h2 className="nbr-h2">Questions, answered.</h2>
          <p className="nbr-lead">
            A few things clients often want to know before starting a branding project.
          </p>

          <div className="nbr-faq-list">
            {BRAND_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="nbr-faq-item">
                  <button
                    type="button"
                    className="nbr-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="nbr-faq-a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
        </div>

        <V2TestimonialsSection />
      </main>

      {/* Sprint Breakdown Modal (`sprint breakdown.png`) */}
      {sprintModalOpen && (
        <div
          className="nbr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nbr-sprint-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSprintModalOpen(false);
          }}
        >
          <div className="nbr-modal-sheet">
            <div className="nbr-modal-top">
              <div>
                <h2 id="nbr-sprint-title" className="nbr-modal-title">
                  Pick your Sprint
                </h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CurrencyCapsuleToggle
                  currency={currency}
                  onChange={setCurrency}
                  ariaLabel="Sprint currency toggle"
                />
                <button
                  type="button"
                  className="nbr-modal-close"
                  onClick={() => setSprintModalOpen(false)}
                  aria-label="Close Sprint Breakdown"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="nbr-sprint-tiers">
              <article className="nbr-sprint-tier is-green">
                <div className="fv2-mono nbr-tier-meta">
                  <span>BRAND-TO-SHELF</span>
                  <span>(4 - 6 WEEKS)</span>
                </div>
                <h3 className="nbr-tier-title">Invest in Distinction.</h3>
                <div className="nbr-tier-price">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).shelf}
                </div>
                <div className="nbr-price-eq">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).shelfEq}
                </div>
                <ul className="nbr-tier-list">
                  <li>Discovery, competitive analysis, positioning, story and personas.</li>
                  <li>Names ×9, taglines ×3, messaging, voice &amp; tone</li>
                  <li>Logo designs ×3, colours and fonts</li>
                  <li>Packaging mockups ×3</li>
                  <li>Moodboards ×3 and every mockup listed above</li>
                  <li>Comprehensive brand guidelines</li>
                </ul>
                <Link
                  to="/newquote?service=brand-identity"
                  className="fv2-btn-primary"
                  style={{ height: 38, padding: '0 22px', fontSize: 13.5 }}
                >
                  Enquire <span aria-hidden="true">↗</span>
                </Link>
              </article>

              <article className="nbr-sprint-tier is-lavender">
                <div className="fv2-mono nbr-tier-meta">
                  <span>BRAND-TO-MARKET</span>
                  <span>(6 - 8 WEEKS)</span>
                </div>
                <h3 className="nbr-tier-title">Everthing + Website</h3>
                <div className="nbr-tier-price">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).market}
                </div>
                <div className="nbr-price-eq">
                  {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).marketEq}
                </div>
                <ul className="nbr-tier-list">
                  <li>Everything in Brand-to-shelf</li>
                  <li>Website designed and developed on your brand system</li>
                  <li>Website header mockup carried into the live site</li>
                  <li>One team from logo to launch</li>
                </ul>
                <Link
                  to="/newquote?service=brand-identity"
                  className="fv2-btn-primary"
                  style={{ height: 38, padding: '0 22px', fontSize: 13.5 }}
                >
                  Enquire <span aria-hidden="true">↗</span>
                </Link>
              </article>
            </div>

            <div className="nbr-equation-row">
              <div className="nbr-eq-pill">
                Brand-to-shelf
                <br />
                {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).shelf}
              </div>
              <span className="nbr-eq-op">+</span>
              <div className="nbr-eq-pill">
                Website
                <br />
                {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).web}
              </div>
              <span className="nbr-eq-op">=</span>
              <div className="nbr-eq-pill">
                Brand-to-market
                <br />
                {(BRANDING_PRICES[currency] || BRANDING_PRICES.INR).market}
              </div>
            </div>
          </div>
        </div>
      )}

      <EditorialFooter />
    </div>
  );
}
