import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import {
  HospDiscoverIcon,
  HospBookIcon,
  HospArriveIcon,
  HospExperienceIcon,
  HospRememberIcon,
} from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewHospitalityPage.css';

const DISCIPLINES = [
  {
    id: 'strategy',
    title: 'Brand Strategy &\nIdentity',
    image: '/figma-v2/hosp_disc_1.jpg',
    alt: 'Seaglass Resort poolside resort experience',
    intro: 'Define why your property exists, who it is for and what makes it unlike any other.',
    bullets: [
      'Market, guest and competitor discovery',
      'Positioning, naming and brand narrative',
      'Logo, typography, colour and visual system',
      'Messaging and brand guidelines',
    ],
  },
  {
    id: 'signage',
    title: 'Environmental\nbranding & signage',
    image: '/figma-v2/hosp_disc_2.jpg',
    alt: 'Seaglass Resort architectural exterior wall signage',
    intro: 'Bring your feeling into the architecture so it feels as considered as the space itself.',
    bullets: [
      'Arrival and exterior signage concepts',
      'Wayfinding, room numbers and directories',
      'Environmental graphics and visual language',
      'Signage design specifications and handoff',
    ],
  },
  {
    id: 'amenities',
    title: 'Guest amenities &\npackaging',
    image: '/figma-v2/hosp_disc_3.jpg',
    alt: 'Bespoke hotel bath bottles, soap tray, and amenity box',
    intro: 'Make everyday objects feel unmistakably connected to your property’s identity.',
    bullets: [
      'Toiletry labels, cartons and amenity kits',
      'Water bottles, retail gifts and welcome goods',
      'Material and finish direction',
      'Print-ready artwork and vendor handoff',
    ],
  },
  {
    id: 'website',
    title: 'Website design &\ndevelopment',
    image: '/figma-v2/hosp_disc_4.jpg',
    alt: 'Seaglass Resort responsive desktop and mobile direct booking website',
    intro: 'Your property’s digital front door - built to communicate value and lead guests towards booking.',
    bullets: [
      'Website strategy and information architecture',
      'Responsive UI/UX and development',
      'Room, dining and experience pages',
      'Direct-booking journey and SEO foundation',
    ],
  },
  {
    id: 'fnb',
    title: 'Restaurant & bar\nIdentity',
    image: '/figma-v2/hosp_disc_5.jpg',
    alt: 'Coastal dining table menu, coasters and napkin collateral',
    intro: 'Create distinctive food and beverage concepts that belong to the property’s bigger story.',
    bullets: [
      'Concept positioning and naming',
      'Restaurant, cafe or bar visual identities',
      'Menus, drink lists and takeaway packaging',
      'Brand architecture across venues',
    ],
  },
  {
    id: 'collateral',
    title: 'Guest experience\ncollateral',
    image: '/figma-v2/hosp_disc_6.jpg',
    alt: 'Printed welcome letter, key card sleeve, notepad and door hanger',
    intro: 'Design the personal details that make the experience feel consistent, thoughtful and complete.',
    bullets: [
      'Key cards, sleeves and welcome booklets',
      'In-room print, stationery and door hangers',
      'Guest journey communications',
      'Launch and operational templates',
    ],
  },
];

const NUVAYA_TABS = [
  {
    id: 'place',
    label: 'The Place',
    kicker: '01   THE DESTINATION',
    title: 'Nuvaya Coast.\nA slower kind of\nstay.',
    desc: 'A warm, contemporary coastal identity rooted in its landscape - expressed through a calm visual language, local references and thoughtful guest details.',
    image: '/figma-v2/hosp_nuvaya_place.jpg',
    alt: 'Aerial view of Nuvaya Coast cliffside resort overlooking ocean',
  },
  {
    id: 'stay',
    label: 'The Stay',
    kicker: '02   THE STAY',
    title: 'Small details.\nA lasting feeling.',
    desc: 'A considered arrival, tactile room collateral and useful amenities make the brand tangible throughout the guest stay.',
    image: '/figma-v2/hosp_nuvaya_stay.jpg',
    alt: 'Nuvaya Coast luxury twin oceanfront suite',
  },
  {
    id: 'table',
    label: 'The Table',
    kicker: '03   THE TABLE',
    title: 'A place to\ncome together.',
    desc: 'A distinct food-and-drink identity gives the restaurant its own character while keeping it part of the wider destination.',
    image: '/figma-v2/hosp_nuvaya_table.jpg',
    alt: 'Outdoor coastal dining table spread with artisanal breakfast',
  },
  {
    id: 'digital',
    label: 'The Digital',
    kicker: '04   THE DIGITAL',
    title: 'The first hello\nhappens online.',
    desc: 'An editorial website presents the rooms, experiences and location clearly, then guides guests towards a confident booking decision.',
    image: '/figma-v2/hosp_nuvaya_digital.jpg',
    alt: 'Nuvaya Coast direct booking website displayed on laptop',
  },
];

