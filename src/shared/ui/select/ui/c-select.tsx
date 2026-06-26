import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { useSelect } from '../hooks';
import type { ICSelectProps } from '../model';

import { Select } from './select';

export function CSelect<T extends FieldValues>({
  name,
  control,
  items,
  ...props
}: ICSelectProps<T>) {
  const { getLabel } = useSelect({ items });

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value } }) => {
        return (
          <Select
            selectedValue={value}
            selectedLabel={getLabel(value)}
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
