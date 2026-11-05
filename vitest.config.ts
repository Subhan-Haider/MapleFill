import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'happy-dom',
  },
  resolve: {
    alias: {
      '@maplefill/shared': path.resolve(__dirname, './packages/shared/src'),
      '@maplefill/canadian-data': path.resolve(__dirname, './packages/canadian-data/src'),
      '@maplefill/generator': path.resolve(__dirname, './packages/generator/src'),
      '@maplefill/form-detection': path.resolve(__dirname, './packages/form-detection/src'),
      '@maplefill/form-filling': path.resolve(__dirname, './packages/form-filling/src'),
      '@maplefill/form-testing': path.resolve(__dirname, './packages/form-testing/src'),
      '@maplefill/api-builder': path.resolve(__dirname, './packages/api-builder/src'),
      '@maplefill/database-seeder': path.resolve(__dirname, './packages/database-seeder/src'),
      '@maplefill/privacy': path.resolve(__dirname, './packages/privacy/src'),
    },
  },
});

