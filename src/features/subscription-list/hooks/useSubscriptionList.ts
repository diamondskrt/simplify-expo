import { useQuery } from '@apollo/client/react';

import {
  GetAllSubscriptionsDocument,
  useSubscriptionListOptions,
} from '~/entities/subscription';

export function useSubscriptionList() {
  const { options } = useSubscriptionListOptions();

  const {
    data,
    loading: isGetAllSubscriptionLoading,
    error: getAllSubscriptionsError,
    fetchMore,
  } = useQuery(GetAllSubscriptionsDocument, {
    variables: { options },
    notifyOnNetworkStatusChange: true,
  });

  const subscriptionList = data?.getAllSubscriptions.data ?? [];
  const hasNextPage = data?.getAllSubscriptions.hasNextPage;
  const nextCursor = data?.getAllSubscriptions.nextCursor;

  const loadMore = () => {
    if (!hasNextPage) return;

    fetchMore({
      variables: {
        options: {
          ...options,
          after: nextCursor,
        },
      },
      updateQuery: (prevResult, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prevResult;
        return {
          getAllSubscriptions: {
            ...fetchMoreResult.getAllSubscriptions,
            data: [
              ...(prevResult?.getAllSubscriptions?.data || []),
              ...(fetchMoreResult?.getAllSubscriptions?.data || []),
            ],
          },
        };
      },
    });
  };

  const isPending = isGetAllSubscriptionLoading;

  const error = getAllSubscriptionsError;

  return {
    subscriptionList,
    isPending,
    error,
    hasNextPage,
    loadMore,
  };
}
