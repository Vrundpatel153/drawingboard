import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import {
  BinocularsIcon,
  PackagingTabletIcon,
  StructureOpenBoxIcon,
  ProdHandoffDocIcon,
  DielineBuildIcon,
  DielinePlaceIcon,
  DielinePrintIcon,
  DielineFoldIcon,
  PkgDiscoverChartIcon,
  PkgLaptopDesignIcon,
  PkgAdaptBoxesIcon,
  PkgChecklistIcon,
  CoreEngagementBoxIcon,
  AdditionalServicesBoxesIcon,
} from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewPackagingPage.css';

const WHAT_WE_DO = [
  {
    title: 'Strategy &\nResearch',
    desc: 'Positioning, audience insights and competitor research.',
    variant: 'is-green',
    Icon: BinocularsIcon,
  },
  {
    title: 'Packaging\nDesign',
    desc: 'Layouts, labels, typography and visual systems.',
    variant: 'is-cream',
    Icon: PackagingTabletIcon,
  },
  {
    title: 'Structure &\nMaterials',
    desc: 'Formats, material recommendations and dielines.',
    variant: 'is-lavender',
    Icon: StructureOpenBoxIcon,
  },
  {
    title: 'Production\nHandoff',
    desc: 'Print-ready artwork, specifications and printer handoff.',
    variant: 'is-dark',
    Icon: ProdHandoffDocIcon,
  },
];

const FORMAT_DECK = [
  {
    title: 'Boxes &\ncartons',
    sub: 'Folding cartons • Rigid boxes',
    img: '/figma-v2/pkg_boxes_cartons.jpg',
    w: 374,
    h: 278,
    variant: 'is-white',
  },
  {
    title: 'Flexible\nPackaging',
    sub: 'Pouches • sachets • wraps',
    img: '/figma-v2/pkg_flexible.jpg',
    w: 188,
    h: 140,
    variant: 'is-lavender',
  },
  {
    title: 'Bottles &\nJars',
    sub: 'Labels • sleeves • containers',
    img: '/figma-v2/pkg_bottles.jpg',
    w: 188,
    h: 140,
    variant: 'is-green',
  },
  {
    title: 'Tins &\nCanisters',
    sub: 'Premium and everyday formats',
    img: '/figma-v2/pkg_tins.jpg',
    w: 188,
    h: 140,
    variant: 'is-white',
  },
  {
    title: 'Labels &\nInserts',
    sub: 'Product labels • cards • sleeves',
    img: '/figma-v2/pkg_salt_burn.jpg',
    w: 355,
    h: 282,
    variant: 'is-lavender',
  },
  {
    title: 'Mailers &\nunboxing',
    sub: 'Shipping • gifting • e-commerce',
    img: '/figma-v2/pkg_salt_burn.jpg',
    w: 355,
    h: 282,
    variant: 'is-green',
  },
];

const DIECUT_STEPS = [
  {
    kicker: 'STRUCTURE',
    title: 'Build the\ndieline',
    desc: 'The carton is mapped as a flat template, defining each panel, flap, glue area and fold direction to suit the product.',
    variant: 'is-dark',
    Icon: DielineBuildIcon,
  },
  {
    kicker: 'ARTWORK',
    title: 'Place the\ndesign',
    desc: 'Graphics, copy, colour and product information are positioned on the correct panels, with bleed and safe margins.',
    variant: 'is-white',
    Icon: DielinePlaceIcon,
  },
  {
    kicker: 'PRODUCTION',
    title: 'Print, cut &\ncrease',
    desc: 'The borton is printed, then a cutting die trims the outer shape while crease rules create clean fold lines.',
    variant: 'is-lavender',
    Icon: DielinePrintIcon,
  },
  {
    kicker: 'ASSEMBLY',
    title: 'Fold, glue &\nfinish',
    desc: 'The carton is folded along its creases, secured at the glue flap and assembled into its final three-dimensional form.',
    variant: 'is-green',
    Icon: DielineFoldIcon,
  },
];

