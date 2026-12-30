import type { APIRoute } from "astro";
import { catalogo } from "../catalogo";
import { perfil } from "../perfil";
export const GET: APIRoute = async ({ site }) => {
  const proyectos = await catalogo();
  const lineas = [
    "# " + perfil.completo + " — Lo que guardo",
    "",
    "> Portfolio interactivo en español. Las demos usan datos ficticios. Cada ficha detalla el alcance del proyecto.",
    ...(perfil.ejemplo
      ? ["La biografía y el contacto de la portada son de ejemplo."]
      : [perfil.bio, perfil.mail]),
    "",
    "## Proyectos",
    "",
    "- [Índice HTML](" + new URL("/proyectos/", site) + ")",
    ...proyectos.map(
      (p) =>
        "- [" +
        p.nombre +
        "](" +
        new URL(p.url, site) +
        ") — " +
        (p.ejemplo ? "Ejemplo ficticio. " : "") +
        p.tipo +
        ". " +
        p.intro +
        " " +
        p.rol +
        ".",
    ),
  ];
  return new Response(lineas.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
