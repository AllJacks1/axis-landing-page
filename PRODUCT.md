# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business owners and marketing decision-makers across the Philippines (small and mid-size businesses), who know their marketing is busy but not producing customers. They arrive from Facebook, referrals, or search, usually on a phone, and are deciding whether Axis is worth an hour of their time.

## Product Purpose

Axis Marketing Solutions is a marketing agency based in Davao City (part of Astra Group PH). The site exists to get qualified businesses to book the **free 1-hour marketing audit**. Success is a submitted contact form (sent through `api/contact.ts`) from a business that fits.

## Positioning

Axis sells strategy-first marketing systems, not posting volume: audit, then strategic execution, then optimization. Its proof is local, named brand transformations (iHub, J-Mave, FitMD) with real numbers, not generic agency claims.

## Operating Context

- Services: Social Media Management, Branding & Design, Paid Advertising, Photo & Video Production, Marketing Strategy, Marketing Consulting.
- Process: 01 Marketing Audit, 02 Strategic Execution, 03 Growth Optimization.
- Sister offer: Avaris Sales Solutions (external link) for businesses that have leads but struggle to close.
- Contact: axismarketing@astragroupph.com, +63 930 932 0571, iHub at Pines Place, Pioneer Drive, Bajada, Davao City. Hours 8am to 7pm; Meta chat 24/7.

## Capabilities and Constraints

- Vite + React 19 + TypeScript + react-router; deployed on Vercel with SPA rewrites.
- Routes: `/`, `/works`, `/case-studies`, `/case-studies/ihub-davao`, `/case-studies/j-mave`, `/case-studies/fitmd`.
- Contact modal posts to the Vercel function `api/contact.ts`; its behavior must keep working.
- Recharts is used on case study pages.

## Brand Commitments

- Logo: `src/assets/navbar_logo.png` stays as-is.
- Brand color: deep purple `#4b006e` stays the brand color.
- Existing headlines and copy stay (e.g. "Turning Your Vision Into Visuals", "Because likes don't pay the bills. Results do."). Tightening is allowed; new claims are not.

## Evidence on Hand

- iHub case study (latest 3 months): 112,600+ unique accounts reached, 350,700+ content views, 24,000+ page visits, 1,400+ link clicks, 5,000+ community followers, ₱600,000+ monthly revenue stability.
- J-Mave: "Go Further" brand platform, loyalty program launched, repositioned as trusted mobility partner.
- FitMD: pre-launch brand and patient framework for a physician-led clinic.
- Client logos: J-MaVe Cars, Avaris, I-Hub Davao, Axial, Astria Insurance.
- Testimonials: one per case study page, attributed to the client team (iHub Davao Team, J-Mave Car Rental Team, FitMD Medical Clinic).
- Absent: aggregate cross-client metrics, pricing. The former homepage stats (+147%, 4.5x ROI, 3x leads) were not tied to a client and must not return; use the iHub figures instead. The J-Mave and FitMD percentage "score" charts had no measurement source and were removed.
- Raster assets are client-supplied or pre-existing; `src/assets/branding.png` is ~27 MB and should be recompressed.

## Product Principles

1. Proof before promise: every number on the site traces to a named client.
2. One action: the free 1-hour audit is the only primary call to action.
3. Strategy over noise: the site itself should feel structured and deliberate, not busy.
4. Local credibility, national reach: Davao roots are a strength, not a limit.
