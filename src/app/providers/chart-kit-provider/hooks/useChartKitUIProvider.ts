import { createChartPreset } from 'react-native-chart-kit/v2';

import { useTheme } from '~/shared/hooks';

export function useChartKitUIProvider() {
  const { theme, LIGHT_BACKGROUND_COLOR, DARK_BACKGROUND_COLOR } = useTheme();
  const acme = createChartPreset({
    light: {
      background: LIGHT_BACKGROUND_COLOR,
      grid: LIGHT_BACKGROUND_COLOR,
      plotBackground: LIGHT_BACKGROUND_COLOR,
    },
    dark: {
      background: DARK_BACKGROUND_COLOR,
      grid: DARK_BACKGROUND_COLOR,
      plotBackground: DARK_BACKGROUND_COLOR,
    },
  });

  return {
    theme,
    acme,
  };
}
