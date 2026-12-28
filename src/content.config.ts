import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { writingLoader } from './lib/writing-loader';
import { parseCategory, parseDate } from './lib/writing-fields';

// An empty setting ("link:") counts as left out.
const text = z.preprocess((v) => (v === null || v === '' ? undefined : v), z.coerce.string().trim().optional());

const writing = defineCollection({
  loader: writingLoader(),
  schema: z.object({
    title: z.coerce.string(),
    category: text.transform((v, ctx) => {
      const category = parseCategory(v);
      if (category) return category;
      ctx.addIssue({ code: 'custom', message: `"${v}" isn't a category. Use policy, explainer, tutorial or thought.` });
      return z.NEVER;
    }),
    date: text.transform((v, ctx) => {
      const date = parseDate(v);
      if (date) return date;
      ctx.addIssue({ code: 'custom', message: `Can't read the date "${v}". Use something like 2026-01-15, Jan 2026 or 2026.` });
      return z.NEVER;
    }),
    summary: text,
    link: text.transform((v) => (v && !/^(https?:\/\/|\/)/i.test(v) ? `https://${v}` : v)),
    publication: text,
    publication_short: text,
    home: z.preprocess((v) => (v === null || v === '' ? undefined : v), z.coerce.number({ error: 'Use a number, like 1 for the top spot on the Home page.' }).optional()),
    home_label: text,
  }),
});

export const collections = { writing };
