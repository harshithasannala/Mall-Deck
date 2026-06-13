# Mall of America — Interactive Sales Deck

A world-class, fully interactive browser-based sales deck for **Mall of America**, North America's largest entertainment and retail destination. Built as a premium Digideck-style experience for prospective retail tenants, brand sponsors, and event partners.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite 8 | Component architecture, fast HMR |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion | Within-section micro-animations |
| CSS Transitions | Full-screen section transitions |
| Native IntersectionObserver | Scroll-triggered stat counters |
| Google Fonts | Playfair Display · Inter · Bebas Neue |
| Unsplash CDN | High-quality photography |

---

## Features

- **Non-linear navigation** — keyboard (↑↓), mouse wheel, touch swipe, right-side nav dots, full hamburger overlay menu
- **9 full-screen sections** with smooth CSS slide transitions
- **Animated stat counters** — count up from zero on scroll into view (native rAF, no library dependency)
- **Interactive tabs** — retail categories, dining concepts, entertainment attractions, event types, sponsorship tiers
- **Rotating hero wordmark** — cycles RETAIL / DINING / EVENTS / CULTURE / EVERYTHING
- **Scrolling ticker** — live news-ticker on hero section
- **Sponsorship tier selector** — Presenting Partner / Signature / Activation with perk lists
- **Contact path selector** — Lease / Sponsor / Book with inline form and confirmation state

---

## Sections

| # | Section | Primary CTA |
|---|---------|-------------|
| 0 | Welcome (Hero) | Explore / Schedule Meeting |
| 1 | The Property | View Retail Opportunity |
| 2 | Retail Opportunity | Inquire About Leasing |
| 3 | The Luxury Experience | Discuss a Luxury Lease |
| 4 | Dining & Lifestyle | Explore F&B Leasing |
| 5 | Entertainment | Book a Venue |
| 6 | Events Platform | Book / View Sponsorship |
| 7 | Brand Partnership | Start a Partnership Conversation |
| 8 | Get Started | Retail / Sponsor / Book |

---

## Setup

```bash
cd mall-deck
npm install
npm run dev        # http://localhost:5174
npm run build      # production build → /dist
npm run preview    # preview production build
```

---

## Deployment

**Vercel** (recommended):
```bash
npm i -g vercel && vercel --prod
```

**Netlify**: `npm run build` → drag `/dist` to netlify.com/drop

**GitHub Pages**: Set `base: '/mall-deck/'` in `vite.config.js`, then push `/dist` to `gh-pages` branch.

---

## Design Decisions

**Color Palette**: Deep black `#050505` with warm gold `#C8A96E` — luxury brand aesthetic (Hermès, Saint Laurent). Gold used sparingly for maximum impact.

**Typography**: Playfair Display (editorial headlines) + Inter (body copy) + Bebas Neue (eyebrows/labels). Premium authority + modern readability.

**Navigation**: Digideck-style full-screen sections. One section at a time. Keyboard + mouse wheel + touch + dot nav + hamburger overlay. Non-linear: jump to any section instantly.

**Architecture**: Every section is a self-contained React component receiving `onNext` and `onNavigate` props. Adding a new section = one entry in the `SECTIONS` array in `App.jsx`. Zero changes to other files.

**Performance**: CSS transitions for section switching (not Framer Motion) so there's no JS animation overhead on the critical path. Framer Motion only for within-section reveals. Build: ~390KB JS / ~120KB gzipped.

---

## Expandability (Phase 2)

```
src/components/sections/sub-modules/
  ├── LeaseCalculator.jsx     # Interactive lease cost estimator
  ├── VenueSpecs.jsx          # Floor plans + technical specs
  ├── SponsorshipROI.jsx      # ROI calculator by tier
  └── EventCalendar.jsx       # Live event availability
```

Each section accepts sub-module injection without changing parent components.

---

## AI Tools Used

- **Claude Sonnet 4.6** — Architecture, all component code, content strategy, copywriting
- **Unsplash** — Photography (public CDN)
- **Google Fonts** — Typography

---

## What I'd Add With More Time

1. Real video backgrounds (MOA official YouTube embed in hero)
2. Three.js/WebGL property map in Overview section
3. Live data integration (MOA CMS API for events, leasing availability)
4. GSAP ScrollTrigger for more granular within-section reveals
5. Analytics layer to track section engagement and CTA click-through
"# Mall-Deck" 
