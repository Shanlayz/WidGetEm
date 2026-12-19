import { Image } from 'expo-image';

import { ThemedButton } from '@/components/themed-button';
import { useEffect, useState } from 'react';
import { AppState, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WidgetCard } from '@/components/widget-card';
import {
  CurrentWeatherPreview,
  HourlyForecastPreview,
  LockWeatherPreview,
  ModernWeatherCalendarPreview,
  SunTimesPreview,
  WeeklyWeatherPreview,
} from '@/components/weather-previews';
import { DayloaderPreview } from '@/components/widget-previews/dayloader-preview';
import {
  LockCalendarPreview,
  LockClockPreview,
  LockYearProgressPreview,
} from '@/components/widget-previews/lock-previews';
import { DotClockPreview } from '@/components/widget-previews/dot-clock-preview';
import { MinimalCalendarPreview } from '@/components/widget-previews/minimal-calendar-preview';
import { MinimalDateTimePreview } from '@/components/widget-previews/minimal-date-time-preview';
import { MonthProgressPreview } from '@/components/widget-previews/month-progress-preview';
import { MorseClockPreview } from '@/components/widget-previews/morse-clock-preview';
import { RetroCalendarPreview } from '@/components/widget-previews/retro-calendar-preview';
import { YearProgressPreview } from '@/components/widget-previews/year-progress-preview';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useWeather } from '@/hooks/use-weather';
import { useWidgetPreferences } from '@/hooks/use-widget-preferences';
import { getLastWeatherSyncError, syncWeatherWidgets } from '@/services/weather-updater';
import { getLastWidgetSyncError, syncWidgets } from '@/services/widget-updater';
import {
  getCurrentWeatherProps,
  getHourlyForecastProps,
  getLockWeatherProps,
  getModernWeatherCalendarProps,
  getSunTimesProps,
  getWeeklyWeatherProps,
} from '@/utils/weather-data';
import {
  getDayloaderProps,
  getDotClockProps,
  getMinimalCalendarProps,
  getMinimalDateTimeProps,
  getMonthProgressProps,
  getMorseClockProps,
  getRetroCalendarProps,
  getYearProgressProps,
  WIDGET_THEMES,
} from '@/utils/widget-data';

