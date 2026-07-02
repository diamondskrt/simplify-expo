import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';

import { SafeAreaView, useTheme } from '~/shared/ui';

import type { IGluestackUIProviderProps } from '../model';

export function GluestackUIProvider({
  style,
  children,
}: IGluestackUIProviderProps) {
  const { themedColorScheme } = useTheme();

  return (
    <SafeAreaView style={[themedColorScheme, style]} className="h-full w-full">
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </SafeAreaView>
  );
}
