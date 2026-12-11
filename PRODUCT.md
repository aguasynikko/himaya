# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The primary audience is the class: Ms. Villarin and 3TRL1 classmates watching the group present live. They judge whether the site makes HIMAYA read as a clear, credible proposal. Within the site's story, the guests are local and international tourists, families, couples, balikbayans, corporate guests and leisure travelers deciding whether to stay, eat, attend or hold an event at the resort. The group itself uses a private Reservations desk to show inquiries arriving during the presentation.

## Product Purpose
This is a concept website for HIMAYA Grand Resort & Casino, a proposed Filipino heritage-inspired integrated resort in the Subic Bay Freeport Zone. It is an academic project for UST Tourism Management (course RLM5273). It shows the business plan's direct-booking channel working. Success means the class understands what HIMAYA offers, sees that every figure is a proposal, and watches a test inquiry travel from the public form to the staff desk.

## Positioning
HIMAYA blends a resort, a mall, dining, a theater, a gallery, monthly festival workshops, a chapel and MICE spaces with a casino. It leads with Filipino craft (solihiya, capiz, local hardwood), food and faith instead of gaming. The on-site chapel and the festival-calendar workshops are what set it apart from gaming-led integrated resorts.

## Operating Context
The site is presented on a projector and on phones during a live class session. The source of truth is pages 1–26 of the business plan `[3TRL1] IR Group 4.pdf`, which is kept local and gitignored. CONTEXT.md holds the agreed terms and decisions.

## Capabilities and Constraints
- Multi-page public site: Home, Stay, Dine and Shop, Culture and Casino, Chapel and Events, Visit and Book.
- Demo inquiry form that saves to Supabase. Guests can only insert; staff read and manage inquiries on /desk. If the Supabase environment variables are missing, the form runs in demo-only mode and saves nothing.
- Every rate is labelled "proposed". Every page carries a "Proposed concept" marker. Pages are noindexed and crawling is disallowed.
- Nothing may be invented: no reviews, contact details, hours (beyond the 24/7 gym and 24-hour lounge), room sizes, capacities, dates, statistics or names for unnamed venues.

## Brand Commitments
- Name: HIMAYA Grand Resort & Casino. "HIMAYA" means glory and splendor.
- Tagline: "Where Filipino Heritage Meets Grand Luxury".
- Logo files: `design-reference/logo-gold.png`, `logo-navy.png` and `emblem-gold.png`. The logo is never redrawn or recolored.
- Approved Home comp: `design-reference/a2-home.html` ("A2 · Habi with navy").
- Voice: warm, concrete and short. No superlatives or award language.
- Real brands appear only as text, labelled as a proposed line-up, with no logos.
- The casino is low-key: 21+, subject to regulatory approval, no winnings imagery.

## Evidence on Hand
- Proposed prices, room tiers, tenants and facilities: business plan pages 9–13.
- Site address and SBMA property listing images: business plan pages 13–14.
- No photos yet. The team will supply them over time into `public/images/`; until then the site shows designed placeholders.
- There are no testimonials, awards, press, contact details or opening hours, and none may be fabricated.

## Product Principles
1. A proposal, never a pretence: every page says what is proposed and what is uncertain.
2. Culture leads, gaming follows.
3. Show what is there, plainly enough for a family to read quickly.
4. The demo must work for real and be safe: guests can only add, staff can only manage.

## Accessibility & Inclusion
WCAG AA text contrast, touch targets of at least 44px, no horizontal scroll from 360px up, and all motion turned off under prefers-reduced-motion.
