import { defineCollection, z } from 'astro:content';

const stringArrayHelper = z.union([
  z.array(z.any()).transform((arr) => arr.map((x) => String(x || '').trim()).filter(Boolean)),
  z.string().transform((s) => s.split(',').map((x) => x.trim()).filter(Boolean)),
  z.null().transform(() => []),
  z.undefined().transform(() => []),
]).default([]);

const booleanHelper = (defaultVal = false) =>
  z.union([
    z.boolean(),
    z.string().transform((s) => ['true', 'yes', '1', 'on'].includes(s.toLowerCase().trim())),
    z.number().transform((n) => n > 0),
    z.null().transform(() => defaultVal),
    z.undefined().transform(() => defaultVal),
  ]).default(defaultVal);

const dateHelper = z.union([
  z.string(),
  z.date().transform((d) => d.toISOString().split('T')[0]),
  z.number().transform((n) => new Date(n).toISOString().split('T')[0]),
  z.null().transform(() => undefined),
  z.undefined(),
]).optional();

const linksHelper = z.union([
  z.array(
    z.union([
      z.object({
        url: z.string().default(''),
        label: z.string().default('Link'),
      }),
      z.string().transform((u) => ({ url: u, label: 'Website' })),
    ])
  ).transform((arr) => arr.filter((item) => Boolean(item.url))),
  z.null().transform(() => []),
  z.undefined().transform(() => []),
]).default([]);

const apps = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.union([z.string(), z.number().transform(String)]).default('Untitled'),
    description: z.string().default(''),
    categories: stringArrayHelper,
    category: z.string().optional(),
    icon: z.string().default('📱'),
    logo: z.string().optional(),
    logo_url: z.string().optional(),
    platforms: stringArrayHelper,
    pricing: z.string().default('Freemium'),
    paymentModel: z.string().optional(),
    storage: z.union([
      z.array(z.any()).transform((arr) => arr.map((x) => String(x || '').trim()).filter(Boolean)),
      z.string().transform((s) => (s.includes(',') ? s.split(',').map((x) => x.trim()).filter(Boolean) : [s.trim()])),
      z.null().transform(() => []),
      z.undefined().transform(() => []),
    ]).default([]),
    openSource: booleanHelper(false),
    offline: booleanHelper(false),
    sync: booleanHelper(true),
    collaboration: booleanHelper(false),
    ai: booleanHelper(false),
    plugins: booleanHelper(false),
    api: booleanHelper(false),
    complexity: z.string().optional(),
    customization: z.string().optional(),
    methods: stringArrayHelper,
    exportFormats: stringArrayHelper,
    features: stringArrayHelper,
    rating: z.union([z.number(), z.string().transform(Number)]).optional(),
    date: dateHelper,
    website: z.string().default(''),
    github: z.string().optional(),
    links: linksHelper,
    tags: stringArrayHelper,
    featured: booleanHelper(false),
    screenshots: stringArrayHelper,
    remoteScreenshots: stringArrayHelper,
    screenshotCaptions: stringArrayHelper,
  }).passthrough(),
});

export const collections = {
  apps,
};

export default {
  collections: {
    apps,
  },
};
