import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';

import { routeTree } from '#src/route-tree.gen';

import { createQueryClient } from './tanstack-query';

export interface TanStackRouterContext {
  queryClient: QueryClient;
}

export function getRouter() {
  const queryClient = createQueryClient();

  return createRouter({
    routeTree,
    context: { queryClient },
    basepath: '/template-ui',
    search: { strict: true },
    routeMasks: [],
    // https://tanstack.com/router/latest/docs/guide/render-optimizations
    // https://tanstack.com/router/latest/docs/api/router/RouterOptionsType#defaultstructuralsharing-property
    defaultStructuralSharing: true,
    defaultPreload: 'intent',
    // react-query will handle data fetching & caching
    // https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#passing-all-loader-events-to-an-external-cache
    defaultPreloadStaleTime: 0,
    // https://tanstack.com/router/latest/docs/api/router/RouteOptionsType#pendingms-property
    // https://tanstack.com/router/latest/docs/api/router/RouterOptionsType#defaultpendingms-property
    defaultPendingMs: 700,
    // https://tanstack.com/router/latest/docs/api/router/RouterOptionsType#defaultpendingminms-property
    // https://tanstack.com/router/latest/docs/api/router/RouteOptionsType#pendingminms-property
    defaultPendingMinMs: 500,
    scrollRestoration: true,
    // defaultErrorComponent: DefaultCatchBoundary,
    // defaultNotFoundComponent: DefaultNotFound,
    Wrap: ({ children }) => {
      return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
    },
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
