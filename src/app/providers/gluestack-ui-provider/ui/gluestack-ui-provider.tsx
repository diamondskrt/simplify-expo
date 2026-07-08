import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';

import { useTheme } from '~/shared/hooks';
import { View } from '~/shared/ui';

import type { IGluestackUIProviderProps } from '../model';

export function GluestackUIProvider({
  style,
  children,
}: IGluestackUIProviderProps) {
  const { themedColorScheme } = useTheme();

  return (
    <View style={[themedColorScheme, style]}>
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </View>
  );
}
