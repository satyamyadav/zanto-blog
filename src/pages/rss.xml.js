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
      pubDate: p.data.date, link: `/posts/${p.id}/`,
    })),
  });
}
