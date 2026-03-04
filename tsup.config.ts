import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'adapters/react': 'src/adapters/react.ts',
    'adapters/vue': 'src/adapters/vue.ts',
    'adapters/vanilla': 'src/adapters/vanilla.ts',
    server: 'src/server.ts',
  },
  format: ['esm'],
  dts: true,
  splitting: true,
  clean: true,
  external: ['react', 'vue'],
});
