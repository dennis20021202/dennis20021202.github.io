import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Works: one markdown file per project in src/content/works.
 * Add a file and it shows up on /works (the git log page) and on /hire.
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    /** Branch name shown on the git graph */
    branch: z.string(),
    summary: z.string(),
    /** 'merged' draws the branch back into main; 'open' leaves it running */
    status: z.enum(['merged', 'open']),
    statusLabel: z.string(),
    color: z.string(),
    stack: z.array(z.string()),
    link: z.object({ label: z.string(), href: z.string() }).optional(),
    commits: z.array(z.object({ hash: z.string(), message: z.string(), tag: z.string().optional() })),
    order: z.number(),
    /** Which illustration to draw; falls back to a plain colour block */
    art: z.enum(['marketplace', 'hub', 'none']).default('none'),
  }),
});

/**
 * Templates: one markdown file per template in src/content/templates.
 * The slug (file name) must match a demo in src/components/demos/index.ts.
 */
const templates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/templates' }),
  schema: z.object({
    name: z.string(),
    icon: z.string(),
    color: z.string(),
    desc: z.string(),
    /** Starting price in NT$ */
    price: z.number(),
    weeks: z.number(),
    includes: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { works, templates };
