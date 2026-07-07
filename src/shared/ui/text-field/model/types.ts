import type { Control, FieldValues, Path } from 'react-hook-form';

import type { IIConProps } from '../../icon';
import type {
  IInputFieldProps,
  IInputProps,
  IInputSlotProps,
  IMaskedInputFieldProps,
} from '../../input';

interface ITextFieldProps extends IInputFieldProps {
  inputProps?: IInputProps;
  inputSlotProps?: Omit<IInputSlotProps, 'className'>;
  appendIcon?: IIConProps['as'];
  prependIcon?: IIConProps['as'];
  isDisabled?: boolean;
  isClearable?: boolean;
}

interface IMaskedTextFieldProps extends IMaskedInputFieldProps {
  inputProps?: IInputProps;
  inputSlotProps?: Omit<IInputSlotProps, 'className'>;
  appendIcon?: IIConProps['as'];
  prependIcon?: IIConProps['as'];
}

interface ICTextFieldProps<T extends FieldValues> extends ITextFieldProps {
  control: Control<T>;
  name: Path<T>;
}

interface ICMaskedTextFieldProps<T extends FieldValues> extends Omit<
  IMaskedTextFieldProps,
  'onChangeText'
> {
  control: Control<T>;
  name: Path<T>;
}

type IPasswordType = 'text' | 'password' | undefined;

export type {
  ITextFieldProps,
  ICTextFieldProps,
  IMaskedTextFieldProps,
  ICMaskedTextFieldProps,
  IPasswordType,
};
