import { createImage } from '@gluestack-ui/core/image/creator';
import React from 'react';
import { Platform, Image as RNImage } from 'react-native';

import { imageStyle } from '../config';
import type { ImageProps } from '../model';

const UIImage = createImage({ Root: RNImage });

const Image = React.forwardRef<
  React.ComponentRef<typeof UIImage>,
  ImageProps & { className?: string }
>(function Image({ size = 'md', className, ...props }, ref) {
  return (
    <UIImage
      ref={ref}
      {...props}
      className={imageStyle({ size, class: className })}
      // @ts-expect-error : This is a workaround to fix the issue with the image style on web.
      style={
        Platform.OS === 'web'
          ? { height: 'revert-layer', width: 'revert-layer' }
          : undefined
      }
    />
  );
});

Image.displayName = 'Image';

export { UIImage, Image };
