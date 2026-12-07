import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
//   plugins: [react(), ],
  server: { proxy: { "/api": "http://localhost:8000" } },

  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",injectRegister: "script",

      includeAssets: [
        "favicon.ico",
        "apple-touch-icon.png",
      ],

      manifest: {
        name: "TPG",
        short_name: "PRO GAMER",
        description: "Gaming Creator Management Portal",

        theme_color: "#111214",
        background_color: "#111214",

        display: "standalone",
        orientation: "any",
        start_url: "/",

        
         icons: [
          {
            src: "/icons/Logo.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/Logo.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },

          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
});


