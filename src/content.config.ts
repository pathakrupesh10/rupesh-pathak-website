import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stories = defineCollection({
  // Files starting with _ (like _template.md) are ignored.
  loader: glob({ base: './src/content/stories', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // The big heading and short text used when the story leads the home page.
      headline: z.string(),
      description: z.string(),
      // One line under the title: place, time, people.
      facts: z.string(),
      // The day you publish it, like 2027-01-15.
      published: z.coerce.date(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Drafts show on your Mac but never on the live site.
      draft: z.boolean().default(false)
    }).refine((s) => !s.cover || s.coverAlt, { message: 'Add coverAlt: describe the cover photo in one sentence.' })
});

export const collections = { stories };
