import { CheckIcon, ChevronDownIcon } from 'lucide-react-native';
import React from 'react';
import { Text } from 'react-native';

import { useSelect } from '../hooks';
import type { ISelectProps } from '../model';

import {
  SelectComp,
  SelectContent,
  SelectGroup,
  SelectIcon,
  SelectItem,
  SelectLabel,
  SelectOverlay,
  SelectPortal,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from './select-items';

const size = 'md';

const Select = React.forwardRef<
  React.ComponentRef<typeof SelectComp>,
  ISelectProps
>(function Select(
  {
    className,
    value,
    items,
    placeholder,
    selectContentProps,
    onValueChange,
    ...props
  },
  ref
) {
  const { option } = useSelect({ value, items });

  return (
    <SelectComp
      ref={ref}
      value={option}
      {...props}
      onValueChange={(option) => onValueChange?.(option?.value ?? '')}
    >
      <SelectTrigger variant="outline" size="md">
        <SelectValue placeholder={placeholder ?? 'Select option'} />
        <SelectIcon as={ChevronDownIcon} size={size} />
      </SelectTrigger>

      <SelectPortal>
        <SelectOverlay closeOnPress />

        <SelectContent side="bottom" {...selectContentProps}>
          <SelectViewport>
            <SelectGroup>
              <SelectLabel>Options</SelectLabel>
              {items?.map(({ value: itemValue, label: itemLabel }) => (
                <SelectItem key={itemValue} value={itemValue} label={itemLabel}>
                  <Text className="text-card-foreground">{itemLabel}</Text>
                  {value === itemValue && <SelectIcon as={CheckIcon} />}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectViewport>
        </SelectContent>
      </SelectPortal>
    </SelectComp>
  );
});

Select.displayName = 'Select';

export { Select };
