import { tva } from '@gluestack-ui/utils/nativewind-utils';

const modalStyle = tva({
  base: 'group/modal h-full w-full items-center justify-center web:pointer-events-none',
  variants: {
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      full: '',
    },
  },
});

const modalBackdropStyle = tva({
  base: 'bg-background-dark absolute bottom-0 left-0 right-0 top-0 web:cursor-default',
});

const modalContentStyle = tva({
  base: 'bg-background-0 border-outline-100 overflow-hidden rounded-md border p-6 shadow-hard-2',
  parentVariants: {
    size: {
      xs: 'w-[60%] max-w-[360px]',
      sm: 'w-[70%] max-w-[420px]',
      md: 'w-[80%] max-w-[510px]',
      lg: 'w-[90%] max-w-[640px]',
      full: 'w-full',
    },
  },
});

const modalBodyStyle = tva({
  base: 'mb-6 mt-2',
});

const modalCloseButtonStyle = tva({
  base: 'group/modal-close-button data-[focus-visible=true]:web:bg-background-100 z-10 cursor-pointer rounded web:outline-0',
});

const modalHeaderStyle = tva({
  base: 'flex-row items-center justify-between',
});

const modalFooterStyle = tva({
  base: 'flex-row items-center justify-end gap-2',
});

export {
  modalStyle,
  modalBackdropStyle,
  modalContentStyle,
  modalBodyStyle,
  modalCloseButtonStyle,
  modalHeaderStyle,
  modalFooterStyle,
};
