import { tva } from '@gluestack-ui/utils/nativewind-utils';

const alertStyle = tva({
  base: 'flex-row items-center gap-2 rounded-lg border px-4 py-3',

  variants: {
    action: {
      error: 'border-error bg-red-400',
      warning: 'border-warning bg-orange-400',
      success: 'border-success bg-emerald-400',
      primary: 'border-primary bg-blue-400',
      secondary: 'border-secondary bg-gray-400',
    },

    variant: {
      solid: '',
      outline: 'border-background bg-background',
    },
  },
});

const alertTextStyle = tva({
  base: 'font-body font-normal',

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
    size: {
      '2xs': 'text-2xs',
      xs: 'text-xs',
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
      '6xl': 'text-6xl',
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
  parentVariants: {
    action: {
      error: 'text-error-foreground',
      warning: 'text-warning-foreground',
      success: 'text-success-foreground',
      primary: 'text-primary-foreground',
      secondary: 'text-muted-foreground',
    },
  },
});

const alertIconStyle = tva({
  base: 'fill-none',
  variants: {
    size: {
      '2xs': 'h-3 w-3',
      xs: 'h-3.5 w-3.5',
      sm: 'h-4 w-4',
      md: 'h-[18px] w-[18px]',
      lg: 'h-5 w-5',
      xl: 'h-6 w-6',
    },
  },
  parentVariants: {
    action: {
      error: 'text-error-800',
      warning: 'text-warning-800',
      success: 'text-success-800',
      primary: 'text-primary-800',
      secondary: 'text-background-800',
    },
  },
});

export { alertStyle, alertTextStyle, alertIconStyle };
