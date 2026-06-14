import { ChevronDownIcon } from 'lucide-react-native';
import React from 'react';

import { selectStyle } from '../config';
import type { ISelectProps } from '../model';

import type { UISelect } from './select-items';
import {
  SelectBackdrop,
  SelectComp,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from './select-items';

const Select = React.forwardRef<
  React.ComponentRef<typeof UISelect>,
  ISelectProps
>(function Select(
  { className, triggerProps, selectInputProps, items, ...props },
  ref
) {
  return (
    <SelectComp
      ref={ref}
      className={selectStyle({
        class: className,
      })}
      {...props}
    >
      <SelectTrigger variant="outline" size="md" {...triggerProps}>
        <SelectInput
          placeholder={selectInputProps?.placeholder ?? 'Select option'}
          {...selectInputProps}
        />
        <SelectIcon className="mr-3" as={ChevronDownIcon} />
      </SelectTrigger>
      <SelectPortal>
        <SelectBackdrop />
        <SelectContent>
          <SelectDragIndicatorWrapper>
            <SelectDragIndicator />
          </SelectDragIndicatorWrapper>
          {items?.map(({ value, label }) => (
            <SelectItem key={value} value={value} label={label}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectPortal>
    </SelectComp>
  );
});

Select.displayName = 'Select';

export { Select };
