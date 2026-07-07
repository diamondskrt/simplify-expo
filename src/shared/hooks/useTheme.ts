import { useColorScheme as useRNColorScheme } from 'react-native';

import {
  DARK_BACKGROUND_COLOR,
  LIGHT_BACKGROUND_COLOR,
  themeConfig,
} from '../config';

export function useTheme() {
  const systemColorScheme = useRNColorScheme();
  const currentTheme = systemColorScheme ?? 'dark';
  const stackBackgroundColor =
    systemColorScheme === 'light'
      ? LIGHT_BACKGROUND_COLOR
      : DARK_BACKGROUND_COLOR;

  const themedColorScheme = themeConfig[currentTheme];

  return {
    theme: currentTheme,
    LIGHT_BACKGROUND_COLOR,
    DARK_BACKGROUND_COLOR,
    stackBackgroundColor,
    themedColorScheme,
  };
}
