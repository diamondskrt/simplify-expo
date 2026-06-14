import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type {
  avatarBadgeStyle,
  avatarFallbackTextStyle,
  avatarGroupStyle,
  avatarImageStyle,
  avatarStyle,
} from '../config';
import type { UIAvatar } from '../ui';

type IAvatarProps = Omit<
  React.ComponentPropsWithoutRef<typeof UIAvatar>,
  'context'
> &
  VariantProps<typeof avatarStyle>;

type IAvatarBadgeProps = React.ComponentPropsWithoutRef<typeof UIAvatar.Badge> &
  VariantProps<typeof avatarBadgeStyle>;

type IAvatarFallbackTextProps = React.ComponentPropsWithoutRef<
  typeof UIAvatar.FallbackText
> &
  VariantProps<typeof avatarFallbackTextStyle>;

type IAvatarImageProps = React.ComponentPropsWithoutRef<typeof UIAvatar.Image> &
  VariantProps<typeof avatarImageStyle>;

type IAvatarGroupProps = React.ComponentPropsWithoutRef<typeof UIAvatar.Group> &
  VariantProps<typeof avatarGroupStyle>;

export type {
  IAvatarProps,
  IAvatarBadgeProps,
  IAvatarFallbackTextProps,
  IAvatarImageProps,
  IAvatarGroupProps,
};
