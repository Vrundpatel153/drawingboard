/**
 * useSEO.js
 * ─────────────────────────────────────────────────────────────────────────────
 * React hook that injects / updates <head> meta tags for the current page.
 * Zero external dependencies — pure DOM manipulation.
 *
 * Usage:
 *   import useSEO from '../hooks/useSEO';
 *   useSEO({ title: 'Page Title', description: '…', path: '/current-path' });
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  TWITTER_HANDLE,
  PAGE_META,
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  GOOGLE_SITE_VERIFICATION,
} from '../utils/siteConfig';

// ─── helpers ─────────────────────────────────────────────────────────────────

function setMeta(name, content, attribute = 'name') {
  if (!content) return;
  let el = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href, extra = {}) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
}

function upsertJsonLd(id, schema) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}

// ─── hook ────────────────────────────────────────────────────────────────────

/**
 * @param {object} overrides
 * @param {string} [overrides.title]        - Full page <title>
 * @param {string} [overrides.description]  - Meta description
 * @param {string} [overrides.keywords]     - Meta keywords
 * @param {string} [overrides.ogImage]      - Absolute OG image URL
 * @param {string} [overrides.ogType]       - OG type (default: website)
 * @param {boolean} [overrides.noindex]     - Add noindex,nofollow
 * @param {object} [overrides.schema]       - Extra JSON-LD schema for this page
 */
export default function useSEO(overrides = {}) {
  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    let cancelled = false;

    const applySEO = (dynamicMeta = {}) => {
      if (cancelled) return;
      const pageMeta = PAGE_META[path] || {};
      const title        = overrides.title       || pageMeta.title       || dynamicMeta.title       || SITE_NAME;
      const description  = overrides.description || pageMeta.description || dynamicMeta.description || DEFAULT_DESCRIPTION;
      const keywords     = overrides.keywords    || pageMeta.keywords    || dynamicMeta.keywords    || DEFAULT_KEYWORDS;
      const ogImage      = overrides.ogImage     || pageMeta.ogImage     || dynamicMeta.ogImage     || DEFAULT_OG_IMAGE;
      const ogType       = overrides.ogType      || dynamicMeta.ogType   || 'website';
      const canonical    = `${SITE_URL}${path}`;
      const noindex      = overrides.noindex !== undefined ? overrides.noindex : (pageMeta.noindex || false);

      document.title = title;

      setMeta('description', description);
      setMeta('keywords', keywords);
      setMeta('author', 'The Drawing Board');
      setMeta('robots', noindex ? 'noindex,nofollow' : 'index,follow');
      setMeta('theme-color', '#1B1B17');
      setMeta('google-site-verification', GOOGLE_SITE_VERIFICATION);

      setLink('canonical', canonical);

      setMeta('og:title',       title,       'property');
      setMeta('og:description', description, 'property');
      setMeta('og:image',       ogImage,     'property');
      setMeta('og:url',         canonical,   'property');
      setMeta('og:type',        ogType,      'property');
      setMeta('og:site_name',   SITE_NAME,   'property');
      setMeta('og:locale',      'en_IN',     'property');

      setMeta('twitter:card',        'summary_large_image');
      setMeta('twitter:title',       title);
      setMeta('twitter:description', description);
      setMeta('twitter:image',       ogImage);
      setMeta('twitter:site',        TWITTER_HANDLE);
      setMeta('twitter:creator',     TWITTER_HANDLE);

      upsertJsonLd('schema-org-org',     ORGANIZATION_SCHEMA);
      upsertJsonLd('schema-org-website', WEBSITE_SCHEMA);

      upsertJsonLd('schema-org-webpage', {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: canonical,
        inLanguage: 'en',
        isPartOf: { '@id': SITE_URL },
      });

      if (overrides.schema) {
        upsertJsonLd('schema-org-page-custom', overrides.schema);
      }
    };

    const isWorkDetail = path.startsWith('/work/') || path.startsWith('/works/') || path.startsWith('/newwork/');
    const isBlogDetail = path.startsWith('/insights/') || path.startsWith('/blog/') || path.startsWith('/newinsights/') || path.startsWith('/newblog/');

    if (isWorkDetail) {
      applySEO();
      import('../data/projectsData.json').then(({ default: projectsData }) => {
        const cleanSlug = decodeURIComponent(path.replace(/^\/(work|works|newwork)\//, '')).toLowerCase().trim();
        const p = projectsData.find((item) => {
          const itemSlug = (item.slug || '').toLowerCase();
          return itemSlug === cleanSlug || cleanSlug.includes(itemSlug) || itemSlug.includes(cleanSlug);
        });
        if (p) {
          applySEO({
            title: `${p.title} — Case Study | ${SITE_NAME}`,
            description: p.description || DEFAULT_DESCRIPTION,
            ogImage: p.coverImage ? (p.coverImage.startsWith('http') ? p.coverImage : `${SITE_URL}${p.coverImage}`) : DEFAULT_OG_IMAGE,
            ogType: 'article',
            keywords: `${p.tag || 'brand identity'}, ${p.category || 'branding'}, case study, design studio India`,
          });
        }
      }).catch(() => {});
    } else if (isBlogDetail) {
      applySEO();
      import('../data/blogsData.json').then(({ default: blogsData }) => {
        const cleanSlug = decodeURIComponent(path.replace(/^\/(insights|blog|newinsights|newblog)\//, '')).toLowerCase().trim();
        const b = blogsData.find((item) => {
          const itemSlug = (item.slug || '').toLowerCase();
          return itemSlug === cleanSlug || cleanSlug.includes(itemSlug) || itemSlug.includes(cleanSlug);
        });
        if (b) {
          applySEO({
            title: `${b.title} — Insights & Strategy | ${SITE_NAME}`,
            description: b.description || DEFAULT_DESCRIPTION,
            ogImage: b.coverImage ? (b.coverImage.startsWith('http') ? b.coverImage : `${SITE_URL}${b.coverImage}`) : DEFAULT_OG_IMAGE,
            ogType: 'article',
            keywords: `${b.tag || 'insights'}, ${b.category || 'branding'}, design strategy, founder insights`,
          });
        }
      }).catch(() => {});
    } else {
      applySEO();
    }

    return () => {
      cancelled = true;
    };
  }, [path, overrides.title, overrides.description, overrides.ogImage, overrides.noindex]);
}