const GUEST_STEPS = [
  {
    title: 'Discover',
    desc: 'Brand positioning, website, photography direction and social identity.',
    variant: 'is-green',
    Icon: HospDiscoverIcon,
    spanFull: false,
  },
  {
    title: 'Book',
    desc: 'Room narratives, booking journey, confirmations and pre-arrival communication.',
    variant: 'is-indigo',
    Icon: HospBookIcon,
    spanFull: false,
  },
  {
    title: 'Arrive',
    desc: 'Exterior identity, arrival signage, reception graphics and key cards.',
    variant: 'is-cream',
    Icon: HospArriveIcon,
    spanFull: false,
  },
  {
    title: 'Experience',
    desc: 'Room amenities, restaurant and bar identities, menus and wayfinding.',
    variant: 'is-lavender',
    Icon: HospExperienceIcon,
    spanFull: false,
  },
  {
    title: 'Remember',
    desc: 'Farewell details, gifting, post-stay communications and brand recognition.',
    variant: 'is-indigo',
    Icon: HospRememberIcon,
    spanFull: true,
  },
];

const WORK_STEPS = [
  {
    eyebrow: 'DISCOVER',
    title: 'Know the place.\nKnow the guest.',
    desc: 'Property concept, location, target guests, competitive landscape and business ambition.',
    variant: 'is-green',
  },
  {
    eyebrow: 'DEFINE',
    title: 'Make the\nbig decisions.',
    desc: 'Positioning, naming, brand idea, experience principles and creative territory.',
    variant: 'is-cream',
  },
  {
    eyebrow: 'DESIGN',
    title: 'Make it real,\neverywhere.',
    desc: 'Visual identity, signage, amenities, F&B concepts, digital experience and collateral.',
    variant: 'is-lavender',
  },
  {
    eyebrow: 'DELIVER',
    title: 'Ready for\nopening day.',
    desc: 'Master files, guidelines, print-ready assets, website handoff and cross-partner coordination.',
    variant: 'is-indigo',
  },
];

const JOURNEY_STAGES = [
  {
    id: 'starting',
    vertical: 'STARTING OUT',
    title: 'Building\na new\ndestination?',
    collapsedTitle: 'Building\na new\ndestination?',
    desc: 'Establish the brand foundation while the concept, architecture and guest experience are taking shape.',
    cta: 'Plan a new launch',
    variant: 'is-green',
  },
  {
    id: 'ready',
    vertical: 'GETTING READY',
    title: 'Opening\nsoon?',
    collapsedTitle: 'Opening\nsoon?',
    desc: 'Bring identity, website, signage and guest touchpoints together before opening day.',
    cta: 'Prepare for opening',
    variant: 'is-lavender',
  },
  {
    id: 'refresh',
    vertical: 'MOVING FORWARD',
    title: 'Ready for\na refresh?',
    collapsedTitle: 'Ready for\na refresh?',
    desc: 'Bring identity, website, signage and guest touchpoints together before opening day.',
    cta: 'Prepare for opening',
    variant: 'is-indigo',
  },
];

const FAQS = [
  {
    q: 'What does a hospitality branding agency do?',
    a: 'We translate your property’s vision and location into one coherent identity — covering brand positioning, visual identity, signage direction, guest amenities, F&B concepts, print collateral, and your direct-booking website.',
  },
  {
    q: 'Can we start with only brand identity and add remaining services later?',
    a: 'Yes. Many properties begin with foundational Brand Strategy & Identity first, then expand into wayfinding signage, guest packaging, restaurant sub-brands, and digital development as construction milestones progress.',
  },
  {
    q: 'Can you work alongside our architect or interior designer?',
    a: 'Absolutely. We regularly collaborate with architects, landscape teams, and procurement partners to provide signage placement specs, material finish guidance, and print artwork ready for fabrication.',
  },
  {
    q: 'Can you build hotel websites with direct booking journeys?',
    a: 'Yes. We design bespoke hospitality websites focused on story, room clarity, and direct reservation conversions — integrating cleanly with popular booking engines and PMS tools.',
  },
  {
    q: 'Do you work with hotels outside India?',
    a: 'Yes. While our studio works closely across Goa, Rajasthan, and major Indian destinations, we regularly partner with boutique resorts and hotel groups in the US, UK, Bali, Portugal, Australia, and Canada.',
  },
  {
    q: 'How is a hospitality branding project scoped and priced?',
    a: 'Projects are scoped transparently as fixed milestones tailored to your launch stage — whether founding identity only or an end-to-end pre-opening brand ecosystem.',
  },
];

