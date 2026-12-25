import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    site: "https://vectralya.com",
    // quitamos temporalmente: server: { entry: "server" }
  },
  nitro: {
    preset: "static",
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ["/", "/privacidad", "/aviso-legal"],
      // TanStack Start 307s trailing-slash URLs; Nitro then writes empty `index`
      // files and GitHub Pages returns 404 for /privacidad/ and /aviso-legal/.
      ignore: [/^\/.+\/$/],
    },
  },
});
