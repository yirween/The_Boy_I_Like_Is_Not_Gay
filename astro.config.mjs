// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";
import { unified } from '@astrojs/markdown-remark';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  site: "https://yirween.com",
  integrations: [preact()],
  
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  }
});