import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'node20',
  platform: 'node',
  clean: true,
  sourcemap: true,
  noExternal: ['@blueroute/shared'],
  // dev-only in-memory database; never shipped
  external: ['mongodb-memory-server'],
});
