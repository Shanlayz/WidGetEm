import { Button, Host } from '@expo/ui';
import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  CurrentWeatherPreview,
  HourlyForecastPreview,
  SunTimesPreview,
  WeeklyWeatherPreview,
} from '@/components/weather-previews';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useWeather } from '@/hooks/use-weather';
import { useWidgetPreferences } from '@/hooks/use-widget-preferences';
import {
  getCurrentWeatherProps,
  getHourlyForecastProps,
  getSunTimesProps,
  getWeeklyWeatherProps,
} from '@/utils/weather-data';

export function WeatherScreen() {
  const appTheme = useTheme();
  const { theme } = useWidgetPreferences();
  const { weather, status, errorMessage, refresh, useFallback, syncTheme } = useWeather();

  useEffect(() => {
    syncTheme(theme);
  }, [syncTheme, theme]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: appTheme.background }}
      contentContainerStyle={styles.content}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>Weather, without the noise.</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Live conditions, forecasts, and golden-hour times powered by Open-Meteo. No account or API key.
        </ThemedText>
      </ThemedView>

      {status === 'loading' || status === 'idle' ? (
        <ThemedView type="backgroundElement" style={styles.messageCard}>
          <ThemedText style={styles.messageTitle}>Finding your weather…</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            Location and forecast data are loading.
          </ThemedText>
        </ThemedView>
      ) : null}

      {status === 'denied' ? (
        <ThemedView type="backgroundElement" style={styles.messageCard}>
          <ThemedText style={styles.messageTitle}>Location is off</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            Enable location for local weather, or continue with Kuala Lumpur.
          </ThemedText>
          <Host matchContents>
            <Button label="Use Kuala Lumpur" onPress={useFallback} />
          </Host>
          <Host matchContents>
            <Button label="Try location again" onPress={refresh} variant="outlined" />
          </Host>
        </ThemedView>
      ) : null}

      {status === 'error' ? (
        <ThemedView type="backgroundElement" style={styles.messageCard}>
          <ThemedText style={styles.messageTitle}>Weather couldn’t load</ThemedText>
          <ThemedText themeColor="textSecondary" type="small" selectable>
            {errorMessage}
          </ThemedText>
          <Host matchContents>
            <Button label="Try again" onPress={refresh} />
          </Host>
          <Host matchContents>
            <Button label="Use Kuala Lumpur" onPress={useFallback} variant="outlined" />
          </Host>
        </ThemedView>
      ) : null}

      {weather && status === 'success' ? (
        <ThemedView style={styles.section}>
          <CurrentWeatherPreview props={getCurrentWeatherProps(weather, theme)} />
          <HourlyForecastPreview props={getHourlyForecastProps(weather, theme)} />
          <WeeklyWeatherPreview props={getWeeklyWeatherProps(weather, theme)} />
          <SunTimesPreview props={getSunTimesProps(weather, theme)} />
          <ThemedView style={styles.refreshSection}>
            <Host matchContents>
              <Button label="Refresh weather" onPress={refresh} />
            </Host>
            <ThemedText themeColor="textSecondary" type="small" style={styles.refreshText}>
              Updates also refresh your Home Screen weather widgets.
            </ThemedText>
          </ThemedView>
        </ThemedView>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: 'center',
    gap: Spacing.five,
    maxWidth: 680,
    paddingHorizontal: Spacing.four,
    paddingTop: process.env.EXPO_OS === 'web' ? Spacing.six : Spacing.four,
    paddingBottom: 120,
    width: '100%',
  },
  header: {
    gap: Spacing.three,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 25,
  },
  section: {
    gap: Spacing.three,
  },
  messageCard: {
    alignItems: 'flex-start',
    borderRadius: 18,
    borderCurve: 'continuous',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  messageTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  refreshSection: {
    alignItems: 'center',
    gap: Spacing.three,
    paddingTop: Spacing.two,
  },
  refreshText: {
    textAlign: 'center',
  },
});
