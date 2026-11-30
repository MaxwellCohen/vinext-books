import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { nitro } from 'nitro/vite';
import vinext from 'vinext';
import { defineConfig } from 'vite';

// Cloudflare Workers build with vinext's own Cloudflare plugin. Vercel and
// Netlify build through Nitro, which picks the preset from the CI environment.
const nitroHost = Boolean(process.env.VERCEL || process.env.NETLIFY || process.env.NITRO_PRESET);

export default defineConfig({
  plugins: [
    tailwindcss(),
    vinext({ react: { compiler: true } }),
    nitroHost
      ? nitro()
      : cloudflare({
          viteEnvironment: {
            childEnvironments: ['ssr'],
            name: 'rsc',
          },
        }),
  ],
});
