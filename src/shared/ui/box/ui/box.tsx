import { type VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import React from 'react';

import { View, type ViewProps } from '../../view';
import { boxStyle } from '../config';

type IBoxProps = ViewProps &
  VariantProps<typeof boxStyle> & { className?: string };

const Box = React.forwardRef<React.ComponentRef<typeof View>, IBoxProps>(
  function Box({ className, ...props }, ref) {
    return (
      <View ref={ref} {...props} className={boxStyle({ class: className })} />
    );
  }
);

Box.displayName = 'Box';

export { Box };
