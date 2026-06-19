import { useQuery } from '@apollo/client/react';

import { useAuthStore } from '~/shared/api';

import { GetUserByIdDocument } from '../api';

export function useProfile() {
  const session = useAuthStore((state) => state.session);
  const authUser = session?.user;
  const userId = authUser?.id ?? '';

  const res = useQuery(GetUserByIdDocument, {
    skip: !userId,
  });
  const profile = res.data?.currentUser;

  return { profile };
}
