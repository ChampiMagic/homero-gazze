import { getCollection } from "astro:content";
export async function catalogo() {
  const entradas = await getCollection("proyectos");
  return entradas
    .sort((a, b) => a.data.orden - b.data.orden)
    .map(({ id, data }) => ({ id, ...data, url: "/proyectos/" + id + "/" }));
}
export type Proyecto = Awaited<ReturnType<typeof catalogo>>[number];
