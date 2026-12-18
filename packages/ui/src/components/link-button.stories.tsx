import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExternalLink } from 'lucide-react';

import { LinkButton } from '#/components/link-button.tsx';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/LinkButton',
  component: LinkButton,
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
    href: { control: 'text' },
    isDisabled: { control: 'boolean' },
  },
  // Open in a new tab so clicking a story doesn't navigate the Storybook iframe away
  args: { href: 'https://example.com', target: '_blank', rel: 'noreferrer' },
} satisfies Meta<typeof LinkButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    variant: 'default',
    children: 'Link',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Link',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Link',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Link',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Link',
  },
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link',
  },
};

export const External: Story = {
  args: {
    variant: 'outline',
    children: (
      <>
        {'Docs'}
        <ExternalLink data-icon="inline-end" />
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    children: 'Link',
  },
};
