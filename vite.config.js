import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/Wishs/",
});
