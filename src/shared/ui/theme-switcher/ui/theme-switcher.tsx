import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { FlatList } from 'react-native';

import { HStack } from '../../h-stack';
import { PressableIcon } from '../../icon';
import { View } from '../../view';
import { themeItems } from '../config';
import { useThemeStore } from '../lib';
import type { IThemeItem } from '../model';

export function ThemeSwitcher() {
  const { setTheme, theme } = useThemeStore();

  return (
    <>
      <HStack className="rounded-full border border-muted p-0.5">
        <FlatList<IThemeItem>
          data={themeItems}
          renderItem={({ item: themeItem }) => (
            <View
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full',
                theme === themeItem.label && 'bg-muted',
              )}>
              <PressableIcon
                iconProps={{
                  as: themeItem.icon,
                  className:
                    theme === themeItem.label
                      ? 'text-muted-foreground'
                      : 'text-background-foreground',
                }}
                pressableProps={{ onPress: () => setTheme(themeItem.label) }}
              />
            </View>
          )}
          keyExtractor={(themeItem) => themeItem.label}
        />
      </HStack>
    </>
  );
}
