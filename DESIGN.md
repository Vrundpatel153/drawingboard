# The Drawing Board — V2 Brand System & Design Tokens (V2 Palette & Typography)

> [!IMPORTANT]
> **Strict Isolation Policy**: The existing live website architecture and legacy routes remain completely intact and unaltered. All V2 styling, tokens, typography, and layout experiments apply strictly to `/newhome` and `/pricing` (and future V2 isolated routes). The main site will only be synchronized when V2 is 100% complete and approved.

---

## 1. Official V2 Brand Colour Palette

Extracted and standardized directly from the master brand guideline specification:

| Colour Name | Hex Code | Role / Usage | Contrast / Pairing |
|---|---|---|---|
| **Deep Indigo** | `#2B2675` | Primary text (`--v2-ink`), hero headers, footer backgrounds, dark containers | High contrast against `#FCFAEF` and `#D1D84E` |
| **Apple Green** | `#D1D84E` | High-impact action badges, primary CTA buttons (`.btn`), floating action buttons, badge highlights | Paired with `#2B2675` text |
| **Lavender** | `#A99BF7` | Secondary badges, editorial card backgrounds, secondary floating buttons, subtle borders | Paired with `#2B2675` text |
| **Orange** | `#ED913C` | Progress indicators, accent highlights, tertiary action indicators | Paired with `#2B2675` and `#FCFAEF` |
| **Warm Ivory** | `#FCFAEF` | Primary canvas & paper background (`--v2-paper`), modal backgrounds, light badge text | Calming, editorial off-white |

### CSS Variables (`v2-tokens.css`)

```css
:root {
  /* V2 Strict Palette Tokens */
  --v2-deep-indigo: #2B2675;
  --v2-apple-green: #D1D84E;
  --v2-lavender: #A99BF7;
  --v2-orange: #ED913C;
  --v2-warm-ivory: #FCFAEF;

  /* Semantic Mappings */
  --v2-ink: var(--v2-deep-indigo);
  --v2-paper: var(--v2-warm-ivory);
  --v2-accent-green: var(--v2-apple-green);
  --v2-accent-lavender: var(--v2-lavender);
  --v2-accent-orange: var(--v2-orange);
  --v2-line: rgba(43, 38, 117, 0.18);
  --v2-line-subtle: rgba(169, 155, 247, 0.35);
}
```

---

## 2. V2 Typography System

### Display & Hero Typography: **Naugh**
- **Font Family**: `'Naugh', sans-serif`
- **File Asset**: `/fonts/naugh/naugh.otf`
- **Usage**: Used strictly on major **`H1`** page headlines and key heroic editorial statements.
- **Characteristics**: Chunky, high-personality grotesque display face with playful negative-space curves that give The Drawing Board an unmistakable, world-class studio identity.

```css
@font-face {
  font-family: 'Naugh';
  src: url('/fonts/naugh/naugh.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

/* Hero H1 rule for V2 pages */
.newhome-root h1,
.pricing-page-root .hero h1 {
  font-family: 'Naugh', 'Bricolage Grotesque', sans-serif;
  letter-spacing: -0.04em;
  font-weight: 400; /* Naugh is natively heavy / bold display */
}
```

### Body & Section Headlines: **Bricolage Grotesque**
- **Font Family**: `'Bricolage Grotesque', sans-serif`
- **Usage**: H2, H3, paragraphs, buttons, interactive tabs, form inputs.

### Technical & Mono Kickers: **JetBrains Mono**
- **Font Family**: `'JetBrains Mono', monospace`
- **Usage**: Category eyebrow numbers, metadata tags, price details, and breadcrumb chips.

---

## 3. Interactive Floating Action Buttons (FABs)

As defined in the brand guidelines sheet:

- **Apple Green FAB**: Circular button with `↗` arrow (primary action / Start a project / Chat).
- **Lavender FAB**: Circular button with `↗` arrow (secondary action).
- **Deep Indigo FAB**: Circular button with `↗` arrow (dark mode / contrast option).
- **Pill Bar**: `Scroll to top • Get a quote • Chat with us` anchored floating utility.

---

## 4. Rollout Strategy & Route Isolation

1. **Active V2 Testbed**:
   - `/newhome` (V2 Homepage with full bento grid, scroll story, Naugh H1, and editorial footer)
   - `/pricing` (V2 Editorial Pricing Guide with live currency switch, budget selection, Naugh H1, and editorial footer)
2. **Untouched Production / Live**:
   - `/` (Existing live homepage remains 100% active and untouched)
   - `/work/*`, `/services`, `/about`, `/contact`, etc. remain on the stable production design until the complete V2 rollout phase.
