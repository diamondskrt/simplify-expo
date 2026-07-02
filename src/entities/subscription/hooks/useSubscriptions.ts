import { useQuery } from '@apollo/client/react';

import { GetAllSubscriptionsDocument } from '../api';
import { SUBSCRIPTION_LIST_LIMIT } from '../config';

export function useSubscriptions() {
  const {
    data,
    loading: isGetAllSubscriptionLoading,
    error,
  } = useQuery(GetAllSubscriptionsDocument, {
    variables: {
      options: {
        limit: SUBSCRIPTION_LIST_LIMIT,
      },
    },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
  });

  const subscriptionList = data?.getAllSubscriptions.data ?? [];
  const subscriptionsTotalCount = data?.getAllSubscriptions.totalCount ?? 0;

  const isPending = isGetAllSubscriptionLoading;

  return {
    subscriptionList,
    subscriptionsTotalCount,
    isPending,
    error,
  };
}
