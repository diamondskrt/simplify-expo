import { useRouter } from 'expo-router';

import { useSignout } from '~/shared/api';
import { useHandleError } from '~/shared/ui';

import type { IHeaderDrawerProps, IMenuItem } from '../model';

export function useHeaderDrawer({ isOpen, setIsOpen }: IHeaderDrawerProps) {
  const { showErrorToast } = useHandleError();
  const { mutateAsync: signout } = useSignout();
  const router = useRouter();

  const handleSignout = async () => {
    try {
      await signout();
    } catch (error) {
      showErrorToast({
        toastId: 'logout-error',
        errorMessage: `Error logout: ${(error as Error).message}`,
      });
    }
  };

  const onRouter = (href: IMenuItem['href']) => {
    setIsOpen(false);
    router.push(href);
  };

  return {
    handleSignout,
    onRouter,
  };
}
