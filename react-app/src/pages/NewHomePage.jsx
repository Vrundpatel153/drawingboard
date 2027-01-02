import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import { WHATSAPP_NUMBER } from '../utils/siteConfig';
import { trackMetaFormSubmission } from '../utils/metaEvents';
import V2Navbar from '../components/V2Navbar';
import V2Select from '../components/V2Select';
import EditorialFooter from '../components/EditorialFooter';
import { clientTestimonials } from '../data/clientTestimonials';
import { optImg, optVideo } from '../utils/optimizeMedia';
import './NewHomePage.css';

const WORDS = ['brands', 'packaging', 'websites', 'launches'];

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

const CASE_STUDIES = [
  {
    slug: 'after8®---reimagining-intimacy-for-a-new-generation.',
    title: 'After8®',
    category: 'Wellness',
    index: '01',
    description: 'Intimate care for a generation that’s done whispering. A full identity, packaging and digital system.',
    image: optImg('https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', 900),
    spanClass: 's7',
    bg: '#D1D84E',
    color: '#2B2675',
    tags: ['Identity', 'Packaging', 'Digital']
  },
  {
    slug: 'forte-luxury-architecture-brand-identity',
    title: 'Forte',
    category: 'Architecture',
    index: '02',
    description: 'A refined identity for an architecture and real estate practice: arch monogram, high-contrast serif, forest green and warm cream, from signage to shopping bags.',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471086/drawingsboard/01-case-studies/forte-luxury-architecture/forte_01.png', 900),
    spanClass: 's5',
    bg: '#A99BF7',
    color: '#2B2675',
    tags: ['Identity', 'Signage']
  },
  {
    slug: 'dabbo-madrid-hot-dog-coffee-branding',
    title: 'Dabbo',
    category: 'Food & beverage',
    index: '03',
    description: 'Retro street food for Madrid: folding hot dog clamshells, carrier boxes, coffee cups and greaseproof paper, made to be held and photographed.',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', 900),
    spanClass: 's5',
    bg: '#FCFAEF',
    color: '#2B2675',
    tags: ['Packaging', 'Identity']
  },
  {
    slug: 'high-life-residences',
    title: 'High Life',
    category: 'Real estate',
    index: '04',
    description: '“It’s High Life.” Light trails and architectural grids for a luxury residential tower, from gold-foil sales folios to a resident app.',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471371/drawingsboard/01-case-studies/high-life-residences/high_life_02.jpg', 900),
    spanClass: 's7',
    bg: '#FCFAEF',
    color: '#2B2675',
    tags: ['Identity', 'Campaign', 'App']
  },
  {
    slug: 'orient-developers-spatial-branding',
    title: 'Orient Developers',
    category: 'Spatial',
    index: '05',
    description: 'Crafting spaces, building legacies. Spatial design, wayfinding, a corporate identity suite and a sales gallery system.',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472292/drawingsboard/01-case-studies/orient-developers/orient_page_02.jpg', 900),
    spanClass: 's7',
    bg: '#D1D84E',
    color: '#2B2675',
    tags: ['Spatial', 'Identity']
  },
  {
    slug: 'bonta-gelato-outdoor-packaging-branding',
    title: 'Bontà',
    category: 'Food & beverage',
    index: '06',
    description: 'Gelato from the great outdoors. Cascade mountain contours meet melting-gelato texture on bright, activewear-style packaging.',
    image: optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', 900),
    spanClass: 's5',
    bg: '#A99BF7',
    color: '#2B2675',
    tags: ['Packaging']
  }
];

const STRIP_IMAGES = [
  optImg('https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471086/drawingsboard/01-case-studies/forte-luxury-architecture/forte_01.png', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472292/drawingsboard/01-case-studies/orient-developers/orient_page_02.jpg', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471270/drawingsboard/01-case-studies/gusto-pottery/gusto_01.png', 420),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471371/drawingsboard/01-case-studies/high-life-residences/high_life_02.jpg', 420),
  optImg('https://framerusercontent.com/images/lDJGRw6ojn1T4R3Kty0DiGRtA.jpg', 420)
];

