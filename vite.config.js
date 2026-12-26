import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

function githubPagesFallback() {
  let outDir

  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const indexPath = resolve(outDir, 'index.html')
      const indexHtml = await readFile(indexPath, 'utf8')
      const headEnd = indexHtml.toLowerCase().lastIndexOf('</head>')

      if (headEnd === -1) {
        throw new Error('Could not generate GitHub Pages fallback: index.html has no </head>')
      }

      const redirectScript = `    <script>
      (() => {
        const requestedPath = window.location.pathname + window.location.search + window.location.hash;
        window.location.replace("/?__ghpages_redirect=" + encodeURIComponent(requestedPath));
      })();
    </script>
`
      const fallbackHtml =
        indexHtml.slice(0, headEnd) + redirectScript + indexHtml.slice(headEnd)

      await writeFile(resolve(outDir, '404.html'), fallbackHtml)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesFallback()],
})
