
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.yourdomain.com',

  trailingSlash: 'always',

  build: {
    format: 'directory',
  },

  vite: {
    build: {
      cssMinify: true,
    },
  },
});
