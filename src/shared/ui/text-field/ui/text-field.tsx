import { EyeIcon, EyeOffIcon, XIcon } from 'lucide-react-native';
import React from 'react';

import { Input, InputField, InputIcon, InputSlot } from '../../input';
import { useTextFieldPassword } from '../hooks';
import type { ITextFieldProps } from '../model';

export function TextField({
  appendIcon,
  prependIcon,
  inputProps,
  inputSlotProps,
  type: propType,
  value,
  onChangeText,
  isDisabled,
  isClearable,
  ...props
}: ITextFieldProps) {
  const { type, isShowPassword, onChangePasswordType, secureTextEntry } =
    useTextFieldPassword(propType);

  const showClearableIcon = isClearable && value && value.length > 0;

  return (
    <Input {...inputProps}>
      {appendIcon && (
        <InputSlot className="pl-3" {...inputSlotProps}>
          <InputIcon as={appendIcon} />
        </InputSlot>
      )}
      <InputField
        {...props}
        type={type}
        value={value ?? ''}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
      />
      {showClearableIcon && (
        <InputSlot
          className="pr-3"
          {...inputSlotProps}
          onPress={() => onChangeText?.('')}
        >
          <InputIcon as={XIcon} />
        </InputSlot>
      )}
      {prependIcon && (
        <InputSlot className="pr-3" {...inputSlotProps}>
          <InputIcon as={prependIcon} />
        </InputSlot>
      )}
      {propType === 'password' && (
        <InputSlot
          className="pr-3"
          {...inputSlotProps}
          onPress={() => onChangePasswordType()}
        >
          <InputIcon as={isShowPassword ? EyeIcon : EyeOffIcon} />
        </InputSlot>
      )}
    </Input>
  );
}
