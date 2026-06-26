import { cn } from '@gluestack-ui/utils/nativewind-utils';
import React from 'react';
import { FlatList as RNFlatList } from 'react-native';

import { flatListStyle } from '../config';
import type { IFlatListProps } from '../model';

export function FlatList<ItemT>({
  renderItem,
  renderItemWithOptions,
  options,
  ...props
}: IFlatListProps<ItemT>) {
  return (
    <RNFlatList
      {...props}
      renderItem={(info) => {
        return (
          renderItem?.(info) ??
          renderItemWithOptions?.(info, {
            className: cn(
              info.index &&
                options &&
                flatListStyle({
                  horizontal: options.horizontal ?? false,
                  space: options.space,
                  className: options.className,
                })
            ),
          }) ??
          null
        );
      }}
    />
  );
}
