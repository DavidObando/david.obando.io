import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import expressiveCode from 'astro-expressive-code';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const gsharpGrammar = JSON.parse(
  readFileSync(new URL('./src/grammars/gsharp.tmLanguage.json', import.meta.url), 'utf8'),
);

export default defineConfig({
  site: 'https://david.obando.io',
  integrations: [
    expressiveCode({
      themes: ['github-light', 'github-dark-dimmed'],
      themeCssSelector: (theme) =>
        theme.type === 'dark' ? '[data-theme="dark"]' : '[data-theme="light"]',
      shiki: {
        langs: [
          {
            ...gsharpGrammar,
            name: 'gsharp',
            aliases: ['gs', 'g#'],
          },
        ],
      },
      styleOverrides: {
        borderRadius: '0.625rem',
        borderWidth: '1px',
        codeFontFamily: "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.875rem',
        codeLineHeight: '1.65',
        uiFontFamily: "'Inter Variable', system-ui, sans-serif",
        frames: {
          shadowColor: 'transparent',
        },
      },
    }),
    mdx(),
    sitemap(),
  ],
  vite: {
    assetsInclude: ['**/*.wasm'],
  },
});
