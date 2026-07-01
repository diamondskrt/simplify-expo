import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { GestureResponderEvent, ViewStyle } from 'react-native';

import type { IIConProps } from '../../icon';
import type { Pressable } from '../../pressable';
import type { View } from '../../view';
import type { menuItemLabelStyle, menuItemStyle, menuStyle } from '../config';
import type { UIMenu } from '../ui';

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IMenuItemProps = VariantProps<typeof menuItemStyle> & {
  className?: string;
} & React.ComponentPropsWithoutRef<typeof Pressable>;

type IMenuCompProps = React.ComponentProps<typeof UIMenu> &
  VariantProps<typeof menuStyle> & { className?: string };

type IMenuItemLabelProps = React.ComponentProps<typeof UIMenu.ItemLabel> &
  VariantProps<typeof menuItemLabelStyle> & { className?: string };

interface IMenuItem {
  label: string;
  value: string;
  prependIcon?: Omit<IIConProps, 'size'>;
  appendIcon?: Omit<IIConProps, 'size'>;
}

type IMenuProps = IMenuCompProps & {
  items: IMenuItem[];
  menuItemProps?: Omit<IMenuItemProps, 'onPress' | 'disabled'>;
  menuItemLabelProps?: Omit<IMenuItemLabelProps, 'size'>;
  onSelect?: (value: string, event: GestureResponderEvent) => void;
};

export type {
  IMotionViewProps,
  IMenuItemProps,
  IMenuCompProps,
  IMenuItemLabelProps,
  IMenuProps,
  IMenuItem,
};
