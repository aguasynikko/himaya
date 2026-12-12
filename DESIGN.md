---
name: HIMAYA Grand Resort & Casino
description: Concept website for a proposed Filipino heritage-inspired integrated resort in Subic Bay. Direction "A2 · Habi with navy".
colors:
  rattan: "#f1e6d2"
  rattan-deep: "#e7d7bb"
  rattan-deeper: "#e2cfac"
  weave-line: "#a9854f"
  weave-band: "#d6bb8a"
  hairline: "#cdb58c"
  ink: "#2b1d14"
  ink-soft: "#4a3324"
  accent-brown: "#6b4226"
  terracotta: "#a8452a"
  terracotta-deep: "#8a3620"
  cream-on-terracotta: "#fff8ee"
  navy: "#141b3d"
  navy-deep: "#0e1433"
  gold: "#e9c77b"
  gold-edge: "#c9a25a"
  on-navy: "#f1e6d2"
  on-navy-soft: "#d3d7e8"
typography:
  display:
    fontFamily: "HIMAYA Peso, Young Serif, Georgia, Times New Roman, serif"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: 1.04
  page-title:
    fontFamily: "HIMAYA Peso, Young Serif, Georgia, Times New Roman, serif"
    fontSize: "68px"
    fontWeight: 400
    lineHeight: 1.04
  headline:
    fontFamily: "HIMAYA Peso, Young Serif, Georgia, Times New Roman, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.25
  title:
    fontFamily: "HIMAYA Peso, Young Serif, Georgia, Times New Roman, serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.25
  lead:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  facility-name:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.375
  price:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.25
    fontFeature: "\"tnum\", \"lnum\""
  label:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  photo: "10px"
  arch-outer: "999px 999px 12px 12px"
  arch-inner: "999px 999px 6px 6px"
  pendant: "0 0 140px 140px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 5.5vw, 80px)"
  section-y: "64px"
  section-y-lg: "88px"
  stack: "24px"
  grid-gap: "24px"
  weave-band: "36px"
  container: "1440px"
components:
  button-book:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.cream-on-terracotta}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "48px"
  button-book-hover:
    backgroundColor: "{colors.terracotta-deep}"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
  button-navy-hover:
    backgroundColor: "{colors.navy-deep}"
  button-text:
    textColor: "{colors.ink}"
    padding: "0 8px"
    height: "44px"
  button-text-hover:
    textColor: "{colors.terracotta}"
  pendant:
    backgroundColor: "{colors.navy}"
    rounded: "{rounded.pendant}"
    padding: "18px 34px 34px"
  input:
    backgroundColor: "#fbf6ec"
    textColor: "{colors.ink}"
    rounded: "{rounded.photo}"
    padding: "0 14px"
    height: "48px"
  price:
    textColor: "{colors.ink}"
    typography: "{typography.price}"
  top-strip:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.label}"
    padding: "10px clamp(16px, 5.5vw, 80px)"
---

# Design System: HIMAYA Grand Resort & Casino

## Overview

**Creative North Star: "The Woven House"**

HIMAYA is drawn as a Filipino house made of woven material: rattan grounds under a faint cross-weave, a bold solihiya band at every threshold, and navy plates that read like capiz windows at night, threaded with gold hairlines. The site leads with rooms, food and faith. It deliberately refuses the integrated-resort default of black-and-gold casino glamour; the casino is a quiet line at the end of its section, never a hero, a call to action or an image of winnings.

Every surface is a proposal. A navy top strip says so on every page, every rate carries the word "proposed", and the footer closes every page with "Concept website for academic purposes." The design system enforces honesty structurally: prices exist only through one component, photos only through one slot registry, copy only in one content file. An editor who works through those three doors cannot accidentally present something as real.

The material is pattern, not illustration. All weave is CSS gradients (no image textures), motifs stay generic (weave, capiz sheen, parol star) and no named ethnic textile is reproduced. Motion is slow and woven: things rise, arches unveil, bands slide a few pixels, a sheen crosses a photo. Nothing spins, counts, cycles or flashes.