const DELIVERABLES = [
  {
    title: '1. Packaging Strategy',
    intro: 'A considered foundation for the design.',
    bullets: [
      'Product, audience and category understanding',
      'Competitor and visual landscape review',
      'Positioning and creative direction',
      'Packaging communication hierarchy',
    ],
  },
  {
    title: '2. Master packaging design',
    intro: 'The primary shelf and hero format system.',
    bullets: [
      'Front, back and side-panel information architecture',
      'Typography, colour coding and claims hierarchy',
      'Custom illustrations, badges and pantry cues',
      'Photorealistic presentation mockups',
    ],
  },
  {
    title: '3. SKU & variant adaptations',
    intro: 'Cohesive scale across flavours, sizes and ranges.',
    bullets: [
      'Up to five straightforward SKU extensions',
      'Consistent grid discipline across formats',
      'Clear colour and naming differentiation',
    ],
  },
  {
    title: '4. Production-ready handoff',
    intro: 'Prepared for accurate physical manufacturing.',
    bullets: [
      'CMYK print-ready PDFs mapped to approved dielines',
      'Editable Adobe source files and linked asset archive',
      'Printer handoff notes and sample review guidance',
    ],
  },
];

const MATERIAL_IMAGES = [
  '/figma-v2/pkg_aura.jpg',
  '/figma-v2/pkg_embossed.jpg',
  '/figma-v2/pkg_basesn.jpg',
  '/figma-v2/pkg_mat_1.jpg',
  '/figma-v2/pkg_mat_2.jpg',
  '/figma-v2/pkg_mat_3.jpg',
  '/figma-v2/pkg_mat_4.jpg',
  '/figma-v2/pkg_mat_5.jpg',
  '/figma-v2/pkg_mat_6.jpg',
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover &\ndefine',
    desc: 'Understand your product, audience, market and packaging needs.',
    Icon: PkgDiscoverChartIcon,
    flipped: false,
  },
  {
    num: '02',
    title: 'Strategise &\ndesign',
    desc: 'Develop the creative direction and master packaging design.',
    Icon: PkgLaptopDesignIcon,
    flipped: true,
  },
  {
    num: '03',
    title: 'Adapt &\nrefine',
    desc: 'Extend the system across agreed variants and refine the artwork.',
    Icon: PkgAdaptBoxesIcon,
    flipped: false,
  },
  {
    num: '04',
    title: 'Prepare &\nhandoff',
    desc: 'Organise production files and share agreed specifications.',
    Icon: PkgChecklistIcon,
    flipped: true,
  },
];

const PKG_FAQS = [
  {
    q: 'What types of packaging do you design?',
    a: 'We design folding cartons, rigid boxes, stand-up pouches, sachets, bottle and jar labels, tins, canisters, mailers and custom unboxing kits across F&B, skincare and lifestyle brands.',
  },
  {
    q: 'Can you work with my existing brand identity?',
    a: 'Yes. Most packaging engagements start from an existing identity — we extend it cleanly into shelf-ready packaging systems rather than rebuilding your brand from scratch.',
  },
  {
    q: 'Do you create custom dielines?',
    a: 'Standard manufacturer dielines come from your structural supplier; we verify panel dimensions, plan artwork placement onto approved dielines, and quote bespoke structural engineering separately when needed.',
  },
  {
    q: 'Do you handle printing and manufacturing?',
    a: 'We deliver 100% print-ready CMYK artwork, finish specifications (foil, emboss, deboss, tactile varnish) and stay directly available with your printer through proofing and sample sign-off.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most packaging engagements complete within 3 to 5 weeks from discovery kick-off to production-ready printer handoff.',
  },
  {
    q: 'What files will i receive?',
    a: 'CMYK print-ready PDFs mapped cleanly to dieline layers, editable source files (Adobe Illustrator / InDesign), linked typography/assets, finish callouts, and realistic presentation mockups.',
  },
];

