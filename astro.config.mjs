import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://billsteady-landing.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },
});
