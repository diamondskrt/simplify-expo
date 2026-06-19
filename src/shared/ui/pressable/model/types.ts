import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type { pressableStyle } from '../config';
import type { UIPressable } from '../ui';

type IPressableProps = Omit<
  React.ComponentProps<typeof UIPressable>,
  'context'
> &
  VariantProps<typeof pressableStyle>;

export type { IPressableProps };
