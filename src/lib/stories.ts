import { getCollection } from 'astro:content';

/** Newest first. Drafts are included only while working locally. */
export async function getStories() {
  const stories = await getCollection('stories', ({ data }) => import.meta.env.DEV || !data.draft);
  for (const { id, data, body } of stories) {
    if (!data.draft && body?.includes('class="ask"')) {
      throw new Error(`"${id}" still has a "Rupesh, add this" note. Fill it in, or keep draft: true.`);
    }
  }
  return stories.sort((a, b) => +b.data.published - +a.data.published);
}
