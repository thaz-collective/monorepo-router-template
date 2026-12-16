import type { ComponentProps } from 'react';

import * as stylex from '@stylexjs/stylex';
import { Button as ButtonPrimitive } from 'react-aria-components';

import { ComponentWithStyleXProps } from '#/components/types.ts';
import { radius, theme } from '#/tokens/shadcn/tokens.stylex.ts';
import { fontSizeLineHeights, fontSizes, fontWeights, spacing } from '#/tokens/tailwind/tokens.stylex.ts';

const mix = (color: string, percent: number) => `color-mix(in oklab, ${color} ${percent}%, transparent)`;

const styles = stylex.create({
  base: {
    '--icon-size': spacing[4],
    display: 'inline-flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    fontSize: fontSizes.sm,
    lineHeight: fontSizeLineHeights.sm,
    fontWeight: fontWeights.medium,
    textDecoration: 'none',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'transparent',
      ':is([data-focus-visible])': theme.ring,
      ':is([aria-invalid=true])': `light-dark(${theme.destructive}, ${mix(theme.destructive, 50)})`,
    },
    borderRadius: radius['2xl'],
    backgroundClip: 'padding-box',
    outline: 'none',
    boxShadow: {
      default: null,
      ':is([data-focus-visible])': `0 0 0 3px ${mix(theme.ring, 30)}`,
      ':is([aria-invalid=true])': `0 0 0 3px light-dark(${mix(theme.destructive, 20)}, ${mix(theme.destructive, 40)})`,
    },
    transitionProperty: 'color, background-color, border-color, box-shadow, opacity, translate',
    transitionDuration: '150ms',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    translate: {
      default: null,
      ':is([data-pressed]:not([aria-haspopup]))': '0 1px',
    },
    cursor: {
      default: 'pointer',
      ':is([data-pending])': 'progress',
    },
    pointerEvents: {
      default: null,
      ':is([data-disabled])': 'none',
    },
    opacity: {
      default: null,
      ':is([data-disabled])': 0.5,
    },
  },
});

const variants = stylex.create({
  default: {
    color: theme.primaryForeground,
    backgroundColor: {
      default: theme.primary,
      ':is([data-hovered])': mix(theme.primary, 80),
    },
  },
  outline: {
    color: {
      default: null,
      ':is([data-hovered], [aria-expanded=true])': theme.foreground,
    },
    borderColor: {
      default: theme.border,
      ':is([data-focus-visible])': theme.ring,
      ':is([aria-invalid=true])': `light-dark(${theme.destructive}, ${mix(theme.destructive, 50)})`,
    },
    backgroundColor: {
      default: `light-dark(${theme.background}, transparent)`,
      ':is([data-hovered], [aria-expanded=true])': `light-dark(${theme.muted}, ${mix(theme.input, 30)})`,
    },
  },
  secondary: {
    color: theme.secondaryForeground,
    backgroundColor: {
      default: theme.secondary,
      ':is([data-hovered])': `color-mix(in oklch, ${theme.secondary}, ${theme.foreground} 5%)`,
    },
  },
  ghost: {
    color: {
      default: null,
      ':is([data-hovered], [aria-expanded=true])': theme.foreground,
    },
    backgroundColor: {
      default: null,
      ':is([data-hovered], [aria-expanded=true])': `light-dark(${theme.muted}, ${mix(theme.muted, 50)})`,
    },
  },
  destructive: {
    color: theme.destructive,
    backgroundColor: {
      default: `light-dark(${mix(theme.destructive, 10)}, ${mix(theme.destructive, 20)})`,
      ':is([data-hovered])': `light-dark(${mix(theme.destructive, 20)}, ${mix(theme.destructive, 30)})`,
    },
    borderColor: {
      default: 'transparent',
      ':is([data-focus-visible])': mix(theme.destructive, 40),
    },
    boxShadow: {
      default: null,
      ':is([data-focus-visible])': `0 0 0 3px light-dark(${mix(theme.destructive, 20)}, ${mix(theme.destructive, 40)})`,
    },
  },
  link: {
    color: theme.primary,
    textUnderlineOffset: 4,
    textDecoration: {
      default: 'none',
      ':is([data-hovered])': 'underline',
    },
  },
});

const sizes = stylex.create({
  default: {
    height: spacing[8],
    gap: spacing[1.5],
    paddingInline: spacing[3],
    paddingInlineStart: {
      default: null,
      ':has(> [data-icon=inline-start])': spacing[2.5],
    },
    paddingInlineEnd: {
      default: null,
      ':has(> [data-icon=inline-end])': spacing[2.5],
    },
  },
  xs: {
    '--icon-size': spacing[3],
    height: spacing[6],
    gap: spacing[1],
    paddingInline: spacing[2.5],
    paddingInlineStart: {
      default: null,
      ':has(> [data-icon=inline-start])': spacing[2],
    },
    paddingInlineEnd: {
      default: null,
      ':has(> [data-icon=inline-end])': spacing[2],
    },
    fontSize: fontSizes.xs,
    lineHeight: fontSizeLineHeights.xs,
  },
  sm: {
    height: spacing[7],
    gap: spacing[1],
    paddingInline: spacing[3],
    paddingInlineStart: {
      default: null,
      ':has(> [data-icon=inline-start])': spacing[2],
    },
    paddingInlineEnd: {
      default: null,
      ':has(> [data-icon=inline-end])': spacing[2],
    },
  },
  lg: {
    height: spacing[9],
    gap: spacing[1.5],
    paddingInline: spacing[4],
    paddingInlineStart: {
      default: null,
      ':has(> [data-icon=inline-start])': spacing[3],
    },
    paddingInlineEnd: {
      default: null,
      ':has(> [data-icon=inline-end])': spacing[3],
    },
  },
  icon: {
    width: spacing[8],
    height: spacing[8],
  },
  'icon-xs': {
    '--icon-size': spacing[3],
    width: spacing[6],
    height: spacing[6],
  },
  'icon-sm': {
    width: spacing[7],
    height: spacing[7],
  },
  'icon-lg': {
    width: spacing[9],
    height: spacing[9],
  },
});

interface ButtonStyleProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

type ButtonProps = ComponentWithStyleXProps<ComponentProps<typeof ButtonPrimitive>> & ButtonStyleProps;

export function Button(props: ButtonProps) {
  const { variant = 'default', size = 'default', styleX } = props;

  return (
    <ButtonPrimitive
      {...props}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      {...stylex.props(styles.base, variants[variant], sizes[size], styleX)}
    />
  );
}
