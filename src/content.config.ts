import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const episodios = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/episodios' }),
  schema: z.object({
    numero: z.string(),
    orden: z.number(),
    tema: z.enum(['asombro', 'libertad', 'aburrimiento']),
    parte: z.number().default(1),
    titulo: z.string(),
    tituloYoutube: z.string(),
    youtube: z.string(),
    fecha: z.coerce.date().optional(),
    duracion: z.string().optional(),
    descripcion: z.string(),
    idea: z.string(),
    sobremesa: z.array(z.object({ titulo: z.string(), texto: z.string() })),
    invitacion: z.string().default(''),
    palabras: z.array(z.string()).default([]),
    fuentes: z.array(z.string()).default([]),
  }),
});

const palabras = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/palabras' }),
  schema: z.object({
    palabra: z.string(),
    division: z.string().default(''),
    origen: z.string(),
    antes: z.string(),
    ahora: z.string(),
    episodio: z.string(),
  }),
});

const temas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/temas' }),
  schema: z.object({
    nombre: z.string(),
    pregunta: z.string(),
    descripcion: z.string(),
    orden: z.number(),
  }),
});

export const collections = { episodios, palabras, temas };
