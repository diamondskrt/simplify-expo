import { EyeIcon, EyeOffIcon, XIcon } from 'lucide-react-native';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Input, InputField, InputIcon, InputSlot } from '../../input';
import { useTextFieldPassword } from '../hooks';
import type { ICTextFieldProps } from '../model';

export function CTextField<T extends FieldValues>({
  name,
  control,
  appendIcon,
  prependIcon,
  inputProps,
  inputSlotProps,
  type: propType,
  isDisabled,
  isClearable,
  ...props
}: ICTextFieldProps<T>) {
  const { type, isShowPassword, onChangePasswordType, secureTextEntry } =
    useTextFieldPassword(propType);

  const showClearableIcon = (value?: string) =>
    isClearable && value && value.length > 0;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value } }) => {
        return (
          <Input {...inputProps}>
            {appendIcon && (
              <InputSlot className="pl-3" {...inputSlotProps}>
                <InputIcon as={appendIcon} />
              </InputSlot>
            )}
            <InputField
              {...props}
              value={value ?? ''}
              type={type}
              secureTextEntry={secureTextEntry}
              onChangeText={onChange}
              onBlur={onBlur}
            />
            {showClearableIcon(value) && (
              <InputSlot
                className="pr-3"
                {...inputSlotProps}
                onPress={() => onChange?.('')}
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
      }}
    />
  );
}