export function HomeScreen() {
  const appTheme = useTheme();
  const { weather, syncTheme } = useWeather();
  const { ready, theme, themeId, selectTheme } = useWidgetPreferences();
  const [now, setNow] = useState(() => new Date());
  const [syncMessage, setSyncMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }

    const synchronize = () => {
      setNow(new Date());
      void syncWidgets(new Date(), theme);
    };
    synchronize();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        synchronize();
      }
    });
    return () => subscription.remove();
  }, [ready, theme]);

  useEffect(() => {
    syncTheme(theme);
  }, [syncTheme, theme]);

  const handleSync = async () => {
    const current = new Date();
    setNow(current);
    const [coreResult, weatherResult] = await Promise.all([
      syncWidgets(current, theme),
      weather ? syncWeatherWidgets(weather, theme) : Promise.resolve('unavailable'),
    ]);
    const error =
      coreResult === 'error'
        ? getLastWidgetSyncError()
        : weatherResult === 'error'
          ? getLastWeatherSyncError()
          : '';
    setSyncMessage(
      error
        ? `Widget sync failed: ${error}`
        : coreResult === 'updated' || weatherResult === 'updated'
          ? 'Widgets updated on iOS.'
          : 'Live previews are ready. Native sync requires an iOS build.',
    );
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: appTheme.background }}
      contentContainerStyle={styles.content}>
      <ThemedView style={styles.hero}>
        <Image source={require('@/assets/images/void-app-icon-final.png')} style={styles.appIcon} />
        <ThemedView type="backgroundSelected" style={styles.freeBadge}>
          <ThemedText style={styles.freeText}>FREE FOREVER</ThemedText>
        </ThemedView>
        <ThemedText style={styles.heroTitle}>Small widgets.{`\n`}Big calm.</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.heroCopy}>
          Retro clocks, quiet calendars, and year progress—customized to match your screen. No ads,
          accounts, or purchases.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Make it yours</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.themeRow}>
            {WIDGET_THEMES.map((option) => {
              const selected = option.id === themeId;
              return (
                <Pressable
                  key={option.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`Use ${option.name} theme`}
                  onPress={() => selectTheme(option.id)}
                  style={[
                    styles.themeButton,
                    {
                      backgroundColor: selected ? option.accent : appTheme.backgroundElement,
                      borderColor: selected ? option.accent : appTheme.backgroundSelected,
                    },
                  ]}>
                  <View style={[styles.themeDot, { backgroundColor: option.background }]} />
                  <ThemedText
                    style={{ color: selected ? option.background : appTheme.text }}
                    type="smallBold">
                    {option.name}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>The collection</ThemedText>
        <WidgetCard
          title="Dot Clock"
          description="A tiny dot-matrix clock for quiet moments."
          family="SMALL + MEDIUM">
          <DotClockPreview props={getDotClockProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Morse Clock"
          description="Time translated into dots and dashes."
          family="SMALL + MEDIUM">
          <MorseClockPreview props={getMorseClockProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Minimal Date Time"
          description="Just the time and date, with one accent."
          family="SMALL + MEDIUM">
          <MinimalDateTimePreview props={getMinimalDateTimeProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Dayloader"
          description="Twenty-four hours, one dot at a time."
          family="SMALL + MEDIUM">
          <DayloaderPreview props={getDayloaderProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Year Progress"
          description="Every day as a dot. Watch the year take shape."
          family="SMALL + MEDIUM">
          <YearProgressPreview props={getYearProgressProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Month Progress"
          description="Watch the current month fill in."
          family="SMALL + MEDIUM">
          <MonthProgressPreview props={getMonthProgressProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Minimal Calendar"
          description="Two quiet weeks with today highlighted."
          family="SMALL + MEDIUM">
          <MinimalCalendarPreview props={getMinimalCalendarProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Retro Calendar"
          description="Your month at a glance, with today in focus."
          family="SMALL + MEDIUM">
          <RetroCalendarPreview props={getRetroCalendarProps(now, theme)} />
        </WidgetCard>
      </ThemedView>

      {weather ? (
        <ThemedView style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Weather collection</ThemedText>
          <WidgetCard
            title="Current Weather"
            description="Live conditions, feels-like temperature, and daily range."
            family="SMALL + MEDIUM">
            <CurrentWeatherPreview props={getCurrentWeatherProps(weather, theme)} />
          </WidgetCard>
          <WidgetCard
            title="Modern Weather Calendar"
            description="Current time, local weather, and this week in one card."
            family="MEDIUM">
            <ModernWeatherCalendarPreview
              props={getModernWeatherCalendarProps(weather, theme, now)}
            />
          </WidgetCard>
          <WidgetCard
            title="Hourly Forecast"
            description="The next few hours with precipitation chance."
            family="SMALL + MEDIUM">
            <HourlyForecastPreview props={getHourlyForecastProps(weather, theme)} />
          </WidgetCard>
          <WidgetCard
            title="Weekly Weather"
            description="A quiet look at the days ahead."
            family="SMALL + MEDIUM">
            <WeeklyWeatherPreview props={getWeeklyWeatherProps(weather, theme)} />
          </WidgetCard>
          <WidgetCard
            title="Sun Times"
            description="Sunrise, sunset, and golden-hour windows."
            family="SMALL + MEDIUM">
            <SunTimesPreview props={getSunTimesProps(weather, theme)} />
          </WidgetCard>
          <WidgetCard
            title="Lock Screen Weather"
            description="Current conditions in accessory sizes."
            family="CIRCULAR + RECT + INLINE">
            <LockWeatherPreview props={getLockWeatherProps(weather, theme)} />
          </WidgetCard>
        </ThemedView>
      ) : null}

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Lock Screen collection</ThemedText>
        <WidgetCard
          title="Lock Screen Clock"
          description="Time and date in accessory sizes."
          family="CIRCULAR + RECT + INLINE">
          <LockClockPreview props={getDotClockProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Lock Screen Year Progress"
          description="Your year as a percentage, right on your Lock Screen."
          family="CIRCULAR + RECT + INLINE">
          <LockYearProgressPreview props={getYearProgressProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Lock Screen Calendar"
          description="Today and this month without unlocking."
          family="CIRCULAR + RECT + INLINE">
          <LockCalendarPreview props={getRetroCalendarProps(now, theme)} />
        </WidgetCard>
      </ThemedView>

      <ThemedView style={styles.syncSection}>
        <ThemedButton label="Sync widgets" onPress={handleSync} />
        {syncMessage ? (
          <ThemedText themeColor="textSecondary" type="small" style={styles.syncMessage}>
            {syncMessage}
          </ThemedText>
        ) : null}
        <ThemedText themeColor="textSecondary" type="small" style={styles.syncMessage}>
          Previews update live here. Home Screen widgets sync when Widgetem runs in a native iOS
          build.
        </ThemedText>
      </ThemedView>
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
  hero: {
    gap: Spacing.three,
    paddingTop: Spacing.four,
  },
  appIcon: {
    borderRadius: 12,
    height: 48,
    width: 48,
  },
  freeBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  freeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.5,
    lineHeight: 46,
  },
  heroCopy: {
    fontSize: 17,
    lineHeight: 25,
    maxWidth: 520,
  },
  section: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  themeRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingInlineEnd: Spacing.four,
  },
  themeButton: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  themeDot: {
    borderRadius: 6,
    height: 12,
    width: 12,
  },
  syncSection: {
    alignItems: 'center',
    gap: Spacing.three,
    paddingTop: Spacing.two,
  },
  syncMessage: {
    lineHeight: 20,
    textAlign: 'center',
  },
});
