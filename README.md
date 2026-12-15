# david.obando.io

Personal blog built with [Astro](https://astro.build/), Markdown/MDX, and [Expressive Code](https://expressive-code.com/), deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev      # Start dev server at http://localhost:4321
npm run build    # Type-check with astro check and build to ./dist
npm run preview  # Preview the production build locally
```

In the dev server, compare the magazine homepage at `/` with the quieter field journal at `/preview/journal`. Both use the same posts and theme toggle. The comparison link and journal route are omitted from production builds.

## Authoring content

Add `.md` or `.mdx` files under `src/content/posts/`:

```yaml
---
title: "Post title"
summary: "One or two sentences shown in post lists and social cards."
kind: essay        # 'essay' (Deep Dive) or 'note' (Field Note)
publishedAt: 2026-12-13
tags: [systems, compilers]
interactive: false # Set true to show the Interactive badge
draft: false       # Set true to hide from production builds
---
```

The latest essay leads the homepage. By default it uses the post title, summary, and cover. For a custom treatment, add an optional `frontPage` block: see the Oahu essay for a captioned image pair and the G# essay for a short code specimen. These overrides do not change the article or archive.

### MDX primitives

Import any of these in `.mdx` posts:

- `InteractiveStage` (`@/components/mdx/InteractiveStage.astro`) — framed breakout container (`width="wide"` or `width="full"`) for interactive demos and WASM widgets.
- `Callout` (`@/components/mdx/Callout.astro`) — `kind="note" | "insight" | "warning" | "story"`.
- `Aside` (`@/components/mdx/Aside.astro`) — collapsible technical detour.
- `Figure` (`@/components/mdx/Figure.astro`) — framed image/SVG with caption and optional `wide` breakout.

### Embedding WebAssembly

Place `.wasm` files in `public/wasm/` and load them in a client script using `loadWasm()` from `src/lib/wasm.ts`.

## GitHub Pages & custom domain setup

1. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Point your `david.obando.io` DNS record (`CNAME` → `davidobando.github.io`) at your DNS provider.
3. Verify the custom domain `david.obando.io` in **Settings → Pages** and enable **Enforce HTTPS** once the certificate provisions (`public/CNAME` preserves the domain across deploys).
