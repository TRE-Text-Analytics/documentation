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

### Site layout
| Path | Purpose |
| --- | --- |
| `content/**/_meta.js` | Sidebar order and labels for that folder |
| `content/**/index.mdx` | Landing page for a folder |
| `public/images/` | Images; reference them as `/images/...` (the base path is added automatically) |
| `app/layout.jsx` | Navbar, footer, theme colour and repository links |
| `app/globals.css` | TRExt branding (colours, landing page, footer) |
