import { tva } from '@gluestack-ui/utils/nativewind-utils';

const drawerStyle = tva({
  base: 'hidden',
});

const drawerBackdropStyle = tva({
  base: 'absolute inset-0 bg-background',
});

const drawerContentStyle = tva({
  base: 'px-4',
  parentVariants: {
    size: {
      sm: 'w-1/4',
      md: 'w-1/2',
      lg: 'w-3/4',
      full: 'w-full',
    },
    anchor: {
      left: 'h-full',
      right: 'h-full',
      top: 'w-full',
      bottom: 'w-full',
    },
  },
  parentCompoundVariants: [
    {
      anchor: 'top',
      size: 'sm',
      class: 'h-1/4',
    },
    {
      anchor: 'top',
      size: 'md',
      class: 'h-1/2',
    },
    {
      anchor: 'top',
      size: 'lg',
      class: 'h-3/4',
    },
    {
      anchor: 'top',
      size: 'full',
      class: 'h-full',
    },
    {
      anchor: 'bottom',
      size: 'sm',
      class: 'h-1/4',
    },
    {
      anchor: 'bottom',
      size: 'md',
      class: 'h-1/2',
    },
    {
      anchor: 'bottom',
      size: 'lg',
      class: 'h-3/4',
    },
    {
      anchor: 'bottom',
      size: 'full',
      class: 'h-full',
    },
  ],
});

const drawerCloseButtonStyle = tva({
  base: 'z-10 cursor-pointer p-2 web:outline-0 data-[focus-visible=true]:web:bg-muted-foreground',
});

const drawerHeaderStyle = tva({
  base: 'flex h-16 justify-center',
});

const drawerBodyStyle = tva({
  base: 'shrink-0 pb-6 pt-4',
});

const drawerFooterStyle = tva({
  base: 'flex h-16 items-center',
});

export {
  drawerStyle,
  drawerBackdropStyle,
  drawerContentStyle,
  drawerCloseButtonStyle,
  drawerHeaderStyle,
  drawerBodyStyle,
  drawerFooterStyle,
};
