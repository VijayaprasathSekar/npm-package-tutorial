import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Local dev: resolve to sibling packages (run `npm run build` in each package first)
      'tutorial-awesome-utils': path.resolve(__dirname, '../01-public-package'),
      '@VijayaprasathSekar/tutorial-private-utils': path.resolve(__dirname, '../02-private-package'),
    },
  },
});
