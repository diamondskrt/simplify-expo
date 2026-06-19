import { cn } from '@gluestack-ui/utils/nativewind-utils';
import React from 'react';
import { View as RNView } from 'react-native';

import type { ViewProps } from '../model';

const View = React.forwardRef<React.ComponentRef<typeof RNView>, ViewProps>(
  function View({ className, ...props }, ref) {
    return (
      <RNView
        {...props}
        className={cn('bg-transparent', className)}
        ref={ref}
      />
    );
  }
);

View.displayName = 'View';

export { View };
