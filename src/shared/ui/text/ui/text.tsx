import React from 'react';
import { Text as RNText } from 'react-native';

import { textStyle } from '../config';
import type { ITextProps } from '../model';

const Text = React.forwardRef<React.ComponentRef<typeof RNText>, ITextProps>(
  function Text({ action = 'default', className, size = 'md', ...props }, ref) {
    return (
      <RNText
        className={textStyle({
          action,
          class: className,
          size,
        })}
        {...props}
        ref={ref}
      />
    );
  }
);

Text.displayName = 'Text';

export { Text };
