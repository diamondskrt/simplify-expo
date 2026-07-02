import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { FlatList } from 'react-native';

import { Icon } from '../../icon';
import { Pressable } from '../../pressable';
import { View } from '../../view';
import { themeItems } from '../config';
import { useThemeStore } from '../lib';
import type { IThemeItem } from '../model';

export function ThemeSwitcher() {
  const themeStore = useThemeStore();

  return (
    <FlatList<IThemeItem>
      data={themeItems}
      contentContainerClassName="flex-row gap-2"
      renderItem={({ item: themeItem }) => (
        <View
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full',
            themeStore.theme === themeItem.label && 'bg-muted'
          )}
        >
          <Pressable onPress={() => themeStore.setTheme(themeItem.label)}>
            <Icon
              as={themeItem.icon}
              className={cn(
                themeStore.theme === themeItem.label
                  ? 'text-muted-foreground'
                  : 'text-background-foreground'
              )}
            />
          </Pressable>
        </View>
      )}
      keyExtractor={(themeItem) => themeItem.label}
    />
  );
}
