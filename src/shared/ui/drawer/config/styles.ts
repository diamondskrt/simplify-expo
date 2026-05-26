import { tva } from '@gluestack-ui/utils/nativewind-utils';

const drawerStyle = tva({
  base: 'relative h-full w-full web:pointer-events-none',
  variants: {
    size: {
      sm: '',
      md: '',
      lg: '',
      full: '',
    },
    anchor: {
      left: 'items-start',
      right: 'items-end',
      top: 'justify-start',
      bottom: 'justify-end',
    },
  },
});

const drawerBackdropStyle = tva({
  base: 'absolute bottom-0 left-0 right-0 top-0 bg-background/50 web:cursor-default',
});

const drawerContentStyle = tva({
  base: 'border-outline-100 absolute overflow-scroll bg-background p-6',
  parentVariants: {
    size: {
      sm: 'w-1/4',
      md: 'w-1/2',
      lg: 'w-3/4',
      full: 'w-full',
    },
    anchor: {
      left: 'h-full border-r',
      right: 'h-full border-l',
      top: 'w-full border-b',
      bottom: 'w-full border-t',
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
  base: 'z-10 cursor-pointer rounded web:outline-0 data-[focus-visible=true]:web:bg-background/50',
});

const drawerHeaderStyle = tva({
  base: 'flex-row items-center justify-between',
});

const drawerBodyStyle = tva({
  base: 'mb-6 mt-4 shrink-0',
});

const drawerFooterStyle = tva({
  base: 'flex-row items-center justify-end',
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
