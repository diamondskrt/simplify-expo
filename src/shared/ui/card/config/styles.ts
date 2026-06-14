import { isWeb, tva } from '@gluestack-ui/utils/nativewind-utils';
const baseStyle = isWeb ? 'flex flex-col relative z-0' : '';

const cardStyle = tva({
  base: `bg-card shadow-sm ${baseStyle}`,
  variants: {
    size: {
      sm: 'rounded p-3',
      md: 'rounded-md p-4',
      lg: 'rounded-xl p-6',
    },
  },
});

export { cardStyle };
