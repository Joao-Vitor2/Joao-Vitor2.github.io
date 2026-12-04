import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Portfólio anterior ("Os bytes"), congelado como estava no ar em 04/12/2026.
// Fica em https://joao-vitor2.github.io/old-project/ e é gerado junto com o site novo.
const aqui = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: aqui,
  base: "/old-project/",
  plugins: [react()],
  build: {
    outDir: fileURLToPath(new URL("../dist/old-project", import.meta.url)),
    emptyOutDir: true,
  },
});
