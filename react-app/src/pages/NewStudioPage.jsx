import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import { optImg } from '../utils/optimizeMedia';
import {
  MagnifyingGlassIcon,
  ChessKnightIcon,
  LaptopCursorIcon,
  StudioRocketIcon,
} from '../components/FigmaV2Illustrations';
import '../styles/figmaV2Shared.css';
import './NewStudioPage.css';

const CLIENT_AVATARS = [
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472768/drawingsboard/04-brand-pages/studio/studio_studio_about_04.jpg', 110),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472792/drawingsboard/04-brand-pages/studio/studio_studio_about_05.jpg', 110),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472772/drawingsboard/04-brand-pages/studio/studio_studio_about_06.jpg', 110),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472767/drawingsboard/04-brand-pages/studio/studio_studio_about_07.webp', 110),
];

const TEAM_MEMBERS = [
  {
    name: 'Vinayak Agarwal',
    role: 'Founder',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472771/drawingsboard/04-brand-pages/studio/studio_studio_about_10.jpg', 360),
  },
  {
    name: 'RajLaxmi',
    role: 'Brand Designer & illustrator',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472773/drawingsboard/04-brand-pages/studio/studio_studio_about_12.jpg', 360),
  },
  {
    name: 'Ajit Biswas',
    role: 'Web & App Developer',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472773/drawingsboard/04-brand-pages/studio/studio_studio_about_13.jpg', 360),
  },
  {
    name: 'Vrund Patel',
    role: 'Web & App Developer',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472793/drawingsboard/04-brand-pages/studio/studio_vrund_patel.jpg', 360),
  },
  {
    name: 'Jane Taylor',
    role: 'UI/UX Designer',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472799/drawingsboard/04-brand-pages/studio/studio_studio_about_14.jpg', 360),
  },
  {
    name: 'Michael Wilson',
    role: 'Photographer',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472796/drawingsboard/04-brand-pages/studio/studio_studio_about_15.jpg', 360),
  },
  {
    name: 'Trisha Agarwal',
    role: 'Brand Designer',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472775/drawingsboard/04-brand-pages/studio/studio_studio_about_16.jpg', 360),
  },
  {
    name: 'Omisha Ghandi',
    role: 'Creative Head',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472758/drawingsboard/04-brand-pages/studio/studio_omisha_ghandi.webp', 360),
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Research',
    desc: 'We uncover your business goals, target audience insights, and market challenges through deep research and strategic exploration.',
    Icon: MagnifyingGlassIcon,
    align: 'icon-left',
    iconWidth: 81,
  },
  {
    num: '02',
    title: 'Strategy & Concept',
    desc: 'We develop a clear positioning strategy, visual architecture, and creative direction precisely aligned with your brand vision.',
    Icon: ChessKnightIcon,
    align: 'icon-right',
    iconWidth: 68,
  },
  {
    num: '03',
    title: 'Design & Build',
    desc: 'We craft thoughtful visual identities, tactile packaging, and bring them to life with clean, high-performance web engineering.',
    Icon: LaptopCursorIcon,
    align: 'icon-left',
    iconWidth: 92,
  },
  {
    num: '04',
    title: 'Deliver & Support',
    desc: 'We launch your project smoothly across all touchpoints and provide ongoing strategic support for long-term growth.',
    Icon: StudioRocketIcon,
    align: 'icon-right',
    iconWidth: 90,
  },
];

const ROSTER_PILLS = [
  { label: 'Soul Brew', cls: 'is-green nstd-pill-soul' },
  { label: 'AFTER8', cls: 'is-white nstd-pill-after8' },
  { label: 'Lumen & Co.', cls: 'is-lavender nstd-pill-lumen' },
  { label: 'Alder\nEssentials', cls: 'is-dark nstd-pill-alder' },
  { label: 'Krona\nStudio', cls: 'is-cream nstd-pill-krona' },
  { label: 'Good\nProtein', cls: 'is-green nstd-pill-good' },
  { label: 'Nectar\nSpirits', cls: 'is-dark nstd-pill-nectar' },
  { label: 'Oras Plant', cls: 'is-cream nstd-pill-oras' },
];

