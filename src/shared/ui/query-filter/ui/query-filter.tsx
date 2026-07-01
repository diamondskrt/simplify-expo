import { useGlobalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';

import { Select } from '../../select';
import { TextField } from '../../text-field';
import type { IQueryFilterProps } from '../model';

export function QueryFilter({
  type,
  queryKey,
  filterProps,
}: IQueryFilterProps) {
  const router = useRouter();
  const params = useGlobalSearchParams();

  const currentValue = (params[queryKey] as string) || '';
  const [localValue, setLocalValue] = useState(currentValue);

  useEffect(() => {
    setLocalValue(currentValue);
  }, [currentValue]);

  const handleChangeRouterParams = (value: string) => {
    router.setParams({
      [queryKey]: value || undefined,
    });
  };

  const handleDebouncedValueChange = useDebouncedCallback(
    handleChangeRouterParams,
    500
  );

  const handleTextChange = (value: string) => {
    setLocalValue(value);
    handleDebouncedValueChange(value);
  };

  if (type === 'select') {
    return (
      <Select
        {...filterProps}
        selectedValue={currentValue}
        onValueChange={handleChangeRouterParams}
      />
    );
  }

  return (
    <TextField
      {...filterProps}
      value={localValue}
      onChangeText={handleTextChange}
    />
  );
}
