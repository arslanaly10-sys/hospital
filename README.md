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

The latest pass follows Anthropic's frontend-design skill (agenticskills.io/skills/frontend-design): ground the design in the subject, spend boldness in one place, and remove the habits that make a page look generated.

- **One bold element: the strip band.** The hero opens with the most recognisable thing in this subject, an ECG rhythm strip. The genuine BIOX caliper screen is set into a full-width band of ECG grid paper, drawn in CSS at the screen's own grid pitch, so the product merges into the page. On load the strip is drawn in once, left to right (the page's only automatic motion; it is skipped with reduced motion). No waveform is invented.
- **Quiet everywhere else:**
  - Left-aligned hero copy with a small "pilot at a glance" list instead of large stat numerals.
  - No glow, fake window chrome or location pill.
  - No eyebrow labels above headings.
  - No "·" joins in meta text and no arrows appended to links. The ↗ on external buttons stays because it means "opens in a new tab".
- **Structure carries meaning:**
  - Numbered markers only where the content is a sequence: the workflow rail, the pilot timeline and the next steps.
  - Decision criteria are a table (measure, proposed target, how it is reviewed).
  - Outcomes and roles are columns under a rule.
  - Cards are kept only for contained units: the scope and the savings panels.
- **Type:** IBM Plex Sans and IBM Plex Sans Arabic, self-hosted in `assets/fonts/` under the SIL Open Font License (`OFL.txt`). One family covers both scripts, so the English and Arabic pages share a voice. Weights 400/500/600 only. The type scale steps are 17 / 21 / 36 / 60 px.
- **Palette:** BIOX navy and teal: night `#071b25`, teal `#0b7268`, mint `#99e0ce`, paper `#f3f8f8` and slate `#496473`. Amber `#f6d58a` is used only for the "illustrative" label. The strip band uses `#020a15`, sampled from the BIOX screen.
- **Page rhythm** (from the earlier Refero/Mercury pass): dark hero, then pale chapters, then a dark proof band (savings and criteria), then a dark close.
- **Magic UI:** from Magic UI (magicui.design, source at github.com/magicuidesign/magicui, MIT) the page uses Animated Beam, ported from React + Motion to plain JS.
  - It drives a new data-path diagram under the workflow heading: bedside monitor → gateway or interface → BIOX → medical record. A note below it says alarms are not on this path, matching the offer and the FAQ.
  - The diagram is an ordered list, so it reads correctly without CSS or JavaScript. The SVG beams are decorative and hidden from assistive tech.
  - Adaptations: the original sweeps one gradient across the whole diagram on a loop. Here each link has its own gradient (the original stop layout, recoloured to BIOX teal), the links fire in sequence, and each box lights briefly as the pulse arrives.
  - It plays once when the diagram comes into view, follows reading direction (right to left in Arabic, top to bottom on phones), and stays static under reduced motion.
- **Aceternity UI:** from Aceternity UI (ui.aceternity.com) the page uses the Timeline component, adapted for the pilot-stage list in the scope section and ported from React + Motion to plain JS (`assets/js/main.js`, `.timeline-fill` in the CSS).
  - A 2px teal line fills down the track as the reader scrolls. It fades in over the first 10%, and each stage marker fills once the line reaches it.
  - The scroll offsets are tuned for a short list, and the purple/blue gradient is replaced with BIOX teal.
  - With reduced motion, or without JavaScript, the static timeline shows unchanged. Other Aceternity effects (beams, sparkles, parallax, glow cards) are left out for the same one-bold-element reason.
  - Licence: the Aceternity licence permits use and modification in end products such as websites. It does not permit redistributing the component source on its own or reselling it, so only this adapted, site-specific version is in the repo.
- **React Bits:** from React Bits (github.com/DavidHDev/react-bits) the page uses one component, CountUp in its count mode, ported to plain JS in `assets/js/main.js`.
  - It runs only when a visitor changes a value in the savings calculator, so the new hours and AED figures count to their result. This is motion that answers a person's action, the kind the design rules above allow.
  - Screen readers hear only the final sentence. With reduced motion, the result appears at once.
  - The rest of the library (animated backgrounds, cursor effects, scroll reveals) is left out, because it would break the one-bold-element rule.
  - Licence: MIT + Commons Clause, copied to `assets/js/LICENSE-react-bits.md`. Use inside a website is permitted. Redistributing the components themselves, alone or ported, is not, which is why the library is not copied into this repo.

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

- No analytics, cookies or third-party fonts. Fonts are self-hosted woff2 files.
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
