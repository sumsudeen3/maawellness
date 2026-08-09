# Mr. Perfect Men Wellness — Meta Ads Landing Page

A single long-scroll landing page for **Maa Wellness**, built for mobile Meta ad
traffic. Copy is Tanglish (Tamil script + English) and is rendered verbatim.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

- **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lenis
- **Output:** fully static (`npm run build` prerenders the page)

---

## 1. Where to change things

Everything a marketer touches lives in **[`config/site.ts`](config/site.ts)**:

| What | Field |
| --- | --- |
| WhatsApp number | `whatsapp.number` (digits only, country code, no `+`) |
| Pre-filled WhatsApp messages | `whatsapp.expert` / `.enquiry` / `.counselling` / `.order` |
| Price | `price` — currently the `₹XXXX` placeholder |
| Primary CTA label + link | `primaryCta.label` / `.href` |
| Reassurance line under the primary | `primaryCta.microcopy` |
| Buy button label + link | `secondaryCta.label` / `.href` |
| Product page URL | `productUrl` |
| Footer legal links | `legal.*` |

### The two-CTA model

Every CTA pair on the page — hero, final offer, and the sticky mobile bar —
renders the same two actions from config:

1. **Talk to a Wellness Expert** (primary) → WhatsApp, with the reassurance line
   `Private • No Judgement • Up to 30 mins guidance` directly beneath it. Carries
   a pulsing neon halo (`.cta-neon` in `globals.css`) to pull the eye.
2. **Buy Mr. Perfect** (secondary) → the live product page.

The soft action leads deliberately: this audience converts through reassurance,
so the purchase route sits second. To flip that, swap the two `href`s and labels
in `config/site.ts` and move the `cta-neon` class between the components in
`components/ui/Cta.tsx`.

### Meta Pixel

Create `.env.local`:

```bash
NEXT_PUBLIC_META_PIXEL_ID=your_pixel_id_here
```

Without it the pixel script is not injected at all. Events fired:

| Event | Trigger |
| --- | --- |
| `PageView` | on load |
| `Lead` | "Talk to a Wellness Expert", the counselling-call CTA, any WhatsApp button |
| `InitiateCheckout` | "Buy Mr. Perfect" (any placement) |

Each event carries a `source` (`hero`, `sticky-bar`, `final-offer`, …) so
placements can be compared in Ads Manager.

---

## 2. Real content to drop in

### Ingredients

[`components/sections/Ingredients.tsx`](components/sections/Ingredients.tsx) —
the `ingredients` array near the top, marked `── EDIT ME ──`. Three placeholders
are there now; add the real 25+ herbs. Images go in `public/ingredients/` at
600×600.

> Keep `role` to the herb's **traditional** wellness role. Do not add
> therapeutic or curative wording — see the compliance section below.

### Testimonials

[`components/sections/VideoTestimonials.tsx`](components/sections/VideoTestimonials.tsx) —
the `testimonials` array. Drop the real WhatsApp/DM screenshots into
`public/testimonials/` (720×1280 works well). The carousel is swipeable and each
card opens a full-screen lightbox.

### Video

Same file — replace `VIDEO_ID` with the real YouTube ID. The embed is a
click-to-play facade: no YouTube JavaScript, cookies, or requests fire until the
visitor taps play. Replace `public/video-poster.png` with a real 1280×720 poster.

### Price

`siteConfig.price` in `config/site.ts`.

---

## 3. TODO: verify before going live

Every item below is a factual claim that must be substantiated against business
records before this page runs ads. Each is marked with a
`TODO: verify against business records before publishing` comment in the source.

- [ ] **Award** — "News7 – Best Food Supplement Award 2025": confirm exact award
      name, issuing body, and year. *(`Hero.tsx`, `Trust.tsx`)*
- [ ] **Customer count** — "3L+ Happy Customers". Note the live site currently
      states 2.5 Lakh+; reconcile the two. *(`Trust.tsx`)*
- [ ] **Countries** — "55+ Countries" export claim. *(`Hero.tsx`, `Trust.tsx`)*
- [ ] **Certifications** — "15+ Certifications". *(`Hero.tsx`, `Trust.tsx`)*
- [ ] **Testimonials** — written consent on file for every screenshot used, and
      no screenshot implying a medical outcome. *(`VideoTestimonials.tsx`)*
