import { AreaChart, BarChart, DonutChart } from 'react-native-chart-kit/v2';

import { formatPrice } from '~/shared/lib';
import {
  ErrorMessage,
  Heading,
  LoadingMessage,
  NoDataMessage,
  ScrollView,
  Text,
  View,
  VStack,
} from '~/shared/ui';

import { useCharts } from '../hooks/useCharts';

export function ChartsPage() {
  const {
    areaChartContainerWidth,
    setAreaChartContainerWidth,
    barChartContainerWidth,
    setBarChartContainerWidth,
    donutChartContainerWidth,
    setDonutChartContainerWidth,
    subscriptionsChartData,
    isPending,
    error,
  } = useCharts();

  return (
    <ScrollView>
      <VStack space="xl" className="px-4 py-4">
        <Heading className="text-center">Analytics</Heading>

        {isPending ? (
          <LoadingMessage />
        ) : error ? (
          <ErrorMessage error={error} />
        ) : !subscriptionsChartData.length ? (
          <NoDataMessage />
        ) : (
          <VStack space="xl">
            <VStack space="md">
              <Text className="text-center">Area chart (short version)</Text>

              <View
                onLayout={(event) => {
                  const { width } = event.nativeEvent.layout;
                  setAreaChartContainerWidth(width);
                }}
                className="-mx-4"
              >
                <AreaChart
                  data={subscriptionsChartData}
                  xKey="title"
                  yKey="price"
                  formatYLabel={formatPrice}
                  curve="monotone"
                  width={areaChartContainerWidth}
                  height={240}
                />
              </View>
            </VStack>

            <VStack space="md">
              <Text className="text-center">Bar chart (short version)</Text>

              <View
                onLayout={(event) => {
                  const { width } = event.nativeEvent.layout;
                  setBarChartContainerWidth(width);
                }}
                className="-mx-4"
              >
                <BarChart
                  data={subscriptionsChartData}
                  xKey="title"
                  yKey="price"
                  formatYLabel={formatPrice}
                  width={barChartContainerWidth}
                  height={240}
                />
              </View>
            </VStack>

            <VStack space="md">
              <Text className="text-center">Donut chart (short version)</Text>

              <View
                onLayout={(event) => {
                  const { width } = event.nativeEvent.layout;
                  setDonutChartContainerWidth(width);
                }}
                className="-mx-4"
              >
                <DonutChart
                  data={subscriptionsChartData}
                  labelKey="title"
                  valueKey="price"
                  width={donutChartContainerWidth}
                  height={240}
                />
              </View>
            </VStack>

            <VStack space="md">
              <Text className="text-center">Area chart (full version)</Text>

              <ScrollView horizontal className="-mx-4">
                <AreaChart
                  data={subscriptionsChartData}
                  xKey="title"
                  yKey="price"
                  formatYLabel={formatPrice}
                  curve="monotone"
                  width={800}
                  height={240}
                />
              </ScrollView>
            </VStack>

            <VStack space="md">
              <Text className="text-center">Bar chart (full version)</Text>

              <ScrollView horizontal className="-mx-4">
                <BarChart
                  data={subscriptionsChartData}
                  xKey="title"
                  yKey="price"
                  formatYLabel={formatPrice}
                  width={800}
                  height={240}
                />
              </ScrollView>
            </VStack>
          </VStack>
        )}
      </VStack>
    </ScrollView>
  );
}
