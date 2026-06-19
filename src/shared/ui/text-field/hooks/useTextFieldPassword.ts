import { useState } from 'react';
import type { GestureResponderEvent } from 'react-native';

import type { IPasswordType, ITextFieldProps } from '../model';

export function useTextFieldPassword({
  inputSlotProps,
  inputFieldProps,
}: {
  inputFieldProps: ITextFieldProps['inputFieldProps'];
  inputSlotProps: ITextFieldProps['inputSlotProps'];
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

  const gInputFieldProps: ITextFieldProps['inputFieldProps'] = {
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
