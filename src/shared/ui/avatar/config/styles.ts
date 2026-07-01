import { tva } from '@gluestack-ui/utils/nativewind-utils';

const avatarStyle = tva({
  base: 'relative items-center justify-center rounded-full bg-primary group-[.avatar-group]/avatar-group:-ml-2.5',
  variants: {
    size: {
      xs: 'h-6 w-6',
      sm: 'h-8 w-8',
      md: 'h-12 w-12',
      lg: 'h-16 w-16',
      xl: 'h-24 w-24',
      '2xl': 'h-32 w-32',
    },
  },
});

const avatarFallbackTextStyle = tva({
  base: 'text-transform:uppercase overflow-hidden font-semibold text-primary-foreground web:cursor-default',

  parentVariants: {
    size: {
      xs: 'text-2xs',
      sm: 'text-xs',
      md: 'text-base',
      lg: 'text-xl',
      xl: 'text-3xl',
      '2xl': 'text-5xl',
    },
  },
});

const avatarGroupStyle = tva({
  base: 'group/avatar-group avatar-group relative flex-row-reverse',
});

const avatarBadgeStyle = tva({
  base: 'border-background-0 absolute bottom-0 right-0 h-5 w-5 rounded-full border-2 bg-success',
  parentVariants: {
    size: {
      xs: 'h-2 w-2',
      sm: 'h-2 w-2',
      md: 'h-3 w-3',
      lg: 'h-4 w-4',
      xl: 'h-6 w-6',
      '2xl': 'h-8 w-8',
    },
  },
});

const avatarImageStyle = tva({
  base: 'absolute h-full w-full rounded-full',
});

export {
  avatarStyle,
  avatarBadgeStyle,
  avatarGroupStyle,
  avatarImageStyle,
  avatarFallbackTextStyle,
};
