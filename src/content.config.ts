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

      objeto: texto,
      intro: texto,
      historia: texto,
      rol: texto,
      stack: texto.optional(),
      visor: z
        .union([
          z.object({
            formato: z.literal("web"),
            fuente: texto,
            sitio: z.enum([
              "https://maular-landing.vercel.app/",
              "https://corrientes-viva.vercel.app/",
            ]),
          }),
          z.object({
            formato: z.enum(["escritorio", "movil", "material"]),
            fuente: texto,
            sitio: z.url().startsWith("https://").optional(),
            imagenes: z
              .array(
                z.object({
                  archivo: texto.regex(
                    /^\/capturas\/[a-z0-9-]+\/\d+\.(png|jpg)$/,
                  ),
                  texto: texto,
                }),
              )
              .min(1),
          }),
        ])
        .optional(),
    }),
  }),
};
