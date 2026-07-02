import { Link } from 'expo-router';
import Carousel from 'react-native-reanimated-carousel';

import { SubscriptionCard } from '~/features/subscription-list';
import {
  ErrorMessage,
  LoadingMessage,
  NoDataMessage,
  Text,
  View,
  VStack,
} from '~/shared/ui';

import { useSubscriptionCarousel } from '../hooks';

export function SubscriptionCarousel() {
  const {
    progress,
    sizes,
    CAROUSEL_DEFAULT_SIZES,
    subscriptionList,
    isPending,
    error,
    onCarouselWrapperLayout,
    onCarouselCardLayout,
  } = useSubscriptionCarousel();

  return isPending ? (
    <LoadingMessage />
  ) : error ? (
    <ErrorMessage error={error} />
  ) : !subscriptionList.length ? (
    <NoDataMessage />
  ) : (
    <VStack space="md" onLayout={onCarouselWrapperLayout}>
      <Carousel
        width={sizes.width || CAROUSEL_DEFAULT_SIZES.width}
        height={sizes.height || CAROUSEL_DEFAULT_SIZES.height}
        data={subscriptionList}
        onProgressChange={progress}
        renderItem={({ item }) => (
          <View className="mr-4" onLayout={onCarouselCardLayout}>
            <SubscriptionCard subscription={item} />
          </View>
        )}
      />
      <Link href="/subscription/list">
        <Text className="text-primary">View all</Text>
      </Link>
    </VStack>
  );
}
