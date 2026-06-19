import { createImage } from '@gluestack-ui/core/image/creator';
import React from 'react';
import { Image as RNImage } from 'react-native';

import { imageStyle } from '../config';
import type { ImageProps } from '../model';

const UIImage = createImage({ Root: RNImage });

const Image = React.forwardRef<
  React.ComponentRef<typeof UIImage>,
  ImageProps & { className?: string }
>(function Image({ size = 'md', className, ...props }, ref) {
  return (
    <UIImage
      className={imageStyle({ size, class: className })}
      {...props}
      ref={ref}
    />
  );
});

Image.displayName = 'Image';
export { UIImage, Image };
