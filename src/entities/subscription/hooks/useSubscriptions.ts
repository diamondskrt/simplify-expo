import { useQuery } from '@apollo/client/react';

import { GetAllSubscriptionsDocument } from '../api';

export function useSubscriptions() {
  const {
    data,
    loading: isGetAllSubscriptionLoading,
    error,
  } = useQuery(GetAllSubscriptionsDocument, {
    variables: {},
    notifyOnNetworkStatusChange: true,
  });

  const subscriptions = data?.getAllSubscriptions.data ?? [];
  const subscriptionsTotalCount = data?.getAllSubscriptions.totalCount ?? 0;

  const isPending = isGetAllSubscriptionLoading;

  return {
    subscriptions,
    subscriptionsTotalCount,
    isPending,
    error,
  };
}
