import { createLink } from '@tanstack/react-router';

import { LinkButton } from '#/components/link-button.tsx';

/**
 * `LinkButton` wired to TanStack Router, for navigating between routes.
 *
 * - Takes a type-checked `to`, `params` and `search` instead of `href`.
 * - Gets router features such as preloading and active state.
 *
 * https://tanstack.com/router/latest/docs/framework/react/guide/custom-link
 */
export const RouterLinkButton = createLink(LinkButton);
