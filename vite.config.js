import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * GitHub Pages has no server-side routing: a deep link such as
 * /MrygBengali/news/some-slug would return GitHub's 404 page.
 * Copying index.html to 404.html makes GitHub serve the app for every
 * unknown path; React Router then renders the right page (or our own 404).
 */
function spaFallback() {
  let outDir;
  return {
    name: 'mryg-spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html');
      if (existsSync(index)) copyFileSync(index, resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // Dev server runs at "/"; the build (and `vite preview` of it) at the GitHub Pages sub-path.
    base: command === 'build' || isPreview ? env.VITE_BASE_PATH || '/MrygBengali/' : '/',
    plugins: [react(), spaFallback()],
    server: { port: 5173, open: true },
    build: {
      sourcemap: false,
      chunkSizeWarningLimit: 700,
      rolldownOptions: {
        output: {
          // Libraries every page needs go in their own file: it changes only when
          // a dependency is upgraded, so returning readers keep it cached across
          // site updates. (hls.js, Swiper, DOMPurify and MSW stay lazy-loaded.)
          codeSplitting: {
            groups: [{
              name: 'vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run|@tanstack|axios|react-helmet-async|react-fast-compare|invariant|shallowequal|bootstrap|@popperjs)[\\/]/,
            }],
          },
        },
      },
    },
  };
});
