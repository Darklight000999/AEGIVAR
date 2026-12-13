import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from /AEGIVAR/ rather than the domain root.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'AEGIVAR';

export default defineConfig({
  plugins: [react()],
  base: `/${repository}/`,
});
