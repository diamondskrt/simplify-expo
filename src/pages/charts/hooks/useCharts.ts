import { useMemo, useState } from 'react';

import { useSubscriptions } from '~/entities/subscription/hooks';

export function useCharts() {
  const [areaChartContainerWidth, setAreaChartContainerWidth] = useState(0);
  const [barChartContainerWidth, setBarChartContainerWidth] = useState(0);
  const [donutChartContainerWidth, setDonutChartContainerWidth] = useState(0);

  const { subscriptions, subscriptionsTotalCount, isPending, error } =
    useSubscriptions();

  const subscriptionsChartData = useMemo(() => {
    return subscriptions.map((subscription) => {
      return {
        title: subscription.title,
        price: subscription.price,
      };
    });
  }, [subscriptions]);

  return {
    areaChartContainerWidth,
    setAreaChartContainerWidth,
    barChartContainerWidth,
    setBarChartContainerWidth,
    donutChartContainerWidth,
    setDonutChartContainerWidth,
    subscriptionsTotalCount,
    subscriptionsChartData,
    isPending,
    error,
  };
}
