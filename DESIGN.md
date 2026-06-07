# JSD Design System & Brand Guide

> The single source of truth for visual decisions on this site. Every page, component, and copy choice must align with this guide. When in doubt, choose what reinforces the positioning below.

---

## 1. Strategic positioning

**JasonSimDistrict (JSD) is a future-ready real estate growth district.**

Not "an AI real estate team" (gimmicky, ages badly). AI is the **engine and the advantage**, not the identity. The real differentiator: *helping agents transition from surviving to scaling in the future of real estate.*

### Brand reference points

- ✅ Apple keynote restraint
- ✅ Modern consulting firm clarity (Stripe, Linear, McKinsey Digital)
- ✅ High-performance coaching warmth
- ❌ Crypto / Web3 startup
- ❌ Cyberpunk / sci-fi / AI laboratory
- ❌ Generic SG real-estate corporate (no agency cliché stock photos)

### The 3 unconscious questions every page (especially Home above-the-fold) must answer

1. **Can I make money here?** → Show outcomes, not features.
2. **Can I survive in this market?** → Show the infrastructure & support system.
3. **Why JSD vs. another team/district?** → Show the AI-augmented edge framed as future-proofing.

### Brand personality weights

| Trait | Weight |
|---|---|
| Intelligent | Very High |
| Trustworthy | Very High |
| Structured | High |
| Modern | High |
| Human | High |
| Confident | High |
| Premium | Medium |
| Aggressive | Low |
| Loud | Low |

### Emotional anchor

Under every systems claim: **"You do not need to struggle alone."** Mentorship, belonging, community. This is what keeps Syncopate + AI from feeling cold/robotic.

---

## 2. Audience pathways

Two explicit tracks on the site:

- **New RES + Career Switchers** (combined) — fresh joiners, burned-out corporates, retrenched pros, switching from insurance/banking/marketing/sales. Sell *"build a modern business with support"*, not *"become an agent."*
- **Experienced RES** — seasoned agents wanting AI implementation, mentorship, and lead-gen via Real Good Company.

---

## 3. Voice & copy rules

- Transformation messaging, not feature messaging.
  - ❌ "We use AI" → ✅ "Close deals faster with AI-enhanced workflows"
  - ❌ "Training provided" → ✅ "Plug into a ready-made growth infrastructure"
- One H1 per page. One dominant idea per section.
- Cut 30% of any draft. If it can be cut and the page still works, cut it.
- No motivational hype, no aspirational hero metaphors, no "award-winning" cliché.
- NLP framing: never "NLP sales techniques." Always **communication psychology · rapport mastery · confidence building · persuasive communication.**
- Keep key phrases unbreakable: `Real&nbsp;Good&nbsp;Company`, `S$`, multi-word brand names. `text-wrap: balance` on headlines, `text-wrap: pretty` on body.

---

## 4. Colour system

All colours expressed as CSS custom properties in `src/styles/global.css`.

### Core palette

| Token | Hex | Use |
|---|---|---|
| `--ink-900` | `#0B1F3A` | Deepest navy — hero bg, footer, dark sections |
| `--ink-800` | `#102542` | Section bg secondary |
| `--ink-700` | `#13293D` | Card surfaces on dark |
| `--ink-600` | `#1E3A5F` | Borders on dark |
| `--blue-500` | `#2563EB` | Mid digital blue — links, secondary accent |
| `--blue-400` | `#3B82F6` | Hover state for blue-500 |
| `--cyan-400` | `#38BDF8` | **Signature electric cyan accent** — used sparingly |
| `--cyan-300` | `#7DD3FC` | Soft cyan glow / muted accent |
| `--paper` | `#FFFFFF` | Pure white sections |
| `--mist` | `#F8FAFC` | Off-white section bg |
| `--slate-700` | `#334155` | Body text on light |
| `--slate-500` | `#64748B` | Muted body text |
| `--slate-300` | `#CBD5E1` | Subtle borders on light |
| `--text-on-dark` | `#E2E8F0` | Body on dark sections |
| `--text-on-dark-muted` | `#94A3B8` | Muted on dark |

### Usage rules

- **One accent rule**: cyan-400 is the ONLY signature accent. Never introduce a second accent colour.
- **80/15/5 ratio**: 80% navy/white neutrals, 15% mid-blue, 5% cyan.
- Cyan is reserved for: primary CTA buttons, link underlines/hovers, key icon strokes, focused form fields, signature highlights on numbers/credentials.

