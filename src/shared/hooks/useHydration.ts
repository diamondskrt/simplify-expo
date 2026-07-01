import { useEffect } from 'react';

import { authApi, useAuthStore } from '~/shared/api';

import { useHandleError } from './useHandleError';

export function useHydration() {
  const { showErrorToast } = useHandleError();
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const setHydrated = useAuthStore((state) => state.setHydrated);
  const setSession = useAuthStore((state) => state.setSession);

  useEffect(() => {
    const subscription = authApi.onAuthStateChange(setSession);

    const hydrate = async () => {
      try {
        const session = await authApi.getSession();
        setSession(session);
      } catch (error) {
        showErrorToast({
          toastId: 'sign-in-error',
          errorMessage: `Error hydration: ${(error as Error).message}`,
        });
      } finally {
        setHydrated(true);
      }
    };

    hydrate();

    return () => {
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setHydrated, setSession]);

  return {
    isHydrated,
  };
}
