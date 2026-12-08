import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Portfolio projects',
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        category: z.string().min(1),
        type: fields.textarea(),
        discipline: z.enum(['architecture', 'digital', 'editorial', 'hospitality', 'education', 'innovation', 'studio']),
        year: z.string().regex(/^\d{4}$/),
        image: fields.image(),
        alt: z.string().min(1),
        url: fields.url(),
        order: z.number().int().min(0),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
