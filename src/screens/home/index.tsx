import { Button, Host } from '@expo/ui';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WidgetCard } from '@/components/widget-card';
import { DotClockPreview } from '@/components/widget-previews/dot-clock-preview';
import { RetroCalendarPreview } from '@/components/widget-previews/retro-calendar-preview';
import { YearProgressPreview } from '@/components/widget-previews/year-progress-preview';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useWidgetPreferences } from '@/hooks/use-widget-preferences';
import { syncWidgets } from '@/services/widget-updater';
import {
  getDotClockProps,
  getRetroCalendarProps,
  getYearProgressProps,
  WIDGET_THEMES,
} from '@/utils/widget-data';

export function HomeScreen() {
  const appTheme = useTheme();
  const { ready, theme, themeId, selectTheme } = useWidgetPreferences();
  const [now, setNow] = useState(() => new Date());
  const [syncMessage, setSyncMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (ready) {
      void syncWidgets(now, theme);
    }
  }, [now, ready, theme]);

  const handleSync = async () => {
    const current = new Date();
    setNow(current);
    const result = await syncWidgets(current, theme);
    setSyncMessage(
      result === 'updated'
        ? 'Widgets updated on iOS.'
        : result === 'error'
          ? 'Widget sync failed. Reopen the app and try again.'
          : 'Live previews are ready. Native sync requires an iOS build.',
    );
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: appTheme.background }}
      contentContainerStyle={styles.content}>
      <ThemedView style={styles.hero}>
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
          title="Year Progress"
          description="Every day as a dot. Watch the year take shape."
          family="SMALL + MEDIUM">
          <YearProgressPreview props={getYearProgressProps(now, theme)} />
        </WidgetCard>
        <WidgetCard
          title="Retro Calendar"
          description="Your month at a glance, with today in focus."
          family="SMALL + MEDIUM">
          <RetroCalendarPreview props={getRetroCalendarProps(now, theme)} />
        </WidgetCard>
      </ThemedView>

      <ThemedView style={styles.syncSection}>
        <Host matchContents>
          <Button label="Sync widgets" onPress={handleSync} />
        </Host>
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
