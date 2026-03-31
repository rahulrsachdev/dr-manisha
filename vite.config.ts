import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const copyLegacyScripts = () => {
  let outDir = 'dist';

  return {
    name: 'copy-legacy-scripts',
    configResolved(config: { build: { outDir: string } }) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      fs.copyFileSync(
        path.resolve(__dirname, 'webgl.js'),
        path.resolve(__dirname, outDir, 'webgl.js'),
      );
    },
  };
};

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const htmlEntries = Object.fromEntries(
    fs
      .readdirSync(__dirname)
      .filter((file) => file.endsWith('.html'))
      .map((file) => [file.replace(/\.html$/, ''), path.resolve(__dirname, file)]),
  );

  return {
    plugins: [react(), tailwindcss(), copyLegacyScripts()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    build: {
      rollupOptions: {
        input: htmlEntries,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
