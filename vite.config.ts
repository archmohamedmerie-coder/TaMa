import { defineConfig } from 'vite';

// each build gets its own id; the game knows it, and version.json beside the game tells the newest one (see src/update.ts)
const build = Date.now().toString(36);

// relative paths, so the built game works from any folder on any host
export default defineConfig(({ command }) => ({
  base: './',
  define: { __BUILD__: JSON.stringify(command === 'build' ? build : '') },
  plugins: [{
    name: 'version-file',
    apply: 'build',
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ v: build }) }); },
  }],
}));
