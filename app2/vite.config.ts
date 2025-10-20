import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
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
    lib: {
      formats: ["es"],
      entry: "./src/main.tsx",
    },
    minify: false,
    target: "baseline-widely-available",
    manifest: true,
    rolldownOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react-router",
        "react/compiler-runtime",
      ],
    },
  },
});
