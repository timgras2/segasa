# Asset inventory and component mapping

Source: `Brand system/Segasa-Website-Assets-v1.1.zip`, extracted alongside the ZIP.
The original package and its editable sources are retained. Website files in
`public/brand` are copied byte for byte; `npm run check:assets` verifies this.

| Supplied group              | Used variant(s)                                                       | Component / purpose                                                                                                                 |
| --------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 01 — Hero luminous cut      | Desktop WebP, 2400 × 1350, 19.8 KB; mobile WebP, 1080 × 1440, 10.8 KB | `Hero`, responsive picture. Main cut remains right/lower.                                                                           |
| 02 — Flat signature         | Forest SVG                                                            | `Contact`, a quiet flat accent on Canvas at tablet and desktop widths.                                                              |
| 03 — Tapered sweep          | Growth SVG                                                            | `About`, contained Forest visual beside the partner story.                                                                          |
| 04 — Multi-line convergence | Growth SVG                                                            | `Approach`, showing possibilities becoming direction.                                                                               |
| 05 — Multi-line flow        | Sage SVG                                                              | `ServicePage`, secondary hero composition.                                                                                          |
| 06 — Technical texture      | Forest tile SVG                                                       | `About`, native 8 × 8 px repeat with supplied low opacity.                                                                          |
| 07 — Icons                  | Strategy, Implementation (Forest)                                     | `Capabilities`, used at 24 px. Adoption and other supplied concepts and color variants are retained.                                |
| 08 — Wordmark               | Canvas SVG with Growth dot                                            | `Wordmark`, shared header and footer. Actual Outfit Medium outlines; no font substitution.                                          |
| Website font                | PlusJakartaSans.ttf, variable font                                    | `next/font/local`; no third-party font requests. SIL license in `src/fonts`.                                                        |
| Derived social composition  | `src/app/opengraph-image.png`, 1200 × 630                             | Original hero and wordmark with Plus Jakarta Sans headline. Rebuild with `npm run build:social`; copy in `src/content/social.json`. |

Unused color variants are retained for future page development. Heavy hybrid hero
SVG masters and redundant PNG exports remain in the source package, outside the
public website. No new brand symbol or favicon is invented.

All multi-line artwork retains 12 paths, rounded caps and the single inherited
2.4-unit stroke. Responsive sizing scales each composition uniformly. No CSS
targets individual paths. The tapered single sweep is the approved exception.

## Missing assets

None of the eight required groups is missing. The source package describes its
vectors as production reconstructions of the approved raster reference, rather
than exports of an original design file. This implementation uses the supplied
reconstructions without further changes. No favicon was supplied or created.
