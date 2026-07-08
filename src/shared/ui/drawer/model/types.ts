import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { ViewStyle } from 'react-native';

import type { Pressable } from '../../pressable';
import type { View } from '../../view';
import type {
  drawerBackdropStyle,
  drawerBodyStyle,
  drawerCloseButtonStyle,
  drawerContentStyle,
  drawerFooterStyle,
  drawerHeaderStyle,
  drawerStyle,
} from '../config';
import type {
  UIDrawer,
  UIDrawerBackdrop,
  UIDrawerBody,
  UIDrawerCloseButton,
  UIDrawerContent,
  UIDrawerFooter,
  UIDrawerHeader,
} from '../ui';

type IAnimatedPressableProps = React.ComponentProps<typeof Pressable> &
  MotionComponentProps<typeof Pressable, ViewStyle, unknown, unknown, unknown>;

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IDrawerProps = React.ComponentProps<typeof UIDrawer> &
  VariantProps<typeof drawerStyle> & {
    className?: string;
  };

type IDrawerBackdropProps = React.ComponentProps<typeof UIDrawerBackdrop> &
  VariantProps<typeof drawerBackdropStyle> & { className?: string };

type IDrawerContentProps = React.ComponentProps<typeof UIDrawerContent> &
  VariantProps<typeof drawerContentStyle> & { className?: string };

type IDrawerHeaderProps = React.ComponentProps<typeof UIDrawerHeader> &
  VariantProps<typeof drawerHeaderStyle> & { className?: string };

type IDrawerBodyProps = React.ComponentProps<typeof UIDrawerBody> &
  VariantProps<typeof drawerBodyStyle> & { className?: string };

type IDrawerFooterProps = React.ComponentProps<typeof UIDrawerFooter> &
  VariantProps<typeof drawerFooterStyle> & { className?: string };

type IDrawerCloseButtonProps = React.ComponentProps<
  typeof UIDrawerCloseButton
> &
  VariantProps<typeof drawerCloseButtonStyle> & { className?: string };

export type {
  IAnimatedPressableProps,
  IMotionViewProps,
  IDrawerProps,
  IDrawerBackdropProps,
  IDrawerContentProps,
  IDrawerHeaderProps,
  IDrawerBodyProps,
  IDrawerFooterProps,
  IDrawerCloseButtonProps,
};
