import { copyFileSync, existsSync, mkdirSync } from "node:fs"
import path from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

// Serve a página de detalhes em /po-ui/ no dev e no GitHub Pages.
function poUiPage(): Plugin {
  return {
    name: "po-ui-page",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && /^\/po-ui\/?(?:\?.*)?$/.test(req.url)) {
          req.url = "/po-ui.html"
        }
        next()
      })
    },
    closeBundle() {
      const source = path.resolve(__dirname, "dist/po-ui.html")
      const target = path.resolve(__dirname, "dist/po-ui/index.html")
      if (!existsSync(source)) return
      mkdirSync(path.dirname(target), { recursive: true })
      copyFileSync(source, target)
    },
  }
}

export default defineConfig({
  plugins: [react(), poUiPage()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        poUi: path.resolve(__dirname, "po-ui.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
