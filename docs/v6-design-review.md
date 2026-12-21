# Segasa V6 design review

21 December 2026 · [Local homepage](http://127.0.0.1:3196/) · [Programme](http://127.0.0.1:3196/services/programme)

## What a director can decide

Segasa helps leadership teams make AI practical. The examples start with a change people would notice at work, then show how employees can test its value. When a pilot earns further investment, Segasa helps the client prepare a brief for its own team or a specialist partner.

The finance director wants to know whether the same team could handle more invoices and still pay suppliers on time. Staff can replay a month of invoices and measure review time, false alarms and missed discrepancies. The illustration uses a fictional batch of eight invoices. Two require review, one for a price mismatch and one for a missing order. Finance keeps approval.

In support, the test asks whether the first reply resolves a delivery enquiry. The [example brief](http://127.0.0.1:3196/services/programme#brief) describes the scope for single-parcel shipments, checks before sending, exceptions and a way to measure repeat enquiries. The 48-hour window is illustrative.

## Design and routing decisions

- The programme’s converging lines trace the choice of one pilot from competing proposals. The advisory section’s expanding lines show the decision to extend adoption beyond one team. Both illustrations use the original 12-path SVGs with text labels at each end.
- A higher crop makes the sweep more prominent while keeping the actions clear. The hero uses the original desktop and portrait luminous cuts, local Plus Jakarta Sans, the supplied outlined Outfit wordmark and a round Growth stop. A single shared stroke width applies to each workflow drawing. The support route becomes vertical at 960 px and below.
- The mobile menu replaces the full navigation at 900 px and below. The tablet hero stacks its actions to keep the arrow clear of the sweep. The payment run straightens on expansion for reading and comparison.
- Both legacy homepage anchors, `#services` and `#approach`, land on the programme. HTTP 308 redirects take `/services/discovery` to `/services/programme` and `/services/implementation` to `/services/programme#adoption`.
- Local indexing is disabled. The sitemap is empty until a public origin is configured. The social card uses the same original desktop artwork and local type. [Social preview](../src/app/opengraph-image.png)

## Production checks

All six requested commands passed on Node.js 24.13.1 with Next.js 16.4.5. The production server ran on loopback port 3196.

| Check | Result |
| --- | --- |
| `npm run build:social` | Generated the 1200 × 630 PNG and alt text. Visually inspected the image. |
| `npm run lint` | Passed with zero warnings. |
| `npm run typecheck` | Route types generated and TypeScript passed. |
| `npm run check:assets` | 38 files matched the supplied originals. All eight multi-line compositions passed the shared-stroke test. Font, icons and wordmark passed. |
| `npm run build` | Production Webpack build passed. |
| `npm run check:site -- http://127.0.0.1:3196` | Both pages, titles, one H1 per page, navigation, copy, email, redirects, metadata, manifest, indexing rules, social dimensions and custom 404 passed. |

## Browser review

Opened the supplied Three cuts study locally and tried both interactions. Tested the production build in Microsoft Edge using Playwright at 320 × 640, 375 × 812, 768 × 1024 and 1440 × 900 CSS pixels.

- Checked both pages for horizontal overflow, failed asset requests and browser exceptions. The portrait asset loaded at 320 and 375 px. The desktop asset loaded at 768 and 1440 px.
- Verified keyboard focus and the skip link, mobile menu toggle, Escape focus return, link dismissal, all four disclosures, the name story and cross-page anchor navigation. Checked the sticky header against both legacy anchors and the adoption destination.
- Switched both examples in both directions. Verified all eight table rows, highlighted exceptions, workflow status text and button states. Checked reduced motion at all four widths and normal motion at 375 and 1440 px.
- Verified the visible mailto address and both clipboard feedback paths using a simulated clipboard. The email action depends on the visitor’s configured mail application.

## Captures

Full pages and individual example sections from the production build. The section images use the full viewport width.

| View | Desktop · 1440 px | Mobile · 375 px |
| --- | --- | --- |
| Homepage | [Desktop](screenshots/v6/desktop-home.png) | [Mobile](screenshots/v6/mobile-home.png) |
| Programme | [Desktop](screenshots/v6/desktop-programme.png) | [Mobile](screenshots/v6/mobile-programme.png) |
| Finance exception | [Desktop](screenshots/v6/desktop-finance.png) | [Mobile](screenshots/v6/mobile-finance.png) |
| Full comparison | [Desktop](screenshots/v6/desktop-comparison.png) | [Mobile](screenshots/v6/mobile-comparison.png) |
| Manual support | [Desktop](screenshots/v6/desktop-manual.png) | [Mobile](screenshots/v6/mobile-manual.png) |
| AI-assisted support | [Desktop](screenshots/v6/desktop-assisted.png) | [Mobile](screenshots/v6/mobile-assisted.png) |

## Working assumptions

The four phases, duration and ongoing advisory role are proposals. Tim and the client agree scope and timing. The follow-on plan begins after the example engagement. The examples illustrate decisions and use fictional records. The name story describes Tim’s personal association. The preview is local, with publication dependent on a confirmed site origin.
