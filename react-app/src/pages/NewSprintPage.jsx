import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import V2Navbar from '../components/V2Navbar';
import EditorialFooter from '../components/EditorialFooter';
import { CONTACT_EMAIL, WHATSAPP_URL } from '../utils/siteConfig';
import { optImg } from '../utils/optimizeMedia';
import './NewHomePage.css';
import './NewSprintPage.css';

const TRUSTED_BRANDS_TEXT = [
  'Millet Matters',
  'Wild Orchard',
  'Grazi’e The Cafe',
  'Grace Lash House',
  'House Of Azal',
  'Loam',
  'Pawsible Foods',
  'Vaaradhi Farms'
];

const SPRINT_STAGES = [
  {
    id: 'sp01',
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
    id: 'sp02',
    num: '02',
    title: 'Name & say',
    sub: 'Find the words people will remember and repeat.',
    bg: '#A99BF7',
    items: [
      { name: 'Brand names', qty: '×9', what: 'Name ideas for a new brand.', get: 'Nine name options to shortlist from.' },
      { name: 'Taglines', qty: '×3', what: 'Short lines that sum up your brand’s promise.', get: 'Three taglines to choose from.' },
      { name: 'Brand messaging', what: 'The key messages you use to explain your brand to customers.', get: 'Clear messaging for headlines, introductions and pitches.' },
      { name: 'Brand voice & tone', what: 'How your brand sounds, and how that shifts from one situation to another.', get: 'Guidance so every post, email and page sounds like you.' }
    ]
  },
  {
    id: 'sp03',
    num: '03',
    title: 'Look & feel',
    sub: 'Decide how the brand looks, then design it.',
    bg: '#FFFFFF',
    items: [
      { name: 'Look & feel', what: 'The overall visual direction of your brand: mood, style and imagery.', get: 'A clear visual direction, agreed before design begins.' },
      { name: 'Moodboards', qty: '×3', what: 'Collages of colour, style and imagery that show a possible direction.', get: 'Three directions to react to, so we pick a path together.' },
      { name: 'Logo designs', qty: '×3', what: 'Original logo designs created for your brand.', get: 'Three logo designs to choose from.' },
      { name: 'Brand colours + fonts', what: 'Your colour palette and the typefaces your brand uses.', get: 'A defined palette and font set, with guidance on how to use them.' }
    ]
  },
  {
    id: 'sp04',
    num: '04',
    title: 'Apply',
    sub: 'See the brand working in the real world.',
    bg: '#E4DEFC',
    items: [
      { name: 'Website header mockup', what: 'Your brand applied to the top section of a website.', get: 'A designed header showing your logo, navigation and first impression.' },
      { name: 'Social media mockup', what: 'Your brand applied to social media profiles and posts.', get: 'A realistic view of how your brand appears in the feed.' },
      { name: 'Stationery mockup', what: 'Your brand applied to everyday stationery.', get: 'A realistic view of your brand on printed business items.' },
      { name: 'Marketing ad mockup', what: 'Your brand applied to an advertisement.', get: 'A view of how your brand looks in marketing.' },
      { name: 'Presentation mockups', qty: '×3', what: 'Your brand applied to presentation slides.', get: 'Three presentation mockups showing your brand in slide format.' },
      { name: 'Packaging mockups', qty: '×3', what: 'Your brand applied to packaging, shown as realistic mockups.', get: 'Three packaging mockups so you can see the brand on a pack.' }
    ]
  },
  {
    id: 'sp05',
    num: '05',
    title: 'Finish',
    sub: 'Pull everything into one document your team can use.',
    bg: '#D1D84E',
    items: [
      { name: 'Comprehensive brand guidelines', what: 'The complete rulebook for using your brand.', get: 'Everything above gathered in one guide, so your team and suppliers always use the brand correctly.' }
    ]
  }
];

