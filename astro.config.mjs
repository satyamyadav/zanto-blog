import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeMermaid from 'rehype-mermaid';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://blog.zanto.xyz',
  output: 'static',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },

  markdown: {
    rehypePlugins: [[rehypeMermaid, { strategy: 'inline-svg' }]],
    // Stop Shiki from highlighting ```mermaid fences so rehype-mermaid can
    // claim them and render to SVG at build time.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    shikiConfig: { theme: 'github-dark', wrap: true },
  },

  adapter: cloudflare(),
});