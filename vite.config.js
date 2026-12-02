import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

export default defineConfig({
  plugins: [{
    name: 'copy-classic-scripts-and-theme-images',
    generateBundle() {
      for (const fileName of ['js/home.js', 'js/project.js', 'img/whistebackground.png', 'img/darkbackground.png']) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve(import.meta.dirname, fileName)) });
      }
    },
  }],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        ['index', 'comfyui', 'project-01', 'project-02', 'project-03', 'project-04']
          .map((page) => [page, resolve(import.meta.dirname, `${page}.html`)]),
      ),
    },
  },
});
