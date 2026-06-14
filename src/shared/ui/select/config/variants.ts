import { tva } from '@gluestack-ui/utils/nativewind-utils';

const selectIconStyle = tva({
  base: 'fill-none text-background-foreground',
  parentVariants: {
    size: {
      '2xs': 'h-3 w-3',
      xs: 'h-3.5 w-3.5',
      sm: 'h-4 w-4',
      md: 'h-[18px] w-[18px]',
      lg: 'h-5 w-5',
      xl: 'h-6 w-6',
    },
  },
});

const selectStyle = tva({
  base: '',
});

const selectTriggerStyle = tva({
  base: 'flex-row items-center overflow-hidden rounded-full border border-input data-[disabled=true]:data-[hover=true]:border-muted data-[focus=true]:border-primary data-[hover=true]:border-muted data-[disabled=true]:opacity-40',
  variants: {
    size: {
      xl: 'min-h-12',
      lg: 'min-h-11',
      md: 'min-h-10',
      sm: 'min-h-9',
    },
    variant: {
      underlined:
        'rounded-none border-0 border-b data-[focus=true]:border-primary data-[hover=true]:border-primary data-[invalid=true]:border-error data-[focus=true]:web:shadow-[inset_0_-1px_0_0] data-[focus=true]:web:shadow-primary data-[invalid=true]:web:shadow-error',
      outline:
        'data-[focus=true]:border-primary data-[invalid=true]:border-error data-[invalid=true]:data-[hover=true]:border-error data-[focus=true]:web:shadow-[inset_0_0_0_1px] data-[invalid=true]:web:shadow-[inset_0_0_0_1px] data-[focus=true]:data-[hover=true]:web:shadow-primary data-[invalid=true]:web:shadow-error',
      rounded:
        'rounded-full data-[focus=true]:border-primary data-[invalid=true]:border-error data-[focus=true]:web:shadow-[inset_0_0_0_1px] data-[focus=true]:web:shadow-primary data-[invalid=true]:web:shadow-error',
    },
  },
});

const selectInputStyle = tva({
  base: 'ios:leading-[0px] pointer-events-none h-full px-3 py-0 text-background-foreground placeholder:text-muted web:w-full web:outline-none',
  parentVariants: {
    size: {
      xl: 'text-xl',
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-sm',
    },
    variant: {
      underlined: 'px-0',
      outline: '',
      rounded: 'px-4',
    },
  },
});

// actionsheet styles

const actionsheetStyle = tva({ base: 'h-full w-full web:pointer-events-none' });

const actionsheetContentStyle = tva({
  base: 'pb-safe items-center rounded-tl-3xl rounded-tr-3xl bg-background p-2 shadow-lg web:pointer-events-auto web:select-none',
});

const actionsheetItemStyle = tva({
  base: 'w-full flex-row items-center rounded-sm p-3 hover:bg-muted active:bg-background data-[checked=true]:bg-background data-[focus=true]:bg-background data-[disabled=true]:opacity-40 data-[disabled=true]:web:pointer-events-auto data-[disabled=true]:web:cursor-not-allowed web:data-[focus-visible=true]:bg-background',
});

const actionsheetItemTextStyle = tva({
  base: 'font-body tracking-md mx-2 text-left font-normal text-background-foreground',
  variants: {
    isTruncated: {
      true: '',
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
  },
  defaultVariants: {
    size: 'md',
  },
});

const actionsheetDragIndicatorStyle = tva({
  base: 'bg-background-400 h-1 w-16 rounded-full',
});

const actionsheetDragIndicatorWrapperStyle = tva({
  base: 'w-full items-center py-1',
});

const actionsheetBackdropStyle = tva({
  base: 'bg-background-dark absolute bottom-0 left-0 right-0 top-0 web:pointer-events-auto web:cursor-default',
});

const actionsheetScrollViewStyle = tva({
  base: 'h-auto w-full',
});

const actionsheetVirtualizedListStyle = tva({
  base: 'h-auto w-full',
});

const actionsheetFlatListStyle = tva({
  base: 'h-auto w-full',
});

const actionsheetSectionListStyle = tva({
  base: 'h-auto w-full',
});

const actionsheetSectionHeaderTextStyle = tva({
  base: 'font-heading my-0 p-3 font-bold uppercase leading-5 text-background-foreground',
  variants: {
    isTruncated: {
      true: '',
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
      '5xl': 'text-5xl',
      '4xl': 'text-4xl',
      '3xl': 'text-3xl',
      '2xl': 'text-2xl',
      xl: 'text-xl',
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-sm',
      xs: 'text-xs',
    },

    sub: {
      true: 'text-xs',
    },
    italic: {
      true: 'italic',
    },
    highlight: {
      true: 'bg-yellow500',
    },
  },
  defaultVariants: {
    size: 'xs',
  },
});

const actionsheetIconStyle = tva({
  base: 'text-background-foreground',
  variants: {
    size: {
      '2xs': 'h-3 w-3',
      xs: 'h-3.5 w-3.5',
      sm: 'h-4 w-4',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
      xl: 'h-6 w-6',
    },
  },
});

export {
  selectIconStyle,
  selectStyle,
  selectTriggerStyle,
  selectInputStyle,
  actionsheetStyle,
  actionsheetContentStyle,
  actionsheetItemStyle,
  actionsheetItemTextStyle,
  actionsheetDragIndicatorStyle,
  actionsheetDragIndicatorWrapperStyle,
  actionsheetBackdropStyle,
  actionsheetScrollViewStyle,
  actionsheetVirtualizedListStyle,
  actionsheetSectionListStyle,
  actionsheetFlatListStyle,
  actionsheetSectionHeaderTextStyle,
  actionsheetIconStyle,
};
