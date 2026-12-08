import { defineConfig } from 'vite-plus';

const exclude = ['**/node_modules/**', '**/build/**', '**/dist/**', '**/.{git,cache,output,temp}/**'];

export default defineConfig({
  test: {
    coverage: {
      exclude: [...exclude, '**/{*-test,*-types,index}.{js,ts,jsx,tsx}', '**/*.json'],
    },
    environment: 'node',
    globals: true,
    include: ['src/**/*{.,-}test.ts'],
  },
});
