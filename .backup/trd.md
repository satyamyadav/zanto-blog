# Astro blog setup — `blog.zanto.xyz`

Technical blog. Static. MDX + Mermaid + iframe embeds (video/pptx/pdf) + code.
Deploy: Cloudflare Pages ← GitHub repo. Domain: `blog.zanto.xyz`.

Goal of this doc: get from empty repo → live site with the first post, in one sitting.
Don't customize the theme on day one. Ship the post first; restyle later.

---

## 0. Prereqs
- Node 18+ (`node -v`)
- A new empty GitHub repo (e.g. `zanto-blog`)
- `zanto.xyz` DNS managed in Cloudflare (it already is, since you have the domain there)

---

## 1. Scaffold

```bash
npm create astro@latest zanto-blog
# choose: "Empty" template, TypeScript: Yes (Strict), install deps: Yes
cd zanto-blog
```

Add MDX + RSS + sitemap + Mermaid:

```bash
npx astro add mdx sitemap
npm i @astrojs/rss
npm i -D rehype-mermaid playwright
npx playwright install --with-deps chromium
```

> Mermaid note: `rehype-mermaid` renders diagrams to SVG **at build time** using a
> headless Chromium (Playwright). It needs Chromium present in the build env. See
> step 7 for the Cloudflare build command that installs it. If the build env ever
> fights Playwright, the fallback is client-side mermaid (noted at the bottom).

---

