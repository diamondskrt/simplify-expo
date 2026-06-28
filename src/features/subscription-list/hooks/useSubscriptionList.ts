import { useQuery } from '@apollo/client/react';

import { GetAllSubscriptionsDocument } from '~/entities/subscription';

export function useSubscriptionList() {
  const {
    data,
    loading: isGetAllSubscriptionLoading,
    error,
    fetchMore,
  } = useQuery(GetAllSubscriptionsDocument, {
    variables: {
      options: {
        limit: 10,
      },
    },
    notifyOnNetworkStatusChange: true,
  });

  const subscriptionList = data?.getAllSubscriptions.data ?? [];
  const hasNextPage = data?.getAllSubscriptions.hasNextPage;
  const nextCursor = data?.getAllSubscriptions.nextCursor;

  const loadMore = () => {
    if (hasNextPage) {
      fetchMore({
        variables: {
          options: {
            limit: 10,
            sortOrder: 'desc',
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
    }
  };

  const isPending = isGetAllSubscriptionLoading;

  return {
    subscriptionList,
    isPending,
    error,
    hasNextPage,
    loadMore,
  };
}
