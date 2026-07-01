import { Toast } from '../ui';

import { useToast } from './useToast';

export function useErrorToast() {
  const toast = useToast();
  const showToast = ({
    toastId,
    errorMessage,
  }: {
    toastId: string;
    errorMessage: string;
  }) => {
    toast.show({
      id: toastId,
      placement: 'top',
      duration: 3000,
      render: ({ id }) => <Toast id={id} description={errorMessage} />,
    });
  };

  return {
    toast,
    showToast,
  };
}
