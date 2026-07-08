import { createImage } from '@gluestack-ui/core/image/creator';
import React from 'react';
import { Platform, Image as RNImage } from 'react-native';

import { imageStyle } from '../config';
import type { ImageProps } from '../model';

const UIImage = createImage({ Root: RNImage });

const Image = React.forwardRef<React.ComponentRef<typeof UIImage>, ImageProps>(
  function Image({ size = 'md', className, ...props }, ref) {
    return (
      <UIImage
        className={imageStyle({ size, class: className })}
        {...props}
        ref={ref}
        // @ts-expect-error : web only
        style={
          Platform.OS === 'web'
            ? { height: 'revert-layer', width: 'revert-layer' }
            : undefined
        }
      />
    );
  }
);

Image.displayName = 'Image';

export { UIImage, Image };
