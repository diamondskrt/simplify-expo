import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { ViewStyle } from 'react-native';

import type { Pressable } from '../../pressable';
import type { View } from '../../view';
import type {
  popoverArrowStyle,
  popoverBackdropStyle,
  popoverBodyStyle,
  popoverCloseButtonStyle,
  popoverContentStyle,
  popoverFooterStyle,
  popoverHeaderStyle,
  popoverStyle,
} from '../config';
import type { UIPopover } from '../ui';

type IAnimatedPressableProps = React.ComponentProps<typeof Pressable> &
  MotionComponentProps<typeof Pressable, ViewStyle, unknown, unknown, unknown>;

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IPopoverCompProps = React.ComponentProps<typeof UIPopover> &
  VariantProps<typeof popoverStyle> & { className?: string };

type IPopoverArrowProps = React.ComponentProps<typeof UIPopover.Arrow> &
  VariantProps<typeof popoverArrowStyle> & { className?: string };

type IPopoverContentProps = React.ComponentProps<typeof UIPopover.Content> &
  VariantProps<typeof popoverContentStyle> & { className?: string };

type IPopoverHeaderProps = React.ComponentProps<typeof UIPopover.Header> &
  VariantProps<typeof popoverHeaderStyle> & { className?: string };

type IPopoverFooterProps = React.ComponentProps<typeof UIPopover.Footer> &
  VariantProps<typeof popoverFooterStyle> & { className?: string };

type IPopoverBodyProps = React.ComponentProps<typeof UIPopover.Body> &
  VariantProps<typeof popoverBodyStyle> & { className?: string };

type IPopoverBackdropProps = React.ComponentProps<typeof UIPopover.Backdrop> &
  VariantProps<typeof popoverBackdropStyle> & { className?: string };

type IPopoverCloseButtonProps = React.ComponentProps<
  typeof UIPopover.CloseButton
> &
  VariantProps<typeof popoverCloseButtonStyle> & { className?: string };

type IPopoverProps = IPopoverCompProps;

export type {
  IAnimatedPressableProps,
  IMotionViewProps,
  IPopoverCompProps,
  IPopoverArrowProps,
  IPopoverContentProps,
  IPopoverHeaderProps,
  IPopoverFooterProps,
  IPopoverBodyProps,
  IPopoverBackdropProps,
  IPopoverCloseButtonProps,
  IPopoverProps,
};
