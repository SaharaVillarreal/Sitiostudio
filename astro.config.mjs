// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://saharavillarreal.github.io',
  base: '/Proyect-Sitio-studio',
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: {
    enabled: false
  },
});