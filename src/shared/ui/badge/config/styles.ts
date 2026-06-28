import { tva } from '@gluestack-ui/utils/nativewind-utils';

const badgeStyle = tva({
  base: 'flex-row items-center rounded-full px-2 py-1 data-[disabled=true]:opacity-50',
  variants: {
    action: {
      default: 'border-background-foreground bg-background-foreground',
      error: 'border-error bg-error',
      warning: 'border-warning bg-warning',
      success: 'border-success bg-success',
      primary: 'border-primary bg-primary',
      secondary: 'border-secondary bg-secondary',
    },
    variant: {
      solid: '',
      outline: 'border',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
});

const badgeTextStyle = tva({
  base: 'font-body font-normal uppercase tracking-normal text-background-foreground',

  parentVariants: {
    action: {
      default: 'text-background',
      error: 'text-error-foreground',
      warning: 'text-warning-foreground',
      success: 'text-success-foreground',
      primary: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
    },
    size: {
      sm: 'text-2xs',
      md: 'text-xs',
      lg: 'text-sm',
    },
  },
  variants: {
    isTruncated: {
      true: 'web:truncate',
    },
    bold: {
      true: 'font-bold',
    },
    underline: {
      true: 'underline',
    },
    strikeThrough: {
      true: 'line-through',
    },
    sub: {
      true: 'text-xs',
    },
    italic: {
      true: 'italic',
    },
    highlight: {
      true: 'bg-yellow-500',
    },
  },
});

const badgeIconStyle = tva({
  base: 'fill-none',
  parentVariants: {
    action: {
      default: 'text-background',
      error: 'text-error-foreground',
      warning: 'text-warning-foreground',
      success: 'text-success-foreground',
      primary: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
    },
    size: {
      sm: 'h-3 w-3',
      md: 'h-3.5 w-3.5',
      lg: 'h-4 w-4',
    },
  },
});

export { badgeStyle, badgeTextStyle, badgeIconStyle };
