import { useMemo } from 'react';

import type { ISelectProps } from '../model';

export function useSelect({
  value: selectedValue,
  items,
}: Pick<ISelectProps, 'value' | 'items'>) {
  const option = useMemo(
    () => items?.find(({ value }) => value === selectedValue) ?? null,
    [selectedValue, items]
  );

  return {
    option,
  };
}
