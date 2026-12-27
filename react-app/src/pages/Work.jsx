import React, { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RegistrationMarks from '../components/RegistrationMarks';
import StickyMobileCTA from '../components/StickyMobileCTA';
import ArrowIcon from '../components/ArrowIcon';
import projectsData from '../data/projectsData.json';
import saasProjectsData from '../data/saasProjectsData.json';
import { SHIPPED_WEB_BUILDS } from '../data/webBuildsData';
import { usePageAnimations } from '../hooks/usePageAnimations';
import ProjectAssetModal from '../components/ProjectAssetModal';


export default function Work() {
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') || 'all';
  const [filter, setFilter] = useState(initialFilter);
  const [webSubFilter, setWebSubFilter] = useState('all');
  const [modalProject, setModalProject] = useState(null);
  const [modalIndex, setModalIndex] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    const paramFilter = searchParams.get('filter');
    if (paramFilter) {
      setFilter(paramFilter);
    }
  }, [searchParams]);

  const openAssetModal = (proj, idx = 0) => {
    setModalProject(proj);
    setModalIndex(idx);
  };

  usePageAnimations(pageRef);

  const allCombinedProjects = React.useMemo(() => {
    // Exclude saas-* items and spatial items, keeping orient-developers which is commercial real estate
    const baseProjects = projectsData.filter(p => (!p.slug || !p.slug.startsWith('saas-')) && (p.category !== 'spatial' || (p.slug && p.slug.includes('orient'))));
    const formattedSaas = saasProjectsData.map(sp => ({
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
    const formattedShippedWeb = SHIPPED_WEB_BUILDS.map(wb => ({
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

  const filteredProjects = React.useMemo(() => {
    let list = allCombinedProjects.filter(p => {
      if (filter === 'all') return !p.isShippedWeb;
      if (filter === 'saas') return p.category === 'saas' || (p.tag && p.tag.toUpperCase().includes('SAAS'));
      if (filter === 'real-estate') return p.category === 'real-estate' || (p.tag && (p.tag.includes('REAL ESTATE') || p.tag.includes('RESIDENTIAL') || p.tag.includes('PROPERTY') || (p.tag.includes('ARCHITECTURE') && !p.tag.includes('PACKAGING ARCHITECTURE')))) || ['forte', 'high-life', 'orient', 'krona'].some(s => (p.slug || '').includes(s));
      if (filter === 'branding') return p.category === 'branding' || (p.tag && p.tag.includes('BRANDING')) || (p.slug || '').includes('yaad') || (p.slug || '').includes('dorada') || (p.slug || '').includes('elsewhere') || ['gloopy', 'bunzo', 'chai-to', 'brite-harvest', 'gusto', 'dabbo', 'forte', 'high-life'].some(s => (p.slug || '').includes(s));
      if (filter === 'spatial') return p.category === 'spatial' || (p.tag && (p.tag.includes('SPATIAL') || p.tag.includes('ENVIRONMENT') || p.tag.includes('INTERIOR') || p.tag.includes('ARCHITECTURE'))) || ['rustic', 'rooted', 'arcomi', 'boho', 'ouur', 'maison', 'bakery', 'ghalia', 'orient'].some(s => (p.slug || '').includes(s));
      if (filter === 'food') return p.category === 'food' || (p.tag && (p.tag.includes('FOOD') || p.tag.includes('BEVERAGE') || p.tag.includes('RESTAURANT') || p.tag.includes('CAFE'))) || ['pronto', 'matcha', 'murami', 'soul-brew', 'coastal-buns', 'dorada', 'elsewhere', 'gloopy', 'bunzo', 'bonta', 'dabbo'].some(s => (p.slug || '').includes(s));
      if (filter === 'skincare') return p.category === 'skincare' || p.category === 'skin care' || (p.tag && (p.tag.includes('SKIN') || p.tag.includes('NAIL') || p.tag.includes('BEAUTY') || p.tag.includes('BODY'))) || ['blank-body', 'crystal-nail-care-brand', 'rest-religion', 'barely', 'sage', 'iva'].some(s => (p.slug || '').includes(s));
      if (filter === 'wellness') return p.category === 'wellness' || p.category === 'health' || (p.tag && (p.tag.includes('HEALTH') || p.tag.includes('WELLNESS') || p.tag.includes('TELEHEALTH'))) || ['brave-rx', 'yaad'].some(s => (p.slug || '').includes(s));
      if (filter === 'packaging') return p.category === 'packaging' || (p.tag && p.tag.includes('PACKAGING')) || ['crystal-nail-care-brand', 'blank-body', 'rest-religion', 'yaad', 'barely', 'sage', 'iva', 'coastal-buns', 'toodaloo', 'kame', 'dorada', 'elsewhere', 'gloopy', 'bunzo', 'chai-to', 'brite-harvest', 'bonta', 'gusto', 'dabbo'].some(s => (p.slug || '').includes(s));
      if (filter === 'web') {
        const isWeb = p.category === 'web' || (p.tag && (p.tag.includes('WEB') || p.tag.includes('UI UX')));
        if (!isWeb) return false;
        if (webSubFilter === 'all') return true;
        const inferredSub = p.webSubCat || ((p.slug || '').includes('shopify') ? 'ecommerce' : 'native');
        return inferredSub === webSubFilter;
      }
      if (filter === 'photography') return p.category === 'photography' || (p.tag && p.tag.includes('PHOTO'));
      return true;
    });

    if (filter === 'real-estate') {
      const realEstatePriority = [
        'forte-luxury-architecture-brand-identity',
        'high-life-residences',
        'orient-developers-spatial-branding',
        'krona-architecture-studio'
      ];
      const priorityMap = new Map(realEstatePriority.map((s, idx) => [s, idx]));
      const prioritized = [];
      const remaining = [];
      list.forEach(p => {
        if (priorityMap.has(p.slug)) prioritized.push(p);
        else remaining.push(p);
      });
      prioritized.sort((a, b) => priorityMap.get(a.slug) - priorityMap.get(b.slug));
      return [...prioritized, ...remaining];
    }

    if (filter === 'packaging') {
      const packagingPriority = [
        'bonta-gelato-outdoor-packaging-branding',
        'dabbo-madrid-hot-dog-coffee-branding',
        'gusto-handcrafted-pottery-brand-identity',
        'toodaloo-superfood-snack-packaging',
        'kame-hot-sauce-packaging',
        'yala-greek-ice-cream-packaging',
        'reel-paper-eco-packaging',
        'banam-banana-water-packaging',
        'morning-grain-snack-packaging',
        'blank-body',
        'crystal-nail-care-brand',
        'rest-religion',
        'iva-professional-nail-care-packaging'
      ];
      const priorityMap = new Map(packagingPriority.map((s, idx) => [s, idx]));
      const prioritized = [];
      const remaining = [];
      list.forEach(p => {
        if (priorityMap.has(p.slug)) prioritized.push(p);
        else remaining.push(p);
      });
      prioritized.sort((a, b) => priorityMap.get(a.slug) - priorityMap.get(b.slug));
      return [...prioritized, ...remaining];
    }

    if (filter === 'all') {
      const topItems = [];
      const restItems = [];
      list.forEach(p => {
        const isAfter8 = (p.slug || '').includes('after8');
        const isAjumma = (p.slug || '').includes('ajumma');
        if (isAfter8 || isAjumma) {
          topItems.push(p);
        } else {
          restItems.push(p);
        }
      });
      topItems.sort((a, b) => {
        const aIsAfter8 = (a.slug || '').includes('after8');
        const bIsAfter8 = (b.slug || '').includes('after8');
        if (aIsAfter8 && !bIsAfter8) return -1;
        if (!aIsAfter8 && bIsAfter8) return 1;
        return 0;
      });
      return [...topItems, ...restItems];
    }

    return list;
  }, [allCombinedProjects, filter, webSubFilter]);

  const handleFilter = (val) => {
    setFilter(val);
    if (val !== 'web') setWebSubFilter('all');
  };

  return (
    <>
      <div ref={pageRef}>
        <RegistrationMarks />
        <Navbar />

        <style>{`
          /* Work Grid Layout & Case Cards */
          .work-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
            width: 100%;
          }

          @media (max-width: 1024px) {
            .work-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
            }
          }

          @media (max-width: 768px) {
            .work-grid {
              grid-template-columns: 1fr !important;
              gap: 24px;
            }
          }

          .work-case-card {
            border: 1.5px solid var(--ink);
            background: var(--card);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            border-radius: 2px;
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
          }

          .work-case-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 28px rgba(27, 27, 23, 0.08);
          }

          .work-case-card .img-box {
            width: 100%;
            aspect-ratio: 16/10;
            overflow: hidden;
            background: var(--card);
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .work-case-card .img-box img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            transition: transform 0.45s ease;
            display: block;
          }

          .work-case-card:hover .img-box img {
            transform: scale(1.04);
          }

          .work-card-body {
            padding: 24px;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .work-card-tag {
            font-family: 'IBM Plex Mono', monospace;
            font-size: 11px;
            color: var(--pine);
            font-weight: 600;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 8px;
          }

          .work-card-title {
            font-size: 22px;
            font-family: 'Fraunces', serif;
            color: var(--ink);
            margin-bottom: 10px;
            line-height: 1.25;
          }

          .work-card-desc {
            font-size: 14px;
            color: var(--ink-soft);
            line-height: 1.55;
            margin-bottom: 20px;
          }

          .work-card-link {
            font-family: 'IBM Plex Mono', monospace;
            font-size: 11.5px;
            font-weight: 600;
            color: var(--marker);
            letter-spacing: 0.04em;
            margin-top: auto;
            display: flex;
            align-items: center;
            gap: 6px;
            transition: color 0.15s;
          }

          .work-case-card:hover .work-card-link {
            color: var(--pine);
          }

          /* SaaS Branding Dedicated Section Styles */
          .saas-showcase-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
            width: 100%;
          }

          @media (max-width: 1024px) {
            .saas-showcase-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
            }
          }

          @media (max-width: 768px) {
            .saas-showcase-grid {
              grid-template-columns: 1fr !important;
              gap: 24px;
            }
          }

          .saas-showcase-card {
            border: 1.5px solid var(--ink);
            background: var(--card);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            border-radius: 2px;
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
          }

          .saas-showcase-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 14px 30px rgba(27, 27, 23, 0.08);
          }

          .saas-card-img-wrap {
            position: relative;
            width: 100%;
            aspect-ratio: 16/10;
            background: #111;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .saas-card-img-wrap img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.45s ease;
          }

          .saas-showcase-card:hover .saas-card-img-wrap img {
            transform: scale(1.04);
          }

          .saas-spec-pill {
            position: absolute;
            top: 12px;
            right: 12px;
            background: var(--ink);
            color: var(--paper);
            font-size: 10.5px;
            padding: 3px 8px;
            font-weight: 600;
            letter-spacing: 0.05em;
            border: 1px solid rgba(255, 255, 255, 0.2);
            z-index: 2;
          }

          .saas-card-content {
            padding: 24px;
            flex: 1;
            display: flex;
            flex-direction: column;
          }

          .saas-card-tag {
            font-size: 11px;
            color: var(--pine);
            font-weight: 600;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 8px;
          }

          .saas-card-title {
            font-size: 22px;
            font-family: 'Fraunces', serif;
            color: var(--ink);
            margin: 0 0 12px 0;
            line-height: 1.25;
          }

          .saas-card-desc {
            font-size: 13.5px;
            color: var(--ink-soft);
            line-height: 1.55;
            margin-bottom: 16px;
            flex: 1;
          }

          .saas-deliverables-list {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-bottom: 20px;
          }

          .saas-del-tag {
            font-size: 10.5px;
            padding: 2px 7px;
            background: rgba(27, 27, 23, 0.05);
            border: 1px solid var(--paper-line);
            color: var(--ink-soft);
            border-radius: 2px;
          }

          .saas-card-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 14px;
            border-top: 1px dashed var(--paper-line);
            margin-top: auto;
          }

          .saas-view-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 11.5px;
            font-weight: 600;
            color: var(--marker);
            text-decoration: none;
            letter-spacing: 0.04em;
            transition: color 0.15s;
          }

          .saas-showcase-card:hover .saas-view-btn {
            color: var(--pine);
          }

          /* Work Hero & Filter Spacing */
          .work-hero-section {
            padding-top: 60px !important;
            padding-bottom: 16px !important;
          }
          .work-grid-section {
            padding-top: 14px !important;
            padding-bottom: 80px !important;
          }
          .work-filter-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px 16px;
            border-bottom: 1px dashed var(--paper-line);
            padding-bottom: 14px;
            margin-bottom: 24px;
          }

          @media (max-width: 768px) {
            .work-hero-section {
              padding-top: 32px !important;
              padding-bottom: 12px !important;
            }
            .work-grid-section {
              padding-top: 10px !important;
              padding-bottom: 60px !important;
            }
            .work-filter-bar {
              gap: 10px;
              padding-bottom: 12px;
              margin-bottom: 18px;
            }
            .work-filter-bar .filter-tabs {
              padding-bottom: 2px !important;
            }
          }
        `}</style>

        {/* Page Hero */}
        <section className="hero-lite work-hero-section">
          <div className="wrap">
            <div className="crumb" style={{ padding: 0, marginBottom: '14px', display: 'flex', alignItems: 'center' }}>
              <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', borderBottom: 'none', color: 'var(--ink-soft)' }} aria-label="Home">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </Link>
              <span className="sep">/</span>
              <span className="cur">Work</span>
            </div>
            <h1 style={{ marginBottom: '12px' }}>Proof over promises.</h1>
            <p style={{ marginTop: 0, marginBottom: '16px', fontSize: 'clamp(15px, 2vw, 17px)', color: 'var(--ink-soft)', lineHeight: 1.55, maxWidth: '600px' }}>
              Explore our work in brand identity, packaging and digital experiences.
            </p>
            <p style={{ margin: 0 }}>
              <Link className="btn-secondary-cta" to="/get-quote">
                Get Quote <ArrowIcon size={13} />
              </Link>
            </p>
          </div>
        </section>

        {/* Portfolio Long Grid Section */}
        <section className="work-grid-section">
          <div className="wrap">
            {/* Top Navigation & Filters Bar */}
            <div className="work-filter-bar">
              {/* Category Filter Tabs */}
              <div className="filter-tabs" style={{ margin: 0, padding: 0 }}>
                <button className={`ftab ${filter === 'all' ? 'on' : ''}`} onClick={() => handleFilter('all')}>[ ALL PROJECTS ]</button>
                <button className={`ftab ${filter === 'saas' ? 'on' : ''}`} onClick={() => handleFilter('saas')}>[ SAAS BRANDING ]</button>
                <button className={`ftab ${filter === 'branding' ? 'on' : ''}`} onClick={() => handleFilter('branding')}>[ BRANDING ]</button>
                <button className={`ftab ${filter === 'real-estate' ? 'on' : ''}`} onClick={() => handleFilter('real-estate')}>[ REAL ESTATE ]</button>
                <Link to="/spatial-work" className="ftab" style={{ textDecoration: 'none', color: 'var(--pine)', fontWeight: 600 }}>[ SPATIAL WORK ↗ ]</Link>
                <button className={`ftab ${filter === 'food' ? 'on' : ''}`} onClick={() => handleFilter('food')}>[ FOOD ]</button>
                <button className={`ftab ${filter === 'skincare' ? 'on' : ''}`} onClick={() => handleFilter('skincare')}>[ SKIN CARE ]</button>
                <button className={`ftab ${filter === 'wellness' ? 'on' : ''}`} onClick={() => handleFilter('wellness')}>[ HEALTH &amp; WELLNESS ]</button>
                <button className={`ftab ${filter === 'web' ? 'on' : ''}`} onClick={() => handleFilter('web')}>[ WEB &amp; DIGITAL ]</button>
                <button className={`ftab ${filter === 'packaging' ? 'on' : ''}`} onClick={() => handleFilter('packaging')}>[ PACKAGING ]</button>
              </div>

              {/* Counter Badge */}
              <span className="mono" style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--ink-soft)', letterSpacing: '0.05em' }}>
                [ {filteredProjects.length} {filter === 'web' ? 'BUILDS & STUDIES' : `CASE ${filteredProjects.length === 1 ? 'STUDY' : 'STUDIES'}`} ]
              </span>
            </div>

            {filter === 'web' && (
              <div className="filter-tabs" style={{ marginBottom: '24px', marginTop: '-6px' }} role="group" aria-label="Filter web and digital builds">
                <button type="button" className={`ftab ${webSubFilter === 'all' ? 'on' : ''}`} onClick={() => setWebSubFilter('all')}>All</button>
                <button type="button" className={`ftab ${webSubFilter === 'native' ? 'on' : ''}`} onClick={() => setWebSubFilter('native')}>Native Code</button>
                <button type="button" className={`ftab ${webSubFilter === 'nocode' ? 'on' : ''}`} onClick={() => setWebSubFilter('nocode')}>No Code</button>
                <button type="button" className={`ftab ${webSubFilter === 'ecommerce' ? 'on' : ''}`} onClick={() => setWebSubFilter('ecommerce')}>E-commerce</button>
              </div>
            )}

            {/* Long Grid Layout */}
            <div className="work-grid">
              {filteredProjects.map((project, idx) => {
                const targetLink = `/work/${project.slug}`;
                const cardInner = (
                  <>
                    <div className="img-box" style={{ position: 'relative' }}>
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                        style={project.isShippedWeb ? { objectFit: 'cover', objectPosition: 'top center' } : undefined}
                      />
                      {(project.images?.length > 1 || project.imageCount > 1) && (
                        <span
                          className="mono"
                          style={{
                            position: 'absolute',
                            bottom: '8px',
                            left: '8px',
                            background: 'rgba(27,27,23,0.88)',
                            backdropFilter: 'blur(4px)',
                            color: '#FFF',
                            fontSize: '10px',
                            padding: '2px 7px',
                            letterSpacing: '0.04em',
                            border: '1px solid rgba(255,255,255,0.2)',
                            zIndex: 2,
                            borderRadius: '2px'
                          }}
                        >
                          {project.images?.length || project.imageCount} ASSETS
                        </span>
                      )}
                    </div>
                    <div className="work-card-body">
                      <div>
                        <div className="work-card-tag">
                          {project.tag}
                        </div>
                        <h3 className="work-card-title">
                          {project.title}
                        </h3>
                        <p className="work-card-desc">
                          {project.description || 'Strategic brand identity, packaging design, and digital build.'}
                        </p>
                      </div>
                      <div className="work-card-link">
                        <span>
                          {project.externalUrl
                            ? 'VISIT LIVE BUILD'
                            : project.imageCount > 0
                            ? `${project.imageCount} REAL ASSETS`
                            : 'EXPLORE CASE STUDY'}
                        </span>
                        <ArrowIcon size={14} />
                      </div>
                    </div>
                  </>
                );

                if (project.externalUrl) {
                  return (
                    <a
                      key={project.slug || idx}
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-case-card"
                    >
                      {cardInner}
                    </a>
                  );
                }

                return (
                  <Link
                    key={project.slug || idx}
                    to={targetLink}
                    className="work-case-card"
                  >
                    {cardInner}
                  </Link>
                );
              })}
              {filteredProjects.length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '40px 20px', border: '1px dashed var(--ink)', textAlign: 'center' }}>
                  <p className="mono" style={{ margin: 0, color: 'var(--ink-soft)' }}>
                    No shipped builds currently listed under this sub-filter — select <strong>All</strong> or <strong>E-commerce</strong> / <strong>Native Code</strong> above.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════
            DEDICATED SECTION: SAAS BRANDING (19 PRODUCTION CASE STUDIES)
           ════════════════════════════════════════════════════════════════ */}
        <section id="saas-branding" style={{ background: 'var(--paper)', borderTop: '2px solid var(--ink)', padding: '90px 0' }}>
          <div className="wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '44px', borderBottom: '1px dashed var(--paper-line)', paddingBottom: '24px' }}>
              <div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--marker)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  FEATURED DISCIPLINE // SOFTWARE &amp; CLOUD ARCHITECTURES
                </div>
                <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 54px)', lineHeight: 1.1, margin: 0, fontFamily: "'Fraunces', serif" }}>
                  SaaS Branding
                </h2>
              </div>
              <div style={{ maxWidth: '520px' }}>
                <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.6, margin: '0 0 12px 0' }}>
                  A curated suite of {saasProjectsData.length} high-performance software brand architectures engineered by The Drawing Board. Precision identity engineering built for AI generative models, cloud infrastructure, developer tools, predictive analytics, proprietary trading, and enterprise workflows.
                </p>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Link to="/saas-branding" className="mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--pine)', textDecoration: 'underline' }}>
                    EXPLORE FULL SAAS METHODOLOGY ↗
                  </Link>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-soft)' }}>
                    [ {saasProjectsData.length} PRODUCTION DESIGNS ]
                  </span>
                </div>
              </div>
            </div>

            {/* 19 SaaS Branding Designs Showcase */}
            <div className="saas-showcase-grid">
              {saasProjectsData.map((project, idx) => (
                <div key={project.slug || idx} className="saas-showcase-card">
                  <div className="saas-card-img-wrap" style={{ cursor: 'pointer' }} onClick={() => openAssetModal(project, 0)}>
                    <img
                      src={project.coverImage}
                      alt={`${project.title} - ${project.shortDescription}`}
                      loading="lazy"
                    />
                    <span className="saas-spec-pill mono">
                      SPEC {String(idx + 1).padStart(2, '0')} // {project.year}
                    </span>
                    <span
                      className="mono"
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '10px',
                        background: 'rgba(27, 27, 23, 0.9)',
                        color: '#FFF',
                        fontSize: '10px',
                        padding: '3px 8px',
                        letterSpacing: '0.04em',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 2,
                        borderRadius: '2px'
                      }}
                    >
                      {project.images?.length || project.imageCount || 16} ASSETS ↗
                    </span>
                  </div>

                  {/* Mini Preview Strip */}
                  {project.images && project.images.length > 1 && (
                    <div style={{ display: 'flex', gap: '6px', padding: '8px 12px', background: '#141410', borderBottom: '1px solid var(--paper-line)', overflowX: 'auto' }}>
                      {project.images.slice(1, 5).map((img, tIdx) => (
                        <button
                          key={tIdx}
                          type="button"
                          onClick={() => openAssetModal(project, tIdx + 1)}
                          title={`View figure ${tIdx + 2}`}
                          aria-label={`View figure ${tIdx + 2} of ${project.title}`}
                          style={{
                            flex: '0 0 44px',
                            height: '30px',
                            border: '1px solid rgba(255,255,255,0.15)',
                            background: '#000',
                            padding: 0,
                            cursor: 'pointer',
                            overflow: 'hidden',
                            borderRadius: '2px'
                          }}
                        >
                          <img src={img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        </button>
                      ))}
                      {project.images.length > 5 && (
                        <button
                          type="button"
                          onClick={() => openAssetModal(project, 5)}
                          title={`Browse all ${project.images.length} assets`}
                          style={{
                            flex: '0 0 36px',
                            height: '30px',
                            border: '1px dashed rgba(255,255,255,0.3)',
                            background: 'rgba(255,255,255,0.05)',
                            color: '#FFF',
                            font: "600 10px 'IBM Plex Mono', monospace",
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            borderRadius: '2px'
                          }}
                        >
                          +{project.images.length - 5}
                        </button>
                      )}
                    </div>
                  )}

                  <div className="saas-card-content">
                    <div className="saas-card-tag mono">
                      {project.tag}
                    </div>
                    <h3 className="saas-card-title">
                      <Link to={`/work/saas-${project.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="saas-card-desc">
                      {project.description}
                    </p>

                    {project.deliverables && (
                      <div className="saas-deliverables-list">
                        {project.deliverables.map((del, dIdx) => (
                          <span key={dIdx} className="saas-del-tag mono">{del}</span>
                        ))}
                      </div>
                    )}

                    <div className="saas-card-footer">
                      <button
                        type="button"
                        onClick={() => openAssetModal(project, 0)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--ink)',
                          color: 'var(--ink)',
                          font: "600 11px 'IBM Plex Mono', monospace",
                          padding: '5px 10px',
                          cursor: 'pointer',
                          borderRadius: '2px',
                          letterSpacing: '0.04em'
                        }}
                      >
                        BROWSE {project.images?.length || 16} ASSETS
                      </button>
                      <Link to={`/work/saas-${project.slug}`} className="saas-view-btn mono">
                        <span>EXPLORE SPEC</span>
                        <ArrowIcon size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantee Section */}
        <section style={{ background: 'var(--card)', borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)' }}>
          <div className="wrap">
            <div className="guarantee">
              <div className="badge">PROVEN<br />QUALITY</div>
              <div>
                <h3>Built to Outlast Trends</h3>
                <p>We craft design solutions rooted in enduring typographic principles and clean architectural structure. No cookie-cutter templates or disposable trends.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="final">
          <div className="wrap">
            <h2>Have a project that requires precision design?</h2>
            <p>Let's discuss how we can engineer your brand for market leadership.</p>
            <Link to="/get-quote" className="btn-primary">Get Quote <ArrowIcon /></Link>
          </div>
        </section>

        <ProjectAssetModal
          project={modalProject}
          isOpen={!!modalProject}
          onClose={() => setModalProject(null)}
          initialIndex={modalIndex}
        />
        <StickyMobileCTA
          title="From ₹3,50,000 ($3,650)"
          subtitle="Strategic Brand Engineering"
          buttonText="Get Quote"
          link="/get-quote"
        />
        <Footer />
      </div>
    </>
  );
}
