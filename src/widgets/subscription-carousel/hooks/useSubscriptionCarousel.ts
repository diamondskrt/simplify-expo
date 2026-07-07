import { useRef, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import type { ICarouselInstance } from 'react-native-reanimated-carousel';

import { useSubscriptions } from '~/entities/subscription';

import { CAROUSEL_DEFAULT_SIZES } from '../config';

export function useSubscriptionCarousel() {
  const carouselRef = useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);
  const { subscriptionList, isPending, error } = useSubscriptions();
  const [sizes, setSizes] = useState<{ width: number; height: number }>({
    width: CAROUSEL_DEFAULT_SIZES.width,
    height: CAROUSEL_DEFAULT_SIZES.height,
  });

  const onCarouselWrapperLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;

    if (sizes.width === width) return;

    setSizes((prevSizes) => {
      return { width, height: prevSizes.height };
    });
  };

  const onCarouselCardLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    if (sizes.height >= height) return;
    setSizes((prevSizes) => {
      return { width: prevSizes.width, height };
    });
  };

  return {
    carouselRef,
    progress,
    sizes,
    CAROUSEL_DEFAULT_SIZES,
    subscriptionList,
    isPending,
    error,
    onCarouselWrapperLayout,
    onCarouselCardLayout,
  };
}
