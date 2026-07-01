import { useMemo } from 'react';

import type { ISelectProps } from '../model';

export function useSelect({
  selectedValue,
  items,
}: Pick<ISelectProps, 'items' | 'selectedValue'>) {
  const label = useMemo(() => {
    const foundItem = items?.find(({ value }) => value === selectedValue);
    return foundItem?.label ?? '';
  }, [selectedValue, items]);

  return {
    label,
  };
}
