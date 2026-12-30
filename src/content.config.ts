import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const texto = z.string().trim().min(1);
export const collections = {
  proyectos: defineCollection({
    loader: glob({ base: "./src/proyectos", pattern: "*.mdx" }),
    schema: z.object({
      orden: z.number().int().positive(),
      ejemplo: z.boolean(),
      nombre: texto,
      tipo: texto,
      categoria: texto.optional(),
      recorrido: z.boolean().optional(),
      objeto: texto,
      intro: texto,
      historia: texto,
      rol: texto,
      stack: texto.optional(),
      demo: z
        .string()
        .regex(/^\/demos\/[a-z0-9-]+\/$/)
        .optional(),
    }),
  }),
};
