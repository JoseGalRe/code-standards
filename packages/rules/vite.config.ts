import { defineConfig } from 'vite-plus';

const exclude = ['**/node_modules/**', '**/build/**', '**/dist/**', '**/.{git,cache,output,temp}/**'];

export default defineConfig({
  test: {
    coverage: {
      exclude: [...exclude, '**/{*-test,*-types,index}.{js,ts,jsx,tsx}', '**/*.json'],
      thresholds: {
        'src/no-*/no-*.ts': {
          branches: 100,
          functions: 100,
          lines: 100,
          perFile: true,
          statements: 100,
        },
      },
    },
    environment: 'node',
    globals: true,
    include: ['src/**/*{.,-}test.ts'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
