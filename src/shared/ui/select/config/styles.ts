import { tva } from '@gluestack-ui/utils/nativewind-utils';

const selectStyle = tva({
  base: '',
});

const selectTriggerStyle = tva({
  base: 'flex-row content-center items-center overflow-hidden data-[disabled=true]:opacity-60',
  variants: {
    size: {
      xl: 'min-h-12',
      lg: 'min-h-11',
      md: 'min-h-10',
      sm: 'min-h-9',
    },
    variant: {
      underlined:
        'rounded-none border-b px-0 data-[invalid=true]:border-b-2 data-[invalid=true]:border-error data-[invalid=true]:data-[focus=true]:border-error data-[invalid=true]:data-[disabled=true]:hover:border-error data-[invalid=true]:data-[focus=true]:hover:border-error data-[invalid=true]:hover:border-error',
      outline:
        'rounded-full border border-input px-4 data-[invalid=true]:border-error data-[invalid=true]:data-[focus=true]:border-error data-[invalid=true]:data-[disabled=true]:hover:border-error data-[invalid=true]:data-[focus=true]:hover:border-error data-[invalid=true]:hover:border-error data-[focus=true]:web:ring-1 data-[invalid=true]:web:ring-1 data-[focus=true]:web:ring-inset data-[invalid=true]:web:ring-inset data-[focus=true]:web:ring-primary data-[invalid=true]:web:ring-error data-[invalid=true]:data-[disabled=true]:hover:web:ring-1 data-[invalid=true]:data-[focus=true]:hover:web:ring-1 data-[invalid=true]:data-[disabled=true]:hover:web:ring-inset data-[invalid=true]:data-[focus=true]:hover:web:ring-inset data-[invalid=true]:data-[disabled=true]:hover:web:ring-error data-[invalid=true]:data-[focus=true]:hover:web:ring-error',
    },
  },
});

const selectValueStyle = tva({
  base: 'flex-1 text-background-foreground placeholder:text-muted-foreground',
  parentVariants: {
    size: {
      xl: 'text-xl',
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-sm',
    },
  },
});

const selectIconStyle = tva({
  base: 'fill-none text-muted-foreground',
  parentVariants: {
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

const selectOverlayStyle = tva({
  base: 'absolute inset-0',
});

const selectContentStyle = tva({
  base: 'w-full scale-95 rounded-lg bg-card p-2 shadow',
});

const selectLabelStyle = tva({
  base: 'px-4 py-1 text-muted-foreground',
});

const selectItemStyle = tva({
  base: 'flex-row items-center justify-between rounded-md px-4 py-2 outline-none hover:bg-primary/60 active:bg-primary/60 disabled:pointer-events-none disabled:opacity-50',
});

export {
  selectStyle,
  selectTriggerStyle,
  selectValueStyle,
  selectIconStyle,
  selectOverlayStyle,
  selectContentStyle,
  selectLabelStyle,
  selectItemStyle,
};
