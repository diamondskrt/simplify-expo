import { useAuthStore } from '../model';

export function useAuth() {
  const authStore = useAuthStore();
  const authUser = authStore.session?.user;
  const isSignedIn = Boolean(authStore.session);

  return { isSignedIn, authUser };
}
