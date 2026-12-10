// @ts-check
import { defineConfig } from 'astro/config';
import rehypeRemoteImages, { remoteImagesIntegration } from './src/lib/markdown/remote-images.mjs';

// https://astro.build/config
export default defineConfig({
  integrations: [remoteImagesIntegration()],
  markdown: {
    rehypePlugins: [rehypeRemoteImages],
    shikiConfig: {
      // The color scheme of code blocks. The site has one (dark) theme.
      theme: 'github-dark',
    },
  },
});
