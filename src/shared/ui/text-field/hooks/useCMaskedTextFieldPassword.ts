import { useState } from 'react';
import type { FieldValues } from 'react-hook-form';
import type { GestureResponderEvent } from 'react-native';

import type { ICMaskedTextFieldProps, IPasswordType } from '../model';

export function useCMaskedTextFieldPassword<T extends FieldValues>({
  inputSlotProps,
  maskedInputFieldProps,
}: {
  maskedInputFieldProps: ICMaskedTextFieldProps<T>['maskedInputFieldProps'];
  inputSlotProps: ICMaskedTextFieldProps<T>['inputSlotProps'];
}) {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const isInputFieldTypePassword = maskedInputFieldProps?.type === 'password';

  const passwordType: IPasswordType = isInputFieldTypePassword
    ? isShowPassword
      ? 'text'
      : 'password'
    : maskedInputFieldProps?.type;

  const handleSetIsShowPassword = () => {
    setIsShowPassword((showState) => !showState);
  };

  const handleInputSlotPress = (event: GestureResponderEvent) => {
    inputSlotProps?.onPress?.(event);
    handleSetIsShowPassword();
  };

  const gMaskedInputFieldProps: ICMaskedTextFieldProps<T>['maskedInputFieldProps'] =
    {
      ...maskedInputFieldProps,
      type: isInputFieldTypePassword
        ? passwordType
        : maskedInputFieldProps?.type,
      secureTextEntry: passwordType === 'password',
    };

  return {
    gMaskedInputFieldProps,
    handleInputSlotPress,
    isShowPassword,
  };
}
