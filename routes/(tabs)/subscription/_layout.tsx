import { Stack } from 'expo-router';

import { useTheme } from '~/shared/ui';

export default function SubscriptionRouteLayout() {
  const { backgroundColor } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor },
      }}
      initialRouteName="list"
    />
  );
}
