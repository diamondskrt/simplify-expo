import { EyeIcon, EyeOffIcon } from 'lucide-react-native';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { Input, InputIcon, InputSlot, MaskedInputField } from '../../input';
import { useCMaskedTextFieldPassword } from '../hooks';
import type { ICMaskedTextFieldProps } from '../model';

export function CMaskedTextField<T extends FieldValues>({
  name,
  control,
  appendIcon,
  prependIcon,
  inputProps,
  maskedInputFieldProps,
  inputSlotProps,
}: ICMaskedTextFieldProps<T>) {
  const { gMaskedInputFieldProps, handleInputSlotPress, isShowPassword } =
    useCMaskedTextFieldPassword<T>({
      maskedInputFieldProps,
      inputSlotProps,
    });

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
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              {...gMaskedInputFieldProps}
            />
            {prependIcon && (
              <InputSlot className="pr-3" {...inputSlotProps}>
                <InputIcon as={prependIcon} />
              </InputSlot>
            )}
            {gMaskedInputFieldProps?.type === 'password' && (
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
      }}
    />
  );
}
