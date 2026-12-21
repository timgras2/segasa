# Segasa V6

The English site presents Tim Grasmaijer’s independent strategic AI consultancy. It uses Next.js App Router, TypeScript, React, local brand assets and CSS Modules. See the [implementation brief](docs/v6-brief.md) and [design review](docs/v6-design-review.md).

## Local development

Use Node.js 20.9 or newer and npm. Validation used Node.js 24.13.1. Install with `npm ci`, then run `npm run dev` and open the local address printed by Next.js. The website runs without API keys.

## Production preview and verification

Run these commands from the project root.

```sh
npm run build:social
npm run lint
npm run typecheck
npm run check:assets
npm run build
npm start -- --port 3196
```

Open [the preview](http://127.0.0.1:3196). In another terminal run `npm run check:site -- http://127.0.0.1:3196` to check the rendered pages, redirects, anchor links, metadata, social image, contact address, indexing and 404 response.

The production script uses Webpack. The asset check compares the deployed originals with the retained Design System 1.1 package and checks curve stroke widths, icon viewBoxes, wordmark outlines and the local font.

## Routes

- `/` includes the programme, finance and customer support examples, advisory, About and contact. Both `/#services` and `/#approach` lead to the programme.
- `/services/programme` follows a support pilot through a funding decision. The subsequent action plan starts at `#adoption`.
- `/services/discovery` redirects to the programme (client-side, static-export compatible). `/services/implementation` redirects to its adoption section.

## Editing the site

| Area | Source |
| --- | --- |
| Navigation, metadata and email | `src/content/site.ts`, `src/app/layout.tsx`, `src/lib/metadata.ts` |
| Hero, programme phases and example data | `src/content/home.ts` |
| Homepage copy, interactions and layout | `src/components/sections/` |
| Programme narrative and layout | `src/content/services.ts`, `src/components/services/` |
| Header, mobile navigation and footer | `src/components/layout/` |
| Brand colours, typography and spacing | `src/styles/tokens.css`, `src/app/globals.css` |
| Original desktop and mobile artwork | `src/content/assets.ts` |
| Social card and alt text | `src/content/social.json`, `scripts/build-social.mjs` |

Regenerate the social image after editing its copy. The outlined Outfit wordmark and Plus Jakarta Sans font are local. Native disclosures handle programme details and the name story. Client components handle the menu, examples and email copy feedback. The visible address links to the visitor’s email app.

## Publication settings

Local builds default to a loopback metadata origin, noindex, a disallow rule and an empty sitemap. Setting `NEXT_PUBLIC_SITE_URL` to a confirmed public origin before building enables indexing and adds the two canonical routes to the sitemap. See `.env.example`. The site uses no analytics or contact submission storage.

## Deployment (GitHub Pages + custom domain)

The site is configured for static export (`output: "export"` in `next.config.ts`) and deploys to GitHub Pages with the custom domain **segasa.nl**.

### One-time setup

1. Create a GitHub repository named `segasa` and push this code.
2. In the repo settings, go to **Pages** and set **Source** to **GitHub Actions**.
3. Configure DNS with your domain provider:
   - Add an `A` record for `@` pointing to GitHub's IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add a `CNAME` record for `www` pointing to `<your-username>.github.io`
4. In the repo settings under **Pages**, enter `segasa.nl` as the custom domain (the `CNAME` file in `public/` is already committed).

### How it works

- Push to `master` triggers the workflow in `.github/workflows/deploy.yml`.
- The workflow builds the static site with `NEXT_PUBLIC_SITE_URL=https://segasa.nl` and deploys the `out/` directory.
- Legacy routes `/services/discovery` and `/services/implementation` use client-side redirects (server-side `permanentRedirect` is incompatible with static export).

### Local static build

```sh
NEXT_PUBLIC_SITE_URL=https://segasa.nl npm run build
# Output is in ./out/
```

## Source references

- [Project knowledge base](https://app.notion.com/p/41056ad357e7818fb71adc56188e0449)
- [Positioning and brand story](https://app.notion.com/p/41056ad357e7811f9fe5ebd35dc8249d)
- [Services and approach](https://app.notion.com/p/41056ad357e7818caea5d5c7a0005b87)
- [Design System 1.1](https://app.notion.com/p/41056ad357e781d48b2fc5d27a0e0762)
- [Website and content plan](https://app.notion.com/p/41056ad357e781bea1a0dbea1366dd45)
- [Asset generation brief](https://app.notion.com/p/41056ad357e781acb88cd282e52f4d06)

Framework configuration follows the installed Next.js documentation and the
official [Next.js setup](https://nextjs.org/docs/app/getting-started/installation)
and [Tailwind setup](https://tailwindcss.com/docs/installation/framework-guides/nextjs).
