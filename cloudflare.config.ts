import { bindings, defineConfig, defineWorker } from 'cf/config';

// POSTGRES_URL is a Worker secret, set by .github/workflows/deploy-cloudflare.yml.
export default defineConfig({
  worker: defineWorker({
    assets: {
      htmlHandling: 'none',
      notFoundHandling: 'none',
      runWorkerFirst: ['/*', '!/_next/static/*', '!/*/_next/static/*'],
    },
    compatibilityDate: '2026-11-30',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: 'vinext/server/fetch-handler',
    env: {
      ASSETS: bindings.assets(),
    },
    name: 'vinext-books-optimized',
    observability: { enabled: true },
  }),
});
