import type { ComponentPropsWithRef } from 'react';

import type { VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Button as ButtonPrimitive, Link as LinkPrimitive } from 'react-aria-components';

import { buttonVariants } from '#src/components/button-variants';

interface ButtonProps
  extends Omit<ComponentPropsWithRef<typeof ButtonPrimitive>, 'className'>, VariantProps<typeof buttonVariants> {
  className?: string;
}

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

interface LinkButtonProps
  extends Omit<ComponentPropsWithRef<typeof LinkPrimitive>, 'className'>, VariantProps<typeof buttonVariants> {
  className?: string;
}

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
