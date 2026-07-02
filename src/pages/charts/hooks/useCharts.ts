import { useState } from 'react';

import { useSubscriptions } from '~/entities/subscription';

export function useCharts() {
  const [areaChartContainerWidth, setAreaChartContainerWidth] = useState(0);
  const [barChartContainerWidth, setBarChartContainerWidth] = useState(0);
  const [donutChartContainerWidth, setDonutChartContainerWidth] = useState(0);

  const { subscriptionList, subscriptionsTotalCount, isPending, error } =
    useSubscriptions();

  const subscriptionsChartData = subscriptionList.map(({ title, price }) => ({
    title,
    price,
  }));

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