const STRIP_IMAGES = [
  optImg('https://framerusercontent.com/images/GI9hs6gABp4QhAbVBk1Ej9TVE0.png', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470425/drawingsboard/01-case-studies/dabbo-madrid/dabbo_01.jpg', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471000/drawingsboard/01-case-studies/forte-luxury-architecture/forte_02.png', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795470037/drawingsboard/01-case-studies/bonta-gelato/bonta_01.jpg', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471270/drawingsboard/01-case-studies/gusto-pottery/gusto_01.png', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795471469/drawingsboard/01-case-studies/high-life-residences/high_life_04.jpg', 560),
  optImg('https://framerusercontent.com/images/lDJGRw6ojn1T4R3Kty0DiGRtA.jpg', 560),
  optImg('https://res.cloudinary.com/f4xvzpqg/image/upload/v1795472304/drawingsboard/01-case-studies/orient-developers/orient_page_04.jpg', 560)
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

export default function NewSprintPage() {
  useSEO({
    title: 'Brand Identity Sprint — The Drawing Board',
    description: 'Brand-to-Shelf and Brand-to-Market fixed-scope identity sprints. All 21 deliverables, 9 names, 3 logos, packaging mockups and guidelines.',
    canonical: 'https://drawingsboard.com/newsprint'
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [currency, setCurrency] = useState(detectInitialCurrency);
  const [sprintChoice, setSprintChoice] = useState('Brand-to-Shelf');
  const [formState, setFormState] = useState({ name: '', email: '', company: '', phone: '', brief: '' });
  const [statusMsg, setStatusMsg] = useState('');

  const handleCurrencyChange = (next) => {
    setCurrency(next);
    try {
      localStorage.setItem('tdb_currency', next);
    } catch {
      // ignore storage errors
    }
  };

  const prices = {
    inr: {
      shelf: '₹3,50,000',
      shelfAlt: '≈ $3,650 USD',
      market: '₹4,65,000',
      marketAlt: '≈ $4,850 USD',
      web: '₹1,15,000'
    },
    usd: {
      shelf: '$3,650',
      shelfAlt: '≈ ₹3,50,000 INR',
      market: '$4,850',
      marketAlt: '≈ ₹4,65,000 INR',
      web: '$1,200'
    }
  }[currency];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) {
      setStatusMsg('Please add your name and a valid email so we can reply.');
      return;
    }
    setStatusMsg('Sending your sprint enquiry...');
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Brand Sprint Enquiry: ${sprintChoice} — ${formState.company || formState.name}`,
          _replyto: formState.email.trim(),
          'Client Name': formState.name.trim(),
          'Email Address': formState.email.trim(),
          'Brand Name or Website': formState.company.trim() || 'Not provided',
          'Phone Number': formState.phone.trim() || 'Not provided',
          'Services Requested': `${sprintChoice} (${currency.toUpperCase()})`,
          'Project Overview': formState.brief.trim() || 'Not provided',
          'Source Page': '/newsprint',
        }),
      });
      setStatusMsg('✓ Sprint enquiry sent! A copy has been CC’d to ' + formState.email.trim() + '.');
    } catch {
      const body = `Name: ${formState.name}\nEmail: ${formState.email}\nCompany: ${formState.company}\nPhone: ${formState.phone}\nSprint: ${sprintChoice}\nCurrency: ${currency.toUpperCase()}\n\nBrief:\n${formState.brief}`;
      setStatusMsg('Network issue — opening your email app as backup...');
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Sprint Enquiry — ${sprintChoice}`)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <div className="newhome-root newsprint-root">
      {/* Consistent V2 Navbar */}
      <V2Navbar />
      <main>

      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="mono">Brand identity · Logos · Packaging · Website</p>
              <h1 className="d">
                Chosen.<span className="l2">Not <span className="hl">compared.</span></span>
              </h1>
              <div className="row">
                <p>
                  Strategy, logos, packaging and website, designed as one system by a senior team that stays with you from first question to final guidelines.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a className="btn" href="#pricing">See pricing ↗</a>
                  <a className="btn y" href="#enquire">Send an enquiry</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="mq" aria-hidden="true">
        <div>
          Chosen, not compared <b>✺</b> Strategy first <b>✺</b> Logos ×3 <b>✺</b> Names ×9 <b>✺</b> Guidelines included <b>✺</b> Chosen, not compared <b>✺</b> Strategy first <b>✺</b> Logos ×3 <b>✺</b> Names ×9 <b>✺</b> Guidelines included <b>✺</b>
        </div>
      </div>

      {/* Trusted Brands */}
      <section className="yel" id="trusted" style={{ paddingBlock: '54px' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <span className="mono" style={{ display: 'block', marginBottom: '18px' }}>Trusted by ambitious brands, globally</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {TRUSTED_BRANDS_TEXT.map((b) => (
              <span key={b} className="chip" style={{ background: '#FCFAEF', cursor: 'default' }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="man">
        <div className="wrap">
          <span className="mono" style={{ display: 'block', marginBottom: '18px' }}>/ How we work</span>
          <p className="stmt">
            A logo is the last thing we draw. <em>First comes the thinking.</em>
          </p>
        </div>
      </section>

      {/* Everything in the box */}
      <section id="inbox">
        <div className="wrap">
          <div className="head">
            <h2 className="d">Everything<br /><span style={{ color: 'var(--hot)' }}>in the box</span></h2>
          </div>
          <p className="note">
            All 21 deliverables below are included in both packages. A number such as ×3 shows how many options or versions you receive. Website design and development is the only add-on.
          </p>
          <div className="chips">
            {SPRINT_STAGES.map((st) => (
              <a key={st.id} className="chip" href={`#${st.id}`}>{st.num} {st.title}</a>
            ))}
          </div>

          {SPRINT_STAGES.map((st) => (
            <div key={st.id} className="stage" id={st.id} style={{ '--sb': st.bg }}>
              <div className="sh">
                <span className="num">{st.num}</span>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.sub}</p>
                </div>
              </div>
              <div className="items">
                {st.items.map((it) => (
                  <div key={it.name} className="it">
                    <h4>
                      <span>{it.name}</span>
                      {it.qty && <span className="qty">{it.qty}</span>}
                    </h4>
                    <p><span className="mono">What it is</span><br />{it.what}</p>
                    <p><span className="mono">What you get</span><br />{it.get}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="stage" style={{ '--sb': '#FCFAEF', borderStyle: 'dashed' }}>
            <div className="sh">
              <span className="num">+</span>
              <div>
                <h3>Add-on: website</h3>
                <p>Design and development of your website on the brand system we create. Included in Brand-to-Market, or added to Brand-to-Shelf for {prices.web}.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pick your sprint */}
      <section id="pricing" className="yel">
        <div className="wrap">
          <div className="head">
            <h2 className="d">Pick your<br />sprint</h2>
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

          <div className="pg2">
            <div className="price" style={{ '--b': '#D1D84E' }}>
              <span className="mono">Brand-to-Shelf · 4–6 weeks</span>
              <h3>Branding + logos + packaging</h3>
              <div className="big">{prices.shelf}</div>
              <span className="alt mono">{prices.shelfAlt}</span>
              <ul>
                <li>Discovery, competitive analysis, positioning, story and personas</li>
                <li>Names ×9, taglines ×3, messaging, voice &amp; tone</li>
                <li>Logo designs ×3, colours and fonts</li>
                <li>Packaging mockups ×3</li>
                <li>Moodboards ×3 and every mockup listed above</li>
                <li>Comprehensive brand guidelines</li>
              </ul>
              <a className="btn" href="#enquire" style={{ alignSelf: 'flex-start', marginTop: '8px' }} onClick={() => setSprintChoice('Brand-to-Shelf')}>Enquire ↗</a>
            </div>

            <div className="price" style={{ '--b': '#A99BF7' }}>
              <span className="mono">Brand-to-Market · 6–8 weeks</span>
              <h3>Everything + website</h3>
              <div className="big">{prices.market}</div>
              <span className="alt mono">{prices.marketAlt}</span>
              <ul>
                <li>Everything in Brand-to-Shelf</li>
                <li>Website designed and developed on your brand system</li>
                <li>Website header mockup carried into the live site</li>
                <li>One team from logo to launch</li>
              </ul>
              <a className="btn" href="#enquire" style={{ alignSelf: 'flex-start', marginTop: '8px' }} onClick={() => setSprintChoice('Brand-to-Market')}>Enquire ↗</a>
            </div>
          </div>

          <div className="eq">
            <span>Brand-to-Shelf <i>{prices.shelf}</i></span>
            <i>+</i>
            <span>Website <i>{prices.web}</i></span>
            <i>=</i>
            <span>Brand-to-Market <i>{prices.market}</i></span>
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
            <div><b>01</b><h3>Discover</h3><p>Discovery, competitive analysis and a hard look at your buyers.</p></div>
            <div><b>02</b><h3>Define</h3><p>Positioning, story, personas, names and taglines.</p></div>
            <div><b>03</b><h3>Design</h3><p>Look and feel, three logos, colours, fonts and real-world mockups.</p></div>
            <div><b>04</b><h3>Deliver</h3><p>Comprehensive guidelines and every source file, ready to use.</p></div>
          </div>
        </div>
      </section>

      {/* Brands we've built strip */}
      <section style={{ paddingTop: '54px' }}>
        <div className="wrap">
          <div className="head">
            <h2 className="d">Brands we’ve<br />built</h2>
            <Link className="btn y" to="/newwork">All projects ↗</Link>
          </div>
        </div>
        <div className="stripw">
          <div className="strip">
            {STRIP_IMAGES.concat(STRIP_IMAGES).map((src, i) => (
              <span key={i}><img src={src} alt={`Brand showcase ${i + 1}`} width="280" height="200" loading="lazy" decoding="async" /></span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="yel" style={{ background: '#FCFAEF' }}>
        <div className="wrap faq">
          <h2 className="d" style={{ fontSize: 'clamp(36px, 5vw, 68px)' }}>Questions<br />founders ask</h2>
          <div>
            <details><summary>What’s included in the price?</summary><p>Everything in the list above, plus comprehensive brand guidelines and every source file. You own all of it.</p></details>
            <details><summary>What’s the difference between the two packages?</summary><p>Brand-to-Market adds a website to the same brand system, for {prices.web} extra. Brand-to-Shelf covers branding, logos and packaging.</p></details>
            <details><summary>How long does it take?</summary><p>Brand-to-Shelf runs 4 to 6 weeks. Brand-to-Market, with the website, runs 6 to 8.</p></details>
            <details><summary>How many logo options do I get?</summary><p>Three logo designs to choose from, shown with your colours and fonts in real mockups.</p></details>
            <details><summary>Can I add the website later?</summary><p>Yes. It’s priced as an add-on at {prices.web}.</p></details>
            <details><summary>Are prices in rupees and dollars?</summary><p>Yes. Every price on this page can be switched between INR and USD.</p></details>
          </div>
        </div>
      </section>

      {/* Enquire */}
      <section id="enquire" className="yel">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 'clamp(36px, 5.5vw, 72px)' }}>Ready when<br />you are</h2>
          <form className="fm" onSubmit={handleSubmit}>
            <div className="two">
              <input className="fi" placeholder="Your name" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
              <input className="fi" type="email" placeholder="Email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} />
            </div>
            <div className="two">
              <input className="fi" placeholder="Brand or company" value={formState.company} onChange={(e) => setFormState({ ...formState, company: e.target.value })} />
              <input className="fi" type="tel" placeholder="Phone (optional)" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} />
            </div>
            <div>
              <span className="mono">Which sprint?</span>
              <div className="chips" style={{ margin: '10px 0 0' }}>
                {['Brand-to-Shelf', 'Brand-to-Market', 'Not sure yet'].map((opt) => (
                  <button key={opt} type="button" className={`chip ${sprintChoice === opt ? 'on' : ''}`} onClick={() => setSprintChoice(opt)}>{opt}</button>
                ))}
              </div>
            </div>
            <textarea className="fi" placeholder="Tell us about your brand and what you’re building" value={formState.brief} onChange={(e) => setFormState({ ...formState, brief: e.target.value })} />
            <div><button className="btn" type="submit">Send enquiry ↗</button></div>
            {statusMsg && <p className="mono" role="status">{statusMsg}</p>}
          </form>
        </div>
      </section>
      </main>

      <EditorialFooter />
    </div>
  );
}
