import { isWeb, tva } from '@gluestack-ui/utils/nativewind-utils';
const baseStyle = isWeb ? 'flex flex-col relative z-0' : '';

const cardStyle = tva({
  base: `bg-card shadow-sm ${baseStyle} overflow-hidden`,
  variants: {
    rounded: {
      sm: 'rounded p-3',
      md: 'rounded-md p-4',
      lg: 'rounded-lg p-5',
      xl: 'rounded-xl p-6',
    },
  },
});

export { cardStyle };
