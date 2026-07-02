import { useErrorToast } from './useErrorToast';

export function useHandleError() {
  const { toast, showToast } = useErrorToast();

  const showErrorToast = ({
    toastId,
    errorMessage,
  }: {
    toastId: string;
    errorMessage?: string;
  }) => {
    if (toast.isActive(toastId)) return;

    showToast({
      toastId,
      errorMessage: errorMessage ?? 'An unknown error occurred',
    });
  };

  return {
    showErrorToast,
  };
}
