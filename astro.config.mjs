// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Code alone on its own line (```cat readme``` with an empty line above) is
// "code inside a sentence" to Markdown. This turns it into a code block.
/** @type {import('satteri').MdastPluginDefinition} */
const codeAloneIsABlock = {
  name: 'code-alone-is-a-block',
  paragraph(node, ctx) {
    const [only, ...others] = node.children;
    if (only?.type !== 'inlineCode' || others.length > 0 || ctx.parent(node)?.type !== 'root') return;
    ctx.replaceNode(node, { type: 'code', value: only.value.trim() });
  },
};

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: satteri({ mdastPlugins: [codeAloneIsABlock] }),
    shikiConfig: {
      // The color scheme of code blocks. The site has one (dark) theme.
      theme: 'github-dark',
    },
  },
});
