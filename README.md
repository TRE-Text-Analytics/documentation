# TRExt Documentation

Deployment and reference documentation for the TRExt pipeline, built with
[Nextra](https://nextra.site) (Next.js + MDX). It's published to GitHub Pages at
**https://tre-text-analytics.github.io/documentation/**.

## Run locally

Requires Node.js 20 or later (the deploy workflow uses Node 22).

```bash
npm install
npm run dev
```

Open http://localhost:3000/documentation/.

Search only works in a production build, because the Pagefind index is generated after `next build`:

```bash
npm run build      # static export to out/, then builds the search index
npm start          # serves out/ (open http://localhost:3000/documentation/)
```

> `npm start` serves `out/` at the root. Because the site is built with the
> `/documentation` base path, the simplest check is to serve the parent folder instead:
> `mkdir -p /tmp/site && ln -sfn "$PWD/out" /tmp/site/documentation && npx serve /tmp/site`,
> then open http://localhost:3000/documentation/.

## Writing docs

Pages live in `content/` as `.mdx` files. The folder structure is the URL structure.

| Path | Purpose |
| --- | --- |
| `content/**/_meta.js` | Sidebar order and labels for that folder |
| `content/**/index.mdx` | Landing page for a folder |
| `public/images/` | Images; reference them as `/images/...` (the base path is added automatically) |
| `app/layout.jsx` | Navbar, footer, theme colour and repository links |
| `app/globals.css` | TRExt branding (colours, landing page, footer) |

Built-in components available in MDX (import from `nextra/components`): `Callout`, `Steps`, `Tabs`,
`Cards`, `FileTree`. Mermaid diagrams work in a fenced ` ```mermaid ` block.

The NLP pipeline pages under `content/nlp-pipeline/` are adapted from the setup guide in
[CogStackToOMOP](https://github.com/TRE-Text-Analytics/CogStackToOMOP). When that guide changes,
update the matching page here too.

## Deployment

`.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

One-off setup in the GitHub repository: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.

The base path is taken from the repository name, so if the repository is renamed the site URL
changes with it. Update the "Documentation" link on the main website if that happens.

## Notes

- `zod` is pinned to 4.1.12 via `overrides` in `package.json`. Later zod 4.x releases fail
  Nextra 4.6.1's layout validation at build time ("expected nonoptional … at children"). Remove the
  override once Nextra releases a fix.