- [ ] **Ingredients** — final herb list and traditional roles signed off.
      *(`Ingredients.tsx`)*
- [ ] **Price** — replace the `₹XXXX` placeholder. *(`config/site.ts`)*
- [ ] **Video** — real YouTube ID and poster image. *(`VideoTestimonials.tsx`)*
- [ ] **Legal routes** — `/privacy-policy`, `/terms`, `/contact` are placeholder
      hrefs and currently 404. Point them at real pages. *(`config/site.ts`)*
- [ ] **Discreet packaging asterisk** — confirm the footnote in the footer
      matches what the delivery partners actually support.

---

## 4. Compliance — do not soften

This is a health and sexual-wellness product advertised on Meta, which restricts
claims in this category. The page is written to stay inside that policy:

- Disclaimers are **verbatim and visible**, not shrunk into invisibility:
  "Every body is different. Individual experience may vary.",
  "Customer experiences are individual and may vary.", the non-cure FAQ answers,
  and the footer wellness disclaimer.
- FAQ answers 5–7 carry the required non-guarantee and
  consult-a-healthcare-professional language. Do not shorten them.
- No "cure", "guaranteed", "clinically proven", or "permanent" language anywhere
  beyond what the approved copy says.
- The 48-day timeline is positioned as a **consistency journey**, never as a
  results period.

If you add copy, keep it at the same claim level as what is already there.

---

## 5. Design tokens

Tokens were extracted from the live site at https://www.maawellness.in and live
in the `@theme` block of [`app/globals.css`](app/globals.css).

| Token | Value | Source |
| --- | --- | --- |
| `--color-brand` | `#ff1616` | live site (Elementor `post-27795.css`) |
| `--color-tint-100/200/300` | `#fff4f2` `#ffefef` `#ffe8e8` | live site |
| `--color-body` | `#5e5e5e` | live site |
| `--color-surface` | `#f7f7f7` | live site |
| Typeface | Mulish | live site |

Derived shades are commented in the file. Two exist for a specific reason: the
brand red only reaches **3.9:1** against white, so `--color-brand-cta`
(`#e60f0f`, filled buttons) and `--color-brand-text` (`#be0f0f`, red text on
light backgrounds) carry it wherever WCAG AA applies. Full-strength `#ff1616` is
still used for icons, borders, and text on the dark maroon sections, where it
clears AA at 4.7:1.

Tokens flagged `TODO: confirm against brand` were not determinable from the live
site and are tasteful defaults.

Brand assets in `public/brand/` (logo, favicons) are pulled from the live site.

### Typography

`next/font` self-hosts both faces, so there is no layout shift and no request to
Google:

- **Mulish** — the brand's Latin typeface
- **Noto Sans Tamil** — Tamil script coverage

`<html lang="ta">` is set, and `:lang(ta)` gets extra line-height because Tamil
sits on a taller x-height.

---

## 6. Accessibility & performance notes

- Verified **zero** WCAG AA text-contrast failures across the page.
- Tap targets are ≥44–52px throughout, including the sticky bar.
- Semantic landmarks (`main`, `footer`, `nav`), one `h1`, no heading-level jumps.
- Accordion, carousel, and lightbox are keyboard operable — the lightbox traps
  scroll, closes on `Escape`, supports arrow keys, and returns focus to the card
  that opened it.
- `prefers-reduced-motion` disables every scroll reveal, the counters, the
  smooth-scroll layer, and the CTA neon pulse — the primary button keeps its
  static halo so it still reads as the emphasised action.
- Lenis smooth scrolling is **desktop-only** — it is skipped on coarse pointers
  so mobile keeps native momentum scrolling.
- Images go through `next/image` with explicit dimensions and `sizes`;
  everything below the fold is lazy-loaded.
- The video embed loads no third-party JavaScript until the visitor taps play.

## 7. Structure

```
app/
  layout.tsx      fonts, metadata/OG, lang="ta", pixel + smooth scroll
  page.tsx        composes the ten sections
  globals.css     design tokens (@theme) + utilities
components/
  sections/       one file per numbered section, in page order
  ui/             Cta, Icon, Reveal, Counter, Accordion,
                  TestimonialCarousel, VideoEmbed
  StickyCta.tsx   mobile conversion bar (appears after the hero)
  MetaPixel.tsx   pixel loader (no-op without the env var)
config/site.ts    all marketer-editable values
lib/tracking.ts   pixel event helpers
```
