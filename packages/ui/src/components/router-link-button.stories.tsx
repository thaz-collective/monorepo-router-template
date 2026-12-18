import { useMemo } from 'react';
import type { ReactNode } from 'react';

import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterContextProvider,
} from '@tanstack/react-router';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';

import { RouterLinkButton } from '#/components/router-link-button.tsx';

/**
 * RouterLinkButton needs a router, so give each story a small in-memory one. Its routes exist
 * only so links resolve and show their active state. It starts at `/`, and clicking a link
 * navigates in memory without leaving Storybook.
 */
function StoryRouter({ children }: { children: ReactNode }) {
  const router = useMemo(() => {
    const rootRoute = createRootRoute();
    const routes = ['/', '/about', '/settings'].map((path) => createRoute({ getParentRoute: () => rootRoute, path }));
    return createRouter({
      routeTree: rootRoute.addChildren(routes),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    });
  }, []);
  // Provides router context without rendering the routes, so the story renders as-is
  return <RouterContextProvider router={router}>{children}</RouterContextProvider>;
}

const withRouter: Decorator = (Story) => (
  <StoryRouter>
    <Story />
  </StoryRouter>
);

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/RouterLinkButton',
  component: RouterLinkButton,
  decorators: [withRouter],
  parameters: {
    // Center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // More on argTypes: https://storybook.js.org/docs/api/arg-types
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
    },
    to: { control: 'select', options: ['/', '/about', '/settings'] },
  },
} satisfies Meta<typeof RouterLinkButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    to: '/about',
    children: 'About',
  },
};

export const Secondary: Story = {
  args: {
    to: '/about',
    variant: 'secondary',
    children: 'About',
  },
};

export const Outline: Story = {
  args: {
    to: '/about',
    variant: 'outline',
    children: 'About',
  },
};

// The router starts at `/`, so this link is active and gets `data-status="active"`
export const Active: Story = {
  args: {
    to: '/',
    variant: 'ghost',
    activeProps: { className: 'bg-muted text-foreground' },
    children: 'Home',
  },
};

export const Disabled: Story = {
  args: {
    to: '/about',
    disabled: true,
    children: 'About',
  },
};