const STORY_DATA = [
  {
    stage: 0,
    word: 'ASK.',
    label: '01\u00A0\u00A0\u00A0DISCOVERY',
    title: 'Understand before we design.',
    desc: 'We explore your business, audience, competitive whitespace, and core ambitions. Settling architectural clarity before visual styling begins.'
  },
  {
    stage: 1,
    word: 'DEFINE.',
    label: '02\u00A0\u00A0\u00A0STRATEGY',
    title: 'Find the idea worth owning.',
    desc: 'We establish positioning, narrative angles, and an undeniable brand idea engineered to win commercial headspace and shelf dominance.'
  },
  {
    stage: 2,
    word: 'MAKE.',
    label: '03\u00A0\u00A0\u00A0DESIGN',
    title: 'One idea. Every touchpoint.',
    desc: 'We translate strategic clarity into custom mathematical marks, tokenized typography, production dielines, and ultra-fast digital experiences.'
  },
  {
    stage: 3,
    word: 'SHIP.',
    label: '04\u00A0\u00A0\u00A0DELIVERY',
    title: 'Built for the real world.',
    desc: '100% production-ready vector assets, prepress coordination, comprehensive digital brand guidelines book, and deployment with zero junior handoffs.'
  }
];

const HOME_FOUNDER_IDS = [
  'fahmi-rootly',
  'sai-ghare',
  'ashish-sharma',
  'rajiv-sangoi',
  'komal-makwana',
  'chaitanya-kuchinad',
  'shweta-goyal'
];

const HOME_VIDEO_TESTIMONIALS = [
  {
    id: 'rashika',
    name: 'Rashika Jain',
    role: 'CEO, Northbyte',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0001_d7jsfz.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0001_d7jsfz.mp4', 720),
    videoScale: 1.16,
    videoPos: 'center 42%'
  },
  {
    id: 'jagriti',
    name: 'Jagriti Bansal',
    role: "Owner, Shiba's Bar & kitchen",
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0000_anm7wf.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0000_anm7wf.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'Founder, Lumen Fine Jewellery',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0003_kca11r.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0003_kca11r.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  },
  {
    id: 'sarah',
    name: 'Sarah Halder',
    role: 'Product Lead, Sonar Platform',
    posterUrl: optImg('https://res.cloudinary.com/vkrgr9y0/video/upload/so_0/VID-20260727-WA0002_xy7yox.jpg', 400),
    videoUrl: optVideo('https://res.cloudinary.com/vkrgr9y0/video/upload/VID-20260727-WA0002_xy7yox.mp4', 720),
    videoScale: 1,
    videoPos: 'center 22%'
  }
];

const SERVICE_SELECT_OPTIONS = [
  { value: 'Brand identity', label: 'Brand Strategy & Identity' },
  { value: 'Packaging design', label: 'Structural Packaging Design' },
  { value: 'Web development', label: 'Website & App Development' },
  { value: 'Brand-to-Market Suite', label: 'Brand-to-Market (Brand + Packaging + Web)' },
  { value: 'SaaS branding', label: 'SaaS Branding & UI/UX' },
  { value: 'Spatial branding', label: 'Spatial & Retail Environments' }
];

const BUDGET_SELECT_OPTIONS = [
  { value: '₹2–4 lakh', label: '₹2–4 lakh' },
  { value: '₹4–7 lakh', label: '₹4–7 lakh' },
  { value: '₹7–10 lakh', label: '₹7–10 lakh' },
  { value: '₹10 lakh+', label: '₹10 lakh+' },
  { value: 'International / USD', label: 'International / Custom Quote' }
];

