# V4 — brand fidelity and code quality

The brief was to close the gap between the implementation and the brand book.
V3 was a strong directional step; V4 focuses on exact brand-token fidelity,
a cleaner CSS architecture, and a hero that follows the supplied composition
rules. No copy, palette, wordmark or artwork changes were made.

## Typography — now matches the brand book exactly

The brand book specifies: H1 700/56/64, H2 600/40/48, H3 600/28/36,
body 400/16/24, caption 400/14/20, label 500/12/16. V3 used `font-weight: 500`
throughout with custom sizes and letter-spacing. V4 replaces every value with
the authoritative tokens:

| Element  | V3 (wrong)              | V4 (brand book)  |
| -------- | ----------------------- | ---------------- |
| H1       | 500 weight, 40–112px    | 700 weight, 56/64 |
| H2       | 500 weight, 32–48px     | 600 weight, 40/48 |
| H3       | 500 weight, 24–28px     | 600 weight, 28/36 |
| Body     | 400 weight, 16/26px     | 400 weight, 16/24 |
| Caption  | —                       | 400 weight, 14/20 |
| Label    | 13px custom             | 500 weight, 12/16 |

All values now live as CSS custom properties in `src/styles/tokens.css`,
derived directly from `Brand system/.../tokens.json`.

## CSS architecture — globals.css reduced from 811 to ~270 lines

V3 mixed base styles, layout, header, footer, contact, service pages and 404
into a single 811-line `globals.css`. V4 splits everything into scoped CSS
Modules:

| File | Contents |
|------|----------|
| `globals.css` | Resets, base typography, `.container`, `.section`, `.eyebrow`, `.skip-link`, `.reveal` |
| `tokens.css` | All brand tokens (colors, spacing, type scale, motion) |
| `header.module.css` | Masthead, navigation, mobile menu |
| `footer.module.css` | Footer layout |
| `wordmark.module.css` | Wordmark sizing |
| `ui.module.css` | ActionLink variants, Arrow directions |
| `title.module.css` | Multi-line heading lines |
| `hero.module.css` | Hero composition |
| `home-sections.module.css` | Services, Approach, About sections |
| `contact.module.css` | Contact section |
| `service-page.module.css` | All service page styles |
| `not-found.module.css` | 404 page |

## Hero — follows the brand composition rules

The brand book states: *"Desktop: place headline and CTA within the left 40–45%
of the composition. Keep the bottom-right area for the cut. Mobile: put the copy
above the cut, in roughly the upper 55%."*

V3 used the hero image as a bottom strip with a full-width headline. V4 uses the
supplied WebP assets as a full-bleed background with the copy constrained to the
left 44% on desktop (42% on wide screens) and the upper portion on mobile. The
luminous cut occupies the bottom-right as intended.

## Content model — `\n` replaced with typed arrays

V3 embedded `\n` in content strings and relied on `white-space: pre-line` to
render line breaks. V4 replaces this with `titleLines: string[]` arrays and a
`Title` component that renders each line as a block-level span. This is more
robust, type-safe, and removes the fragile CSS dependency.

## Brand assets — broader usage

- **Technical texture** now backgrounds the Approach section (forest tile at
  native 8×8px repeat), giving the dark panel a subtle premium surface.
- **All four icons** (strategy, implementation, governance, adoption) are
  referenced in `assets.ts` for future use.
- **Signature curve, tapered sweep, multiline flow** variants are all available.

## Favicon

A simple SVG favicon (`src/app/icon.svg`) uses the brand's growth dot on a
forest rounded square — the most iconic brand element. No new brand symbol was
invented; this is a direct application of existing brand assets.

## Scroll-driven reveals (progressive enhancement)

A `.reveal` utility class uses CSS `animation-timeline: view()` for subtle
scroll-triggered fade-up animations. This requires zero JavaScript, respects
`prefers-reduced-motion`, and gracefully degrades to visible content in
unsupported browsers.

## What did not change

- All 38 public brand assets remain byte-identical to their originals.
- The palette, wordmark, fonts and artwork are untouched.
- Contact remains `website@segasa.nl`.
- No new facts, credentials, clients, metrics or commitments were added.
- The only client component remains the shared navigation.

## Validation

| Check | Result |
|-------|--------|
| `npm run lint` | Passed, zero warnings |
| `npm run typecheck` | Passed |
| `npm run build` | Passed (Webpack, static prerender) |
| `npm run check:assets` | All 38 assets byte-identical |
| `npm run check:site` | All pages, anchors, metadata, 404 verified |

- [V3 design review](v3-design-review.md)
- [V3 screenshots](screenshots/v3/)
- [Verification](verification.md)
