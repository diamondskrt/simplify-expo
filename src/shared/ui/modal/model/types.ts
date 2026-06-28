import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { ViewStyle } from 'react-native';

import type { Pressable } from '../../pressable';
import type { View } from '../../view';
import type {
  modalBackdropStyle,
  modalBodyStyle,
  modalCloseButtonStyle,
  modalContentStyle,
  modalFooterStyle,
  modalHeaderStyle,
  modalStyle,
} from '../config';
import type { UIModal } from '../ui';

type IAnimatedPressableProps = React.ComponentProps<typeof Pressable> &
  MotionComponentProps<typeof Pressable, ViewStyle, unknown, unknown, unknown>;

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IModalCompProps = React.ComponentProps<typeof UIModal> &
  VariantProps<typeof modalStyle> & { className?: string };

type IModalBackdropProps = React.ComponentProps<typeof UIModal.Backdrop> &
  VariantProps<typeof modalBackdropStyle> & { className?: string };

type IModalContentProps = React.ComponentProps<typeof UIModal.Content> &
  VariantProps<typeof modalContentStyle> & { className?: string };

type IModalHeaderProps = React.ComponentProps<typeof UIModal.Header> &
  VariantProps<typeof modalHeaderStyle> & { className?: string };

type IModalBodyProps = React.ComponentProps<typeof UIModal.Body> &
  VariantProps<typeof modalBodyStyle> & { className?: string };

type IModalFooterProps = React.ComponentProps<typeof UIModal.Footer> &
  VariantProps<typeof modalFooterStyle> & { className?: string };

type IModalCloseButtonProps = React.ComponentProps<typeof UIModal.CloseButton> &
  VariantProps<typeof modalCloseButtonStyle> & { className?: string };

type IModalProps = IModalCompProps & {
  isOpen?: boolean;
  setIsOpen?: (value: boolean) => void;
  showCloseBtn?: boolean;
  title?: string;
  description?: string;
  cancelText?: string;
  okText?: string;
  onOk?: () => void;
};

export type {
  IAnimatedPressableProps,
  IMotionViewProps,
  IModalCompProps,
  IModalBackdropProps,
  IModalContentProps,
  IModalHeaderProps,
  IModalBodyProps,
  IModalFooterProps,
  IModalCloseButtonProps,
  IModalProps,
};
