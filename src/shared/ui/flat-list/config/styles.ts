import { tva } from '@gluestack-ui/utils/nativewind-utils';

const flatListStyle = tva({
  variants: {
    space: {
      '2xl': 'ml-6 mt-6',
      '3xl': 'ml-7 mt-7',
      '4xl': 'ml-8 mt-8',
      lg: 'ml-4 mt-4',
      md: 'ml-3 mt-3',
      sm: 'ml-2 mt-2',
      xl: 'ml-5 mt-5',
      xs: 'ml-1 mt-1',
    },
    horizontal: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      space: ['2xl', '3xl', '4xl', 'lg', 'md', 'sm', 'xl', 'xs'],
      class: 'mt-0',
      horizontal: true,
    },
    {
      space: ['2xl', '3xl', '4xl', 'lg', 'md', 'sm', 'xl', 'xs'],
      class: 'ml-0',
      horizontal: false,
    },
  ],
});

export { flatListStyle };
