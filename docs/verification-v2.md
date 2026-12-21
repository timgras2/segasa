# V2 verification

Validated on 6 November 2026 on Windows with Node.js 24 LTS. The local
development server used port 3100 and the final production server used 3101.
The browser was the Chromium-based Codex in-app browser.

## Checks

| Check                                         | Result                                                                                                                                                                                                            |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                | Passed with zero warnings or errors.                                                                                                                                                                              |
| `npm run typecheck`                           | Passed. The production build also completed its TypeScript check.                                                                                                                                                 |
| `npm run build`                               | Passed using Webpack; all three pages, the social image and the 404 are statically generated.                                                                                                                     |
| `npm run check:assets`                        | Passed: all 38 public assets are byte-identical to the supplied originals. Eight multi-line variants retain their 12 paths and shared 2.4-unit stroke. Wordmark outlines, icon viewBoxes and local font verified. |
| `npm run check:site -- http://127.0.0.1:3101` | Passed all routes, titles, descriptions, Open Graph images, homepage anchors, email links and custom 404.                                                                                                         |
| `npm run build:social`                        | Regenerated the social image using the original artwork and local font; visually inspected.                                                                                                                       |

The existing production Webpack configuration is retained. Dependency versions
are unchanged. No hosting, publishing or email transmission was performed.

## Responsive and interaction checks

Homepage, Discovery and Implementation were inspected at 375, 768 and 1440 px.
No horizontal overflow was observed. The lighter service introductions, open
service rows, mobile heading wrapping and contained process/adoption panels were
inspected. The signature artwork remains clear of the main text.

Verified:

- Mobile menu opens, closes on selection and updates its expanded state.
- Escape closes the mobile menu and returns focus to the toggle.
- The keyboard skip link is visible at the top with a solid focus outline;
  activating it focuses the main content.
- Homepage section links, both service pages and the adoption link work.
- The production adoption link lands below the sticky header, at approximately
  120 px from the viewport top.
- The wordmark returns to the top of the homepage.
- Contact links use `mailto:website@segasa.nl`.
- All homepage images loaded successfully in the final production inspection.
- No browser console errors were recorded.

Reduced-motion CSS still disables transitions and uses automatic scrolling.
No entrance animation remains. Operating-system reduced-motion emulation was
not available. The existing high-contrast text color combinations are retained.

## Evidence

- [Full desktop homepage](screenshots/v2/home-desktop-1440.jpg)
- [Desktop service index](screenshots/v2/home-services-1440.jpg)
- [Mobile homepage](screenshots/v2/home-mobile-375.jpg)
- [Tablet homepage](screenshots/v2/home-tablet-768.jpg)
- [Tablet service index](screenshots/v2/services-tablet-768.jpg)
- [Discovery desktop](screenshots/v2/discovery-desktop-1440.jpg)
- [Discovery mobile](screenshots/v2/discovery-mobile-375.jpg)
- [Implementation desktop](screenshots/v2/implementation-desktop-1440.jpg)
- [Implementation mobile](screenshots/v2/implementation-mobile-375.jpg)
- [V1 verification and evidence](verification-v1.md)

## Limits and review

Lighthouse, physical devices, Safari and Firefox were not tested. No score or full
accessibility-conformance claim is made. Contact uses the visitor's email
application; message delivery was not tested.

Supporting English copy and working service names remain proposed. Public origin
and legal content still need to be confirmed before launch. Local builds default
to noindex. See the [V2 design review](v2-design-review.md) for the presentation
decisions and V1 recovery archive.

Temporary servers were stopped after validation. Use the README commands to
restart the local website.
