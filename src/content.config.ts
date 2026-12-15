import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const layerEnum = z.enum(['database', 'backend', 'api', 'interface']);
const accessEnum = z.enum(['live', 'source', 'private']);

const mediaItemSchema = z.object({
  type: z.enum(['image', 'video', 'diagram']),
  src: z.string().min(1),
  alt: z.string().min(1),
  poster: z.string().min(1).nullable().optional(),
  captions: z.string().min(1).nullable().optional(),
  caption: z.string().min(1).nullable().optional(),
});

const optionSchema = z
  .union([z.string().min(1), z.record(z.string(), z.string())])
  .transform((val) => {
    if (typeof val === 'string') return val;
    const entries = Object.entries(val);
    return entries.map(([k, v]) => `${k}: ${v}`).join(', ');
  });

const decisionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  problem: z.string().min(1),
  options: z.array(optionSchema).min(1),
  choice: z.string().min(1),
  tradeoff: z.string().min(1),
  featureOnHome: z.boolean().optional(),
});

const metricSchema = z.union([
  z.string().min(1),
  z.object({
    label: z.string().min(1),
    value: z.union([z.string().min(1), z.number()]),
    method: z.string().min(1).optional(),
    note: z.string().min(1).optional(),
  }),
]);

const caseStudySchema = z.object({
  summary: z.string().min(1),
  problem: z.string().min(1),
  whyItMattered: z.string().min(1).nullable().optional(),
  solution: z.string().min(1).nullable().optional(),
  myRole: z.string().min(1),
  whatIBuilt: z.string().min(1),
  challenges: z.string().min(1).nullable().optional(),
  decisions: z.array(decisionSchema).min(1),
  outcome: z.string().min(1).nullable().optional(),
  evidence: z.string().min(1),
  metrics: z.array(metricSchema).nullable().optional(),
});

const projectSchema = z.object({
    name: z.string().min(1),
    access: accessEnum,
    featuredRank: z.number().int().min(1).max(3).nullable().optional(),
    order: z.number().int().min(1),
    card: z.object({
      headline: z.string().min(1),
      role: z.string().min(1),
      layers: z.array(layerEnum).min(1),
      technologies: z.array(z.string().min(1)).min(1),
      image: z.object({
        src: z.string().min(1),
        alt: z.string().min(1),
        redacted: z.boolean().default(false),
      }),
    }),
    links: z.object({
      live: z.string().url().nullable().optional(),
      repo: z.string().url().nullable().optional(),
      demoVideo: z.string().min(1).nullable().optional(),
    }),
    demoAccount: z
      .object({
        username: z.string().min(1),
        password: z.string().min(1),
      })
      .nullable()
      .optional(),
    media: z.array(mediaItemSchema).default([]),
    caseStudy: caseStudySchema.nullable().optional(),
    private: z
      .object({
        permissionConfirmed: z.boolean(),
        industry: z.string().min(1).nullable().optional(),
        scale: z.string().min(1).nullable().optional(),
      })
      .nullable()
      .optional(),
    seo: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      shareImage: z.string().min(1).nullable().optional(),
    }),
  });

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/projects', generateId: ({ entry }) => entry.replace(/\.ya?ml$/i, '') }),
  schema: projectSchema,
});
const projectsAr = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/ar/projects', generateId: ({ entry }) => entry.replace(/\.ya?ml$/i, '') }),
  schema: projectSchema,
});

const siteSchema = z.object({
    contact: z.object({
      whatsapp: z.string().regex(/^\d+$/).nullable().optional(),
      email: z.string().email(),
      github: z.string().url().nullable().optional(),
      linkedin: z.string().url().nullable().optional(),
    }),
    cvPath: z.string().min(1).nullable().optional(),
    photo: z
      .object({
        src: z.string().min(1),
        alt: z.string().min(1),
      })
      .nullable()
      .optional(),
    about: z
      .object({
        paragraphs: z.array(z.string().min(1)).min(1),
        availability: z.string().min(1).nullable().optional(),
      })
      .nullable()
      .optional(),
  });

const site = defineCollection({
  loader: file('src/data/site.json', { parser: (text) => ({ site: JSON.parse(text) }) }),
  schema: siteSchema,
});
const siteAr = defineCollection({
  loader: file('src/data/ar/site.json', { parser: (text) => ({ site: JSON.parse(text) }) }),
  schema: siteSchema,
});

const experienceSchema = z.object({
    organisation: z.string().min(1),
    url: z.string().url().nullable().optional(),
    role: z.string().min(1),
    employmentType: z.string().min(1).nullable().optional(),
    kind: z.enum(['work', 'teaching', 'volunteer', 'education']),
    start: z.string().regex(/^\d{4}-\d{2}$/).nullable().optional(),
    end: z.string().regex(/^\d{4}-\d{2}$/).nullable().optional(),
    summary: z.string().min(1),
    achievement: z.string().min(1).nullable().optional(),
  });

function experienceLoader(path: string, prefix = '') {
  return file(path, {
    parser: (text) => {
      const items = JSON.parse(text) as Array<Record<string, unknown>>;
      return items.map((item, idx) => ({
        id: `${prefix}${String(item.kind ?? 'item')}-${String(item.organisation ?? idx)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')}-${idx}`,
        ...item,
      }));
    },
  });
}

const experience = defineCollection({
  loader: experienceLoader('src/data/experience.json'),
  schema: experienceSchema,
});
const experienceAr = defineCollection({
  loader: experienceLoader('src/data/ar/experience.json', 'ar-'),
  schema: experienceSchema,
});

export const collections = { projects, projectsAr, site, siteAr, experience, experienceAr };
