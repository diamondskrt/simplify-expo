import { tva } from '@gluestack-ui/utils/nativewind-utils';

const iconStyle = tva({
  base: 'pointer-events-none shrink-0 fill-none text-background-foreground',
  variants: {
    size: {
      xs: 'h-3.5 w-3.5',
      sm: 'h-4 w-4',
      md: 'h-[18px] w-[18px]',
      lg: 'h-5 w-5',
      xl: 'h-6 w-6',
      '2xl': 'h-8 w-8',
    },
  },
});

export { iconStyle };
