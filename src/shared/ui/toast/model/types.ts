import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { Text, View, ViewStyle } from 'react-native';

import type {
  toastDescriptionStyle,
  toastStyle,
  toastTitleStyle,
} from '../config';
import type { Root } from '../ui';

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IToastCompProps = React.ComponentProps<typeof Root> & {
  className?: string;
} & VariantProps<typeof toastStyle>;

type IToastTitleProps = React.ComponentProps<typeof Text> & {
  className?: string;
} & VariantProps<typeof toastTitleStyle>;

type IToastDescriptionProps = React.ComponentProps<typeof Text> & {
  className?: string;
} & VariantProps<typeof toastDescriptionStyle>;

interface IToastProps {
  id: string;
  title?: string;
  description: string;
}

export type {
  IMotionViewProps,
  IToastCompProps,
  IToastTitleProps,
  IToastDescriptionProps,
  IToastProps,
};