export default function NewPackagingPage() {
  const [deckIdx, setDeckIdx] = useState(0);
  const [openDeliverable, setOpenDeliverable] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const activeDeck = FORMAT_DECK[deckIdx];

  return (
    <div className="fv2-scope">
      <V2Navbar />
      <main className="newpackaging-page">
        <div className="fv2-container">
          {/* Hero */}
          <section>
            <div className="fv2-mono npkg-eyebrow">PACKAGING &amp; WEB STUDIO</div>
            <h1 className="npkg-h1">
              Packaging
              <br />
              that makes
              <br />
              <span className="fv2-mark-green">People Look Twice.</span>
            </h1>
            <p className="npkg-lead" style={{ maxWidth: 580 }}>
              We create packaging that gives your product a presence, tells your brand story and works in the real world - from the first concept to production-ready artwork.
            </p>
            <div className="npkg-hero-actions">
              <Link to="/newquote?service=packaging" className="fv2-btn-primary">
                Get a quote <span aria-hidden="true">↗</span>
              </Link>
              <a href="#pkg-formats" className="fv2-btn-outline">
                Explore our work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>

          {/* What We Do */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">WHAT WE DO</div>
            <h2 className="npkg-h2">More than a Pretty Package.</h2>
            <p className="npkg-lead">Four stages. One complete packaging experiences.</p>

            <div className="npkg-stages-grid">
              {WHAT_WE_DO.map((item) => {
                const IconComp = item.Icon;
                return (
                  <article key={item.title} className={`npkg-stage-card ${item.variant}`}>
                    <IconComp className="npkg-stage-icon" />
                    <h3 className="npkg-stage-title" style={{ whiteSpace: 'pre-line' }}>
                      {item.title}
                    </h3>
                    <p className="npkg-stage-desc">{item.desc}</p>
                  </article>
                );
              })}
            </div>

            <div className="fv2-mono npkg-pipeline-pill">
              THINK &nbsp;→&nbsp; DESIGN &nbsp;→&nbsp; BUILD &nbsp;→&nbsp; DELIVER
            </div>
          </section>

          {/* Packaging Formats Interactive Card Deck */}
          <section id="pkg-formats" className="npkg-section">
            <div className="npkg-deck-desktop-row">
              <div>
                <div className="fv2-mono npkg-eyebrow">PACKAGING FORMATS</div>
                <h2 className="npkg-h2">What are we putting out into the world?</h2>
                <p className="npkg-lead">
                  From first-launch hero products to growing product ranges, we design across formats and categories.
                </p>
              </div>

              <div className="npkg-deck-area">
                <div className="npkg-deck-stack">
                  <div className="npkg-deck-back-1" aria-hidden="true" />
                  <div className="npkg-deck-back-2" aria-hidden="true" />
                  <article
                    className={`npkg-deck-active ${activeDeck.variant}`}
                    onClick={() => setDeckIdx((i) => (i + 1) % FORMAT_DECK.length)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setDeckIdx((i) => (i + 1) % FORMAT_DECK.length);
                      }
                    }}
                  >
                    <div className="npkg-deck-img-wrap">
                      <img src={activeDeck.img} alt={activeDeck.title.replace('\n', ' ')} width={activeDeck.w} height={activeDeck.h} loading="lazy" decoding="async" />
                    </div>
                    <h3 className="npkg-deck-title" style={{ whiteSpace: 'pre-line' }}>
                      {activeDeck.title}
                    </h3>
                    <p className="npkg-deck-sub">{activeDeck.sub}</p>
                  </article>
                </div>

                <div className="npkg-deck-dots" role="tablist" aria-label="Packaging format cards">
                  {FORMAT_DECK.map((c, idx) => (
                    <button
                      key={c.title}
                      type="button"
                      role="tab"
                      aria-selected={idx === deckIdx}
                      aria-label={c.title.replace('\n', ' ')}
                      className={`npkg-dot-btn ${idx === deckIdx ? 'is-active' : ''}`}
                      onClick={() => setDeckIdx(idx)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* How Packaging Comes to Life: FORM. Dieline */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">HOW PACKAGING COMES TO LIFE</div>
            <h2 className="npkg-h2">From a flat sheet to a Finished Pack.</h2>
            <p className="npkg-lead">
              Good packaging is more than the artwork you see on the shelf. It starts with a carefully planned dieline - the flat structure that tells the printer where to cut, crease, fold and glue.
            </p>

            <div className="npkg-dieline-split">
              <div>
                <img
                  src="/figma-v2/pkg_dieline.png"
                  alt="FORM. skincare structural dieline blueprint showing Cut, Fold, Bleed and Safe Area"
                  width="675"
                  height="422"
                  loading="lazy"
                  decoding="async"
                  className="npkg-dieline-img"
                />
                <div className="npkg-legend-pill">
                  <span className="npkg-legend-item"><span className="npkg-line-cut" /> Cut</span>
                  <span className="npkg-legend-item"><span className="npkg-line-fold" /> Fold</span>
                  <span className="npkg-legend-item"><span className="npkg-line-bleed" /> Bleed</span>
                  <span className="npkg-legend-item"><span className="npkg-line-safe" /> Safe Area</span>
                </div>
              </div>

              <div className="npkg-assembled-card">
                <img src="/figma-v2/pkg_assembled_carton.png" alt="FORM. skincare assembled 3D carton" width="261" height="300" loading="lazy" decoding="async" />
                <div>
                  <h3>Assembled Carton</h3>
                  <p>The final, folded and ready-to-use packaging.</p>
                </div>
              </div>
            </div>
          </section>

          {/* The Method Step by Step */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">THE METHOD / STEP BY STEP</div>
            <h2 className="npkg-h2">How die-cut packaging is made.</h2>
            <p className="npkg-lead">
              We plan the structure and artwork together, so the design looks right when flat and fits together correctly when assembled.
            </p>

            <div className="npkg-method-grid">
              {DIECUT_STEPS.map((st) => {
                const IconComp = st.Icon;
                return (
                  <article key={st.kicker} className={`npkg-method-card ${st.variant}`}>
                    <div>
                      <div className="fv2-mono npkg-method-kicker">{st.kicker}</div>
                      <h3 className="npkg-method-title" style={{ whiteSpace: 'pre-line' }}>
                        {st.title}
                      </h3>
                      <p className="npkg-method-desc">{st.desc}</p>
                    </div>
                    <IconComp className="npkg-method-icon" />
                  </article>
                );
              })}
            </div>
          </section>

          {/* What You Get Accordion */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">WHAT YOU GET</div>
            <h2 className="npkg-h2">Every detail, thought through.</h2>
            <p className="npkg-lead">
              A clear set of deliverables, organised from the first strategic decision to the final handoff.
            </p>

            <div className="npkg-accordion">
              {DELIVERABLES.map((item, idx) => {
                const isOpen = openDeliverable === idx;
                return (
                  <div key={item.title} className="npkg-acc-item">
                    <button
                      type="button"
                      className="npkg-acc-btn"
                      onClick={() => setOpenDeliverable(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.title}</span>
                      <span aria-hidden="true">{isOpen ? '×' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="npkg-acc-panel">
                        <p>{item.intro}</p>
                        <ul>
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Materials & Finishes */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">MATERIALS &amp; FINISHES</div>
            <h2 className="npkg-h2">Designed to be seen. Made to be felt.</h2>
            <p className="npkg-lead">
              The right material and finish can turn a good design into a memorable physical experience.
            </p>

            <div className="npkg-mat-box">
              <div className="npkg-mat-row">
                <h3>Paper &amp; board</h3>
                <p>Paperboard &nbsp;•&nbsp; textured stocks</p>
              </div>
              <div className="npkg-mat-row">
                <h3>Print finishes</h3>
                <p>Foil &nbsp;•&nbsp; emboss &nbsp;•&nbsp; deboss &nbsp;•&nbsp; UV</p>
              </div>
            </div>

            <div className="npkg-mat-strip" aria-label="Material and finish photography strip">
              {MATERIAL_IMAGES.map((src, i) => (
                <div key={src} className="npkg-mat-tile">
                  <img src={src} alt={`Packaging finish sample ${i + 1}`} width="405" height="540" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>

            <div className="npkg-mat-box npkg-mat-box-bottom">
              <div className="npkg-mat-row">
                <h3>Lower-impact options</h3>
                <p>Recycled &nbsp;•&nbsp; recyclable formats</p>
              </div>
              <div className="npkg-mat-row">
                <h3>Surface details</h3>
                <p>Coatings &nbsp;•&nbsp; tactile treatments</p>
              </div>
            </div>
          </section>

          {/* Our Process 01..04 */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">OUR PROCESS</div>
            <h2 className="npkg-h2">From first thought to final artwork.</h2>
            <p className="npkg-lead">
              A clear, collaborative process keeps your project moving and every decision connected.
            </p>

            <div className="npkg-proc-list">
              {PROCESS_STEPS.map((st) => {
                const IconComp = st.Icon;
                return (
                  <article key={st.num} className={`npkg-proc-item ${st.flipped ? 'is-flipped' : ''}`}>
                    <div className="npkg-proc-text">
                      <div className="fv2-mono npkg-proc-num">{st.num}</div>
                      <h3 className="npkg-proc-title" style={{ whiteSpace: 'pre-line' }}>
                        {st.title}
                      </h3>
                      <p className="npkg-proc-desc">{st.desc}</p>
                    </div>
                    <IconComp className="npkg-proc-icon" />
                  </article>
                );
              })}
            </div>
          </section>

          {/* Project Scope */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">PROJECT SCOPE</div>
            <h2 className="npkg-h2">Clear scope. No surprises.</h2>
            <p className="npkg-lead">
              Know what sits inside the core engagement and what can be added as your project grows.
            </p>

            <div className="npkg-scope-grid">
              <div>
                <h3 className="npkg-scope-title">Core engagement</h3>
                <div className="npkg-scope-row">
                  <CoreEngagementBoxIcon className="npkg-scope-icon" />
                  <div className="npkg-scope-bullets">
                    <ul>
                      <li>Packaging strategy and creative direction.</li>
                      <li>One agreed master packaging design.</li>
                      <li>Agreed SKU adaptations</li>
                      <li>Presentation mockups</li>
                      <li>Production-ready artwork on approved dielines</li>
                      <li>Editable source files.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="npkg-scope-title">Additional services</h3>
                <div className="npkg-scope-row">
                  <AdditionalServicesBoxesIcon className="npkg-scope-icon" />
                  <div className="npkg-scope-bullets">
                    <ul>
                      <li>New packaging formats or structures.</li>
                      <li>Additional SKU adaptations</li>
                      <li>Custom dieline engineering</li>
                      <li>Product photography and art direction</li>
                      <li>Retail displays and shipping systems</li>
                      <li>Print and manufacturing coordination.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Investment */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">INVESTMENT</div>
            <h2 className="npkg-h2">Good packaging is an investment in how you’re perceived.</h2>
            <p className="npkg-lead">
              Transparent starting points, with the final scope tailored to your product and requirements.
            </p>

            <article className="npkg-invest-card">
              <div className="fv2-mono npkg-eyebrow" style={{ marginBottom: 6 }}>
                PACKAGING DESIGN / STARTING INVESTMENT
              </div>
              <h3>Packaging design engagement</h3>
              <div className="npkg-invest-price">₹ 3,75,000</div>
              <p className="npkg-invest-desc">
                A strategic packaging design engagement for brands ready to build a distinctive product experience.
              </p>
              <ul className="npkg-invest-list">
                <li>Strategy and creative direction</li>
                <li>Master packaging design</li>
                <li>Agreed SKU adaptations</li>
                <li>Production-ready artwork handoff</li>
              </ul>
              <Link to="/newquote?service=packaging" className="fv2-btn-primary npkg-invest-cta">
                Discuss your project <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </section>

          {/* Good To Know FAQs */}
          <section className="npkg-section">
            <div className="fv2-mono npkg-eyebrow">GOOD TO KNOW</div>
            <h2 className="npkg-h2">Questions, answered.</h2>
            <p className="npkg-lead">
              A few things clients often want to know before starting a packaging project.
            </p>

            <div className="npkg-accordion">
              {PKG_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="npkg-acc-item">
                    <button
                      type="button"
                      className="npkg-faq-btn"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <p className="npkg-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <V2TestimonialsSection />
      </main>
      <EditorialFooter />
    </div>
  );
}
