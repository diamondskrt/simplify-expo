import type { PrimitiveIcon } from '@gluestack-ui/core/icon/creator';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { Text } from 'react-native';

import type { badgeIconStyle, badgeStyle, badgeTextStyle } from '../config';
import type { UIContextView } from '../ui';

type IBadgeCompProps = React.ComponentPropsWithoutRef<typeof UIContextView> &
  VariantProps<typeof badgeStyle>;

type IBadgeTextProps = React.ComponentPropsWithoutRef<typeof Text> &
  VariantProps<typeof badgeTextStyle>;

type IBadgeIconProps = React.ComponentPropsWithoutRef<typeof PrimitiveIcon> &
  VariantProps<typeof badgeIconStyle>;

interface IBadgeProps extends IBadgeCompProps {
  label: string;
}

export type { IBadgeCompProps, IBadgeTextProps, IBadgeIconProps, IBadgeProps };
