import { ApolloProvider } from '@apollo/client/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { EventProvider } from 'react-native-outside-press';

import { ChartKitUIProvider, GluestackUIProvider } from '~/app/providers';
import { apolloClient, queryClient, useAuth, useHydration } from '~/shared/api';
import { useTheme } from '~/shared/ui';

import '../global.css';

void SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { isSignedIn } = useAuth();
  const { stackBackgroundColor } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: stackBackgroundColor },
      }}
    >
      <Stack.Protected guard={Boolean(isSignedIn)}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'sans-black': require('~/assets/fonts/Roboto/Roboto-Black.ttf'),
    'sans-bold': require('~/assets/fonts/Roboto/Roboto-Bold.ttf'),
    'sans-extrabold': require('~/assets/fonts/Roboto/Roboto-ExtraBold.ttf'),
    'sans-extralight': require('~/assets/fonts/Roboto/Roboto-ExtraLight.ttf'),
    'sans-light': require('~/assets/fonts/Roboto/Roboto-Light.ttf'),
    'sans-medium': require('~/assets/fonts/Roboto/Roboto-Medium.ttf'),
    'sans-regular': require('~/assets/fonts/Roboto/Roboto-Regular.ttf'),
    'sans-semibold': require('~/assets/fonts/Roboto/Roboto-SemiBold.ttf'),
    'sans-thin': require('~/assets/fonts/Roboto/Roboto-Thin.ttf'),
  });

  const { isHydrated } = useHydration();

  useEffect(() => {
    if ((loaded || error) && isHydrated) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error, isHydrated]);

  if ((!loaded && !error) || !isHydrated) {
    return null;
  }

  return (
    <EventProvider>
      <ApolloProvider client={apolloClient}>
        <QueryClientProvider client={queryClient}>
          <GluestackUIProvider>
            <ChartKitUIProvider>
              <RootNavigator />
            </ChartKitUIProvider>
          </GluestackUIProvider>
        </QueryClientProvider>
      </ApolloProvider>
    </EventProvider>
  );
}
