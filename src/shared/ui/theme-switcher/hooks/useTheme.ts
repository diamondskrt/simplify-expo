import { useColorScheme } from 'nativewind';
import { useEffect } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import { PREFERRED_THEME, themeConfig } from '../config';
import { useThemeStore } from '../lib';

export function useTheme() {
  const themeStore = useThemeStore();
  const { colorScheme, setColorScheme } = useColorScheme();
  const systemColorScheme = useRNColorScheme();
  const themedColorScheme = themeConfig[colorScheme ?? PREFERRED_THEME];
  const stackBackgroundColor = colorScheme === 'light' ? '#FFFFFF' : '#242528';

  useEffect(() => {
    if (themeStore.theme === 'system') {
      setColorScheme(systemColorScheme ?? PREFERRED_THEME);
    } else {
      setColorScheme(themeStore.theme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeStore.theme]);

  return {
    themedColorScheme,
    stackBackgroundColor,
  };
}
