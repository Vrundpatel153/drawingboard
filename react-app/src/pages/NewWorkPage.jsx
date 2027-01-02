import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import V2Navbar from '../components/V2Navbar';
import V2TestimonialsSection from '../components/V2TestimonialsSection';
import EditorialFooter from '../components/EditorialFooter';
import useSEO from '../hooks/useSEO';
import projectsData from '../data/projectsData.json';
import saasProjectsData from '../data/saasProjectsData.json';
import { SHIPPED_WEB_BUILDS } from '../data/webBuildsData';
import { optImg } from '../utils/optimizeMedia';
import './NewWorkPage.css';

const FILTER_TABS = [
  { id: 'all', label: 'All projects' },
  { id: 'saas', label: 'SaaS branding' },
  { id: 'branding', label: 'Branding' },
  { id: 'real-estate', label: 'Real estate' },
  { id: 'spatial', label: 'Spatial Work' },
  { id: 'food', label: 'Food' },
  { id: 'skincare', label: 'Skin care' },
  { id: 'wellness', label: 'Health & Wellness' },
  { id: 'web', label: 'Web & Digital' },
  { id: 'packaging', label: 'Packaging' }
];

const FIGMA_PRIORITY_SLUGS = [
  'after8®---reimagining-intimacy-for-a-new-generation.',
  'ajumma-kitchen-modern-asian-bistro',
  'forte-luxury-architecture-brand-identity',
  'dabbo-madrid-hot-dog-coffee-branding',
  'matcha-club-brand-identity'
];

const FIGMA_OVERRIDES = {
  'after8®---reimagining-intimacy-for-a-new-generation.': {
    tag: 'BRAND IDENTITY',
    title: 'After 8 Reimagining Intimacy FOR A NEW Generation.',
    description: 'Strategic brand identity, packaging design, and digital engineering.',
    assetsCount: 20
  },
  'ajumma-kitchen-modern-asian-bistro': {
    tag: 'PACKAGING DESIGN',
    title: 'Ajumma Kitchen Modern Asian Bistro',
    description: 'Strategic brand identity, packaging design, and digital engineering.',
    assetsCount: 21
  },
  'forte-luxury-architecture-brand-identity': {
    tag: 'REAL ESTATE',
    title: 'Forte - Luxury architecture & Real estate brand identity',
    description: 'Luxury brand identity for Forte, combining architectural elegance, refined typography and premium visual collaterals.',
    assetsCount: 15
  },
  'dabbo-madrid-hot-dog-coffee-branding': {
    tag: 'FOOD',
    title: 'Dabbo - Madrid street foot hot dog & specialty coffee packaging',
    description: 'Bold retro identity with custom hot dog packaging, takeaway boxes and specialty coffee cups for Madrid street food.',
    assetsCount: 10
  },
  'matcha-club-brand-identity': {
    tag: 'FOOD',
    title: 'Matcha Club - Mindful Ritual & character-driven brand identity',
    description: 'Character-led matcha identity featuring mindful packaging, vibrant storytelling and organic visual aesthetics.',
    assetsCount: 16
  }
};

const CARD_TONES = ['nw-card--lime', 'nw-card--lavender', 'nw-card--purple'];

