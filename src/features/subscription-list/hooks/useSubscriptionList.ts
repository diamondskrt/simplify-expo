import { useQuery } from '@apollo/client/react';
import { useMemo } from 'react';

import { GetAllSubscriptionsDocument } from '~/entities/subscription';
import { useQueryFilters } from '~/shared/ui';

export function useSubscriptionList() {
  const { queryParams } = useQueryFilters();

  const options = useMemo(
    () => ({
      limit: 2,
      ...queryParams,
    }),
    [queryParams]
  );

  const {
    data,
    loading: isGetAllSubscriptionLoading,
    error: getAllSubscriptionsError,
    fetchMore,
  } = useQuery(GetAllSubscriptionsDocument, {
    variables: {
      options,
    },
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
