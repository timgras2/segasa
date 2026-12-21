# Segasa V6 · Implementation brief for Codex CLI

**Task** — Build and verify V6 in the existing Next.js project. Deliver a working English website, updated social preview, documentation and visual QA evidence. Keep it local. This brief contains the decisions needed to proceed without Notion access.

**Success test** — After ten seconds, a managing director should understand that Segasa helps leadership teams decide where to invest in AI, test a decision with employees and build the ability to continue independently. After scrolling, they should be able to describe one experiment, the decision it informs and how to contact Tim.

## 1. Start here

Read `AGENTS.md` and the relevant guides under `node_modules/next/dist/docs/` before writing code. Inspect the working files first. The README describes V5, but the live source includes later design experiments. Preserve unrelated work. There may be no Git history. `docs/archive/segasa-v5-source.zip` is a reference snapshot, not an instruction to reset the workspace.

Use this priority order when sources differ.

1. The founder’s latest direction and the December strategic positioning summarised below.
2. The approved visual references listed in section 3 and the written Design System 1.1.
3. Existing code for technical patterns. Earlier implementation, discovery and branding documents provide history.

## 2. What Segasa offers

**Audience.** Directors and leadership teams of small and mid-sized organisations. They face pressure to do something with AI, competing investment proposals, or pilots that employees rarely use. Write to the person responsible for deciding what happens next.

**Position.** Independent strategic AI consultancy led by Tim Grasmaijer. Start with a business problem and the leader’s own role in changing how people work. Connect leadership advice, prioritisation, experiments with employees, adoption and accountability. Technical delivery can involve an internal team or a specialist partner when justified. Building software, selling agents and running standalone training are outside the lead pitch.

**Commercial status.** The strategic direction is confirmed. The four phases, “AI Transformation Sprint” name, 90-day format and optional external AI leadership are working proposals. Present a credible example of how an engagement could work. Use “A possible 90-day programme” once in the detail copy, with scope and timing agreed together. Distinguish that engagement from the *next* 90-day action plan. No guaranteed deadlines, prices, return claims, customer logos, testimonials, results or named partner relationships. The examples below are illustrative.

**Voice.** Calm, precise, warm, accessible to a director. Use “Segasa” and “your team”. Name the decision, the work and the person responsible. Keep English for V6. “Think sharper. Work smarter.” and its Dutch counterpart are exploratory. Keep them out of the main message.

## 3. Visual direction

The name draws on a Tyrolean word for a scythe and a personal association with Grasmaijer. A skilled person uses a precise tool to remove effort while keeping judgment. The cut should have a purpose whenever it appears. Keep the origin story as an optional discovery in About. Avoid claims of proven Tyrolean ancestry.

| Reference in this workspace | What to take into V6 |
| --- | --- |
| `Brand system/Studies/design-1.png` | Hero typography, generous spacing, quiet navigation, CTA and green full stop only. Remove the grass, field of marks and replay control. |
| `public/brand/01-hero/segasa-hero-luminous-cut-desktop-v1.1.webp` and `public/brand/01-hero/segasa-hero-luminous-cut-mobile-v1.1.webp` | **Use these original assets** via `assets.heroDesktop` and `assets.heroMobile`. One fine incision in Forest with a soft Growth glow immediately underneath. Keep the left side quiet and the cut visible at the lower right. |
| `Brand system/Studies/design-2.png` and `design-3.png` in the same folder | Retain the paper comparison and the direct route through the manual workflow. Translate their interactions to responsive site sections. |
| `Brand system/Segasa - Three cuts.html` | Open locally to try both interactions. Editable study files are in `Brand system/Studies/`. Use the examples, omit the study navigation, commentary and duplicated headers. |
| `Brand system/Segasa-Website-Assets-v1.1/source/asset-brief-v1.1.md` | Canonical wordmark, curve, stroke and colour rules. |

Remove the current hero carousel. No glass sculptures, stacked arcs, grass, repeated contours, sci-fi lighting, decorative dashboards or generic AI stock imagery. The experimental `public/brand/cut/` artwork and `scripts/build-curves.mjs` are **not** the original luminous cut. Keep archival studies and supplied assets intact.

Use the supplied outlined lowercase Outfit wordmark and locally hosted Plus Jakarta Sans. Forest `#142A25`, Canvas `#F1F0E7`, Growth `#B8DA86`, Sage `#758B82`. Use Growth selectively on Forest and dark text on light backgrounds. Keep a single shared stroke width within any multi-line composition. Use real HTML type, 8 px spacing rhythm, a 12-column desktop grid and fluid display type informed by study 1. No text baked into the artwork.

## 4. Homepage story and draft copy

These are implementation defaults. Refine for fit while preserving the meaning. Keep one header, one H1 and one footer. Navigation should lead to Programme, In practice, Advisory and About, with a separate “Get in touch” action.

### Opening

- Eyebrow — **Independent strategic AI consultancy**
- H1 — **Cut through complexity.** Break after “through” at desktop sizes. Use the small round Growth stop.
- Body — “Segasa helps leadership teams decide where AI is worth the investment, test ideas with employees and build the skills to take the work forward.”
- Primary — “Start a conversation” to `#contact`. Secondary — “Explore the programme” to `#programme`.
- One still composition. No slide controls. On phones keep the message and action readable above the sweep, using the portrait asset.

### The leadership question and programme · `#programme`

