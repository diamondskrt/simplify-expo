import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import type {
  FlatListProps,
  ListRenderItemInfo,
  VirtualizedListProps,
} from 'react-native';

import type { flatListStyle } from '../config';

type ListRenderItemWithOptions<ItemT> = (
  info: ListRenderItemInfo<ItemT>,
  options: {
    className: string;
  }
) => React.ReactElement | null;

type IFlatListProps<ItemT> = Omit<FlatListProps<ItemT>, 'renderItem'> & {
  renderItem?: VirtualizedListProps<ItemT>['renderItem'];
  renderItemWithOptions?: ListRenderItemWithOptions<ItemT> | null | undefined;
  options: VariantProps<typeof flatListStyle>;
};

export type { IFlatListProps };
