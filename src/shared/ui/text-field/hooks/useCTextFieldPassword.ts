import { useState } from 'react';
import type { FieldValues } from 'react-hook-form';
import type { GestureResponderEvent } from 'react-native';

import type { ICTextFieldProps, IPasswordType } from '../model';

export function useCTextFieldPassword<T extends FieldValues>({
  inputSlotProps,
  inputFieldProps,
}: {
  inputFieldProps: ICTextFieldProps<T>['inputFieldProps'];
  inputSlotProps: ICTextFieldProps<T>['inputSlotProps'];
}) {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const isInputFieldTypePassword = inputFieldProps?.type === 'password';

  const passwordType: IPasswordType = isInputFieldTypePassword
    ? isShowPassword
      ? 'text'
      : 'password'
    : inputFieldProps?.type;

  const handleSetIsShowPassword = () => {
    setIsShowPassword((showState) => !showState);
  };

  const handleInputSlotPress = (event: GestureResponderEvent) => {
    inputSlotProps?.onPress?.(event);
    handleSetIsShowPassword();
  };

  const gInputFieldProps: ICTextFieldProps<T>['inputFieldProps'] = {
    ...inputFieldProps,
    type: isInputFieldTypePassword ? passwordType : inputFieldProps?.type,
    secureTextEntry: passwordType === 'password',
  };

  return {
    gInputFieldProps,
    handleInputSlotPress,
    isShowPassword,
  };
}
