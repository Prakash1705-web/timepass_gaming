
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // GitHub repository deployment path
  base: "/timepass_gaming/",

  // Local development server
  server: {
    proxy: {
      "/api": "http://localhost:8000",
    },
  },

  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "script",

      includeAssets: [
        "favicon.ico",
        "apple-touch-icon.png",
      ],

      manifest: {
        name: "TimePass Gaming",
        short_name: "TimePass",
        description: "BUSSID Gaming, Mods and Gameplay",

        theme_color: "#111111",
        background_color: "#111111",

        display: "standalone",
        orientation: "any",

        // Use the repository base path
        start_url: "/timepass_gaming/",
        scope: "/timepass_gaming/",

        icons: [
          {
            src: "/timepass_gaming/icons/Logo.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/timepass_gaming/icons/Logo.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/timepass_gaming/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
});
