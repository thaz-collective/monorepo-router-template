import type { ComponentPropsWithRef } from 'react';

import type { VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Button as ButtonPrimitive } from 'react-aria-components';

import { buttonVariants } from '#/components/button-variants.ts';

interface ButtonProps
  extends Omit<ComponentPropsWithRef<typeof ButtonPrimitive>, 'className'>, VariantProps<typeof buttonVariants> {
  className?: string;
}

/**
 * Button for actions, built on react-aria's `Button`.
 *
 * - Use `onPress` rather than `onClick`, so mouse, touch and keyboard behave the same.
 * - `variant` and `size` pick styles from `buttonVariants`; `className` is merged last.
 * - For navigation, use `LinkButton` or `RouterLinkButton` instead.
 */
export function Button({ className, variant = 'default', size = 'default', ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
