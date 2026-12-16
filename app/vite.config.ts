import { defineConfig } from 'vite-plus';
// import stylex from '@stylexjs/unplugin/vite';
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
  build: {
    // Theme tokens are light-dark() values (Baseline 2024). With older CSS targets, Lightning CSS
    // lowers them into variables that ignore the runtime color-scheme switch (the theme toggle).
    // cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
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
    // Compiles StyleX in app and workspace packages. Must come before tanstackStart() so the CSS
    // asset it rewrites is final before Start records it in its manifest.
    // stylex({
    //   // dev serves /virtual:stylex.css plus a small HMR runtime, both linked from __root.tsx
    //   devMode: 'full',
    //   // fail the build on styles StyleX can't compile (e.g. the `animation` or `border: 1px solid`
    //   // shorthands) instead of silently dropping them
    //   propertyValidationMode: 'throw',
    //   lightningcssOptions: {
    //     // same browsers as build.cssTarget, encoded as major << 16 | minor << 8
    //     targets: {
    //       chrome: 123 << 16,
    //       edge: 123 << 16,
    //       firefox: 120 << 16,
    //       safari: (17 << 16) | (5 << 8),
    //       ios_saf: (17 << 16) | (5 << 8),
    //     },
    //   },
    // }),
    viteReact({ compiler: true }),
  ],
});
