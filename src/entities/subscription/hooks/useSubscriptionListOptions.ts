import { useMemo } from 'react';

import { useQueryFilters } from '~/shared/ui';

import { SUBSCRIPTION_LIST_LIMIT } from '../config';

export function useSubscriptionListOptions() {
  const { queryParams } = useQueryFilters();

  const options = useMemo(
    () => ({
      limit: SUBSCRIPTION_LIST_LIMIT,
      ...queryParams,
    }),
    [queryParams]
  );

  return { options };
}
