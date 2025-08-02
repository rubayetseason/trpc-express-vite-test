import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindPlugin from "@tailwindcss/vite";


export default defineConfig({
 plugins: [react(), tailwindPlugin()],
  server: {
    proxy: {
      "/trpc": "http://localhost:4000",
    },
  },
  resolve: {
    alias: {
      "@types": path.resolve(__dirname, "../../packages/types"),
    },
  },
});