**Key Characteristics:**
- Warm rattan ground, navy plates with gold weave, terracotta as the single action colour.
- Young Serif names things; Work Sans tells you about them.
- Arch-topped photo frames inside a woven border; hairline rules under every name-and-price pair.
- A centred navy pendant holding the gold logo, hanging over the hero.
- Every price says "proposed"; every page says "Proposed concept".

## Colors

A warm, low-chroma craft palette (rattan, cane, hardwood) set against one deep navy, with terracotta reserved for action and gold reserved for navy.

### Primary
- **Terracotta** (#a8452a): the only action colour. Book buttons, focus rings on rattan, form errors, active nav numbers, chapel list markers. Hover and pressed state is **Terracotta Deep** (#8a3620). Text on it is **Cream on Terracotta** (#fff8ee).

### Secondary
- **Night Navy** (#141b3d): the top strip, header pendant, facility panels (`.weave-navy`), the phone/tablet menu bar, footer, desk header, secondary "See the rooms" button and the browser theme colour. **Navy Deep** (#0e1433) is the logo plate tone and the navy button hover.
- **Lamp Gold** (#e9c77b): accents on navy only: weave hairlines, facility row rules (at 45% opacity), parol marks, active menu item, focus rings inside `.on-navy`. **Gold Edge** (#c9a25a) is the pendant's bottom edge, the menu bar's bottom border and the desktop nav underline.

### Neutral
- **Rattan** (#f1e6d2): the page ground under `.weave-soft`, and text on navy (**On Navy**, same value).
- **Rattan Deep** (#e7d7bb) and **Rattan Deeper** (#e2cfac): the body behind the 1440px container, the hero gradient's foot, tinted bands, photo placeholders.
- **Weave Line** (#a9854f), **Weave Band** (#d6bb8a), **Hairline** (#cdb58c): the woven materials themselves and the 1px rules under names and prices. Weave Band is also the text-selection colour.
- **Hardwood Ink** (#2b1d14): body and headings. **Ink Soft** (#4a3324): secondary paragraphs. **Accent Brown** (#6b4226): nav numbers, Filipino sublabels, "proposed" sublabels and line-up notes on rattan.
- **On Navy Soft** (#d3d7e8): secondary text on navy.

### Named Rules
**The One Door for Colour Rule.** `src/styles/tokens.css` is the only place a colour is defined. A new colour needs a reason written beside it there. (The gradients in `globals.css` reuse token values as `rgb()` alphas; the two literal tints `#fbf6ec` for inputs and `#f7e9de` for error notes are the only exceptions in components.)

**The Terracotta Is Action Rule.** Terracotta marks what you can do next (book, submit, fix this field). It is never a decorative fill or a section ground.

**The Gold Lives on Navy Rule.** Gold and Gold Edge appear only on or at the edge of navy surfaces. On rattan, the warm accent is Accent Brown.

## Typography

**Display Font:** Young Serif (weight 400 only), loaded through `next/font` as `--font-young-serif`, preceded in the stack by "HIMAYA Peso", a one-glyph Work Sans subset that draws only the peso sign (U+20B1) because Young Serif lacks it. Fallback Georgia, Times New Roman.
**Body Font:** Work Sans (`latin` + `latin-ext` for ₱), fallback Segoe UI, system-ui.

Young Serif is soft and carved, like a signboard on hardwood; it is used for every h1, h2 and h3 except facility names. Work Sans carries all running text, labels, prices and buttons.

### Hierarchy
- **Display** (Young Serif 400, 40px → 54px → 64px → 72px at xl, line-height 1.04–1.06, `text-wrap: balance`): the Home hero tagline only.
- **Page Title** (Young Serif 400, 44px → 56px → 68px, line-height 1.04): inner-page h1 in `PageHero`, optionally followed by a Filipino sublabel (Work Sans 15px, 0.04em tracking, Accent Brown, `lang="fil"`).
- **Headline** (Young Serif 400, 34px → 48px; 44px in `CloseBand`): section h2s.
- **Title** (Young Serif 400, 24–26px; 28–36px for Home teasers): room names, workshop names, teaser titles.
- **Lead** (Work Sans 400, 17px → 19px, relaxed): hero intro paragraphs, max ~540–560px.
- **Body** (Work Sans 400, 16px, line-height 1.6, `text-wrap: pretty`): default; 15px in facility details and form labels.
- **Facility Name** (Work Sans 600, 16px): the one place an h3 is sans, inside navy facility rows.
- **Price** (Work Sans 600, 18px, or 22px at size "lg", tabular lining numerals) with its 12px sublabel.
- **Label** (Work Sans 400, 12–13px, uppercase, 0.08em tracking): the top strip concept marker and the desk header only.

### Named Rules
**The Serif Names, Sans Tells Rule.** If it is the name of a place, room or section, it is Young Serif. If it explains, prices or instructs, it is Work Sans.

**The Tabular Money Rule.** Every number that is a price, date, guest count or nav index uses `.tabular` (`tabular-nums lining-nums`).

## Layout

- **Container:** the site shell is centred at max 1440px (`--container-page`) on a Rattan Deep body, with the soft weave inside it.
- **Gutter:** one fluid horizontal gutter everywhere, `clamp(16px, 5.5vw, 80px)` (`--spacing-gutter`).
- **Grid:** 12 columns from `lg` (1024px) with 24px column gap. Heroes put copy in columns 1–6 and the framed feature in 8–12; on smaller screens the feature stacks first, capped at 460px wide.
- **Vertical rhythm:** sections pad 64px (`py-16`) on phones, 80–96px from `lg` (88px is the common value). Stacks inside sections use 16–24px gaps; section blocks use 40px.
- **Header clearance:** the hanging pendant overlaps the hero, so heroes pad 112px on top below the nav breakpoint and 192px above it (`headerClearance`).
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) plus `nav` at 75rem (1200px): laptops get the split desktop nav, sideways iPads (1180–1194px) get the menu bar. Below `nav`, the pendant is replaced by a slim sticky menu bar (`MobileBar`) at the top.
- **Floor:** no horizontal scroll from 360px; touch targets at least 44px.

## Elevation & Depth

Depth is tonal and material, not shadowed. Navy plates sit on rattan; woven borders frame photos; hairlines divide. Only two soft shadows exist.

**Shadow Vocabulary**
- **Pendant drop** (`0 10px 24px -14px rgb(20 27 61 / 0.6)`): under the navy header pendant, so it reads as hanging.
- **Placeholder pill** (`0 2px 8px -4px rgb(43 29 20 / 0.35)`): lifts the "Photo to come" pill off the cane weave.

**The Hanging Not Floating Rule.** Nothing else gets a shadow. Cards, buttons, inputs and frames are flat.

## Shapes

- **Pills** (999px): all buttons, the skip link, the "Concept visual" and "Photo to come" pills.
- **Arches:** the signature form. Outer woven frame `999px 999px 12px 12px` with 12px padding; inner photo `999px 999px 6px 6px`. Used for the Home hero, inner-page hero asides and the chapel teaser. The Stay rate card uses the same arch; its top padding grows with the card's width so the curve never reaches the price rows, and on short wide screens (at least 1024px wide, at most 760px tall) its top flattens (inner vertical radius 94px) instead of the card getting taller. Text inside any arch keeps at least 10px from the curve.
- **Pendant:** navy plate with a fully rounded bottom (`0 0 140px 140px`; 80px below the nav breakpoint) and a 3px Gold Edge bottom border.
- **Soft rectangles** (10px): photos in grids, inputs, notice boxes, desk table shells. Woven map/photo frames on Visit use 14–16px outer with 8px inner.
- **Rules:** 1px Hairline (rattan) or Gold at 45% (navy) above every name-and-price row; a 1px Hairline top border separates tinted bands.

## Components

### Buttons
Rounded pills, 48px tall, 26px side padding, Work Sans 600 at 15px, 10px gap to an authored 16px arrow that nudges 3px right on hover.
- **Book** (`.btn .btn-book`): Terracotta, cream text; hover Terracotta Deep. Used for "Book a stay", the CloseBand action and form submit (disabled: `opacity 0.8`, progress cursor).
- **Navy** (`.btn .btn-navy`): Navy, rattan text; hover Navy Deep. The secondary hero action ("See the rooms").
- **Text** (`.btn .btn-text`, `ArrowLink`): no fill, 8px padding, 44px min height; hover Terracotta on rattan, Gold on navy.
- **Focus:** 2px Terracotta outline, 3px offset, 4px radius; Gold inside `.on-navy`.

### Navigation
- **Pendant header** (`SiteHeader`): absolute over the hero, three-column grid. From 1200px the numbered nav splits 3 + 2 around the pendant, with Book on the right. Nav links show a tabular Accent Brown number then the label; hover or `aria-current="page"` turns the number Terracotta and draws a 1.5px Gold Edge underline from the left.
- **Menu bar** (`MobileBar`, below 1200px): sticky navy bar at the top, 60px tall, 2px Gold Edge bottom border. A menu icon button (labelled "Open menu") on the left opens a navy panel listing all five pages (numbered, Young Serif 24px, active item in Gold); logo centred; compact terracotta Book pill on the right. Escape closes the panel and returns focus to the button. No bottom navigation.
- **Top strip** (`TopStrip`): navy, 12–13px uppercase concept marker ("Proposed concept · Academic project") with the location on the right from `sm`.
- Header and menu bar carry `view-transition-name`s so they stay put during the page crossfade.

### Photo slot (signature)
`SitePhoto` renders a slot from `src/content/images.ts`. If `public/images/<path>` exists (any extension), it renders through `next/image` with `object-cover`; otherwise a `.weave-cane` placeholder with a "Photo to come: <name>" pill fills the same aspect ratio, so swapping in a photo never shifts layout. Slots flagged `aiConcept` carry a "Concept visual" pill. Inside a `.zoom-parent`, a `zoomable` photo scales to 1.03 and a capiz sheen sweeps across it.

### Arch frame (signature)
`ArchFrame` wraps a photo slot in `.weave-frame .arch`: woven solihiya border, arch top. `animate` adds the one-time unveil on heroes.

### Price
`<Price rate note tone align size>`: the amount (from `formatRate`) in Work Sans 600, then a 12px sublabel that always begins "proposed", then the unit and optional note, joined by " · ". Accent Brown on rattan, On Navy Soft on navy.

### Facility row
`FacilityRow` on navy panels: Gold/45 top rule, 16px semibold sans name, 15px detail, and a `Price` beside (or `stacked` below) it.

### Section heads and closes
- `PageHero`: hero ground (golden glow, faint weave, rattan gradient), `PageTitle` with Filipino sublabel, lead, actions, framed aside.
- `SectionHead`: serif h2 left, a short Ink Soft paragraph right-aligned to its baseline from `md`.
- `CloseBand`: the quiet closing section on each page: h2, one line, one Book action, optional secondary.
- `WeaveBand`: the 36px solihiya band under heroes and above the footer.

### Inputs (`InquiryForm`)
48px tall, 10px radius, 1px Hairline border on `#fbf6ec`, 16px text. Hover border Weave Line; focus border plus 2px Terracotta outline; invalid border Terracotta with a 14px Terracotta message below. Notices use a 10px box with a Terracotta/50 border on `#f7e9de`. Success draws a Terracotta check ring and tick (`.check-draw`) and says plainly that this is not a real booking.

### Footer
`SiteFooter`: WeaveBand, then a navy block with the gold logo, the one-line address and `site.footerNote` ("Concept website for academic purposes."). The desk layout repeats the footer note in its own plain footer.

### Reservations desk (`/desk`)
A plain staff surface sharing palette and fonts but none of the public chrome: navy header with the emblem and "Reservations desk" in Young Serif, an uppercase "Student demo · not real bookings" label, a rattan page with a 10px-radius table. It is unlinked from the public site and noindexed (metadata `robots` plus an `X-Robots-Tag: noindex, nofollow` header from `src/proxy.ts`).

### Motion behaviour
Shared by every component above. Tokens (full values in `.impeccable/design.json`): ease `--ease-woven` (`cubic-bezier(0.2, 0.7, 0.2, 1)`), hover 200ms, reveal 500ms, page crossfade 250ms.
- **Hero entrance, once:** `.hero-rise` (16px rise and fade, staggered 80ms by `--i`); `.hero-arch` unveils bottom-to-top over 900ms, then the photo fades in.
- **Scroll reveals, first time only:** `[data-reveal]` rises 16px; `data-reveal="band"` slides the weave 14px. Content is hidden only when `.js-motion` is set, so it is visible without JavaScript.
- **Hover:** button arrow nudge, nav underline draw, photo zoom 1.03 with capiz sheen (600–700ms).
- **Page change:** root view-transition crossfade; header and menu bar stay still.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, all animations and transitions are off, reveals show immediately, the check is drawn, and the view transition is disabled.

## Do's and Don'ts

### Do:
- **Do** render every rate through `<Price>`, which always prints "proposed". Never type a peso amount into JSX.
- **Do** put every photo through `<SitePhoto id="…">` and a slot in `src/content/images.ts`. To replace a placeholder, drop the file at `public/images/<slot path>` (JPG or WebP, extension may differ); `scripts/gen-image-manifest.mjs` regenerates `src/content/image-manifest.json` on `predev`/`prebuild`.
- **Do** keep all copy, rates, nav and site strings in `src/content/himaya.ts`.
- **Do** keep the navy top strip concept marker and the footer note ("Concept website for academic purposes.") on every page, the desk included.
- **Do** use only generic craft motifs: CSS weave (`.weave-soft`, `.weave-band`, `.weave-frame`, `.weave-cane`, `.weave-navy`), the capiz sheen and the parol star mark.
- **Do** keep terracotta (#a8452a) for actions and gold (#e9c77b) for navy surfaces.
- **Do** give every new motion a reduced-motion off state; the global rule already kills animations and transitions, so do not reintroduce motion with inline styles or JS timers.
- **Do** keep touch targets at 44px or more and focus rings visible (Terracotta on rattan, Gold on navy).
- **Do** keep `/desk` unlinked from public pages and noindexed.

### Don't:
- **Don't** reproduce or name specific ethnic textiles (for example T'nalak, inabel, yakan). The weave stays generic.
- **Don't** add parallax, carousels or sliders, count-up numbers, spinning, flashing or slot-machine-like effects, or anything that cycles on its own.
- **Don't** use casino glamour: no black-and-gold, chips, cards, dice or winnings imagery; the casino never appears in a hero or call to action.
- **Don't** add shadows beyond the pendant drop and the placeholder pill.
- **Don't** define colours outside `src/styles/tokens.css`.
- **Don't** show real brand logos or photos of other real resorts; real brands appear as text, labelled as a proposed line-up.
- **Don't** add uppercase tracked kicker or eyebrow lines above headings; uppercase labels are reserved for the concept marker strip and the desk header. Every page hero uses the same `PageTitle` block: serif title, one small brown line under it (the Filipino name, or "HIMAYA: glory and splendor" on Home), then the shared 18px intro.
- **Don't** invent reviews, contact details, hours, sizes, capacities, dates or statistics.
