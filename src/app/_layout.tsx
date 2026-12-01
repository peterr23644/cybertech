import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { ConfigErrorScreen } from '@/components/config-error-screen';
import { ErrorBoundary } from '@/components/error-boundary';

SplashScreen.preventAutoHideAsync();

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

function RootLayoutNav() {
  const { isLoaded: authLoaded } = useAuth();
  const [fontsLoaded] = useFonts({});
  const ready = authLoaded && fontsLoaded;

  return (
    <>
      <AnimatedSplashOverlay ready={ready} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function RootLayout() {
  if (!publishableKey) {
    SplashScreen.hideAsync().catch(() => {});
    return <ConfigErrorScreen missingVariable="EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY" />;
  }

  return (
    <ErrorBoundary>
      <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
        <RootLayoutNav />
      </ClerkProvider>
    </ErrorBoundary>
  );
}
