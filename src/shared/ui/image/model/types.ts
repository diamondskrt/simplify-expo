import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type { imageStyle } from '../config';
import type { UIImage } from '../ui';

type ImageProps = VariantProps<typeof imageStyle> &
  React.ComponentProps<typeof UIImage>;

export type { ImageProps };
