# Optimizations (`optimized` branch)

Changes from `main`. Each one is marked **framework feature** (an API, config
option or official package vinext ships) or **hand-written**.

| Change | Kind | Where |
| --- | --- | --- |
| `'use cache'` + `cacheLife('hours')` on the book list, count and detail queries, so repeat requests skip Postgres | framework feature | `features/book/book-queries.ts` |
| React Compiler via `vinext({ react: { compiler: true } })` (needs `oxc-transform-react`) | framework feature | `vite.config.ts`, `package.json` |
| Separate Cloudflare worker `vinext-books-optimized` | config | `cloudflare.config.ts`, `.github/workflows/deploy-cloudflare.yml` |

`'use cache'` does not need `cacheComponents`. With no `--data-cache` adapter
configured, vinext keeps cache entries in memory per server instance (per
isolate on Workers), so there are no KV writes.

## Already on in `main`

- **Fonts:** `next/font/google` is downloaded at build time and self-hosted
  with preload links (`/_next/static/_vinext_fonts/…`).
- **Prefetch and streaming:** `<Link>` prefetch and Suspense streaming work as
  in Next.js.

## Tried and dropped

- **`experimental.inlineCss`:** vinext lists it as supported, but in 1.4.7 only
  the Node `vinext start` server loads the inline-CSS manifest. Workers and
  Nitro (Vercel, Netlify) builds still emit `<link rel="stylesheet">`.
- **Workers Cache CDN adapter and ISR `revalidate`:** both pages read
  `searchParams` (the `?delay=` control), so vinext marks every response
  dynamic (`no-store`), the same as Next.js. The CDN cache would never hit.
- **Cloudflare Images optimizer:** covers are remote Goodreads images, which
  vinext serves through `@unpic/react` without the Images binding.
