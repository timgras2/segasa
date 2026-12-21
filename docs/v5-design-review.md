# V5 — completeness, stability and polish

V4 closed the brand-token and architecture gaps. V5 focuses on the remaining
completeness and stability items, plus polish that can be verified without
inventing content or redrawing artwork. No copy, palette, wordmark or asset
changes; the only client component remains the shared navigation.

## Open Graph image — matches the V4 hero

The social card still used the V3 staggered headline (right-aligned second
line, SemiBold). `scripts/build-social.mjs` now renders the V4 composition:
the full-bleed luminous cut bottom-anchored, a left-aligned two-line headline
in the brand H1 weight (700), wordmark top-left, payoff top-right and
descriptor bottom-left. The script measures the rendered headline widths and
fails the build if they exceed the safe area clear of the cut (currently
614/716 px against a 1000 px limit). Regenerate with `npm run build:social`;
the output was visually inspected.

## SEO and PWA completeness

Three new App Router metadata routes, all honoring the existing
noindex-until-origin rule:

- `src/app/robots.ts` — serves `Disallow: /` while no public origin is
  configured; once `NEXT_PUBLIC_SITE_URL` is set, serves `Allow: /` plus the
  sitemap URL. Both branches verified with curl against production builds.
- `src/app/sitemap.ts` — lists `/`, `/services/discovery` and
  `/services/implementation` with priorities only when an origin exists;
  otherwise serves an empty urlset so no localhost URLs can leak into a
  deployed sitemap.
- `src/app/manifest.ts` — web app manifest with the brand forest theme color,
  canvas background and the SVG icon.

## Stability

- **Mobile hero:** the `padding-bottom: 45vh` reserve (which jumps when mobile
  browser toolbars show/hide) now uses `45svh` with a `vh` fallback, and the
  duplicate `min-height`/`padding-block` declarations were consolidated.
- **Mobile menu focus trap:** with the menu open, Tab and Shift+Tab now cycle
  within the header's visible focusable elements instead of moving into the
  page behind the overlay. Escape still closes and restores focus to the
  toggle.

## Polish

- **View transitions:** `@view-transition { navigation: auto; }` gives
  Chrome/Edge 126+ a cross-fade between page navigations. Zero JavaScript,
  gated behind `prefers-reduced-motion: no-preference`, ignored elsewhere.
- **Contact curve on mobile:** the signature curve was hidden below 768 px.
  It now renders as a quiet closing accent below the email on mobile and keeps
  its left-column placement on desktop (the artwork moved out of the aside so
  grid placement controls it at each breakpoint).
- **`Title` component:** rewritten from `createElement` calls to plain JSX
  with a dynamic tag — same output, easier to read.

## Validation

| Check | Result |
|-------|--------|
| `npm run lint` | Passed, zero warnings |
| `npm run typecheck` | Passed |
| `npm run check:assets` | All 38 assets byte-identical |
| `npm run build` | Passed; 10 static routes including robots.txt, sitemap.xml, manifest.webmanifest |
| `npm run check:site` | All pages, anchors, metadata, OG image (73634 bytes), 404 verified |
| robots/sitemap, no origin | `Disallow: /`, empty urlset — verified with curl |
| robots/sitemap, with origin | `Allow: /` + sitemap URL, three routes listed — verified with curl against a placeholder-origin build; workspace rebuilt without origin afterwards |

- [V4 design review](v4-design-review.md)
- [V3 design review](v3-design-review.md)
