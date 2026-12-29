// src/content.config.ts
import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    abstract_en: z.string().optional(),
    resumen: z.array(z.string()).optional(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    social_x: z.string().optional(),
    social_bsky: z.string().optional(),
    categoria: z.string().default('análisis'),
    linea: z.enum([
      'orden-internacional',
      'seguridad-defensa',
      'frontera-sur-mediterraneo',
      'poder-instituciones',
      'economia-soberania',
      'metodo-fabulas',
      'archivo-29n',
    ]).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    serie: z.string().optional(),
    serie_numero: z.number().int().positive().optional(),
    draft: z.boolean().default(false),
    no_social: z.boolean().default(false),
    auditoria_editorial: z.object({
      fecha: z.coerce.date().optional(),
      tesis: z.number().int().min(0).max(2),
      evidencia: z.number().int().min(0).max(2),
      contraste: z.number().int().min(0).max(2),
      causalidad: z.number().int().min(0).max(2),
      conclusiones: z.number().int().min(0).max(2),
    }).optional(),
  }),
});

const en = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    source: z.string(),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, en };
