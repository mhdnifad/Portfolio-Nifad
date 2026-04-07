import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/Portfolio-Nifad/",
  build: {
    commonjsOptions: {
      exclude: ['three']
    }
  }
});
