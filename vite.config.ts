import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "next/link": path.resolve(__dirname, "./next-link-mock.tsx"),
      "@stillspace/shared": path.resolve(__dirname, "./shared.ts"),
    },
  },
});
