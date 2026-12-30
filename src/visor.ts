import type { Proyecto } from "./catalogo";
export function accion(v: NonNullable<Proyecto["visor"]>, en = false) {
  if (en)
    return v.formato === "web"
      ? "Visit live site"
      : v.imagenes.length === 1
        ? "View image"
        : "View gallery";
  if (v.formato === "web") return "Ver sitio en vivo";
  return v.imagenes.length === 1 ? "Ver imagen" : "Ver galería";
}
const labels: Record<string, string> = {
  "Portfolio anterior de Homero Gazze": "Homero Gazze’s previous portfolio",
  "Pantalla de inicio": "Home screen",
  Grabación: "Recording",
  Reproducción: "Playback",
  Preparación: "Preparation",
  Perfil: "Profile",
  "Mi espacio": "My space",
  Actividad: "Activity",
  Comunidad: "Community",
  "Inicio de sesión": "Sign in",
  "Mapa 3D interactivo": "Interactive 3D map",
  "Sitio oficial de Marketing con Geral":
    "Official Marketing con Geral website",
  Inicio: "Home",
  Metodología: "Method",
  Testimonios: "Testimonials",
  "Sobre Geraldine": "About Geraldine",
  "Preguntas frecuentes": "FAQ",
  "Repositorio de Kantina · Android": "Kantina repository · Android",
  "Sitio del evento · Julio de 2025": "Event website · July 2025",
  "Portada del evento": "Event homepage",
  "Información y horarios": "Details and schedule",
  "Página pública de mentorías": "Public mentoring website",
  "Presentación oficial de Scrumit": "Official Scrumit presentation",
  "Web y aplicación del club": "Club website and app",
  "Calendario y noticias": "Schedule and news",
  "Aplicación móvil": "Mobile app",
};
export function label(s: string) {
  return labels[s] ?? s;
}
