import { Stack } from 'expo-router';

import { useTheme } from '~/shared/hooks';
import { AuthLayout } from '~/widgets/layouts';

export default function AuthRouteLayout() {
  const { stackBackgroundColor } = useTheme();

  return (
    <AuthLayout>
      <Stack
        initialRouteName="sign-in"
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: stackBackgroundColor,
            flex: 1,
            justifyContent: 'center',
          },
        }}
      />
    </AuthLayout>
  );
}
