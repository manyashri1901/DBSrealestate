import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@shared": path.resolve(__dirname, "../shared"), // points to your shared folder
      "@admin": path.resolve(__dirname, "../admin/src"), // points to your admin frontend src
    },
  },
});
