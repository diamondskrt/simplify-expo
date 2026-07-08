import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { Option } from '@rn-primitives/select';
import type { Control, FieldValues, Path } from 'react-hook-form';

import type {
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
  UISelect,
  UISelectContent,
  UISelectIcon,
  UISelectItem,
  UISelectLabel,
  UISelectOverlay,
  UISelectTriggerWithContext,
  UISelectValue,
} from '../ui';

type ISelectCompProps = VariantProps<typeof selectStyle> &
  Omit<React.ComponentProps<typeof UISelect>, 'className' | 'value'> & {
    className?: string;
    value?: Option | null;
  };

type ISelectTriggerProps = VariantProps<typeof selectTriggerStyle> &
  Omit<React.ComponentProps<typeof UISelectTriggerWithContext>, 'className'> & {
    className?: string;
  };

type ISelectValueProps = VariantProps<typeof selectValueStyle> &
  Omit<React.ComponentProps<typeof UISelectValue>, 'className'> & {
    className?: string;
  };

type ISelectIconProps = VariantProps<typeof selectIconStyle> &
  Omit<React.ComponentProps<typeof UISelectIcon>, 'className'> & {
    className?: string;
  };

type ISelectOverlayProps = VariantProps<typeof selectOverlayStyle> &
  Omit<React.ComponentProps<typeof UISelectOverlay>, 'className'> & {
    className?: string;
  };

type ISelectContentProps = VariantProps<typeof selectContentStyle> &
  Omit<React.ComponentProps<typeof UISelectContent>, 'className'> & {
    className?: string;
  };

type ISelectLabelProps = VariantProps<typeof selectLabelStyle> &
  Omit<React.ComponentProps<typeof UISelectLabel>, 'className'> & {
    className?: string;
  };

type ISelectItemProps = VariantProps<typeof selectItemStyle> &
  Omit<React.ComponentProps<typeof UISelectItem>, 'className'> & {
    className?: string;
  };

type ISelectProps = Omit<ISelectCompProps, 'value' | 'onValueChange'> & {
  items?: ISelectItemProps[];
  placeholder?: string;
  value?: string;
  selectContentProps?: ISelectContentProps;
  onValueChange?: (value: string) => void;
};

interface ICSelectProps<T extends FieldValues> extends Omit<
  ISelectProps,
  'selectedValue' | 'onValueChange' | 'onBlur'
> {
  control: Control<T>;
  name: Path<T>;
}

export type {
  ISelectCompProps,
  ISelectTriggerProps,
  ISelectValueProps,
  ISelectIconProps,
  ISelectOverlayProps,
  ISelectContentProps,
  ISelectLabelProps,
  ISelectItemProps,
  ISelectProps,
  ICSelectProps,
};
