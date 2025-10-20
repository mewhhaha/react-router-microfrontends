import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const externalImports = [
  "react",
  "react/jsx-runtime",
  "react/compiler-runtime",
  "react-dom",
  "react-router",
  "react-dom/client",
];

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),

    tailwindcss(),
  ],
  build: {
    manifest: false,
    rolldownOptions: {
      external: externalImports,
    },
  },
  experimental: {
    enableNativePlugin: true,
  },
});