export default function NewHospitalityPage() {
  const [openDisc, setOpenDisc] = useState(null);
  const [nuvayaIdx, setNuvayaIdx] = useState(0);
  const [activeJourney, setActiveJourney] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useSEO({
    title: 'Hospitality Branding & Guest Experience — The Drawing Board',
    description:
      'For boutique hotels, resorts & destination-led stays. Strategy, identity, signage, guest amenities, restaurant concepts and direct-booking websites.',
  });

  const activeNuvaya = NUVAYA_TABS[nuvayaIdx];

  return (
    <div className="fv2-scope newhosp-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="nhosp-hero">
          <div className="fv2-container">
            <div className="nhosp-eyebrow fv2-mono">HOSPITALITY</div>
            <h1 className="nhosp-h1">
              Make your Stay
              <br />
              Mean Something
            </h1>
            <p className="nhosp-lead">
              We shape the brand guests notice before arrival - and remember long
              after checkout. Strategy, identity and every detail of the stay,
              connected.
            </p>
            <div className="nhosp-cta-row">
              <Link to="/newquote?service=spatial-branding" className="fv2-btn-primary">
                Get a quote <span aria-hidden="true">↗</span>
              </Link>
              <a href="#hospitality-offer" className="fv2-btn-outline">
                Explore our work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="nhosp-hero-media">
            <img
              src="/figma-v2/hosp_hero.jpg"
              alt="Boutique resort pool framed by palm trees and cabanas"
              width="780"
              height="452"
              fetchPriority="high"
              decoding="async"
              className="nhosp-hero-img"
            />
          </div>
          <p className="nhosp-hero-caption">
            For boutique hotels, resorts &amp; destination-led stays.
          </p>
        </section>

        {/* ── BEYOND THE BUILDING ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">BEYOND THE BUILDING</div>
          <h2 className="nhosp-h2">
            A beautiful place is
            <br />
            only the beginning.
          </h2>
          <p className="nhosp-body-lead">
            Guests don’t remember a logo in isolation. They remember how a place
            made them feel.
          </p>
          <p className="nhosp-body-copy">
            Your architecture sets the scene. A clear brand gives the property its
            point of view - why it exists, who it welcomes and what makes the stay
            worth choosing. We connect the story to the spaces, services and small
            moments guests experience.
          </p>

          <blockquote className="nhosp-callout">
            One destination. One recognisable feeling. Every touchpoint working
            together.
          </blockquote>
        </section>

        {/* ── THE COMPLETE HOSPITALITY OFFER ── */}
        <section id="hospitality-offer" className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">THE COMPLETE HOSPITALITY OFFER</div>
          <h2 className="nhosp-h2">
            One Vision.
            <br />
            Six connected
            <br />
            disciplines.
          </h2>
          <p className="nhosp-sec-lead">
            Everything guests see, touch, read and interact with belongs to the same
            brand. Choose a full launch engagement or begin with the foundation.
          </p>

          <div className="nhosp-disc-grid">
            {DISCIPLINES.map((disc) => {
              const isOpen = openDisc === disc.id;
              return (
                <article key={disc.id} className="nhosp-disc-card">
                  <div className="nhosp-disc-media">
                    <img src={disc.image} alt={disc.alt} width="692" height="410" loading="lazy" decoding="async" />
                  </div>
                  <div className="nhosp-disc-drawer">
                    <button
                      type="button"
                      className="nhosp-disc-toggle"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDisc(isOpen ? null : disc.id)}
                    >
                      <h3 className="nhosp-disc-title">{disc.title}</h3>
                      <span className="nhosp-plus" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="nhosp-disc-detail">
                        <p>{disc.intro}</p>
                        <ul>
                          {disc.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── WHY IT MATTERS ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">WHY IT MATTERS</div>
          <h2 className="nhosp-h2">
            Consistency is what
            <br />
            turns details into an
            <br />
            experience.
          </h2>

          <div className="nhosp-why-media">
            <img
              src="/figma-v2/hosp_bedroom.jpg"
              alt="Boutique resort bedroom suite opening onto tropical terrace"
              width="684"
              height="454"
              loading="lazy"
              decoding="async"
            />
          </div>

          <p className="nhosp-body-copy">
            A guest may meet your brand on Instagram, your website, at the front desk,
            in the room and over dinner. When each moment feels connected, the property
            becomes easier to recognise - and easier to remember.
          </p>

          <div className="nhosp-why-list">
            <div className="nhosp-why-row">
              <span className="fv2-mono">01</span>
              <span>A clear reason to choose you</span>
            </div>
            <div className="nhosp-why-row">
              <span className="fv2-mono">02</span>
              <span>A smoother guest journey</span>
            </div>
            <div className="nhosp-why-row">
              <span className="fv2-mono">03</span>
              <span>A system your team can grow with</span>
            </div>
          </div>
        </section>

        {/* ── A BRAND IN PRACTICE (NUVAYA COAST) ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">
            A BRAND IN PRACTICE / ILLUSTRATIVE CONCEPT
          </div>
          <h2 className="nhosp-h2">
            One idea.
            <br />
            Many moments.
          </h2>
          <p className="nhosp-sec-lead">
            Meet Nuvaya Coast - a fictional coastal retreat. Explore how one clear
            brand idea can shape the guest experience from first click to final
            farewell.
          </p>

          <div className="nhosp-nuvaya-card">
            <div className="nhosp-nuvaya-media">
              <img src={activeNuvaya.image} alt={activeNuvaya.alt} width="684" height="462" loading="lazy" decoding="async" />
            </div>
            <div className="nhosp-nuvaya-body">
              <div className="nhosp-nuvaya-kicker fv2-mono">{activeNuvaya.kicker}</div>
              <h3 className="nhosp-nuvaya-title">{activeNuvaya.title}</h3>
              <p className="nhosp-nuvaya-desc">{activeNuvaya.desc}</p>

              <div className="nhosp-nuvaya-tabs">
                {NUVAYA_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`nhosp-nuvaya-tab ${nuvayaIdx === idx ? 'is-active' : ''}`}
                    aria-pressed={nuvayaIdx === idx}
                    onClick={() => setNuvayaIdx(idx)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="nhosp-nuvaya-note">
                Fictional design exploration - not a commissioned client project.
              </div>
            </div>
          </div>
        </section>

        {/* ── GUEST EXPERIENCE ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">GUEST EXPERIENCE</div>
          <h2 className="nhosp-h2">
            Before the stay.
            <br />
            During the stay.
            <br />
            After the stay.
          </h2>
          <p className="nhosp-sec-lead">
            A hotel is a sequence of moments. We design the connective tissue between
            them so each interaction supports the same brand promise.
          </p>

          <div className="nhosp-guest-grid">
            {GUEST_STEPS.map(({ title, desc, variant, Icon, spanFull }) => (
              <div
                key={title}
                className={`nhosp-guest-card ${variant} ${spanFull ? 'is-full' : ''}`}
              >
                <div className="nhosp-guest-icon">
                  <Icon />
                </div>
                <h3 className="nhosp-guest-title">{title}</h3>
                <p className="nhosp-guest-desc">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW WE WORK ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">HOW WE WORK</div>
          <h2 className="nhosp-h2">
            Clarity before
            <br />
            creativity.
            <br />
            Consistency after it.
          </h2>
          <p className="nhosp-sec-lead">
            Our process aligns brand decisions with the real milestones of hotel
            development - from concept to opening and beyond.
          </p>

          <div className="nhosp-work-stack">
            {WORK_STEPS.map((w) => (
              <div key={w.eyebrow} className={`nhosp-work-card ${w.variant}`}>
                <div className="nhosp-work-eyebrow fv2-mono">{w.eyebrow}</div>
                <h3 className="nhosp-work-title">{w.title}</h3>
                <p className="nhosp-work-desc">{w.desc}</p>
              </div>
            ))}
          </div>

          <p className="nhosp-collab-note">
            We collaborate with your architectural, operational, development and
            production teams. Construction, fabrication, hosting, third-party systems
            and manufacturing are scoped separately.
          </p>
        </section>

        {/* ── THE RIGHT TIME TO BRING US IN ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">THE RIGHT TIME TO BRING US IN</div>
          <h2 className="nhosp-h2">
            Wherever you are
            <br />
            in the journey.
          </h2>
          <p className="nhosp-sec-lead">
            You don’t need to have every detail figured out. We can shape the right
            scope around your property’s stage and ambition.
          </p>

          <div
            className={`nhosp-journey-grid ${
              activeJourney !== null ? `has-active active-${activeJourney}` : ''
            }`}
          >
            {JOURNEY_STAGES.map((stage, idx) => {
              const isExpanded = activeJourney === idx;
              const isNeutral = activeJourney !== null && !isExpanded;
              return (
                <div
                  key={stage.id}
                  className={`nhosp-journey-panel ${
                    isNeutral ? 'is-neutral' : stage.variant
                  } ${isExpanded ? 'is-expanded' : ''}`}
                >
                  <button
                    type="button"
                    className="nhosp-journey-trigger"
                    aria-expanded={isExpanded}
                    onClick={() => setActiveJourney(isExpanded ? null : idx)}
                  >
                    <span className="nhosp-journey-vertical fv2-mono">
                      {stage.vertical}
                    </span>

                    <div className="nhosp-journey-bottom">
                      <h3 className="nhosp-journey-title">{stage.title}</h3>

                      {isExpanded && (
                        <div className="nhosp-journey-extra">
                          <p>{stage.desc}</p>
                        </div>
                      )}

                      <div className="nhosp-journey-actions">
                        {isExpanded && (
                          <Link
                            to="/newquote?service=spatial-branding"
                            className="nhosp-journey-cta"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {stage.cta} <span aria-hidden="true">↗</span>
                          </Link>
                        )}
                        <span className="nhosp-journey-circle" aria-hidden="true">
                          {isExpanded ? '←' : '→'}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── WHERE WE WORK ── */}
        <section className="nhosp-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">WHERE WE WORK</div>
          <h2 className="nhosp-h2">
            Local insight.
            <br />
            Global ambition.
          </h2>
          <p className="nhosp-sec-lead">
            We welcome projects from independent hospitality businesses in India and
            internationally. Our design process is built for remote collaboration and
            locally coordinated execution.
          </p>

          <div className="nhosp-regions">
            <div className="nhosp-region-row">
              <div className="nhosp-region-name">
                <span className="nhosp-bar nhosp-bar--green">India</span>
              </div>
              <div className="nhosp-region-cities">
                Goa · Udaipur · Jaipur · Bengaluru · Mumbai · Uttarakhand
              </div>
              <p className="nhosp-region-desc">
                From heritage hotels and coastal resorts to destination retreats and
                urban boutique properties.
              </p>
            </div>

            <div className="nhosp-region-row">
              <div className="nhosp-region-name">
                <span className="nhosp-bar nhosp-bar--lavender">United States</span>
              </div>
              <div className="nhosp-region-cities">
                Miami · New York · Los Angeles · Palm Springs · San Diego
              </div>
              <p className="nhosp-region-desc">
                For independent hotel groups, lifestyle properties and hospitality
                developers.
              </p>
            </div>

            <div className="nhosp-region-row is-last">
              <div className="nhosp-region-name">
                <span className="nhosp-bar nhosp-bar--green">International</span>
              </div>
              <div className="nhosp-region-cities">
                Bali · Portugal · United Kingdom · Australia · Canada
              </div>
              <p className="nhosp-region-desc">
                For owners creating distinctive, design-led destinations with ambitions
                beyond one market.
              </p>
            </div>
          </div>
        </section>

        <V2TestimonialsSection />

        {/* ── GOOD TO KNOW ── */}
        <section className="nhosp-section nhosp-faq-section fv2-container">
          <div className="nhosp-eyebrow fv2-mono">GOOD TO KNOW</div>
          <h2 className="nhosp-h2">
            Questions,
            <br />
            answered.
          </h2>
          <p className="nhosp-sec-lead">
            A few things clients often want to know before starting a branding project.
          </p>

          <div className="nhosp-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="nhosp-faq-item">
                  <button
                    type="button"
                    className="nhosp-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="nhosp-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="nhosp-faq-a">{item.a}</p>}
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
