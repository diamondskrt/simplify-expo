import {
  useStyleContext,
  withStyleContext,
} from '@gluestack-ui/utils/nativewind-utils';
import * as SelectPrimitive from '@rn-primitives/select';
import type { Option } from '@rn-primitives/select';
import React from 'react';

import { Icon } from '../../icon';
import {
  selectContentStyle,
  selectIconStyle,
  selectItemStyle,
  selectLabelStyle,
  selectOverlayStyle,
  selectStyle,
  selectTriggerStyle,
  selectValueStyle,
} from '../config';
import type {
  ISelectCompProps,
  ISelectContentProps,
  ISelectIconProps,
  ISelectItemProps,
  ISelectLabelProps,
  ISelectOverlayProps,
  ISelectTriggerProps,
  ISelectValueProps,
} from '../model';

const UISelect = SelectPrimitive.Root;
const UISelectTrigger = SelectPrimitive.Trigger;
const UISelectValue = SelectPrimitive.Value;
const UISelectIcon = Icon;
const UISelectOverlay = SelectPrimitive.Overlay;
const UISelectContent = SelectPrimitive.Content;
const UISelectLabel = SelectPrimitive.Label;
const UISelectItem = SelectPrimitive.Item;

const SelectPortal = SelectPrimitive.Portal;
const SelectViewport = SelectPrimitive.Viewport;
const SelectGroup = SelectPrimitive.Group;
const SelectItemIndicator = SelectPrimitive.ItemIndicator;
const SelectScrollUpButton = SelectPrimitive.ScrollUpButton;

const UISelectTriggerWithContext = withStyleContext(UISelectTrigger);

const SelectComp = React.forwardRef<
  React.ComponentRef<typeof UISelect>,
  ISelectCompProps
>(function SelectComp({ className, value, ...props }, ref) {
  return (
    <UISelect
      className={selectStyle({
        class: className,
      })}
      ref={ref}
      {...props}
      value={value as Option}
    />
  );
});

const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof UISelectTriggerWithContext>,
  ISelectTriggerProps
>(function SelectTrigger(
  { className, size = 'md', variant = 'outline', ...props },
  ref
) {
  return (
    <UISelectTriggerWithContext
      className={selectTriggerStyle({
        class: className,
        size,
        variant,
      })}
      ref={ref}
      context={{ size, variant }}
      {...props}
    />
  );
});

const SelectOverlay = React.forwardRef<
  React.ComponentRef<typeof UISelectOverlay>,
  ISelectOverlayProps
>(function SelectOverlay({ className, ...props }, ref) {
  return (
    <UISelectOverlay
      className={selectOverlayStyle({
        class: className,
      })}
      ref={ref}
      {...props}
    />
  );
});

const SelectContent = React.forwardRef<
  React.ComponentRef<typeof UISelectContent>,
  ISelectContentProps
>(function SelectContent({ className, ...props }, ref) {
  return (
    <UISelectContent
      {...props}
      className={selectContentStyle({
        class: className,
      })}
      ref={ref}
    />
  );
});

const SelectValue = React.forwardRef<
  React.ComponentRef<typeof UISelectValue>,
  ISelectValueProps
>(function SelectValue({ className, ...props }, ref) {
  const { size: parentSize } = useStyleContext();
  return (
    <UISelectValue
      className={selectValueStyle({
        class: className,
        parentVariants: {
          size: parentSize,
        },
      })}
      ref={ref}
      {...props}
    />
  );
});

const SelectIcon = React.forwardRef<
  React.ComponentRef<typeof UISelectIcon>,
  ISelectIconProps
>(function SelectIcon({ className, size, ...props }, ref) {
  return (
    <UISelectIcon
      className={selectIconStyle({
        class: className,
        size,
        parentVariants: {
          size,
        },
      })}
      ref={ref}
      {...props}
    />
  );
});

const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof UISelectLabel>,
  ISelectLabelProps
>(function SelectLabel({ className, ...props }, ref) {
  return (
    <UISelectLabel
      className={selectLabelStyle({
        class: className,
      })}
      ref={ref}
      {...props}
    />
  );
});

const SelectItem = React.forwardRef<
  React.ComponentRef<typeof UISelectItem>,
  ISelectItemProps
>(function SelectItem({ className, ...props }, ref) {
  return (
    <UISelectItem
      className={selectItemStyle({
        class: className,
      })}
      ref={ref}
      {...props}
    />
  );
});

SelectComp.displayName = 'SelectComp';
SelectTrigger.displayName = 'SelectTrigger';
SelectValue.displayName = 'SelectValue';
SelectIcon.displayName = 'SelectIcon';
SelectContent.displayName = 'SelectContent';
SelectOverlay.displayName = 'SelectOverlay';
SelectLabel.displayName = 'SelectLabel';
SelectItem.displayName = 'SelectItem';

export {
  UISelect,
  UISelectTriggerWithContext,
  UISelectValue,
  UISelectIcon,
  UISelectOverlay,
  UISelectContent,
  UISelectItem,
  UISelectLabel,
  SelectComp,
  SelectTrigger,
  SelectValue,
  SelectIcon,
  SelectContent,
  SelectPortal,
  SelectOverlay,
  SelectViewport,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectScrollUpButton,
  SelectItemIndicator,
};
