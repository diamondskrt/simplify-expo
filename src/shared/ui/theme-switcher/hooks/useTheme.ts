import { useColorScheme } from 'nativewind';
import { useEffect } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import {
  DARK_BACKGROUND_COLOR,
  LIGHT_BACKGROUND_COLOR,
  PREFERRED_THEME,
  themeConfig,
} from '../config';
import { useThemeStore } from '../lib';

export function useTheme() {
  const themeStore = useThemeStore();
  const { colorScheme, setColorScheme } = useColorScheme();
  const systemColorScheme = useRNColorScheme();
  const currentTheme = colorScheme ?? PREFERRED_THEME;
  const themedColorScheme = themeConfig[currentTheme];
  const stackBackgroundColor =
    colorScheme === 'light' ? LIGHT_BACKGROUND_COLOR : DARK_BACKGROUND_COLOR;

  useEffect(() => {
    if (themeStore.theme === 'system') {
      setColorScheme(systemColorScheme ?? PREFERRED_THEME);
    } else {
      setColorScheme(themeStore.theme);
    }
  }, [themeStore.theme, setColorScheme, systemColorScheme]);

  return {
    theme: currentTheme,
    themedColorScheme,
    stackBackgroundColor,
    LIGHT_BACKGROUND_COLOR,
    DARK_BACKGROUND_COLOR,
  };
}
