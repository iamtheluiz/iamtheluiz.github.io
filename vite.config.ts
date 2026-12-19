import { copyFileSync, existsSync, mkdirSync } from "node:fs"
import path from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

const cleanPages = [
  { route: "/po-ui", html: "po-ui.html" },
  { route: "/ecos-de-hermes", html: "ecos-de-hermes.html" },
]

// Serve as páginas de detalhes em /po-ui/ e /ecos-de-hermes/ no dev e no GitHub Pages.
function cleanPageRoutes(): Plugin {
  return {
    name: "clean-page-routes",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) return next()
        const page = cleanPages.find((item) =>
          new RegExp(`^${item.route}/?(?:\\?.*)?$`).test(req.url as string),
        )
        if (page) req.url = `/${page.html}`
        next()
      })
    },
    closeBundle() {
      for (const page of cleanPages) {
        const source = path.resolve(__dirname, "dist", page.html)
        const target = path.resolve(
          __dirname,
          "dist",
          page.route.slice(1),
          "index.html",
        )
        if (!existsSync(source)) continue
        mkdirSync(path.dirname(target), { recursive: true })
        copyFileSync(source, target)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), cleanPageRoutes()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        poUi: path.resolve(__dirname, "po-ui.html"),
        ecosDeHermes: path.resolve(__dirname, "ecos-de-hermes.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
