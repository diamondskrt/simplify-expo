import { Stack } from 'expo-router';

import { useTheme } from '~/shared/ui';
import { AuthLayout } from '~/widgets/layouts';

export default function AuthRouteLayout() {
  const { backgroundColor } = useTheme();

  return (
    <AuthLayout>
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor } }}
        initialRouteName="sign-in"
      />
    </AuthLayout>
  );
}
