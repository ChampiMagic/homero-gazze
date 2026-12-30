import type { Proyecto } from "./catalogo";
export function accion(v: NonNullable<Proyecto["visor"]>) {
  if (v.formato === "web") return "Ver sitio en vivo";
  return v.imagenes.length === 1 ? "Ver imagen" : "Ver galería";
}
