# Segasa website V1

## Source and scope

Read on 6 November 2026: the six Notion references in the implementation brief,
plus the business-startup page to check for confirmed contact information.
Design System 1.1 and the supplied asset package agree. All fetched pages were
readable; no omitted blocks or truncation were reported. The workspace contained
the asset ZIP and no application, framework, Git checkout, or AGENTS.md.

The user confirmed `website@segasa.nl` in this chat. The brief requests a locally
running prototype; public hosting and domain configuration are outside this build.

## Build sequence

1. Apply exact design tokens; use the outlined Outfit wordmark and local Plus
   Jakarta Sans. Copy production assets without changing their geometry.
2. Build shared header/mobile navigation, footer, contact CTA, links and section
   primitives. Keep English copy in typed content modules for later localization.
3. Build the full homepage: hero, challenge, capabilities, approach, differentiators,
   understated brand story, contact and footer.
4. Build `/services/discovery` and `/services/implementation` with one reusable
   template. Adoption is integral to implementation, not a third package.
5. Run lint, type checking, asset integrity and production build. Inspect 375, 768,
   and 1440 px layouts, navigation, focus, contact links and reduced motion.

## Structure

- `src/app`: App Router pages, metadata and global styles.
- `src/components/layout`: navigation, wordmark, footer.
- `src/components/ui`: accessible, reusable visual primitives.
- `src/components/sections`: homepage and shared contact sections.
- `src/components/services`: shared service-page template.
- `src/content`: editable English copy and confirmed contact configuration.
- `src/styles/tokens.css`: brand colors, typography, grid and spacing.
- `src/fonts`: self-hosted font and license.
- `public/brand`: unmodified production artwork.
- `docs`: asset mapping, setup and verification notes.

## Content requiring later review

The hero headline, payoff, identity and business positioning are confirmed inputs.
Supporting English copy is a V1 proposal. Service names remain working names.
No fixed duration, price, guarantee, testimonial, case study or partner endorsement
will be added. No standalone About, adoption, privacy or legal page will be invented.
