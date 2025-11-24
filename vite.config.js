import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base: '/sticker-shop/', // ← si deployás en GitHub Pages
});
