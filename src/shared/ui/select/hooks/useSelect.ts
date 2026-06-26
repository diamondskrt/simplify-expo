import type { ISelectProps } from '../model';

export function useSelect({ items }: Pick<ISelectProps, 'items'>) {
  const getLabel = (selectedValue: string) => {
    const foundItem = items?.find(({ value }) => value === selectedValue);
    return foundItem?.label ?? '';
  };

  return {
    getLabel,
  };
}
