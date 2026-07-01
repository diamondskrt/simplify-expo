import { ChevronDownIcon, XIcon } from 'lucide-react-native';
import React from 'react';

import { PressableIcon } from '../../icon';
import { View } from '../../view';
import { useSelect } from '../hooks';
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
  {
    className,
    triggerProps,
    selectedValue,
    selectInputProps,
    items,
    placeholder,
    onValueChange,
    ...props
  },
  ref
) {
  const { label } = useSelect({ selectedValue, items });

  return (
    <View className="relative">
      <SelectComp ref={ref} {...props} onValueChange={onValueChange}>
        <SelectTrigger variant="outline" size="md" {...triggerProps}>
          <SelectInput
            value={label}
            placeholder={placeholder ?? 'Select option'}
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
      {label.length > 0 && (
        <PressableIcon
          iconProps={{ as: XIcon, className: 'text-muted-foreground' }}
          pressableProps={{
            className: 'absolute top-1/2 -translate-y-1/2 z-10 right-9',
            onPress: () => {
              onValueChange?.('');
            },
          }}
        />
      )}
    </View>
  );
});

Select.displayName = 'Select';

export { Select };
