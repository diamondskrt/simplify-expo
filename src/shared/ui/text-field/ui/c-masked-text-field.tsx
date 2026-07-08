import { EyeIcon, EyeOffIcon } from 'lucide-react-native';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Input, InputIcon, InputSlot, MaskedInputField } from '../../input';
import { useTextFieldPassword } from '../hooks';
import type { ICMaskedTextFieldProps } from '../model';

export function CMaskedTextField<T extends FieldValues>({
  name,
  control,
  appendIcon,
  prependIcon,
  inputProps,
  inputSlotProps,
  type: propType,
  ...props
}: ICMaskedTextFieldProps<T>) {
  const { type, isShowPassword, onChangePasswordType } =
    useTextFieldPassword(propType);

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
            <MaskedInputField
              {...props}
              value={value ?? ''}
              onChangeText={onChange}
              onBlur={onBlur}
              type={propType}
            />
            {prependIcon && (
              <InputSlot className="pr-3" {...inputSlotProps}>
                <InputIcon as={prependIcon} />
              </InputSlot>
            )}
            {type === 'password' && (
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
