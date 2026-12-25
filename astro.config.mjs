// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import netlify from "@astrojs/netlify";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-types.js",
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-swap-functions.js",
        "sweetalert2",
      ],
    },
  },
  output: "server",
  adapter: netlify(),
  fonts: [
    {
      name: "Josefin Sans",
      provider: fontProviders.google(),
      cssVariable: "--font-josefin-sans",
      weights: [300, 400, 600],
      styles: ["normal"],
    },
  ],
});
