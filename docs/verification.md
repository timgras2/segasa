# V3 verification

Validated on 6 November 2026 on Windows with Node.js 24 LTS. Browser inspection
used the Chromium-based Codex in-app browser, with local development on port 3100
and the final production build on port 3101.

## Code and asset checks

| Check                                         | Result                                                                                                                            |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                | Passed without warnings or errors.                                                                                                |
| TypeScript                                    | `npm run typecheck` passed during implementation; the final production build also passed its TypeScript check.                    |
| `npm run build`                               | Passed with Webpack, including the final header/anchor-spacing correction.                                                        |
| `npm run check:assets`                        | Passed: all 38 public assets are byte-identical to the originals; multi-line strokes, wordmark outlines, icons and font verified. |
| `npm run check:site -- http://127.0.0.1:3101` | Passed all three pages, titles, descriptions, social image, email links, homepage anchors and custom 404.                         |
| `npm run build:social`                        | Regenerated the 1200 × 630 social image; visually inspected against the new hero direction.                                       |

The application remains statically rendered. Dependency versions and the existing
Webpack production configuration are unchanged. No deployment or email sending
was performed.

## Visual and interaction checks

The homepage was inspected at 375, 768 and 1440 px widths. The hero was also
checked at 320 × 800 and 1024 × 768. No horizontal overflow was observed. The
shorter laptop viewport keeps the primary action visible. Tablet uses a shorter
hero to avoid excess empty space, and mobile wraps the headline into four lines.

The complete desktop page was reviewed from hero through footer. The service
choices, integrated adoption note, process and combined About section were also
inspected on narrower screens. Both service routes were checked through their
homepage links; Discovery and the implementation adoption section were visually
spot-checked on mobile after the stylesheet cleanup.

Verified:

- Mobile menu opens and closes on selection; Escape restores focus to the toggle.
- The keyboard skip link has a visible focus outline and focuses main content.
- Services, Approach, About and Contact reach their corresponding sections.
- Section anchors align with the actual header height: 80 px on mobile and
  96 px on desktop, subject to the browser's page-end scroll limit.
- Discovery and implementation links navigate correctly; adoption reaches
  `/services/implementation#adoption`.
- The wordmark returns to the page top.
- Contact uses `mailto:website@segasa.nl`.
- No browser console errors were recorded in the production check.

The existing high-contrast text colors, semantic headings and decorative-image
handling are retained. No continuous animation was introduced. Reduced-motion
CSS disables transitions and smooth scrolling.

## Saved previews

- [Desktop hero](screenshots/v3/hero-desktop-1440.jpg)
- [Full desktop homepage](screenshots/v3/home-desktop-1440.jpg)
- [Tablet hero](screenshots/v3/hero-tablet-768.jpg)
- [Mobile hero](screenshots/v3/hero-mobile-375.jpg)
- [Full mobile homepage](screenshots/v3/home-mobile-375.jpg)
- [Design decisions](v3-design-review.md)
- [V2 verification](verification-v2.md)

## Limits and launch review

Lighthouse, physical devices, Safari, Firefox and operating-system reduced-motion
emulation were not tested. No numerical performance score or full accessibility
conformance is claimed. Email composition and delivery depend on the visitor's
mail application and were not sent or tested.

Supporting copy and service names remain proposed. Public origin and legal
content still need confirmation before launch; the local prototype defaults to
noindex. The original brand files and V1/V2 source archives are retained.

The temporary preview servers were stopped after validation. Restart locally
using the README commands.
