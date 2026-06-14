import { tva } from '@gluestack-ui/utils/nativewind-utils';

const menuStyle = tva({
  base: 'rounded-md bg-background p-1 shadow',
});

const menuItemStyle = tva({
  base: 'min-w-[200px] flex-row items-center rounded p-2 data-[active=true]:bg-muted data-[disabled=true]:data-[focus=true]:bg-transparent data-[focus=true]:bg-accent data-[hover=true]:bg-accent data-[disabled=true]:opacity-40 data-[disabled=true]:web:cursor-not-allowed data-[focus-visible=true]:web:cursor-pointer data-[focus=true]:web:outline-none data-[focus-visible=true]:web:outline data-[focus-visible=true]:web:outline-2 data-[focus-visible=true]:web:outline-ring',
});

const menuBackdropStyle = tva({
  base: 'absolute bottom-0 left-0 right-0 top-0 web:cursor-default',
  // add this classnames if you want to give background color to backdrop
  // opacity-50 bg-background-500,
});

const menuSeparatorStyle = tva({
  base: 'h-px w-full bg-border',
});

const menuItemLabelStyle = tva({
  base: 'font-body font-normal text-background-foreground',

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
});

export {
  menuStyle,
  menuItemStyle,
  menuBackdropStyle,
  menuSeparatorStyle,
  menuItemLabelStyle,
};
