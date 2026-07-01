import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import type {
  checkboxIconStyle,
  checkboxIndicatorStyle,
  checkboxLabelStyle,
  checkboxStyle,
} from '../config';
import type { UICheckbox } from '../ui';

type ICheckboxProps = React.ComponentPropsWithoutRef<typeof UICheckbox> &
  VariantProps<typeof checkboxStyle>;

type ICheckboxIndicatorProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Indicator
> &
  VariantProps<typeof checkboxIndicatorStyle>;

type ICheckboxLabelProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Label
> &
  VariantProps<typeof checkboxLabelStyle>;

type ICheckboxIconProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Icon
> &
  VariantProps<typeof checkboxIconStyle>;

export type {
  ICheckboxProps,
  ICheckboxIndicatorProps,
  ICheckboxLabelProps,
  ICheckboxIconProps,
};
