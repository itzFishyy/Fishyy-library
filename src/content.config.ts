import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Tags may be written as a YAML list or as one comma-separated line
// (HackMD uses the second form), so both are accepted.
const tagList = z
  .preprocess(
    (value) => (typeof value === 'string' ? value.split(',') : (value ?? [])),
    z.array(z.coerce.string()),
  )
  .transform((tags) => [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))]);

// A write-up's thumbnail is either a web address, or the name of a picture
// saved in the same folder as the write-up ("cookie-jar.png"). A bare file
// name gets "./" put in front, which is how a file next to the write-up is
// looked up.
const isWebAddress = (value: string) => /^https?:\/\//i.test(value);
const besideTheWriteup = (value: unknown) =>
  typeof value === 'string' && !isWebAddress(value) && !/^\.{0,2}\//.test(value) ? `./${value}` : value;

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: ({ image }) => z.object({
    /** Challenge name. */
    title: z.string(),
    // Where a write-up belongs (Competitions, Learning & Practice, which event
    // or platform) is not written here: it comes from the folder the file is
    // saved in. See foldersOf() in src/lib/writeups.ts.
    /** web, pwn, crypto, reverse, forensics, misc, ... */
    category: z
      .string()
      .default('misc')
      .transform((category) => category.trim().toLowerCase()),
    tags: tagList,
    /** When the write-up was written, e.g. 2026-11-08. */
    date: z.coerce.date(),
    /** Free text, e.g. "Easy" or "500 pts". */
    difficulty: z.coerce.string().optional(),
    /** One-line summary shown in lists. */
    description: z.string().optional(),
    /** Drafts show up while previewing on your computer but are left out of the published site. */
    draft: z.boolean().default(false),
    /**
     * Optional picture shown beside the write-up on the homepage and under
     * "Latest" on the Write-ups page: a file in the write-up's own folder, or
     * a web address. Leave the line out for no picture.
     */
    thumbnail: z.preprocess(besideTheWriteup, z.union([z.string().refine(isWebAddress), image()])).optional(),
    /** Optional: which part of the thumbnail stays when its edges are cut, e.g. "left", "top" or "30% center". The middle if left out. */
    thumbnailPosition: z.coerce.string().optional(),
  }),
});

export const collections = { writeups };
