import React from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import EditorialFooter from '../components/EditorialFooter';
import '../styles/figmaV2Shared.css';
import './NewSpatialPage.css';

const WHERE_WE_WORK = [
  {
    tag: 'STAY',
    title: 'Hotels &\nhospitality',
    sub: 'Arrival to check-out',
    variant: 'is-indigo',
  },
  {
    tag: 'GATHER',
    title: 'Restaurants\n& cafes',
    sub: 'Dining with identity',
    variant: 'is-cream',
  },
  {
    tag: 'DISCOVER',
    title: 'Retail &\nshowrooms',
    sub: 'Spaces that sell',
    variant: 'is-lavender',
  },
  {
    tag: 'WORK',
    title: 'Commercial\nspaces',
    sub: 'Places to connect',
    variant: 'is-green',
  },
];

const DIMENSIONS = [
  {
    title: 'Spatial strategy',
    desc: 'Audience, journey, zoning and the role each space needs to play.',
    variant: 'is-cream',
  },
  {
    title: 'Interior direction',
    desc: 'Concepts for layout, materials, lighting, colour and atmosphere.',
    variant: 'is-lavender',
  },
  {
    title: 'Environmental branding',
    desc: 'Signage, wayfinding, graphics and brand moments in the space.',
    variant: 'is-green',
  },
  {
    title: 'Bespoke touchpoints',
    desc: 'Fixtures, menus, room collateral and details that make it yours.',
    variant: 'is-indigo',
  },
  {
    title: '3D visualisation',
    desc: 'Visual previews to communicate and refine the direction before build.',
    variant: 'is-cream',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Make the value clear',
    desc: 'Translate technical complexity into a positioning and visual language buyers can understand.',
    variant: 'is-green',
  },
  {
    num: '02',
    title: 'Make the experience\nconsistent',
    desc: 'Connect marketing, onboarding and product interfaces so they feel like the same company.',
    variant: 'is-lavender',
  },
  {
    num: '03',
    title: 'Build for the next\nrelease.',
    desc: 'Document reusable components and design decisions so your team can extend the system rather than start over.',
    variant: 'is-cream',
  },
];

export default function NewSpatialPage() {
  useSEO({
    title: 'Spatial Branding & Commercial Interiors — The Drawing Board',
    description:
      'We turn commercial spaces into brand experiences — connecting interiors, identity, signage, and bespoke touchpoints people remember.',
    canonical: 'https://drawingsboard.com/newspatial',
  });

  return (
    <div className="fv2-scope newspatial-page">
      <V2Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="nsp-hero fv2-container">
          <div className="nsp-eyebrow fv2-mono">SPATIAL BRANDING</div>
          <h1 className="nsp-h1">
            Make space
            <br />
            mean Something.
          </h1>
          <p className="nsp-lead">
            We turn commercial spaces into brand experiences - connecting interiors,
            identity and the details people remember.
          </p>

          <div className="nsp-cta-row">
            <Link to="/newquote?service=guidance" className="fv2-btn-primary">
              Get a quote <span aria-hidden="true">↗</span>
            </Link>
            <a href="#selected-spaces" className="fv2-btn-outline">
              Explore our work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="nsp-hero-media">
            <img
              src="/figma-v2/spatial_hero.jpg"
              alt="Custom branded retail and commercial interior space"
              width="685"
              height="733"
              fetchPriority="high"
              decoding="async"
              className="nsp-hero-img"
            />
          </div>
        </section>

        {/* ── WHERE WE WORK ── */}
        <section className="nsp-section fv2-container">
          <div className="nsp-eyebrow fv2-mono">WHERE WE WORK</div>
          <h2 className="nsp-h2">
            Spaces with a reason
            <br />
            to remember.
          </h2>
          <p className="nsp-sec-lead">
            We partner with ambitious businesses to shape physical environments that
            feel unmistakably theirs - and work beautifully for the people inside them.
          </p>

          <div className="nsp-work-grid">
            {WHERE_WE_WORK.map((item) => (
              <article key={item.tag} className={`nsp-work-card ${item.variant}`}>
                <div>
                  <div className="nsp-work-tag fv2-mono">{item.tag}</div>
                  <h3 className="nsp-work-title">{item.title}</h3>
                </div>
                <div className="nsp-work-sub">{item.sub}</div>
              </article>
            ))}
          </div>
        </section>

        {/* ── WHAT WE BRING TO THE SPACE ── */}
        <section className="nsp-section fv2-container">
          <div className="nsp-eyebrow fv2-mono">WHAT WE BRING TO THE SPACE</div>
          <h2 className="nsp-h2">
            One vision.
            <br />
            Five dimensions.
          </h2>
          <p className="nsp-sec-lead">
            From the first spatial idea to the last brand touchpoint, we connect the
            pieces into one coherent experience.
          </p>

          <div className="nsp-dims-list">
            {DIMENSIONS.map((d) => (
              <article key={d.title} className={`nsp-dim-card ${d.variant}`}>
                <h3 className="nsp-dim-title">{d.title}</h3>
                <p className="nsp-dim-desc">{d.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── SELECTED SPACES ── */}
        <section id="selected-spaces" className="nsp-section fv2-container">
          <div className="nsp-eyebrow fv2-mono">SELECTED SPACES</div>
          <h2 className="nsp-h2">
            Good spaces do
            <br />
            more than look good.
          </h2>
          <p className="nsp-sec-lead">
            A glimpse of how identity can move beyond a logo and become something
            people can experience.
          </p>

          <div className="nsp-spaces-grid">
            <figure className="nsp-space-figure">
              <img
                src="/figma-v2/spatial_space_1.jpg"
                alt="Hospitality lounge and dining alcove with warm architectural arches"
                width="639"
                height="759"
                loading="lazy"
                decoding="async"
                className="nsp-space-img"
              />
            </figure>
            <figure className="nsp-space-figure">
              <img
                src="/figma-v2/spatial_space_2.jpg"
                alt="Sculptural showroom and contemporary lounge interior"
                width="637"
                height="847"
                loading="lazy"
                decoding="async"
                className="nsp-space-img"
              />
            </figure>
          </div>
        </section>

        {/* ── OUR PROCESS ── */}
        <section className="nsp-section fv2-container">
          <div className="nsp-eyebrow fv2-mono">OUR PROCESS</div>
          <h2 className="nsp-h2">
            From first thought
            <br />
            to a place of its own.
          </h2>
          <p className="nsp-sec-lead">
            A collaborative process keeps the strategy, creative decisions and
            project team moving in the same direction.
          </p>

          <div className="nsp-process-list">
            {PROCESS_STEPS.map((st) => (
              <div key={st.num} className="nsp-process-item">
                <div className="nsp-process-num">{st.num}</div>
                <article className={`nsp-process-card ${st.variant}`}>
                  <h3 className="nsp-process-title">{st.title}</h3>
                  <p className="nsp-process-desc">{st.desc}</p>
                </article>
              </div>
            ))}
          </div>
        </section>
      </main>

      <V2TestimonialsSection />

      <EditorialFooter />
    </div>
  );
}
