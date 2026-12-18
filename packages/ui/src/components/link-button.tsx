import type { ComponentPropsWithRef } from 'react';

import type { VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Link as LinkPrimitive } from 'react-aria-components';

import { buttonVariants } from '#/components/button-variants.ts';

interface LinkButtonProps
  extends Omit<ComponentPropsWithRef<typeof LinkPrimitive>, 'className'>, VariantProps<typeof buttonVariants> {
  className?: string;
}

/**
 * Link styled as a button, built on react-aria's `Link` and rendered as an `<a>`.
 *
 * - Takes `href`, plus the same `variant` and `size` as `Button`.
 * - Use it for external URLs or plain anchors; for routes in the app, use `RouterLinkButton`.
 */
export function LinkButton({ className, variant = 'default', size = 'default', ...props }: LinkButtonProps) {
  return (
    <LinkPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
