<div align="center">

<img src="public/logo.svg" alt="Vinext Books" width="72" height="72" />

# Vinext Books

The [Books demo](https://github.com/MaxwellCohen/books-demo) running on [vinext](https://vinext.dev), Cloudflare's Vite implementation of the Next.js API. The app code is the [`next-books`](https://github.com/MaxwellCohen/next-books) App Router app, unchanged apart from branding, built with `vite build` instead of `next build`.

</div>

---

Built from a Goodreads dataset of over 2,000,000 books. Rebuild of [vercel-labs/book-inventory](https://github.com/vercel-labs/book-inventory), now archived. [Full dataset here](https://mengtingwan.github.io/data/goodreads.html).

## Branches

- `main`: the baseline build. vinext defaults, no cache adapters, Cache Components, `inlineCss` and React Compiler off.
- [`optimized`](https://github.com/MaxwellCohen/vinext-books/tree/optimized): the tuned build. See `OPTIMIZATIONS.md` on that branch.

## Hosting

| Host | How it builds |
| --- | --- |
| Cloudflare Workers | `pnpm deploy:cloudflare` (`vite build` with `@cloudflare/vite-plugin`, then `vinext-cloudflare deploy`), run by `.github/workflows/deploy-cloudflare.yml` |
| Vercel | `pnpm build` through [Nitro](https://v3.nitro.build/deploy), which picks the `vercel` preset from the build environment |
| Netlify | `pnpm build` through Nitro's `netlify` preset |

`vite.config.ts` uses the Cloudflare plugin unless `VERCEL`, `NETLIFY` or `NITRO_PRESET` is set. Git pushes reach Vercel and Netlify through build hooks; commit markers such as `[skip vercel]` are explained in `.github/scripts/deploy-gate.mjs`.

## Run locally

```bash
pnpm install
pnpm dev
```

`POSTGRES_URL` is optional. Without it the app serves a small preview catalog.

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Testing

Playwright against the production build (`vite build`, then `vite preview`). The vinext dev server cannot render React `<ViewTransition>` during SSR yet, so the suite does not use `pnpm dev`. Runs in CI.

```bash
pnpm test:e2e
```

## Database

The original dataset contains more than two million Goodreads books. The schema uses PostgreSQL's `unaccent` extension for accent-insensitive title search:

```sql
CREATE EXTENSION IF NOT EXISTS unaccent;
```

The source dataset is available from the [UCSD Book Graph project](https://mengtingwan.github.io/data/goodreads.html).

Set `POSTGRES_URL`, then create the schema and load the bundled four-book sample:

```bash
pnpm db:setup
```

Optionally generate the cover-image placeholders after seeding:

```bash
pnpm db:seed-thumbhash
```

To import the complete UCSD Goodreads catalog, download the compressed book
and author metadata files into the ignored `data/` directory. The seeders read
gzip files directly, preserve Goodreads IDs, and checkpoint large imports:

```bash
mkdir -p data
curl -L https://mcauleylab.ucsd.edu/public_datasets/gdrive/goodreads/goodreads_book_authors.json.gz -o data/authors.json.gz
curl -L https://mcauleylab.ucsd.edu/public_datasets/gdrive/goodreads/goodreads_books.json.gz -o data/books.json.gz

AUTHORS_DATA_PATH=./data/authors.json.gz TOTAL_AUTHORS=829529 pnpm db:seed-authors
BOOKS_DATA_PATH=./data/books.json.gz TOTAL_BOOKS=2360655 pnpm db:seed-books
```
