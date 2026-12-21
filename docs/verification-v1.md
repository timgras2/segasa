# V1 verification

Validated on 6 November 2026 on Windows with Node.js 24 LTS. Browser checks used
the Chromium-based Codex in-app browser against the local development and
production servers. The final production smoke check used port 3101.

## Code and production checks

| Check | Result |
| --- | --- |
| `npm run lint` | Passed with zero warnings or errors. |
| `npm run typecheck` | Passed generated route types and TypeScript checks. |
| `npm run build` | Passed using Webpack; homepage, service pages, social image and 404 are statically generated. |
| `npm run check:assets` | Passed: 38 public assets match the originals byte for byte; all eight multi-line variants retain 12 paths and a uniform 2.4-unit stroke. Icon viewBoxes, wordmark outlines and the font also checked. |
| `npm run check:site -- http://127.0.0.1:3101` | Passed all three pages, homepage anchor targets, titles, descriptions, Open Graph images, email links and custom 404. |
| `npm audit` | Zero reported vulnerabilities in the installed dependency tree at validation time. |

The production build uses Next.js's supported Webpack option because the
Turbopack production PostCSS worker failed to start in this Windows environment.
Development with Turbopack works. No deployment or public hosting was performed.

## Browser checks

All three pages were inspected at 375, 768 and 1440 px viewport widths. No
horizontal overflow was observed. The separate mobile hero asset loads at the
smallest breakpoint. Service hero artwork sits below the text at smaller widths
and does not obscure the description. Homepage images loaded successfully during
the full-page inspection. No production browser console errors were recorded.

Verified interactions:

- Mobile menu opens and closes, updates `aria-expanded`, closes after navigation,
  and closes on Escape while returning focus to the menu button.
- Keyboard focus is visible. The skip link becomes visible on focus and moves
  focus to the main content.
- Services, Approach and About reach their homepage sections, including from a
  service page. Service cards reach their detail pages.
- Adoption reaches `/services/implementation#adoption` below the sticky header.
- The header wordmark returns to `/#top`, including from a deeply scrolled
  section. This was checked again against the final production build.
- Contact links contain the confirmed `mailto:website@segasa.nl` destination.
  No email was sent or delivery tested.
- Unknown paths show the custom 404 with recovery links.

The `prefers-reduced-motion` CSS rules were inspected: they disable transitions
and entrance animation, and change smooth scrolling to automatic scrolling.
Operating-system reduced-motion emulation was not available for a live check.

Computed contrast ratios for the text combinations range from 5.91:1 to 13.23:1,
above the 4.5:1 normal-text threshold. Sage is reserved for decorative artwork;
secondary text uses the darker derived muted color. Decorative images are hidden
from assistive technology, and the wordmark link has an accessible name.

## Saved visual evidence

- [Desktop homepage hero](screenshots/home-hero-1440.jpg)
- [Full desktop homepage](screenshots/home-desktop-1440.jpg)
- [Mobile homepage](screenshots/home-mobile-375.jpg)
- [Tablet homepage](screenshots/home-tablet-768.jpg)
- [Mobile discovery page](screenshots/discovery-mobile-375.jpg)
- [Mobile implementation page](screenshots/implementation-375.jpg)
- [Tablet implementation page](screenshots/implementation-768.jpg)

## Limits and launch review

Lighthouse, physical devices, Safari and Firefox were not tested; no performance
score or full accessibility-conformance claim is made. Browser viewport checks
are responsive layout evidence, not a substitute for physical-device testing.

Review the proposed English supporting copy and working service names. Confirm
the public origin before setting `NEXT_PUBLIC_SITE_URL`; local prototypes default
to `noindex`. Legal/privacy pages can be linked once their approved content exists.
Contact currently uses the visitor's email application rather than a backend form.
All eight requested asset groups were present; no favicon was supplied.

The temporary preview servers were stopped after validation. Follow the README
to start the website locally.
