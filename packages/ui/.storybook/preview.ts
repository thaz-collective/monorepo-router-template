import type { Decorator, Preview } from '@storybook/react-vite';
import { withThemeByClassName } from '@storybook/addon-themes';

import '@app-template/ui/styles/globals.css';
// Brand files come after globals.css so their variables win over `:root` and `.dark` (same specificity)
import '@app-template/ui/styles/brand-theme-1.css';
import '@app-template/ui/styles/brand-theme-2.css';

// Sets `data-brand` on <html>, which the brand-theme-*.css files key off; 'default' removes it
const withBrand: Decorator = (renderStory, { globals }) => {
  const brand = String(globals['brand'] ?? 'default');
  if (brand === 'default') {
    delete document.documentElement.dataset['brand'];
  } else {
    document.documentElement.dataset['brand'] = brand;
  }
  return renderStory();
};

const preview: Preview = {
  // Generate a docs page for every component from its props
  tags: ['autodocs'],
  initialGlobals: {
    brand: 'default',
  },
  globalTypes: {
    brand: {
      description: 'Brand theme',
      toolbar: {
        title: 'Brand',
        icon: 'paintbrush',
        items: [
          { value: 'default', title: 'Default' },
          { value: 'brand-1', title: 'Brand 1' },
          { value: 'brand-2', title: 'Brand 2' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(?:background|color)$/i,
        date: /Date$/i,
      },
    },
    // 'todo' shows accessibility violations in the panel without failing; use 'error' to enforce
    a11y: { test: 'todo' },
  },
  decorators: [
    withBrand,
    // Toolbar toggle for light/dark. `.dark` drives shadcn's variables and `dark:` variant;
    // `.light` pins `color-scheme` so the brand files' light-dark() ignores the OS preference
    withThemeByClassName({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
};

export default preview;