Lead with “Which AI idea deserves your next investment?” Acknowledge the real tension between a promising demo, limited capacity and what employees will use. Introduce a structured programme that brings leaders and staff together. Show these four phases in order with accessible expandable detail. Keep the outcome visible or easy to find.

| Phase | What happens | What the client can use |
| --- | --- | --- |
| Understand | A short executive crash course grounded in the organisation. Examine where AI is useful, its limits and what leaders themselves need to change. | A shared challenge and explicit leadership responsibilities. |
| Focus | Map problems with staff. Compare business value, feasibility, risk, data access and investment. Include simpler alternatives. | A prioritised problem map, one testable question and a baseline. |
| Experiment | Run a practical AI sprint with the people doing the work. Test exceptions and record quality, effort and willingness to adopt. | Evidence for continuing, changing or stopping the idea. |
| Scale | Review evidence with leadership. Agree funding, decision rights, skills, governance and ownership. | An investment agenda and a follow-on plan the organisation can run itself. |

Link to `/services/programme` for a deeper explanation. Give a concrete example of a decision to stop or adapt a pilot, how a leadership team participates and what the next 90 days might look like. Avoid repeating the whole homepage.

### Two examples · `#examples`

Make the following two studies working, labelled illustrations of leadership decisions. They should feel like consecutive editorial sections. Each example should answer “What would justify investing?” without claiming an outcome.

**Finance · What needs your attention?** Recreate the layered paper and curved opening in study 2. Start with the €180 exception on installation, line 04. “See the full comparison” exposes all eight rows, including €960 ordered and €1,140 invoiced. “Isolate the difference” returns to the exception. Keep real text and an accessible table. Explain that AI could read documents, rules compare amounts and finance retains approval. Test missed discrepancies, false alarms and total review time against the current process.

**Customer support · Cut out the busywork.** Recreate study 3’s dashed route from “Where’s my order?” through finding the order, copying the tracking ID, checking the carrier and drafting a reply to “Review & send”. Toggle “Manual” and “With AI” to reveal the signature shortcut and update the explanation. The agent checks the source before sending. Frame this as an experiment to advise on, with handling time, corrections and employee adoption guiding the investment decision. Use a readable vertical version on narrow screens. Never shrink desktop diagram labels into illegibility.

### Optional advisory · `#advisory`

“An AI lead alongside your leadership team.” Explain how Tim can help review experiments, prioritise investment, track adoption and coordinate internal teams or partners while ownership grows internally. Agree scope together. Keep this optional and subordinate to the programme. Link to contact.

### About and contact · `#about` and `#contact`

Introduce Tim Grasmaijer and his experience in innovation, product development, technology leadership and large-scale AI adoption. Explain independence from vendors. Include a short “Behind the name” disclosure. Do not invent credentials, years, employers or performance figures.

End with “What AI decision is on your mind?” Invite a few lines about the decision, the team and what they have tried. Keep `mailto:website@segasa.nl`, visible email, copy action and accessible feedback. No calendar, backend or tracking integration is required.

## 5. Engineering and completion

- Keep Next.js App Router, TypeScript, local assets, content modules and CSS Modules. Use server-rendered copy and small client components for interactions. Preserve skip navigation, mobile menu keyboard handling, sticky-header anchor offsets, legible contrast, reduced motion and email fallback.
- Replace the old Discovery and Implementation sales pages as primary destinations. The proposed default is to redirect `/services/discovery` to `/services/programme` and `/services/implementation` to the programme’s `#adoption` section. Include the target ID and test legacy links. Preserve old homepage anchors `#services` and `#approach` as aliases where practical.
- Update `src/content/`, homepage and service components, header/footer, root and route metadata, manifest, sitemap, `scripts/build-social.mjs`, social alt text and README. Review hardcoded V5 titles. Regenerate the 1200 × 630 social image using the original luminous cut. Keep noindex and empty sitemap until `NEXT_PUBLIC_SITE_URL` is set.
- Extend `scripts/check-site.mjs` for the new route, redirects, anchor destinations, single H1, strategic copy, email, metadata, social image and 404. Preserve the existing supplied-asset integrity checks.
- Run `npm run build:social`, `npm run lint`, `npm run typecheck`, `npm run check:assets` and `npm run build`. Start the production build with `npm start -- --port 3196` and run `npm run check:site -- http://127.0.0.1:3196` in another terminal. Use another free port consistently if needed.
- Check 320, 375, 768 and 1440 px widths in a browser. Test both states of each example, keyboard focus, menu close and Escape, programme details, contact links, reduced motion, overflow and missing assets. Inspect the social card visually.
- Save desktop and mobile captures of the finished homepage, programme and examples in `docs/screenshots/v6/`. Record checks, routing decisions and remaining assumptions in `docs/v6-design-review.md`. Report a local preview URL and any failed or unrun checks. Do not deploy or edit Notion.

## Source record

Notion updated 21 December 2026, reflecting the strategic decision of 14 December. The services page retains older implementation options under a historical heading.

[Project overview](https://app.notion.com/p/41056ad357e7818fb71adc56188e0449) · [Positioning and name](https://app.notion.com/p/41056ad357e7811f9fe5ebd35dc8249d) · [Programme and advisory](https://app.notion.com/p/41056ad357e7818caea5d5c7a0005b87) · [Website plan](https://app.notion.com/p/41056ad357e781bea1a0dbea1366dd45) · [Decisions and open proposals](https://app.notion.com/p/41056ad357e781578c3df169d2b92d82) · [Original brief](https://app.notion.com/p/41056ad357e7810eac9ed104e4a2289e)
