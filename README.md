# Pizzeria da Nino — Official Frontend Showcase (Bern, Switzerland)

100% pure frontend showcase for **Pizzeria da Nino am Eigerplatz** (Belpstrasse 65, 3007 Bern), built with Next.js 16 App Router, React 19, TypeScript, CSS Modules, GSAP ScrollTrigger, and Lenis.

## Features (Frontend-Only Architecture)
- **Editorial Hero & Scrollytelling:** Upgraded entrance animation, 3D layered stone-oven pizza reveal (`60 FPS` desktop + mobile-optimized layout) with full `prefers-reduced-motion` support.
- **Full Digital Menu (CHF):** Complete 77-item catalog across 5 categories (`Pizze`, `Antipasti & Dolci`, `Aperitivo`, `Birra & Vino`, `Bibite & Caffè`), Pizza-Special showcase, multi-size pricing, and dietary filters (`Vegetarian`, `Vegan`, `Meat`, `Fish`) with official icons.
- **Multilingual (DE / IT / FR / EN):** Instant client-side switching between Swiss German (default), Italian, French, and English with zero external tracking cookies.
- **Location & Live Opening Hours:** Live `Europe/Zurich` Open/Closed indicator (Monday–Saturday `11:30–14:30` & `17:30–22:30`, closed Sunday), nDSG-compliant Google Maps Satellite opt-in consent, mobile scroll lock guard, direct phone CTA, and floating WhatsApp button.
- **Swiss Legal & Accessibility Compliance:** Self-hosted `Catalog` fonts (zero Google Fonts requests), WCAG 2.2 AA contrast & keyboard focus traps, branded `404`/`500` pages, `/impressum` (Art. 3 UWG), `/datenschutz` (nDSG), structured `Restaurant` JSON-LD, dynamic `sitemap.xml`, `robots.txt`, and strict HTTP security headers.

> Note: This repository is strictly **Frontend-Only** (no backend API routes, no database, no shopping cart, no admin portal, and no payment processing).

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```
