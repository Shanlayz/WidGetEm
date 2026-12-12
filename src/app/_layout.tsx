import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { LogBox, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { WeatherProvider } from '@/hooks/use-weather';
import { WidgetPreferencesProvider } from '@/hooks/use-widget-preferences';
import { ensureWidgetMaintenance } from '@/services/widget-maintenance';

SplashScreen.preventAutoHideAsync();
LogBox.ignoreLogs(['[Reanimated] Reduced motion setting is enabled on this device.']);

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    SpaceGrotesk: require('@/assets/fonts/SpaceGrotesk-Regular.ttf'),
    SpaceGroteskBold: require('@/assets/fonts/SpaceGrotesk-Bold.ttf'),
    Ndot47: require('@/assets/fonts/ndot-47-inspired-by-nothing.otf'),
  });

  useEffect(() => {
    void ensureWidgetMaintenance();
  }, []);

  if (!fontsLoaded) {
    return <AnimatedSplashOverlay />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <WidgetPreferencesProvider>
        <WeatherProvider>
          <AnimatedSplashOverlay />
          <AppTabs />
        </WeatherProvider>
      </WidgetPreferencesProvider>
    </ThemeProvider>
  );
}