const SERVICES_LIST = [
  {
    num: '01',
    name: 'Brand strategy and identity',
    desc: 'Positioning, audience, naming direction, visual identity and guidelines built around a clear strategic idea.',
    link: '/newbranding',
    cta: 'Explore Brand strategy & identity ↗',
    bg: '#D1D84E',
    textColor: '#2B2675',
    tabPos: '74%'
  },
  {
    num: '02',
    name: 'Packaging design and development',
    desc: 'Packaging architecture, design systems, production-ready artwork and tactile material direction.',
    link: '/newpackaging',
    cta: 'Explore Packaging design ↗',
    bg: '#2B2675',
    textColor: '#FCFAEF',
    tabPos: '56%'
  },
  {
    num: '03',
    name: 'Web & digital experiences',
    desc: 'Brand-led websites and digital experiences, engineered with custom React, Framer, or Headless Shopify builds.',
    link: '/newdevelopment',
    cta: 'Explore Web development ↗',
    bg: '#FFFFFF',
    textColor: '#2B2675',
    tabPos: '40%'
  },
  {
    num: '04',
    name: 'SaaS branding & product design',
    desc: 'A connected identity, product UI/UX and scalable digital design system built for software teams.',
    link: '/newsaasbranding',
    cta: 'Explore SaaS & product ↗',
    bg: '#A99BF7',
    textColor: '#2B2675',
    tabPos: '24%'
  },
  {
    num: '05',
    name: 'Spatial branding & interiors',
    desc: 'Commercial hospitality and retail experiences, including interior design and execution coordination.',
    link: '/newspatial',
    cta: 'Explore Spatial & interiors ↗',
    bg: '#D1D84E',
    textColor: '#2B2675',
    tabPos: '10%'
  }
];

const FAQS = [
  {
    q: 'How are you different from a traditional agency?',
    a: 'You work directly with the senior design engineers who craft your brand. No account managers, no junior dilution, no bloated agency markups, and no more than two or three active clients per sprint.'
  },
  {
    q: 'How long does a brand sprint take?',
    a: 'Our core Brand-to-Shelf sprint runs 4 to 6 weeks from kickoff to production-ready files. Full Brand-to-Market engagements (with custom web engineering) span 6 to 8 weeks.'
  },
  {
    q: 'What deliverables do we get at handover?',
    a: 'Complete intellectual property ownership, mathematical master logos, color tokens, comprehensive guidelines book, print-ready dieline vector files with substrate/foil callouts, social templates, and every raw vector source file.'
  },
  {
    q: 'What is your pricing model?',
    a: 'Fixed-scope sprint pricing with 100% upfront transparency: Brand Identity starting at ₹3,50,000 / $3,650; Brand + Packaging + Web suite at ₹4,75,000 / $4,960. No hourly billing, no surprise change orders.'
  },
  {
    q: 'Can you refresh or elevate an existing brand?',
    a: 'Yes. We audit what you have, preserve what is earning its place in the market, and re-engineer what is holding you back from commanding your category.'
  },
  {
    q: 'Do you build the website and packaging under one roof?',
    a: 'Yes. Identity, structural packaging, and high-performance digital engineering are built together so the brand experience never fragments.'
  }
];

