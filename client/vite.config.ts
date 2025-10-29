import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [ react(), tailwindcss()],
  server: {
    host: "0.0.0.0", // permite conexões externas
    port: 5173,
    allowedHosts: [
      "brunodalmorofernandes.site", // 👈 seu domínio
      "www.brunodalmorofernandes.site", // opcional
    ],
  },
});