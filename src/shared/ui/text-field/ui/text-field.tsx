import { EyeIcon, EyeOffIcon } from 'lucide-react-native';
import React from 'react';

import { Input, InputField, InputIcon, InputSlot } from '../../input';
import { useTextFieldPassword } from '../hooks';
import type { ITextFieldProps } from '../model';

export function TextField({
  appendIcon,
  prependIcon,
  inputProps,
  inputFieldProps,
  inputSlotProps,
}: ITextFieldProps) {
  const { gInputFieldProps, handleInputSlotPress, isShowPassword } =
    useTextFieldPassword({
      inputFieldProps,
      inputSlotProps,
    });

  return (
    <Input {...inputProps}>
      {appendIcon && (
        <InputSlot className="pl-3" {...inputSlotProps}>
          <InputIcon as={appendIcon} />
        </InputSlot>
      )}
      <InputField {...gInputFieldProps} />
      {prependIcon && (
        <InputSlot className="pr-3" {...inputSlotProps}>
          <InputIcon as={prependIcon} />
        </InputSlot>
      )}
      {gInputFieldProps?.type === 'password' && (
        <InputSlot
          className="pr-3"
          {...inputSlotProps}
          onPress={handleInputSlotPress}
        >
          <InputIcon as={isShowPassword ? EyeIcon : EyeOffIcon} />
        </InputSlot>
      )}
    </Input>
  );
}
