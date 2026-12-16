import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // queries: {
      //   retry: false,
      //   staleTime: Temporal.Duration.from({ seconds: 10 }).total({ unit: 'milliseconds' }),
      //   gcTime: Temporal.Duration.from({ minutes: 5 }).total({ unit: 'milliseconds' }),
      // },
    },
    queryCache: new QueryCache(),
    mutationCache: new MutationCache(),
  });
}