export default function NewWorkPage() {
  useSEO({
    title: 'Selected Work & Case Studies | The Drawing Board',
    description: 'Proof over promises. Explore 81 case studies across brand identity, structural packaging, SaaS UI/UX, and web development.',
    canonical: 'https://drawingsboard.com/newwork'
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const [filter, setFilter] = useState(initialFilter);
  const [webSubFilter, setWebSubFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const paramFilter = searchParams.get('filter');
    if (paramFilter) setFilter(paramFilter);
  }, [searchParams]);

  const handleFilterChange = (id) => {
    setFilter(id);
    setVisibleCount(12);
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: id });
    }
  };

  const allCombinedProjects = useMemo(() => {
    const baseProjects = projectsData.filter(
      (p) => (!p.slug || !p.slug.startsWith('saas-')) && (p.category !== 'spatial' || (p.slug && p.slug.includes('orient')))
    );
    const formattedSaas = saasProjectsData.map((sp) => ({
      slug: `saas-${sp.slug}`,
      title: `${sp.title} — ${sp.tag}`,
      category: 'saas',
      tag: 'SAAS BRANDING',
      description: sp.shortDescription || sp.description,
      coverImage: sp.coverImage,
      isSaas: true,
      images: sp.images,
      imageCount: sp.imageCount || 1
    }));
    const formattedShippedWeb = SHIPPED_WEB_BUILDS.map((wb) => ({
      slug: wb.slug,
      title: wb.title,
      category: 'web',
      webSubCat: wb.cat,
      tag: `WEB & DIGITAL // ${wb.label}`,
      description: wb.description,
      coverImage: wb.img,
      externalUrl: wb.href,
      isShippedWeb: true
    }));
    return [...baseProjects, ...formattedSaas, ...formattedShippedWeb];
  }, []);

  const filteredProjects = useMemo(() => {
    const list = allCombinedProjects.filter((p) => {
      if (filter === 'all') return !p.isShippedWeb;
      if (filter === 'saas') return p.category === 'saas' || (p.tag && p.tag.toUpperCase().includes('SAAS'));
      if (filter === 'real-estate') {
        return (
          p.category === 'real-estate' ||
          (p.tag && (p.tag.includes('REAL ESTATE') || p.tag.includes('RESIDENTIAL') || p.tag.includes('PROPERTY') || (p.tag.includes('ARCHITECTURE') && !p.tag.includes('PACKAGING ARCHITECTURE')))) ||
          ['forte', 'high-life', 'orient', 'krona'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'branding') {
        return (
          p.category === 'branding' ||
          (p.tag && p.tag.includes('BRANDING')) ||
          (p.slug || '').includes('yaad') ||
          (p.slug || '').includes('dorada') ||
          (p.slug || '').includes('elsewhere') ||
          ['gloopy', 'bunzo', 'chai-to', 'brite-harvest', 'gusto', 'dabbo', 'forte', 'high-life'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'spatial') {
        return (
          p.category === 'spatial' ||
          (p.tag && (p.tag.includes('SPATIAL') || p.tag.includes('ENVIRONMENT') || p.tag.includes('INTERIOR') || p.tag.includes('ARCHITECTURE'))) ||
          ['rustic', 'rooted', 'arcomi', 'boho', 'ouur', 'maison', 'bakery', 'ghalia', 'orient'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'food') {
        return (
          p.category === 'food' ||
          (p.tag && (p.tag.includes('FOOD') || p.tag.includes('BEVERAGE') || p.tag.includes('RESTAURANT') || p.tag.includes('CAFE'))) ||
          ['pronto', 'matcha', 'murami', 'soul-brew', 'coastal-buns', 'dorada', 'elsewhere', 'gloopy', 'bunzo', 'bonta', 'dabbo'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'skincare') {
        return (
          p.category === 'skincare' ||
          p.category === 'skin care' ||
          (p.tag && (p.tag.includes('SKIN') || p.tag.includes('NAIL') || p.tag.includes('BEAUTY') || p.tag.includes('BODY'))) ||
          ['blank-body', 'crystal-nail-care-brand', 'rest-religion', 'barely', 'sage', 'iva'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'wellness') {
        return (
          p.category === 'wellness' ||
          p.category === 'health' ||
          (p.tag && (p.tag.includes('HEALTH') || p.tag.includes('WELLNESS') || p.tag.includes('TELEHEALTH'))) ||
          ['brave-rx', 'yaad'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'packaging') {
        return (
          p.category === 'packaging' ||
          (p.tag && p.tag.includes('PACKAGING')) ||
          ['crystal-nail-care-brand', 'blank-body', 'rest-religion', 'yaad', 'barely', 'sage', 'iva', 'coastal-buns', 'toodaloo', 'kame', 'dorada', 'elsewhere', 'gloopy', 'bunzo', 'chai-to', 'brite-harvest', 'bonta', 'gusto', 'dabbo'].some((s) => (p.slug || '').includes(s))
        );
      }
      if (filter === 'web') {
        const isWeb = p.category === 'web' || (p.tag && (p.tag.includes('WEB') || p.tag.includes('UI UX')));
        if (!isWeb) return false;
        if (webSubFilter === 'all') return true;
        const inferredSub = p.webSubCat || ((p.slug || '').includes('shopify') ? 'ecommerce' : 'native');
        return inferredSub === webSubFilter;
      }
      return true;
    });

    if (filter === 'all') {
      const priorityMap = new Map(FIGMA_PRIORITY_SLUGS.map((s, i) => [s, i]));
      const prioritized = [];
      const rest = [];
      list.forEach((p) => {
        if (priorityMap.has(p.slug)) prioritized.push(p);
        else rest.push(p);
      });
      prioritized.sort((a, b) => priorityMap.get(a.slug) - priorityMap.get(b.slug));
      return [...prioritized, ...rest];
    }

    return list;
  }, [allCombinedProjects, filter, webSubFilter]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  return (
    <div className="nw-page">
      <V2Navbar />

      <main className="nw-container">
        <div className="nw-hero">
          <div className="nw-eyebrow">WORK</div>
          <h1 className="nw-title">
            Proof over
            <br />
            Promises.
          </h1>
          <p className="nw-subtitle">
            Explore our work in brand identity, packaging and digital experiences.
          </p>
          <div className="nw-cta-row">
            <Link to="/newquote" className="nw-btn-primary">
              Get a quote ↗
            </Link>
            <a href="#newwork-grid" className="nw-btn-outline">
              Explore our work ↓
            </a>
          </div>
        </div>

        <nav className="nw-tabs-wrap" aria-label="Work category filters">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nw-tab ${filter === tab.id ? 'is-active' : ''}`}
              onClick={() => handleFilterChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {filter === 'web' && (
          <div className="nw-subtabs" role="group" aria-label="Web build type">
            {[
              { id: 'all', label: 'All Web' },
              { id: 'native', label: 'Native Code' },
              { id: 'nocode', label: 'No Code' },
              { id: 'ecommerce', label: 'E-commerce' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                className={`nw-subtab ${webSubFilter === st.id ? 'is-active' : ''}`}
                onClick={() => setWebSubFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        )}

        <div className="nw-count">
          [ {filteredProjects.length} CASE STUDIES ]
        </div>

        <section id="newwork-grid" className="nw-grid" aria-label="Case studies">
          {visibleProjects.map((proj, idx) => {
            const ov = FIGMA_OVERRIDES[proj.slug];
            const eyebrow = ov?.tag || proj.tag || (proj.category || 'CASE STUDY').toUpperCase();
            const title = ov?.title || proj.title;
            const description = ov?.description || proj.description;
            const assetsCount = ov?.assetsCount || proj.imageCount || (proj.images ? proj.images.length : 1);
            const toneClass = CARD_TONES[idx % CARD_TONES.length];

            const cardBody = (
              <>
                <div className="nw-card-eyebrow">{eyebrow}</div>
                <div className="nw-card-img-wrap">
                  <img
                    src={optImg(proj.coverImage, 560)}
                    alt={title}
                    className="nw-card-img"
                    width="560"
                    height="350"
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
                <h2 className="nw-card-title">{title}</h2>
                {description && <p className="nw-card-desc">{description}</p>}
                <div className="nw-card-meta">
                  {proj.isShippedWeb
                    ? 'VIEW LIVE BUILD ↗'
                    : `${assetsCount} REAL ASSETS →`}
                </div>
              </>
            );

            if (proj.isShippedWeb && proj.externalUrl) {
              return (
                <a
                  key={proj.slug || idx}
                  href={proj.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`nw-card ${toneClass}`}
                >
                  {cardBody}
                </a>
              );
            }

            return (
              <Link
                key={proj.slug || idx}
                to={`/newwork/${encodeURIComponent(proj.slug)}`}
                className={`nw-card ${toneClass}`}
              >
                {cardBody}
              </Link>
            );
          })}
        </section>

        {visibleCount < filteredProjects.length && (
          <div className="nw-load-more">
            <button
              type="button"
              className="nw-btn-outline"
              onClick={() => setVisibleCount((c) => c + 12)}
            >
              Show more case studies ({filteredProjects.length - visibleCount} remaining) ↓
            </button>
          </div>
        )}
      </main>

      <V2TestimonialsSection />

      <EditorialFooter />
    </div>
  );
}
