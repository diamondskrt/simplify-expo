import { Stack } from 'expo-router';

import { useTheme } from '~/shared/ui';

export default function SubscriptionRouteLayout() {
  const { stackBackgroundColor } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: stackBackgroundColor },
      }}
      initialRouteName="list"
    />
  );
}
