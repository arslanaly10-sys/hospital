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

The look follows the dark, product-led hero pattern of the Better Stack entry on supahero.io: a centred headline, the real product screenshot in a framed window, thin-bordered cards and a soft teal glow. It is adapted to BIOX's navy/teal palette. Better Stack's customer-logo strip is replaced with a row of pilot facts, because the page carries no endorsements. Everything is plain CSS gradients; there are no image, font or script dependencies.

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
