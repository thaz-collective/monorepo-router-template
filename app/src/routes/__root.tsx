import type { ReactNode } from 'react';

import { a11yDevtoolsPlugin } from '@tanstack/devtools-a11y/react';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { createRootRouteWithContext, HeadContent } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import type { TanStackRouterContext } from '#src/config/tanstack-router';

export const Route = createRootRouteWithContext<TanStackRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        // scaffold:title
        title: 'Thaz Template Stack',
      },
      {
        name: 'description',
        // scaffold:description
        content: 'A minimal monorepo starter stack for 🏝️ TanStack Router',
      },
    ],
    links: [
      // Replace with your icons here, or remove if you have a favicon.ico in public/
      {
        rel: 'icon',
        href: 'https://mugnavo.com/favicon.ico',
      },
      // In dev, StyleX serves its CSS from the Vite plugin; builds append it to the app stylesheet
      // ...(import.meta.env.DEV ? [{ rel: 'stylesheet', href: '/virtual:stylex.css' }] : []),
    ],
    // scripts: import.meta.env.DEV ? [{ type: 'module', src: '/virtual:stylex.js' }] : [],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { readonly children: ReactNode }) {
  return (
    <>
      <HeadContent />

      {children}

      <TanStackDevtools
        plugins={[
          {
            name: 'TanStack Query',
            render: <ReactQueryDevtoolsPanel />,
          },
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
          a11yDevtoolsPlugin(),
        ]}
      />
    </>
  );
}
