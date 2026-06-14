import { tva } from '@gluestack-ui/utils/nativewind-utils';

const textStyle = tva({
  variants: {
    action: {
      default: 'text-background-foreground',
      primary: 'text-primary',
      secondary: 'text-secondary',
      success: 'text-success',
      warning: 'text-warning',
      error: 'text-error',
    },
    size: {
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-sm',
      xl: 'text-xl',
      xs: 'text-xs',
    },
  },
});

export { textStyle };
