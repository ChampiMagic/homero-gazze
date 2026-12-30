import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://homero-gazze.vercel.app",
  trailingSlash: "always",
  integrations: [
    react(),
    mdx(),
    sitemap({ filter: (url) => !url.includes("/demos/") }),
  ],
});
