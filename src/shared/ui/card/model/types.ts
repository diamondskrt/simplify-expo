import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type { ViewProps } from '../../view';
import type { cardStyle } from '../config';

type ICardProps = ViewProps &
  VariantProps<typeof cardStyle> & { className?: string };

export type { ICardProps };
