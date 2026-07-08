import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { cssInterop } from 'nativewind';
import React from 'react';
import { ScrollView as RNScrollView } from 'react-native';

import type { ScrollViewProps } from '../model';

cssInterop(RNScrollView, {
  className: {
    target: 'style',
  },
});

const ScrollView = React.forwardRef<
  React.ComponentRef<typeof RNScrollView>,
  ScrollViewProps
>(function View({ className, ...props }, ref) {
  return (
    <RNScrollView
      {...props}
      className={cn('bg-transparent', className)}
      ref={ref}
    />
  );
});

ScrollView.displayName = 'ScrollView';

export { ScrollView };
