# Vaze Website

The website for [Vaze](https://github.com/darseen/vaze): the landing page,
the privacy policy and the documentation, built with
[Next.js](https://nextjs.org) and [Fumadocs](https://fumadocs.dev).

## Development

From the repository root:

```bash
pnpm install
pnpm dev --filter=website
```

The site runs at http://localhost:3001.

## Writing docs

Content lives in [`content/docs`](./content/docs) as MDX files. Each folder
has a `meta.json` controlling sidebar order and icons. See the
[Fumadocs documentation](https://fumadocs.dev/docs/ui) for available MDX
components (`Callout`, `Cards`, `Tabs`, ...).

Notable routes:

- `/`: the landing page. Its screenshots live in
  [`public/screenshots`](./public/screenshots), one light and one dark WebP
  per screen, shown to match the visitor's theme.
- `/benchmarks`: Vaze and Seafile measured on the same machine. The numbers
  live in [`lib/benchmarks.ts`](./lib/benchmarks.ts).
- `/privacy`: the privacy policy, linked from the Google Play listing of the
  mobile app. Update its effective date whenever it changes.
- `/docs` — the documentation pages.
- `/api/search`: the search index, exported at build time and searched in the
  browser by [`components/search.tsx`](./components/search.tsx).
- `/llms.txt`, `/llms-full.txt`, and per-page `.md` variants — markdown
  exports for LLM consumption.
- `/og/docs/...` — auto-generated Open Graph images.
- `/sitemap.xml` and `/robots.txt`, generated from the content source.

## Deploying

The site is a static export: `pnpm --filter website build` writes it to `out`,
and any static host can serve it. It runs as a Railway Website, with
`RAILPACK_SPA_OUTPUT_DIR` set to `apps/website/out`. Response headers for files
without an extension are in [`public/_headers`](./public/_headers).

Set `NEXT_PUBLIC_SITE_URL` to the public origin of the site (for example
`https://vaze.dev`). It is read at build time and feeds canonical URLs, Open
Graph image URLs, `sitemap.xml`, and `robots.txt`. It defaults to
`http://localhost:3001`, so leaving it unset on a real deployment leaves those
URLs pointing at localhost. See `.env.example`.
