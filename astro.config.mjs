import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

export default defineConfig({
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
  // This single-page site needs no second request for its stylesheet.
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      display: "optional",
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
            ],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Roboto Mono",
      cssVariable: "--font-roboto-mono",
      fallbacks: ["monospace"],
      display: "optional",
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/roboto-mono/files/roboto-mono-latin-wght-normal.woff2",
            ],
            weight: "100 700",
            style: "normal",
          },
        ],
      },
    },
  ],
});
