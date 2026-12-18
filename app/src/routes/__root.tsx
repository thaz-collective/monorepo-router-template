import type { ReactNode } from 'react';

import { a11yDevtoolsPlugin } from '@tanstack/devtools-a11y/react';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { formDevtoolsPlugin } from '@tanstack/react-form-devtools';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { createRootRouteWithContext, HeadContent } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import type { TanStackRouterContext } from '#src/config/tanstack-router';

import globalCss from '#src/styles/global.css?url';

export const Route = createRootRouteWithContext<TanStackRouterContext>()({
  // https://tanstack.com/router/latest/docs/guide/document-head-management#managing-the-document-head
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
        title: 'Thaz Template Stack',
      },
      {
        name: 'description',
        content: 'A minimal monorepo starter stack for 🏝️ TanStack Router',
      },
    ],
    links: [
      {
        rel: 'icon',
        // TODO: Add a custom Icon
        href: 'https://mugnavo.com/favicon.ico',
      },
      {
        rel: 'stylesheet',
        href: globalCss,
      },
    ],
    scripts: [],
    styles: [],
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
          formDevtoolsPlugin(),
          a11yDevtoolsPlugin(),
        ]}
      />
    </>
  );
}
