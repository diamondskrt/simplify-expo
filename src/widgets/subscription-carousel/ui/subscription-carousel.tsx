import { cn } from '@gluestack-ui/utils/nativewind-utils';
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
    carouselRef,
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
        ref={carouselRef}
        width={sizes.width || CAROUSEL_DEFAULT_SIZES.width}
        height={sizes.height || CAROUSEL_DEFAULT_SIZES.height}
        data={subscriptionList}
        loop={false}
        onProgressChange={progress}
        renderItem={({ item, index }) => (
          <View onLayout={onCarouselCardLayout} className={cn(index && 'ml-2')}>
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
