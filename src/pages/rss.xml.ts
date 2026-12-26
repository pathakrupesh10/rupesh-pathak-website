import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getStories } from '../lib/stories';

export async function GET(context: APIContext) {
  const stories = await getStories();
  return rss({
    title: 'Rupesh Pathak: stories',
    description: 'Travel stories by Rupesh Pathak.',
    site: context.site!,
    items: stories.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.published,
      link: `/stories/${id}/`
    }))
  });
}
