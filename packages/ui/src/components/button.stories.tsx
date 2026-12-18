import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { fn } from 'storybook/test';

import { Button } from '#/components/button.tsx';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/Button',
  component: Button,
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
    isDisabled: {
      control: 'boolean',
    },
  },
  args: {
    onPress: fn<() => void>(),
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    variant: 'default',
    children: 'Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Button',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Button',
  },
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Button',
  },
};

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    children: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Button',
  },
};

export const Medium: Story = {
  args: {
    size: 'default',
    children: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Button',
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Plus data-icon="inline-start" />
        {'Add'}
      </>
    ),
  },
};

export const ExtraSmallIcon: Story = {
  args: {
    size: 'icon-xs',
    'aria-label': 'Add',
    children: <Plus />,
  },
};

export const SmallIcon: Story = {
  args: {
    size: 'icon-sm',
    'aria-label': 'Add',
    children: <Plus />,
  },
};

export const MediumIcon: Story = {
  args: {
    size: 'icon',
    'aria-label': 'Add',
    children: <Plus />,
  },
};

export const LargeIcon: Story = {
  args: {
    size: 'icon-lg',
    'aria-label': 'Add',
    children: <Plus />,
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    children: 'Button',
  },
};