export default function NewStudioPage() {
  const [activeTeam, setActiveTeam] = useState(0);
  const currentMember = TEAM_MEMBERS[activeTeam];

  const handleNextTeam = () => {
    setActiveTeam((i) => (i + 1) % TEAM_MEMBERS.length);
  };

  return (
    <div className="fv2-scope">
      <V2Navbar />
      <main className="newstudio-page">
        <div className="fv2-container">
          {/* Hero + Client Confidence */}
          <section className="nstd-hero-grid">
            <div>
              <div className="fv2-mono nstd-eyebrow">ABOUT THE STUDIO / ARCHITECTURAL DISCIPLINE &amp; PURE TYPOGRAPHY</div>
              <h1 className="nstd-h1">
                Built on architectural discipline, pure typography &amp; clean code.
              </h1>
              <p className="nstd-lead">
                The Drawing Board exists to close a frustrating gap: extraordinary products held down by ordinary branding. We help ambitious founders build brands that stand out without losing clarity, conviction, or scale.
              </p>
              <p className="nstd-lead">
                We’re a creative engineering studio built for brands that want more than surface-level design. With deep roots in strategy, branding, digital engineering, and commercial photography - we bring clarity, beauty, and measurable impact to every project.
              </p>
              <Link to="/newquote" className="fv2-btn-primary nstd-hero-cta">
                Get Quote <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div style={{ marginTop: 28 }}>
              <div className="fv2-mono nstd-eyebrow">CLIENT CONFIDENCE &amp; REPUTATION</div>
              <div className="nstd-avatars-wrap">
                {CLIENT_AVATARS.map((src, idx) => (
                  <img key={src} src={src} alt={`Client ${idx + 1}`} width="52" height="52" decoding="async" className="nstd-avatar" />
                ))}
                <div className="nstd-avatar-badge">
                  65+
                  <svg className="nstd-badge-rays" viewBox="0 0 28 22" fill="none" aria-hidden="true">
                    <line x1="6" y1="16" x2="2" y2="5" stroke="#32157A" strokeWidth="2.8" strokeLinecap="round" />
                    <line x1="15" y1="14" x2="18" y2="2" stroke="#32157A" strokeWidth="2.8" strokeLinecap="round" />
                    <line x1="21" y1="20" x2="27" y2="14" stroke="#32157A" strokeWidth="2.8" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="nstd-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <h2 className="nstd-h2">
                Trusted by founders &amp; brands <span className="fv2-mark-green">worldwide.</span>
              </h2>
              <p className="nstd-lead" style={{ marginBottom: 0 }}>
                Senior-led team delivering brand identity, custom web engineering, and commercial creative direction.
              </p>
            </div>
          </section>

          {/* KPI Metrics + Studio Environment Photo */}
          <section className="nstd-section">
            <div className="nstd-metrics-grid">
              <div>
                <div className="nstd-metric-num">50 +</div>
                <div className="nstd-metric-lbl">Brands Launched</div>
              </div>
              <div>
                <div className="nstd-metric-num">120 +</div>
                <div className="nstd-metric-lbl">Projects Delivered</div>
              </div>
              <div>
                <div className="nstd-metric-num">3×</div>
                <div className="nstd-metric-lbl">Avg. Engagement Growth</div>
              </div>
              <div>
                <div className="nstd-metric-num">4.9 / 5</div>
                <div className="nstd-metric-lbl">Client Satisfaction Rating</div>
              </div>
            </div>

            <div className="nstd-shoot-photo-wrap">
              <img
                src={optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472779/drawingsboard/04-brand-pages/studio/studio_studio_about_09.jpg', 700)}
                alt="Commercial food photography and packaging production"
                className="nstd-shoot-photo"
                width="700"
                height="467"
                loading="lazy"
                decoding="async"
              />
            </div>
          </section>

          {/* Philosophy / Vision & Mission */}
          <section className="nstd-section">
            <div className="fv2-mono nstd-eyebrow">OUR PHILOSOPHY</div>
            <h2 className="nstd-h2">Strategy-Led, Design-Driven, Human-Focused.</h2>
            <p className="nstd-lead">
              To shape a world where brands inspire, connect, and create meaningful impact.
            </p>

            <div className="nstd-vm-grid">
              <article className="nstd-vm-card is-green">
                <div className="fv2-mono nstd-eyebrow">OUR VISION</div>
                <h3 className="nstd-vm-title">Meaningful Visual Impact &amp; Authentic Connection</h3>
                <p className="nstd-vm-body">
                  To shape a world where brands inspire, connect, and create meaningful impact - through intentional design, authentic storytelling, and purposeful digital experiences.
                </p>
              </article>

              <article className="nstd-vm-card is-lavender">
                <div className="fv2-mono nstd-eyebrow">OUR MISSION</div>
                <h3 className="nstd-vm-title">Empowering Forward-Thinking Businesses</h3>
                <p className="nstd-vm-body">
                  We help forward-thinking businesses bring their vision to life through strategy-led branding, human-centered design, scalable development, and powerful commercial photography.
                </p>
              </article>
            </div>
          </section>

          {/* Process 01..04 */}
          <section className="nstd-section">
            <div className="fv2-mono nstd-eyebrow">OUR PROCESS</div>
            <h2 className="nstd-h2">
              From Idea to
              <br />
              Execution,
              <br />
              <span className="fv2-mark-green">Step by Step.</span>
            </h2>
            <p className="nstd-lead">
              A clear and collaborative journey that turns your vision into thoughtful strategy, bold design, and powerful code.
            </p>

            <div className="nstd-process-list">
              {PROCESS_STEPS.map((step) => {
                const IconComp = step.Icon;
                return (
                  <article key={step.num} className="nstd-process-item">
                    <div className={`nstd-proc-header ${step.align}`}>
                      <div className="nstd-proc-icon-slot">
                        <IconComp className="nstd-proc-icon" style={{ width: step.iconWidth }} />
                      </div>
                      <div className="nstd-proc-text-slot">
                        <div className="fv2-mono nstd-proc-num">{step.num}</div>
                        <h3 className="nstd-proc-title">{step.title}</h3>
                      </div>
                    </div>
                    <p className="nstd-proc-desc">{step.desc}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Our Team Interactive */}
          <section className="nstd-section">
            <div className="fv2-mono nstd-eyebrow">OUR TEAM</div>
            <h2 className="nstd-h2">The People Behind the Craft.</h2>
            <p className="nstd-lead">
              A diverse mix of strategists, designers, developers, and creators - united by curiosity, craft and care.
            </p>

            <div className="nstd-team-spotlight">
              <img
                src={currentMember.image}
                alt={currentMember.name}
                width="168"
                height="200"
                loading="lazy"
                decoding="async"
                className="nstd-team-hero-img"
              />
              <div className="nstd-team-info">
                <h3 className="nstd-team-name">{currentMember.name}</h3>
                <p className="nstd-team-role">{currentMember.role}</p>
              </div>
            </div>

            <div className="nstd-team-thumbs" role="tablist" aria-label="Studio team members">
              {TEAM_MEMBERS.map((member, idx) => (
                <button
                  key={member.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTeam}
                  aria-label={`${member.name} — ${member.role}`}
                  className={`nstd-thumb-btn ${idx === activeTeam ? 'is-active' : ''}`}
                  onClick={() => setActiveTeam(idx)}
                >
                  <img src={member.image} alt={member.name} width="82" height="82" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>

            <div className="nstd-team-nav">
              <button
                type="button"
                className="nstd-team-arrow"
                onClick={handleNextTeam}
                aria-label="Next team member"
              >
                →
              </button>
            </div>
          </section>

          {/* Selected Client Roster */}
          <section className="nstd-section">
            <div className="fv2-mono nstd-eyebrow">SELECTED CLIENT ROSTER</div>
            <h2 className="nstd-h2">Brands that trust our studio architecture.</h2>
            <p className="nstd-lead">
              Partnering with seed-stage innovators though established global industry leaders.
            </p>

            <div className="nstd-roster-stage">
              {ROSTER_PILLS.map((pill) => (
                <div
                  key={pill.label}
                  className={`nstd-roster-pill ${pill.cls}`}
                >
                  {pill.label}
                </div>
              ))}

              <div className="nstd-picco-orbit">
                <svg className="nstd-orbit-svg" viewBox="0 0 340 120" fill="none" aria-hidden="true">
                  <line x1="26" y1="30" x2="10" y2="14" stroke="#32157A" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="42" y1="22" x2="36" y2="4" stroke="#32157A" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="16" y1="45" x2="4" y2="40" stroke="#32157A" strokeWidth="3.2" strokeLinecap="round" />
                  <ellipse
                    cx="170"
                    cy="62"
                    rx="162"
                    ry="42"
                    transform="rotate(-8 170 62)"
                    stroke="#32157A"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M294 56L299 70L313 75L299 80L294 94L289 80L275 75L289 70Z"
                    fill="#CCDF28"
                    stroke="#32157A"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="nstd-roster-pill is-lavender">Picco Gelato</div>
              </div>
            </div>
          </section>
        </div>

        <V2TestimonialsSection />
      </main>
      <EditorialFooter />
    </div>
  );
}
