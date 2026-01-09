import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Button": "./src/components/Button",
        "./Header": "./src/components/Header",
      },
      shared: ["react", "react-dom"],
    }),
  ],

  // ✅ this is the important part for DEV
  server: {
    port: 5001,
    strictPort: true,
    cors: true,
    host: "localhost", // use `true` if you need access from other machines/docker
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },

  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },

  // preview can stay (used only for `vite preview`)
  preview: {
    port: 5001,
    strictPort: true,
    cors: true,
  },
});
