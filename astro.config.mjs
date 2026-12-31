import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://billsteady-landing.vercel.app",
  // Astro 7's default ("jsx") drops line breaks between text and an inline
  // tag, which glues words to links. `true` only removes safe whitespace.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
