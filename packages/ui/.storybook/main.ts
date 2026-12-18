import tailwindcss from '@tailwindcss/vite';

import { defineMain } from '@storybook/react-vite/node';

// https://storybook.js.org/docs/configure
export default defineMain({
  framework: '@storybook/react-vite',
  core: {
    // The root vite.config.ts only holds Vite+ lint/fmt settings, so do not load it
    builder: { name: '@storybook/builder-vite', options: { viteConfigPath: null } },
  },
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-onboarding', '@storybook/addon-themes'],
  // ui has no vite.config.ts of its own (the app builds it), so add Tailwind here for styles/globals.css
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), tailwindcss()],
  }),
});
