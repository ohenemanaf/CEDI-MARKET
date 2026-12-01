import { defineConfig } from 'vite';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/').pop();
const base = process.env.VITE_BASE_PATH || (
  process.env.GITHUB_ACTIONS === 'true' && repositoryName && !repositoryName.endsWith('.github.io')
    ? `/${repositoryName}/`
    : '/'
);

export default defineConfig({
  base,
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      input: ['index.html', 'baseline/index.html', 'improved/index.html']
    }
  }
});
