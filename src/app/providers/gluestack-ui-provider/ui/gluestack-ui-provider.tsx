import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import type { ReactNode } from 'react';

import { SafeAreaView, useTheme, type ViewProps } from '~/shared/ui';

export function GluestackUIProvider({
  ...props
}: {
  children?: ReactNode;
  style?: ViewProps['style'];
}) {
  const { themedColorScheme } = useTheme();

  return (
    <SafeAreaView
      style={[themedColorScheme, props.style]}
      className="h-full w-full"
    >
      <OverlayProvider>
        <ToastProvider>{props.children}</ToastProvider>
      </OverlayProvider>
    </SafeAreaView>
  );
}
