import { useSyncExternalStore } from "react";
import { perfil } from "./perfil";
import english from "./english.json";
const subscribe = (fn: () => void) => {
  window.addEventListener("portfolio-language", fn);
  return () => window.removeEventListener("portfolio-language", fn);
};
export function useEnglish() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.lang === "en",
    () => false,
  );
}
export function translation(id: string) {
  const text = english[id as keyof typeof english];
  if (!text) throw new Error("Missing project translation: " + id);
  return text;
}
export const profile = {
  ...perfil,
  bio: "I started programming by making games with Unity and C#. Today I build mobile and web products. I co-founded Bloomaut, where I work on the Android and iOS apps and the web frontend.",
  producto:
    "I like using AI to solve practical problems. In AI News App, I integrated voice commands to search for news. In Mask Detector, I used TensorFlow Lite to detect face masks directly on the phone.",
  experiencia:
    "I led the mobile team at nenes.io, worked with international clients and shipped apps to Google Play and the App Store.",
  busqueda:
    "I’m looking for remote mobile and full-stack development opportunities, both full-time and on contract.",
  areas: perfil.areas.map(([a, b]) => [
    a === "IA aplicada" ? "Applied AI" : a,
    b.replace("APIs REST", "REST APIs"),
  ]),
  trayectoria: perfil.trayectoria.map(([date, place], i) => [
    date,
    place,
    [
      "Co-founder and developer",
      "Mobile and full-stack developer",
      "Mobile development lead",
      "Mobile developer",
    ][i],
  ]),
  redes: perfil.redes.map((r, i) => ({
    ...r,
    detalle: ["Professional experience", "Code and projects", "Freelance work"][
      i
    ],
  })),
};
