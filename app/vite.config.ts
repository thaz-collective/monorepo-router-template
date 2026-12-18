import { defineConfig } from 'vite-plus';
import tailwindcss from '@tailwindcss/vite';
import viteTanStackRouter from '@tanstack/router-plugin/vite';
import viteReact from '@vitejs/plugin-react';

import { devtools } from '@tanstack/devtools-vite';

export default defineConfig({
  base: '/template-ui',
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
  plugins: [
    devtools({
      // https://tanstack.com/devtools/latest/docs/vite-plugin#console-piping
      consolePiping: { enabled: false },
    }),
    viteTanStackRouter({
      target: 'react',
      autoCodeSplitting: true,
      generatedRouteTree: './src/route-tree.gen.ts',
      routesDirectory: './src/routes',
    }),
    viteReact({ compiler: true }),
    tailwindcss(),
  ],
});