export default function NewHomePage() {
  useSEO({
    title: 'The Drawing Board — Draw first. Argue later.',
    description: 'Independent brand, packaging & web studio. We design brands people choose before they compare. Senior hands only, transparent fixed pricing.',
    canonical: 'https://drawingsboard.com/newhome'
  });

  const [wordIdx, setWordIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCapIdx, setActiveCapIdx] = useState(-1);
  const workTrackRef = useRef(null);
  const founderTrackRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyStage, setStoryStage] = useState(0);
  const [penOffset, setPenOffset] = useState(0);
  const [activeModalCase, setActiveModalCase] = useState(null);
  const [activeVideoId, setActiveVideoId] = useState(null);

  // Brief Form State
  const [briefData, setBriefData] = useState({
    name: '',
    email: '',
    service: 'Brand identity',
    budget: '₹4–7 lakh',
    notes: ''
  });
  const [briefOutput, setBriefOutput] = useState('');
  const [briefStatus, setBriefStatus] = useState('');

  const storyRefs = useRef([]);

  // Word Ticker (delay first rotation slightly past initial paint/LCP settle window)
  useEffect(() => {
    let intervalId;
    const startTimer = setTimeout(() => {
      setWordIdx((prev) => (prev + 1) % WORDS.length);
      intervalId = setInterval(() => {
        setWordIdx((prev) => (prev + 1) % WORDS.length);
      }, 1800);
    }, 2800);
    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  // Scroll Listener for progress bar & mascot parallax
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress((y / maxScroll) * 100);
      setPenOffset(Math.min(y * 0.18, 160));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Story Observer for Pinned Process
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = parseInt(e.target.getAttribute('data-index') || '0', 10);
            setStoryStage(idx);
          }
        });
      },
      { rootMargin: '-20% 0px -40% 0px' }
    );

    storyRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleBriefSubmit = async (e) => {
    e.preventDefault();
    const formatted = `Project Brief — The Drawing Board\n\nName: ${briefData.name}\nEmail: ${briefData.email}\nService: ${briefData.service}\nBudget Range: ${briefData.budget}\nProject Context: ${briefData.notes}\n\nPrepared via drawingsboard.com/newhome`;
    setBriefOutput(formatted);
    setBriefStatus('Sending your project brief...');
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New Project Brief (/newhome): ${briefData.name}`,
          _replyto: briefData.email.trim(),
          'Client Name': briefData.name.trim(),
          'Email Address': briefData.email.trim(),
          'Services Requested': briefData.service,
          'Approximate Budget': briefData.budget,
          'Project Overview': briefData.notes.trim(),
          'Source Page': '/newhome',
        }),
      });
    } catch (_) {}
    trackMetaFormSubmission({
      formName: 'Home Instant Brief',
      email: briefData.email.trim(),
      name: briefData.name.trim(),
      service: briefData.service,
      budget: briefData.budget
    });
    setBriefStatus('✓ Sent! We emailed our studio and CC’d a copy to ' + briefData.email.trim() + ' (also formatted below).');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefOutput);
      setBriefStatus('Copied to clipboard! Send to hello@drawingsboard.com or paste into your message.');
    } catch {
      setBriefStatus('Please highlight and copy the brief manually.');
    }
  };

  const waMsg = encodeURIComponent(
    `Hi The Drawing Board team,\n\nI just prepared a project brief on your website:\n\n*Name:* ${briefData.name}\n*Service:* ${briefData.service}\n*Budget:* ${briefData.budget}\n*Context:* ${briefData.notes}`
  );
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${waMsg}`;

  return (
    <div className="newhome-root">
      {/* Top Scroll Indicator */}
      <div id="bar" style={{ transform: `scaleX(${scrollProgress / 100})` }}></div>

      {/* Header & Navigation */}
      <V2Navbar />

      <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-layout">
            <div className="hero-main">
              <div className="stamp stamp-mobile" aria-hidden="true">
                THINK.<br />MAKE.<br />MATTER. ✳
              </div>
              <p className="mono hero-eyebrow">
                Independent brand, packaging &amp; web studio · India → everywhere
              </p>

              <h1 className="d">
                Draw first.
                <span className="l2">
                  <span className="hl">Argue</span> <span className="blue">later.</span>
                </span>
              </h1>

              <div className="hero-stickers">
                <span>Independent studio</span>
                <span>Strategy &amp; design</span>
                <span>Made to matter</span>
              </div>

              <div className="row">
                <p>
                  We design <span id="w">{WORDS[wordIdx]}</span> people choose before they compare.
                  Identity, packaging and web from one senior team, one system, one transparent investment.
                </p>
                <div className="hero-ctas">
                  <Link className="btn" to="/newquote">
                    Get a quote ↗
                  </Link>
                  <Link className="btn y" to="/newpricing">
                    Explore our pricing ↓
                  </Link>
                  <a className="btn outline" href="#work">
                    See the work
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-desktop-showcase" aria-label="Featured studio highlights">
              <div className="stamp" aria-hidden="true">
                THINK.<br />MAKE.<br />MATTER. ✳
              </div>
              <Link to="/newwork" className="hero-showcase-card">
                <div className="hero-showcase-top">
                  <span className="mono">SELECTED BUILD // 01</span>
                  <span className="hero-showcase-pill">81 CASE STUDIES ↗</span>
                </div>
                <div className="hero-showcase-media">
                  <img
                    src={CASE_STUDIES[0].image}
                    alt="After8® brand identity and packaging"
                    width="1685"
                    height="933"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <div className="hero-showcase-foot">
                  <strong>AFTER8® — Brand, Packaging &amp; Digital</strong>
                  <span>Senior hands only · Fixed scope &amp; transparent investment</span>
                </div>
              </Link>
              <div className="hero-showcase-metrics mono">
                <div><b>0</b><span>Account Managers</span></div>
                <div><b>2–3</b><span>Brands / Sprint</span></div>
                <div><b>100%</b><span>IP Ownership</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Ambitious Brands Global (V2 Deep Indigo Theme) */}
      <section className="nh-logo-marquee-section" aria-label="Trusted by ambitious brands globally">
        <div className="nh-marquee-title">TRUSTED BY AMBITIOUS BRANDS GLOBAL</div>
        <div className="nh-marquee-row">
          <div className="nh-marquee-track fast">
            {ROW1_LOGOS.concat(ROW1_LOGOS).map((logo, i) => (
              <div key={i} className="nh-marquee-item">
                <img src={optImg(logo, { h: 52, upscale: true })} alt={`Trusted brand ${i + 1}`} height="26" decoding="async" />
              </div>
            ))}
          </div>
        </div>
        <div className="nh-marquee-row">
          <div className="nh-marquee-track rtl">
            {ROW2_LOGOS.concat(ROW2_LOGOS).map((logo, i) => (
              <div key={i} className="nh-marquee-item">
                <img src={optImg(logo, { h: 52, upscale: true })} alt={`Trusted brand ${i + 1}`} height="26" decoding="async" />
              </div>
            ))}
          </div>
        </div>
        <div className="nh-marquee-row">
          <div className="nh-marquee-track slow">
            {ROW3_LOGOS.concat(ROW3_LOGOS).map((logo, i) => (
              <div key={i} className="nh-marquee-item">
                <img src={optImg(logo, { h: 52, upscale: true })} alt={`Trusted brand ${i + 1}`} height="26" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="mq" aria-hidden="true">
        <div>
          STRATEGY FIRST <b>✺</b> DIELINES NEVER LIE <b>✺</b> SHELF TO SCREEN <b>✺</b> SENIOR HANDS ONLY <b>✺</b> NO ACCOUNT MANAGERS <b>✺</b> BUILT TO BE CHOSEN <b>✺</b> FIXED SCOPE TRANSPARENCY <b>✺</b> STRATEGY FIRST <b>✺</b> DIELINES NEVER LIE <b>✺</b> SHELF TO SCREEN <b>✺</b> SENIOR HANDS ONLY <b>✺</b>&nbsp;
        </div>
      </div>

      {/* Infinite Work Image Strip */}
      <div className="stripw" aria-hidden="true">
        <div className="strip">
          {[...STRIP_IMAGES, ...STRIP_IMAGES].map((src, i) => (
            <img key={i} src={src} alt="Studio work preview" width="320" height="240" decoding="async" />
          ))}
        </div>
      </div>

      {/* Manifesto Section */}
      <section className="man">
        <div className="wrap">
          <span className="mono">/ Manifesto</span>
          <p>
            Most brands look fine and say nothing. We build the ones <em>people remember,</em> from the idea to the dieline to the website, with the same senior hands on every pixel.
          </p>
        </div>
      </section>

      {/* Selected Work Horizontal Carousel */}
      <section id="work">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="mono">01 / Selected work</span>
              <h2 className="d">Brands we’ve<br />built</h2>
            </div>
            <div className="work-controls">
              <button
                type="button"
                className="work-nav-btn"
                aria-label="Scroll projects left"
                onClick={() => workTrackRef.current?.scrollBy({ left: -380, behavior: 'smooth' })}
              >
                ←
              </button>
              <button
                type="button"
                className="work-nav-btn"
                aria-label="Scroll projects right"
                onClick={() => workTrackRef.current?.scrollBy({ left: 380, behavior: 'smooth' })}
              >
                →
              </button>
              <Link className="btn y" to="/newwork">
                All projects ↗
              </Link>
            </div>
          </div>

          <div className="grid work-horizontal-track" ref={workTrackRef}>
            {CASE_STUDIES.map((c) => (
              <div
                key={c.slug}
                className={`c ${c.spanClass}`}
                style={{ '--b': c.bg, '--t': c.color }}
              >
                <div className="c-top mono">
                  <span>{c.category}</span>
                  <span>{c.index}</span>
                </div>
                <div className="im" onClick={() => setActiveModalCase(c)}>
                  <img src={c.image} alt={`${c.title} case study`} width="430" height="269" decoding="async" />
                  <span className="im-hint mono">Click for Quick Preview ↗</span>
                </div>
                <div className="c-info">
                  <div className="c-head">
                    <Link to={`/newwork/${c.slug}`}>
                      <h3>{c.title}</h3>
                    </Link>
                    <button
                      type="button"
                      className="quick-view-btn mono"
                      onClick={() => setActiveModalCase(c)}
                    >
                      Quick View ↗
                    </button>
                  </div>
                  <p>{c.description}</p>
                  <div className="tg">
                    {c.tags.map((t) => (
                      <b key={t}>{t}</b>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process / Scroll-Story Section (From Immersive V17) */}
      <section className="scroll-story" id="process">
        <div className="wrap">
          <small className="mono">HOW WE WORK</small>
          <h2 className="d">Good brands<br />aren’t accidents.</h2>

          <div className="story-grid">
            <div className={`story-pin stage-${storyStage}`}>
              <strong>{STORY_DATA[storyStage].word}</strong>
              <small className="mono">{STORY_DATA[storyStage].label}</small>
            </div>

            <div className="story-chapters">
              {STORY_DATA.map((ch, idx) => (
                <article
                  key={ch.label}
                  data-index={idx}
                  className={`story-chapter ${storyStage === idx ? 'active' : ''}`}
                  ref={(el) => (storyRefs.current[idx] = el)}
                >
                  <small className="mono">{ch.label}</small>
                  <h3>{ch.title}</h3>
                  <p>{ch.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hw-mobile-card" aria-label="Interactive process stages">
            <div className={`hw-mobile-stage stage-${storyStage}`}>
              <strong>{STORY_DATA[storyStage].word}</strong>
            </div>
            <div className="hw-mobile-body">
              <small className="mono">{STORY_DATA[storyStage].label}</small>
              <h3>{STORY_DATA[storyStage].title}</h3>
              <p>{STORY_DATA[storyStage].desc}</p>
              <div className="hw-mobile-pills" role="tablist" aria-label="Process stages">
                {['Discovery', 'Strategy', 'Design', 'Delivery'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={storyStage === idx}
                    className={`hw-pill-btn ${storyStage === idx ? 'is-active' : ''}`}
                    onClick={() => setStoryStage(idx)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities / Stacked Folder Tabs (From Home Page PDF) */}
      <section className="svc-section" id="services">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="mono">CAPABILITIES</span>
              <h2 className="d">One idea.<br />Every Touchpoint.</h2>
            </div>
            <Link className="btn y svc-head-cta" to="/newbranding">
              Brand Identity V2 ↗
            </Link>
          </div>

          <div className="cap-folders">
            {SERVICES_LIST.map((srv, idx) => {
              const isOpen = activeCapIdx === idx;
              return (
                <div
                  key={srv.num}
                  className={`cap-folder ${isOpen ? 'open' : ''}`}
                  style={{ '--cap-bg': srv.bg, '--cap-fg': srv.textColor, '--tab-left': srv.tabPos }}
                >
                  <button
                    type="button"
                    className="cap-tab-handle"
                    aria-expanded={isOpen}
                    aria-label={`${srv.name} — toggle details`}
                    onClick={() => setActiveCapIdx(isOpen ? -1 : idx)}
                  >
                    {isOpen ? '−' : '+'}
                  </button>
                  <button
                    type="button"
                    className="cap-folder-head"
                    aria-expanded={isOpen}
                    onClick={() => setActiveCapIdx(isOpen ? -1 : idx)}
                  >
                    <h3>{srv.name}</h3>
                  </button>
                  {isOpen && (
                    <div className="cap-folder-body">
                      <p>{srv.desc}</p>
                      <Link className="cap-folder-link mono" to={srv.link}>
                        {srv.cta}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Typographic Studio Section (From Immersive V17) */}
      <section className="studio-section" id="studio">
        <div className="wrap studio-grid">
          <div className="studio-art" aria-label="Typographic studio artwork">
            <strong>DRAW.<br /><span>THINK.</span><br />MAKE.</strong>
          </div>
          <div className="studio-text">
            <small className="mono">THE STUDIO</small>
            <h2 className="d">Few clients.<br />Full attention.</h2>
            <p>
              We are an independent, senior-led design studio. We bring strategy, identity, structural packaging, and bespoke digital platforms together, with creative direction directly involved in every phase.
            </p>
            <p>
              Built specifically for founders launching ambitious brands, or scaling businesses ready to establish an unassailable category position.
            </p>
            <Link to="/newquote" className="btn y">
              Meet us through your project ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props / Fine Print Upfront (From Home V17) */}
      <section className="yel">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 'clamp(44px, 9vw, 130px)' }}>
            The fine print,<br />upfront
          </h2>
          <div className="rg">
            <div>
              <b>2–3</b>
              <h3>Clients per sprint</h3>
              <p>Every brand gets dedicated senior engineering.</p>
            </div>
            <div>
              <b>0</b>
              <h3>Account managers</h3>
              <p>You work directly with the team that designs.</p>
            </div>
            <div>
              <b>100%</b>
              <h3>Yours to keep</h3>
              <p>Full IP and complete production vector source files.</p>
            </div>
            <div>
              <b>Fixed</b>
              <h3>Scope &amp; price</h3>
              <p>Agreed upfront on day one. No retainer creep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Social Proof & Founder Stories (Figma iPhone 16 - 1) */}
      <section className="nhp-social-section" aria-label="Client stories and testimonials">
        <div className="wrap">
          <div className="nhp-social-eyebrow mono">OUR CLIENTS / SOCIAL PROOF</div>
          <h2 className="nhp-social-title">
            Real results.
            <br />
            Real client stories.
          </h2>

          <div className="nhp-social-subhead-row">
            <div className="nhp-social-subhead mono">REAL FOUNDER STORIES &amp; TESTIMONIALS</div>
            <div className="nhp-social-nav-group" aria-label="Scroll founder stories">
              <button
                type="button"
                className="nhp-social-nav-btn"
                aria-label="Previous founder stories"
                onClick={() => founderTrackRef.current?.scrollBy({ left: -290, behavior: 'smooth' })}
              >
                ←
              </button>
              <button
                type="button"
                className="nhp-social-nav-btn"
                aria-label="Next founder stories"
                onClick={() => founderTrackRef.current?.scrollBy({ left: 290, behavior: 'smooth' })}
              >
                →
              </button>
            </div>
          </div>
          <div className="nhp-social-track nhp-founder-track" ref={founderTrackRef}>
            {HOME_FOUNDER_IDS.map((id) => {
              const t = clientTestimonials.find((item) => item.id === id);
              if (!t) return null;
              return (
                <article key={t.id} className="nhp-founder-card">
                  <img
                    src={t.image}
                    alt={`${t.name} — ${t.role}`}
                    className="nhp-founder-img"
                    width="300"
                    height="360"
                    decoding="async"
                    style={{
                      objectPosition: t.imgPosition || 'center 25%',
                      transform: t.imgScale && t.imgScale !== 1 ? `scale(${t.imgScale})` : undefined,
                      transformOrigin: 'center 28%'
                    }}
                  />
                  <div className="nhp-founder-top">
                    <div className="nhp-founder-name">{t.name}</div>
                    <div className="nhp-founder-role">{t.role}</div>
                  </div>
                  <div className="nhp-founder-quote-box">
                    <div className="nhp-founder-stars" aria-label="5 out of 5 stars">★★★★★</div>
                    <p className="nhp-founder-quote">“{t.quote}”</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="nhp-social-subhead mono" style={{ marginTop: 28 }}>CLIENT VIDEO TESTIMONIALS</div>
          <div className="nhp-social-track">
            {HOME_VIDEO_TESTIMONIALS.map((vid) => {
              const isPlaying = activeVideoId === vid.id;
              const mediaStyle = {
                objectPosition: vid.videoPos || 'center 25%',
                ...(vid.videoScale && vid.videoScale !== 1
                  ? { transform: `scale(${vid.videoScale})`, transformOrigin: 'center 42%' }
                  : {})
              };
              return (
                <div key={vid.id} className="nhp-video-card">
                  {isPlaying ? (
                    <>
                      <video
                        src={vid.videoUrl}
                        poster={vid.posterUrl}
                        autoPlay
                        playsInline
                        className="nhp-video-player"
                        style={mediaStyle}
                        onClick={() => setActiveVideoId(null)}
                        onEnded={() => setActiveVideoId(null)}
                      />
                      <button
                        type="button"
                        className="nhp-video-close"
                        aria-label={`Pause video testimonial from ${vid.name}`}
                        onClick={() => setActiveVideoId(null)}
                      >
                        ❚❚
                      </button>
                    </>
                  ) : (
                    <>
                      <img
                        src={vid.posterUrl}
                        alt={`${vid.name} — ${vid.role}`}
                        className="nhp-video-poster"
                        width="300"
                        height="360"
                        decoding="async"
                        style={mediaStyle}
                      />
                      <button
                        type="button"
                        className="nhp-video-play"
                        aria-label={`Play video testimonial from ${vid.name}`}
                        onClick={() => setActiveVideoId(vid.id)}
                      >
                        <span className="nhp-video-triangle" aria-hidden="true">▶</span>
                      </button>
                    </>
                  )}
                  <div className="nhp-video-foot">
                    <div className="nhp-video-name">{vid.name}</div>
                    <div className="nhp-video-role">{vid.role}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ & Brief Builder */}
      <section className="faq-section" id="contact">
        <div className="wrap faq-grid">
          <div>
            <h2 className="d" style={{ fontSize: 'clamp(44px, 7vw, 100px)' }}>
              Questions<br />founders ask
            </h2>
            <div className="faq-list">
              {FAQS.map((f, i) => (
                <details key={i}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="brief-card">
            <span className="mono">/ Instant Project Brief</span>
            <h3>Tell us what you're building.</h3>
            <p>Draft your requirements to generate an architectural brief ready to send.</p>

            <form onSubmit={handleBriefSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Sharma"
                  value={briefData.name}
                  onChange={(e) => setBriefData({ ...briefData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Work Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. maya@brand.com"
                  value={briefData.email}
                  onChange={(e) => setBriefData({ ...briefData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Primary Service</label>
                <V2Select
                  ariaLabel="Primary Service"
                  value={briefData.service}
                  options={SERVICE_SELECT_OPTIONS}
                  onChange={(val) => setBriefData({ ...briefData, service: val })}
                />
              </div>

              <div className="form-group">
                <label>Target Investment Range</label>
                <V2Select
                  ariaLabel="Target Investment Range"
                  value={briefData.budget}
                  options={BUDGET_SELECT_OPTIONS}
                  onChange={(val) => setBriefData({ ...briefData, budget: val })}
                />
              </div>

              <div className="form-group">
                <label>Project Context</label>
                <textarea
                  rows="3"
                  required
                  placeholder="What is your brand building, and what does success look like?"
                  value={briefData.notes}
                  onChange={(e) => setBriefData({ ...briefData, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn full">
                Send Project Brief ↗
              </button>
            </form>

            {briefStatus && <p className="brief-status mono">{briefStatus}</p>}

            {briefOutput && (
              <div className="brief-output">
                <textarea readOnly value={briefOutput} rows="5" />
                <div className="brief-actions">
                  <button type="button" className="btn y" onClick={handleCopyBrief}>
                    Copy to Clipboard
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    Send via WhatsApp ↗
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      </main>

      {/* Editorial Global Footer */}
      <EditorialFooter />

      {/* Quick View Case Modal */}
      {activeModalCase && (
        <div className="case-modal-backdrop" onClick={() => setActiveModalCase(null)}>
          <div className="case-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="case-modal-close"
              aria-label="Close modal"
              onClick={() => setActiveModalCase(null)}
            >
              Close ×
            </button>
            <span className="mono">{activeModalCase.category} // {activeModalCase.index}</span>
            <h2>{activeModalCase.title}</h2>
            <div className="case-modal-img">
              <img src={activeModalCase.image} alt={activeModalCase.title} />
            </div>
            <p>{activeModalCase.description}</p>
            <div className="case-modal-actions">
              <Link
                to={`/newwork/${activeModalCase.slug}`}
                className="btn"
                onClick={() => setActiveModalCase(null)}
              >
                Read Full Case Study ↗
              </Link>
              <Link
                to="/newquote"
                className="btn y"
                onClick={() => setActiveModalCase(null)}
              >
                Discuss a Similar Project ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