## 2. `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
  site: 'https://blog.zanto.xyz',
  output: 'static',
  integrations: [mdx(), sitemap()],
  markdown: {
    rehypePlugins: [[rehypeMermaid, { strategy: 'inline-svg' }]],
    shikiConfig: { theme: 'github-dark', wrap: true },
  },
});
```

---

## 3. Content collection schema — `src/content/config.ts`

```ts
import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
```

Posts live in `src/content/posts/*.mdx`.

---

## 4. Embed component (video / pptx / pdf / iframe) — `src/components/Embed.astro`

```astro
---
const { src, title = 'embedded content', ratio = '16/9' } = Astro.props;
---
<div class="embed" style={`aspect-ratio:${ratio}`}>
  <iframe
    src={src}
    title={title}
    loading="lazy"
    allowfullscreen
    referrerpolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
<style>
  .embed { width: 100%; border: 1px solid #2a2a2a; border-radius: 8px; overflow: hidden; margin: 1.5rem 0; }
  .embed iframe { width: 100%; height: 100%; border: 0; display: block; }
</style>
```

Use inside any `.mdx` post:

```mdx
import Embed from '../../components/Embed.astro';

<Embed src="https://www.youtube.com/embed/VIDEO_ID" title="Talk" />
<Embed src="https://docs.google.com/presentation/d/ID/embed" title="Slides" />
<Embed src="/files/spec.pdf" ratio="4/3" title="PDF spec" />
```

> Google Slides: File → Share → Publish to web → Embed → use that iframe `src`.
> Speaker Deck / Vimeo / YouTube: use their embed URL.
> PDF: drop the file in `public/files/` and point `src` at `/files/name.pdf`.

---

## 5. Minimal layout + pages (ship now, restyle later)

`src/layouts/Post.astro`:

```astro
---
const { title, date, description } = Astro.props;
const d = new Date(date).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
---
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  <meta name="description" content={description} />
</head>
<body>
  <main class="wrap">
    <a href="/" class="back">← all posts</a>
    <article>
      <h1>{title}</h1>
      <p class="meta">{d} · Satyam</p>
      <slot />
    </article>
  </main>
  <style is:global>
    :root { color-scheme: dark; }
    body { background:#0f0f12; color:#e7e7ea; font:16px/1.7 ui-sans-serif,system-ui,sans-serif; margin:0; }
    .wrap { max-width: 720px; margin: 0 auto; padding: 3rem 1.25rem 6rem; }
    .back { color:#9b8cff; text-decoration:none; font-size:.9rem; }
    h1 { font-size: 2rem; line-height:1.2; margin: 1.5rem 0 .5rem; }
    .meta { color:#8a8a93; margin:0 0 2.5rem; }
    article :is(h2,h3){ margin-top:2.5rem; }
    article pre { background:#16161a; padding:1rem; border-radius:8px; overflow:auto; }
    article code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    article :not(pre) > code { background:#16161a; padding:.1em .35em; border-radius:4px; }
    a { color:#9b8cff; }
    svg { max-width:100%; height:auto; }
  </style>
</body>
</html>
```

`src/pages/index.astro` (post list):

```astro
---
import { getCollection } from 'astro:content';
const posts = (await getCollection('posts', ({ data }) => !data.draft))
  .sort((a, b) => +b.data.date - +a.data.date);
---
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Satyam — writing</title></head>
<body>
  <main class="wrap">
    <h1>Writing</h1>
    <p class="tag">Local-first agents, generative UI, platform engineering.</p>
    <ul class="list">
      {posts.map(p => (
        <li>
          <a href={`/posts/${p.slug}/`}>{p.data.title}</a>
          <span>{new Date(p.data.date).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'})}</span>
        </li>
      ))}
    </ul>
  </main>
  <style is:global>
    body{background:#0f0f12;color:#e7e7ea;font:16px/1.7 ui-sans-serif,system-ui,sans-serif;margin:0;}
    .wrap{max-width:720px;margin:0 auto;padding:4rem 1.25rem;}
    h1{font-size:2rem;margin:0 0 .25rem;}
    .tag{color:#8a8a93;margin:0 0 3rem;}
    .list{list-style:none;padding:0;}
    .list li{display:flex;justify-content:space-between;gap:1rem;padding:.9rem 0;border-bottom:1px solid #1d1d22;}
    .list a{color:#e7e7ea;text-decoration:none;}
    .list a:hover{color:#9b8cff;}
    .list span{color:#6a6a73;font-size:.85rem;white-space:nowrap;}
  </style>
</body>
</html>
```

`src/pages/posts/[...slug].astro` (renders each post):

```astro
---
import { getCollection } from 'astro:content';
import Post from '../../layouts/Post.astro';
export async function getStaticPaths() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.map(p => ({ params: { slug: p.slug }, props: { post: p } }));
}
const { post } = Astro.props;
const { Content } = await post.render();
---
<Post title={post.data.title} date={post.data.date} description={post.data.description}>
  <Content />
</Post>
```

---

## 6. First post — `src/content/posts/two-brains-one-agent.mdx`
(placeholder frontmatter; paste the drafted post body here)

```mdx
---
title: "Same task, two brains: a local 14B vs Gemini Flash on the same governed agent"
description: "What stays constant when you swap the model under a permission-gated local agent runtime."
date: 2026-06-29
tags: ["agents", "local-first", "rust", "zanto"]
draft: false
---

(post body goes here)
```

Verify locally:

```bash
npm run dev      # check the post renders, mermaid draws, embeds load
npm run build && npm run preview   # confirm static build works before pushing
```

---

## 7. Deploy: Cloudflare Pages ← GitHub

1. Push the repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npx playwright install --with-deps chromium && npm run build`
     (the playwright install is what lets build-time Mermaid render; if you drop
     build-time mermaid for the client-side fallback, just `npm run build`)
   - Build output directory: `dist`
4. Deploy. You'll get a `*.pages.dev` URL — confirm the site + post + mermaid + embeds work there.

---

## 8. Custom domain `blog.zanto.xyz`

In the same Pages project → **Custom domains** → add `blog.zanto.xyz`.
Because `zanto.xyz` is already on Cloudflare, it auto-creates the CNAME and TLS.
No manual DNS record needed. HTTPS provisions automatically.

(`site:` in astro.config is already set to `https://blog.zanto.xyz`, so RSS/sitemap/canonical URLs are correct.)

---

## 9. RSS (optional, 5 min) — `src/pages/rss.xml.js`

```js
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return rss({
    title: 'Satyam — writing',
    description: 'Local-first agents, generative UI, platform engineering.',
    site: context.site,
    items: posts.sort((a,b)=>+b.data.date-+a.data.date).map(p => ({
      title: p.data.title, description: p.data.description,
      pubDate: p.data.date, link: `/posts/${p.slug}/`,
    })),
  });
}
```

---

## Fallback: client-side Mermaid (only if build-time fights Cloudflare)

If Playwright/Chromium is a hassle in the Pages build, drop `rehype-mermaid` and the
playwright install, render mermaid in the browser instead: keep ```` ```mermaid ````
code fences and add a small client script that imports `mermaid` from a CDN and calls
`mermaid.run()` on load. Slightly slower first paint, zero build-time deps. Ask and
I'll give you that variant.

---

## Order of operations (don't skip)
1. Scaffold + configs (steps 1–5) — ~30 min
2. Paste the two-brain post (step 6), `npm run dev`, confirm it renders — same day
3. Push → Cloudflare Pages → confirm on `*.pages.dev` (step 7)
4. Add `blog.zanto.xyz` (step 8)
5. Restyle later. The post being live matters more than the typography.
```