---

## 5. Typography

- **Display (H1, H2, hero numbers, CTA banners)**: `'Syncopate', sans-serif` — weight 700, **UPPERCASE**, letter-spacing `0.04em–0.08em`.
- **Subhead (H3)**: `'Sen', sans-serif` — weight 800. Syncopate at H3 size overwhelms; Sen Bold reads cleaner.
- **Body, nav, captions**: `'Sen', sans-serif` — weight 400 (body), 600 (nav).

### Scale (mobile → desktop, fluid)

| Token | clamp() | Use |
|---|---|---|
| `--fs-display` | `clamp(2.5rem, 6vw, 5rem)` | Hero H1 |
| `--fs-h1` | `clamp(2rem, 4.5vw, 3.5rem)` | Page H1 |
| `--fs-h2` | `clamp(1.5rem, 3vw, 2.25rem)` | Section H2 |
| `--fs-h3` | `clamp(1.125rem, 1.5vw, 1.375rem)` | Block H3 |
| `--fs-lead` | `clamp(1.125rem, 1.5vw, 1.25rem)` | Hero subhead, intro paragraphs |
| `--fs-body` | `1rem` | Body |
| `--fs-small` | `0.875rem` | Captions, footer, compliance |

### Pairing rules

- Syncopate ALWAYS uppercase. Never sentence-case Syncopate.
- Syncopate H1 and H2 must have generous letter-spacing.
- Use Sen at all sizes that aren't Syncopate. No exceptions.
- Line height: 1.05 for Syncopate display, 1.2 for Sen Bold H3, 1.6 for body Sen.

---

## 6. Spacing system

Modular 4px scale. CSS custom properties:

| Token | Value |
|---|---|
| `--sp-1` | `0.25rem` (4px) |
| `--sp-2` | `0.5rem` (8px) |
| `--sp-3` | `0.75rem` (12px) |
| `--sp-4` | `1rem` (16px) |
| `--sp-6` | `1.5rem` (24px) |
| `--sp-8` | `2rem` (32px) |
| `--sp-12` | `3rem` (48px) |
| `--sp-16` | `4rem` (64px) |
| `--sp-24` | `6rem` (96px) |
| `--sp-32` | `8rem` (128px) |

Section vertical padding: `clamp(4rem, 8vw, 8rem)` top and bottom (uses `--sp-section`).

Inline content max-width: `1200px` (uses `--container`).

---

## 7. Motion language

ONE motion vocabulary across the site: **cinematic restraint with subtle spring**.

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default for entrance reveals |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Hover lifts, card hovers |
| `--dur-fast` | `200ms` | Hover/focus |
| `--dur-base` | `400ms` | Section reveals |
| `--dur-slow` | `800ms` | Hero entrance stagger |

### Required motion (every page)

1. **Hero entrance** — stagger Brand → Headline → Subhead → CTAs with 80ms cascade and `translateY(12px) → 0`.
2. **Scroll-triggered fade-up** on every section heading via IntersectionObserver.
3. **Hover lift** on every CTA and pathway card: `transform: translateY(-2px)` + cyan glow shadow.

### Forbidden motion

- No autoplay video.
- No marquees.
- No looping particle effects (unless extremely subtle and behind text).
- No 3D rotations on scroll (jarring).

---

## 8. Radii, shadows, borders

| Token | Value |
|---|---|
| `--radius-sm` | `6px` |
| `--radius-md` | `12px` |
| `--radius-lg` | `20px` |
| `--radius-pill` | `9999px` |

### Shadow tokens

- `--shadow-sm`: `0 1px 2px rgba(15, 31, 58, 0.06)`
- `--shadow-md`: `0 8px 24px rgba(15, 31, 58, 0.08)`
- `--shadow-lg`: `0 20px 48px rgba(15, 31, 58, 0.12)`
- `--shadow-cyan`: `0 12px 32px rgba(56, 189, 248, 0.25)` — for primary CTA hover

### Border default

- `1px solid var(--slate-300)` on light surfaces
- `1px solid var(--ink-600)` on dark surfaces

---

## 9. Component patterns

### Buttons

