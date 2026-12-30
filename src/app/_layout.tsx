import { BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed/600SemiBold';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Appearance, Platform } from 'react-native';

import { DialogHost } from '@/components/DialogHost';
import { fonts } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
import { loadAppState, useAppState } from '@/state/store';

// Rejects when the splash screen is already hidden, which is harmless.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const colors = useColors();
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
  });
  const strings = useStrings();
  const theme = useAppState((state) => state.settings.theme);
  const isStateLoaded = useAppState((state) => state.isLoaded);
  const isReady = isStateLoaded && (fontsLoaded || fontError !== null);

  useEffect(() => {
    loadAppState();
  }, []);

  useEffect(() => {
    // Keyboards and other native UI follow the theme too. Not available on the web.
    if (Platform.OS !== 'web') Appearance.setColorScheme(theme);
  }, [theme]);

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync().catch(() => {});
  }, [isReady]);

  if (!isReady) return null;

  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontFamily: fonts.semiBold, fontSize: 20 },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: strings.tabs.home }} />
        <Stack.Screen name="hero/[id]" options={{ title: '' }} />
        <Stack.Screen name="result" options={{ title: strings.results.createTitle }} />
        <Stack.Screen
          name="workout"
          options={{ headerShown: false, gestureEnabled: false, animation: 'fade' }}
        />
        <Stack.Screen name="+not-found" options={{ headerShown: false }} />
      </Stack>
      <DialogHost />
    </>
  );
}
