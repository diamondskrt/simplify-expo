import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import type { ICSelectProps } from '../model';

import { Select } from './select';

export function CSelect<T extends FieldValues>({
  name,
  control,
  items,
  ...props
}: ICSelectProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value } }) => {
        return (
          <Select
            selectedValue={value}
            onValueChange={onChange}
            onBlur={onBlur}
            items={items}
            {...props}
          />
        );
      }}
    />
  );
}
