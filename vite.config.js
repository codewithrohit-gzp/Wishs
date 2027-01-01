import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative, so the same build works at a domain root (Netlify) and under /Wishs/ (GitHub Pages).
  base: "./",
});
