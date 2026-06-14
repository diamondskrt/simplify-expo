import { createPressable } from '@gluestack-ui/core/pressable/creator';
import { withStyleContext } from '@gluestack-ui/utils/nativewind-utils';
import React from 'react';
import { Pressable as RNPressable } from 'react-native';

import { pressableStyle } from '../config';
import type { IPressableProps } from '../model';

const UIPressable = createPressable({
  Root: withStyleContext(RNPressable),
});

const Pressable = React.forwardRef<
  React.ComponentRef<typeof UIPressable>,
  IPressableProps
>(function Pressable({ className, ...props }, ref) {
  return (
    <UIPressable
      {...props}
      ref={ref}
      className={pressableStyle({
        class: className,
      })}
    />
  );
});

Pressable.displayName = 'Pressable';

export { UIPressable, Pressable };
