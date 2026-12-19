import { vitePluginErrorOverlay } from "@hiogawa/vite-plugin-error-overlay";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, PluginOption } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const plugins: PluginOption[] = [
    react(),
    tailwindcss(),
    vitePluginErrorOverlay(),
  ];

  if (command === "build") {
    plugins.push(viteSingleFile());
  }

  return {
    plugins,
    esbuild: {
      keepNames: true,
    },
    server: {
      hmr: {
        overlay: true,
      },
    },
    resolve: {
      alias: [
        {
          find: /^next-themes$/,
          replacement: path.resolve(
            __dirname,
            "src/components/next/next-themes"
          ),
        },
        {
          find: /^next\/(.*)$/,
          replacement: path.resolve(__dirname, "src/components/next/$1"),
        },
        {
          find: "@",
          replacement: path.resolve(__dirname, "./src"),
        },
      ],
    },
  };
});
