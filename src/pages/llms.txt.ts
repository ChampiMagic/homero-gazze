import type { APIRoute } from "astro";
import { catalogo } from "../catalogo";
import { perfil } from "../perfil";
export const GET: APIRoute = async ({ site }) => {
  const proyectos = await catalogo();
  const lineas = [
    "# " + perfil.completo + " — Lo que guardo",
    "",
    "> Portfolio interactivo en español. Las demos usan datos ficticios. Cada ficha detalla el alcance del proyecto.",
    "",
    perfil.titulo + " · " + perfil.ubicacion,
    perfil.bio,
    perfil.producto,
    perfil.experiencia,
    perfil.busqueda,
    "",
    "## Contacto",
    perfil.mail,
    ...perfil.redes.map((r) => "- [" + r.nombre + "](" + r.url + ")"),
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
