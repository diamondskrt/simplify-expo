import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MaskedTextInput } from 'react-native-mask-text';

import type {
  inputFieldStyle,
  inputIconStyle,
  inputSlotStyle,
  inputStyle,
} from '../config';
import type { UIInput } from '../ui';

type IInputProps = React.ComponentProps<typeof UIInput> &
  VariantProps<typeof inputStyle> & { className?: string };

type IInputIconProps = React.ComponentProps<typeof UIInput.Icon> &
  VariantProps<typeof inputIconStyle> & {
    className?: string;
    height?: number;
    width?: number;
  };

type IInputSlotProps = React.ComponentProps<typeof UIInput.Slot> &
  VariantProps<typeof inputSlotStyle> & { className?: string };

type IInputFieldProps = React.ComponentProps<typeof UIInput.Input> &
  VariantProps<typeof inputFieldStyle> & { className?: string };

type IMaskedInputFieldProps = Omit<IInputFieldProps, 'onChangeText'> &
  React.ComponentProps<typeof MaskedTextInput>;

export type {
  IInputProps,
  IInputIconProps,
  IInputSlotProps,
  IInputFieldProps,
  IMaskedInputFieldProps,
};
