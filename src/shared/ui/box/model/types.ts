import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type { ViewProps } from '~/shared/ui';

import type { boxStyle } from '../config';

type IBoxProps = ViewProps &
  VariantProps<typeof boxStyle> & { className?: string };

export type { IBoxProps };
