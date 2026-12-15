import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import expressiveCode from 'astro-expressive-code';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { gsharpDarkTheme, gsharpLightTheme } from './src/styles/code-themes.mjs';

const gsharpGrammar = JSON.parse(
  readFileSync(new URL('./src/grammars/gsharp.tmLanguage.json', import.meta.url), 'utf8'),
);

export default defineConfig({
  site: 'https://david.obando.io',
  integrations: [
    expressiveCode({
      themes: [gsharpLightTheme, gsharpDarkTheme],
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
        borderRadius: '0.75rem',
        borderWidth: '1px',
        borderColor: 'var(--border)',
        codeFontFamily: "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.875rem',
        codeLineHeight: '1.7',
        uiFontFamily: "'Plus Jakarta Sans', 'Inter Variable', system-ui, sans-serif",
        frames: {
          frameBoxShadowCssValue: 'var(--shadow-sm)',
          editorTabBarBorderBottomColor: 'var(--border)',
          terminalTitlebarBorderBottomColor: 'var(--border)',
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
