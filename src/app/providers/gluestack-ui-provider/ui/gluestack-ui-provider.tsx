import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import type { ReactNode } from 'react';
import { type ViewProps } from 'react-native';

import type { ITheme } from '~/shared/ui';
import { PREFERRED_THEME, SafeAreaView, useTheme } from '~/shared/ui';

export function GluestackUIProvider({
  mode = PREFERRED_THEME,
  ...props
}: {
  mode?: ITheme;
  children?: ReactNode;
  style?: ViewProps['style'];
}) {
  const { styles } = useTheme();

  return (
    <SafeAreaView style={[styles, props.style]} className="h-full w-full">
      <OverlayProvider>
        <ToastProvider>{props.children}</ToastProvider>
      </OverlayProvider>
    </SafeAreaView>
  );
}
