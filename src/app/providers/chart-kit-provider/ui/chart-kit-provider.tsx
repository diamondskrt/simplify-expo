import type { ReactNode } from 'react';
import { ChartKitProvider } from 'react-native-chart-kit/v2';

import { useChartKitUIProvider } from '../hooks/useChartKitUIProvider';

export function ChartKitUIProvider({ children }: { children: ReactNode }) {
  const { theme, acme } = useChartKitUIProvider();

  return (
    <ChartKitProvider mode={theme} preset="acme" presets={{ acme }}>
      {children}
    </ChartKitProvider>
  );
}
