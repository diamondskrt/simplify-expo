import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type { MotionComponentProps } from '@legendapp/motion';
import type { Control, FieldValues, Path } from 'react-hook-form';
import type { ViewStyle } from 'react-native';

import type { Pressable } from '../../pressable';
import type { View } from '../../view';
import type {
  actionsheetBackdropStyle,
  actionsheetContentStyle,
  actionsheetDragIndicatorStyle,
  actionsheetDragIndicatorWrapperStyle,
  actionsheetFlatListStyle,
  actionsheetIconStyle,
  actionsheetItemStyle,
  actionsheetItemTextStyle,
  actionsheetScrollViewStyle,
  actionsheetSectionHeaderTextStyle,
  actionsheetSectionListStyle,
  actionsheetStyle,
  actionsheetVirtualizedListStyle,
  selectIconStyle,
  selectInputStyle,
  selectStyle,
  selectTriggerStyle,
} from '../config';
import type { UIActionsheet, UISelect } from '../ui';

interface ISelectItem {
  label: string;
  value: string;
}

type ISelectProps = ISelectCompProps & {
  items?: ISelectItem[];
  triggerProps?: ISelectTriggerProps;
  selectInputProps?: ISelectInputProps;
};

interface ICSelectProps<T extends FieldValues> extends Omit<
  ISelectProps,
  'selectedValue' | 'onValueChange' | 'onBlur'
> {
  control: Control<T>;
  name: Path<T>;
}

type ISelectCompProps = VariantProps<typeof selectStyle> &
  React.ComponentProps<typeof UISelect> & { className?: string };

type ISelectTriggerProps = VariantProps<typeof selectTriggerStyle> &
  React.ComponentProps<typeof UISelect.Trigger> & { className?: string };

type ISelectInputProps = VariantProps<typeof selectInputStyle> &
  React.ComponentProps<typeof UISelect.Input> & { className?: string };

type ISelectIconProps = VariantProps<typeof selectIconStyle> &
  React.ComponentProps<typeof UISelect.Icon> & { className?: string };

// actionsheet types

type IAnimatedPressableProps = React.ComponentProps<typeof Pressable> &
  MotionComponentProps<typeof Pressable, ViewStyle, unknown, unknown, unknown>;

type IMotionViewProps = React.ComponentProps<typeof View> &
  MotionComponentProps<typeof View, ViewStyle, unknown, unknown, unknown>;

type IActionsheetProps = VariantProps<typeof actionsheetStyle> &
  React.ComponentProps<typeof UIActionsheet> & { className?: string };

type IActionsheetContentProps = VariantProps<typeof actionsheetContentStyle> &
  React.ComponentProps<typeof UIActionsheet.Content> & { className?: string };

type IActionsheetItemProps = VariantProps<typeof actionsheetItemStyle> &
  React.ComponentProps<typeof UIActionsheet.Item> & { className?: string };

type IActionsheetItemTextProps = VariantProps<typeof actionsheetItemTextStyle> &
  React.ComponentProps<typeof UIActionsheet.ItemText> & { className?: string };

type IActionsheetDragIndicatorProps = VariantProps<
  typeof actionsheetDragIndicatorStyle
> &
  React.ComponentProps<typeof UIActionsheet.DragIndicator> & {
    className?: string;
  };

type IActionsheetDragIndicatorWrapperProps = VariantProps<
  typeof actionsheetDragIndicatorWrapperStyle
> &
  React.ComponentProps<typeof UIActionsheet.DragIndicatorWrapper> & {
    className?: string;
  };

type IActionsheetBackdropProps = VariantProps<typeof actionsheetBackdropStyle> &
  React.ComponentProps<typeof UIActionsheet.Backdrop> & {
    className?: string;
  };

type IActionsheetScrollViewProps = VariantProps<
  typeof actionsheetScrollViewStyle
> &
  React.ComponentProps<typeof UIActionsheet.ScrollView> & {
    className?: string;
  };

type IActionsheetVirtualizedListProps = VariantProps<
  typeof actionsheetVirtualizedListStyle
> &
  React.ComponentProps<typeof UIActionsheet.VirtualizedList> & {
    className?: string;
  };

type IActionsheetFlatListProps = VariantProps<typeof actionsheetFlatListStyle> &
  React.ComponentProps<typeof UIActionsheet.FlatList> & {
    className?: string;
  };

type IActionsheetSectionListProps = VariantProps<
  typeof actionsheetSectionListStyle
> &
  React.ComponentProps<typeof UIActionsheet.SectionList> & {
    className?: string;
  };

type IActionsheetSectionHeaderTextProps = VariantProps<
  typeof actionsheetSectionHeaderTextStyle
> &
  React.ComponentProps<typeof UIActionsheet.SectionHeaderText> & {
    className?: string;
  };

type IActionsheetIconProps = VariantProps<typeof actionsheetIconStyle> &
  React.ComponentProps<typeof UIActionsheet.Icon> & {
    className?: string;
    as?: React.ElementType;
  };

export type {
  ISelectProps,
  ICSelectProps,
  ISelectCompProps,
  ISelectTriggerProps,
  ISelectInputProps,
  ISelectIconProps,
  IAnimatedPressableProps,
  IMotionViewProps,
  IActionsheetProps,
  IActionsheetContentProps,
  IActionsheetItemProps,
  IActionsheetItemTextProps,
  IActionsheetDragIndicatorProps,
  IActionsheetDragIndicatorWrapperProps,
  IActionsheetBackdropProps,
  IActionsheetScrollViewProps,
  IActionsheetVirtualizedListProps,
  IActionsheetFlatListProps,
  IActionsheetSectionListProps,
  IActionsheetSectionHeaderTextProps,
  IActionsheetIconProps,
};
