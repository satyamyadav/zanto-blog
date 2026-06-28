# zanto-blog → blog.zanto.xyz

Static technical blog. Astro + MDX + build-time Mermaid (SVG) + iframe embeds + Shiki code.

## Local

```bash
npm install
npx playwright install chromium   # needed for build-time Mermaid rendering
npm run dev                       # http://localhost:4321
npm run build && npm run preview  # confirm static build
```

## Authoring

Posts live in `src/content/posts/*.mdx`. Frontmatter schema is in
`src/content.config.ts` (title, description, date, tags, draft).

- **Mermaid**: use a ```` ```mermaid ```` fence — rendered to inline SVG at build time.
- **Code**: any other fenced block is highlighted by Shiki (`github-dark`).
- **Embeds**: `import Embed from '../../components/Embed.astro'` then
  `<Embed src="..." title="..." ratio="16/9" />`. Drop PDFs in `public/files/`.

## Deploy — Cloudflare Pages ← GitHub

- Framework preset: **Astro**
- Build command: `npx playwright install --with-deps chromium && npm run build`
- Build output directory: `dist`

`--with-deps` installs Chromium's system libraries; it works on Cloudflare's
Ubuntu build image (it has sudo). Locally on Arch we used `npx playwright install
chromium` (no `--with-deps`) since the system libs are already present.

Custom domain `blog.zanto.xyz` is added in the Pages project → Custom domains.
Since `zanto.xyz` is on Cloudflare, the CNAME + TLS are created automatically.

## Notes on Astro version

Built on **Astro 7**, which changed the content API since the original setup doc
(written for Astro ~4):

- Content config is `src/content.config.ts` (not `src/content/config.ts`), using
  the `glob()` loader instead of `type: 'content'`.
- Entries expose `.id` (not `.slug`); rendering uses `render(entry)` imported from
  `astro:content` (not `entry.render()`).
- `markdown.syntaxHighlight.excludeLangs: ['mermaid']` is required so Shiki doesn't
  consume the mermaid fences before `rehype-mermaid` can render them.

### Fallback: client-side Mermaid

If Playwright/Chromium is a problem in the Pages build, drop `rehype-mermaid` + the
playwright install and render mermaid in the browser via the mermaid CDN +
`mermaid.run()`. Slower first paint, zero build-time deps.
