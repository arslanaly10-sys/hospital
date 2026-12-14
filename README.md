# BIOX Smart Hospital: 90-day telemetry pilot landing page

A static, responsive landing page for a proposed 90-day ECG rhythm-strip documentation pilot in one adult telemetry unit. The audience is GCC hospitals, with the proposed first pilot in the UAE. The page is in English (`/`) and Arabic RTL (`/ar/`).

## Preview

There is no build step. From this folder, run:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/ for English or http://localhost:8080/ar/ for Arabic. Opening `index.html` directly in a browser also works.

To deploy, push to any static host (GitHub Pages, Netlify, Vercel or S3) with this folder as the site root.

## Structure

```
index.html              English page
ar/index.html           Arabic page (lang="ar", dir="rtl")
assets/css/styles.css   Shared styles, using logical properties so the same file serves LTR and RTL
assets/js/main.js       Mobile menu, savings calculator and click-to-load scheduler (optional; the page works without JS)
assets/img/             BIOX images from the supplied brochure and deck (JPG plus WebP)
docs/screenshots/       QA screenshots at desktop, tablet and mobile sizes, in both languages
```

## Design

The design system comes from Refero's style breakdown of Mercury (refero.design/styles), adapted to BIOX's navy/teal palette:

- **Page rhythm:** dark navy framing (hero), then pale editorial chapters (workflow, scope, safety, FAQ), then a dark proof band (savings and decision criteria), then a continuous dark close (contact and footer).
- **Type:** medium-weight headings (≈500) rather than heavy display type, and sentence-case section labels.
- **Proof numerals:** savings results and decision targets get their own large numeral scale with short labels.
- **Accent colour:** teal and mint only on small pill actions and links.
- **Surfaces:** 12px tonal cards with hairline borders, no deep shadows. 128px chapter spacing, 32px gutters, ~1120px content width.
- **Hero:** keeps the framed BIOX product capture from the earlier supahero.io (Better Stack) iteration.

CTAs follow patterns from cta.gallery:

- **Final CTA:** a split card (as on Front, Mollie and Crescent Cares), with copy, two pill actions and a factual reassurance line on one side and the BIOX clinician photo on the other. The reassurance line stands in for the star ratings some gallery examples use.
- **After booking:** a three-step "what happens next" row (book, review together, written assessment), plus the click-to-load scheduler and direct email.
- **Contextual prompts:** a short prompt after the savings example (use your own baseline) and one after the FAQ (email BIOX).

The header follows patterns from navbar.gallery:

- **Announcement bar** (as on Clerk, Evervault and Neon): states the proposed 90-day pilot and links to the scope. It scrolls away, leaving the main bar sticky. Phones get a shorter version.
- **Contained pill nav** (as on Evervault and Koyeb): section links sit in one pill group. The section in view is highlighted and marked with `aria-current="location"`.
- **One primary action** (as on Ease Health): "Book a technical review", with the language switch beside it.
- **Full-screen mobile menu** (navbar.gallery's "Full Screen" type): large links with Book and Email buttons. While it is open, keyboard focus stays inside it, Esc closes it and the page behind does not scroll. Without JavaScript the links show as a plain list.

Each section carries a `theme-dark` or `theme-light` class; all components read their colours from that theme's CSS variables.

## Content sources and decisions

- The copy comes from the supplied BIOX Arabic brochure (5 pages) and hospital executive deck (15 slides), plus the agreed offer text.
- Images are BIOX screenshots and product photography from those files, cropped only to remove letterboxing. No images were generated. The Dräger-branded monitor photo is left out deliberately.
- No hospital is named, and no customers or testimonials appear. The footer states that no hospital has approved or endorsed the pilot.
- 25% (documentation time) and ≥80% (digital adoption) are shown as proposed targets, per deck slide 8.
- The savings example (40 strips × 1.5 min × 90 days = 90 staff-hours ≈ AED 9,000 at AED 100/h) is labelled illustrative. It excludes implementation costs and says that cash savings depend on actual spending falling.
- There is no regulatory or certification wording.

## Privacy

- No analytics, cookies or third-party fonts (system font stacks only).
- "Book a technical review" opens Calendly in a new tab.
- The inline scheduler in the contact section loads Calendly's iframe only after the visitor clicks "Show scheduler here".

## Links

| Action | Target |
| --- | --- |
| Book a technical review | https://calendly.com/drjouria-bioxcorp/new-meeting |
| Email BIOX | mailto:a.malik@bioxcorp.net |
| Website | https://bioxcorp.net/ |

## Before publishing

- Have a native speaker review the Arabic page. It reuses brochure and deck wording where available; the rest is translated.
- Click the Calendly and bioxcorp.net links once from a normal browser.
- The logo is a text wordmark. To use an SVG logo, replace the `.wordmark` link in both pages.
