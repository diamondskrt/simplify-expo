import { useColorScheme } from 'nativewind';
import { useEffect, useMemo } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import { PREFERRED_THEME, themeConfig } from '../config';
import { useThemeStore } from '../lib';

export function useTheme() {
  const { theme } = useThemeStore();
  const { colorScheme, setColorScheme } = useColorScheme();
  const systemColorScheme = useRNColorScheme();
  const styles = useMemo(() => themeConfig[colorScheme ?? PREFERRED_THEME], [colorScheme]);
  const backgroundColor = useMemo(() => `rgb(${styles['--color-background']})`, [styles]);

  useEffect(() => {
    if (theme === 'system') {
      setColorScheme(systemColorScheme ?? PREFERRED_THEME);
    } else {
      setColorScheme(theme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, systemColorScheme]);

  return {
    colorScheme,
    styles,
    backgroundColor,
  };
}
