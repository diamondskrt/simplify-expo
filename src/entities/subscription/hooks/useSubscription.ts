import { useQuery } from '@apollo/client/react';

import { GetSubscriptionByIdDocument } from '../api';

export function useSubscription(subscriptionId: string) {
  const res = useQuery(GetSubscriptionByIdDocument, {
    variables: {
      id: subscriptionId,
    },
    skip: !subscriptionId,
  });
  const subscription = res.data?.subscription;

  return { subscription };
}