- **Primary** — cyan-400 background, ink-900 text (high contrast), pill radius, `font-weight: 700`, padding `0.875rem 1.75rem`. Hover: `translateY(-2px)` + `--shadow-cyan`.
- **Secondary** — transparent bg, 1px cyan-400 border, cyan-400 text on dark / blue-500 text on light. Same radius.
- **Tertiary** — text-only with cyan underline-on-hover.

### Cards

- Default: white bg on light sections, ink-700 bg on dark sections. `--radius-lg`. `--shadow-md`. Internal padding `--sp-8`.
- Hover (where interactive): lift via `translateY(-4px)` + shadow upgrade to `--shadow-lg` + faint cyan border.
- **Cardless first**: most sections should NOT use cards. Use grids, dividers, columns. Only card when the card IS the interaction.

### Section headings pattern

- Optional small "eyebrow" label in Syncopate uppercase, cyan-400, `font-size: 0.75rem`, `letter-spacing: 0.2em`.
- H2 in Syncopate uppercase below.
- Optional lead paragraph (Sen) max 60ch below H2.

### Glass surfaces (used sparingly)

- `background: rgba(255, 255, 255, 0.05)` on dark sections
- `backdrop-filter: blur(12px)` + `border: 1px solid rgba(255, 255, 255, 0.1)`
- Only for: floating nav on scroll, hero overlays if needed, certain modal/dropdown surfaces.

---

## 10. Imagery

- Jason's headshot is the ONLY mandatory image at launch (About page primary, optional Home credentials).
- AI Demo section uses **placeholder image blocks** designed to look intentional — labelled, sized correctly, with subtle inner border + meta caption. Real screenshots swap in later.
- NO stock photography. NO generic "team smiling at laptop" imagery.
- Future imagery: in-situ photos of Jason coaching/working, not posed studio shots.

---

## 11. Compliance (footer requirement)

Every page footer must show:

- Agency: **Huttons Asia Pte Ltd**
- Agency CEA License: **L3008899K**
- Salesperson Reg: **R052528Z** (Jason Sim)
- Contact: jasonsimtt@gmail.com · WhatsApp +65 8282 2486

Per CEA Code of Practice for Estate Agents, marketing materials must show salesperson reg no. and agency name + licence.

---

## 12. Page narrative arcs

### Home
Hero (positions JSD + answers Q1+Q2+Q3) → "Real estate is changing" framing (3 agent categories) → Why AI matters (transformation, not feature) → Why JSD exists (the AI engine + human edge) → Two pathway entries → Credentials proof strip → CTA.

### About
Headshot + introduction → Jason's career arc (10+ years RE) → Credentials (SMU GenAI cert, Society of NLP Coach — framed as communication psychology) → Real Good Company link as sister brand → Soft CTA.

### Why Join JSD (densest page)
Eyebrow + H1 → JSD Ecosystem (NAVIS, NAVIS Atlas, NAVIS RES Exam Revision, NAVIS Brave, Huttons SuperApp/SuperSuit/SuperPicker, Real Good Company link, JSD AI infra) → AI Demonstration showcase → Two pathway deep-dives → Training & mentorship from Jason → Lead generation & marketing support → FAQ → CTA.

### Contact
Hero header → WhatsApp click-to-chat card + Contact form side-by-side → Working hours / response expectations → Compliance footer.

---

## 13. Tools that we use (JSD AI & PropTools stack — accurate as of June 2026)

**LLM platforms**: Claude, ChatGPT, Gemini, Perplexity, Grok
**Build (landing pages, calculators, in-house apps)**: Lovable.dev
**Social media automation**: HeyGen
**Video editing**: Filmora, CapCut
**Agency-level**: Huttons SuperApp (SuperSuit + SuperPicker)
**Group-level**: NAVIS Atlas, NAVIS RES Exam Revision, NAVIS Brave (NLP/communication psychology)
**Sister brand**: Real Good Company — for online lead generation & marketing

---

## 14. Hero tagline candidates (Jason to pick)

1. **"BUILD YOUR FUTURE-READY REAL ESTATE BUSINESS."**
   Direct, outcome-led. Speaks to transformation.
2. **"FROM SURVIVING TO SCALING. WITH AI AS YOUR EDGE."**
   Two-beat transformation arc. Names the shift explicitly.
3. **"REAL ESTATE IS CHANGING. WIN THE NEXT DECADE WITH JSD."**
   Macro framing → JSD as the answer.

**Current default in code**: option 1. Swap by editing `src/components/Hero.astro`.
