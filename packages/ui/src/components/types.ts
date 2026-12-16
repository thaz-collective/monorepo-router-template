import type { StyleXStyles } from '@stylexjs/stylex';

export type ComponentWithStyleXProps<T> = Omit<T, 'className' | 'style'> & {
  styleX?: StyleXStyles;
};
