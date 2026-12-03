# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: the Decathlon Digital jury of the Nuit de l'Info 2026 challenge "Description Produit Caméléon", watching a live demo (projected screen and laptops) and judging creativity, UX, accessibility and AI use across four levels.
Secondary (the story the demo tells): a Decathlon shopper on decathlon.fr, on phone or laptop, deciding whether a product fits them.

## Product Purpose

One product description page that changes its layout, tone and features depending on the product (a pack of tennis socks vs a Van Rysel gravel bike), and on the visitor (beginner, confirmed, expert, plus a free-text goal). Success: the jury sees the page transform live and believes it could ship on decathlon.fr.

## Positioning

The page is data. A personality engine scores each product JSON, JSON rules build a page schema of blocks, and a renderer draws it. The visitor and an LLM (Gemini) rewrite that schema; protected blocks (safety warning, price, buy) cannot be removed by anyone. A Studio panel shows the rules, the schema and the trace live.

## Operating Context

- Hackathon night, live demo to the jury; app deployed on Vercel.
- Demo flow: socks → bike → colour change → visitor level → "Adapter pour moi" (AI) → zen mode → Studio.
- Product data: Decathlon JSON payloads in `src/testing/mocks/data/` (socks 300219, bike 342976).

## Capabilities and Constraints

- React + Vite + Tailwind (bulletproof-react structure), TanStack Query, MSW serves product data, Zod schemas.
- Gemini free tier through a Vercel function; free models are often overloaded, so the offline plan must look first-class.
- UI copy in French.
- Undecided: the Nuit de l'Info 2026 national theme is not announced yet; the challenge requires integrating it "naturally". Keep room for it, do not design around it.

## Brand Commitments

Decathlon-faithful: the page must stay recognisably Decathlon (the client's own site is the reference). The chameleon effect varies within that identity, never replaces it. Van Rysel is a Decathlon brand shown on the bike.

## Evidence on Hand

- Real product data, photos (Decathlon CDN), ratings (4.8/5 · 6 927 reviews socks; 4.5/5 · 137 reviews bike), CO₂ figure for socks, size guides, usage restriction (110 kg).
- No review texts, no customer testimonials, no stock-by-store names: do not fabricate them.

## Product Principles

1. The product decides the page; the visitor refines it.
2. Safety and price are never negotiable, whoever edits the page.
3. Every transformation is visible and explainable (trace, labels like "généré par IA" vs "résumé local").
4. The demo never breaks: offline fallbacks look as good as the AI path.

## Accessibility & Inclusion

Challenge level 3 requires: keyboard navigation, contrast, semantic markup, plus adaptive modes (zen reading, read-aloud, text size). Target WCAG 2.2 AA.
