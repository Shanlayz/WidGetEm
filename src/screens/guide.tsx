import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

function Step({ number, title, children }: { number: string; title: string; children: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.step}>
      <ThemedView type="backgroundSelected" style={styles.stepNumber}>
        <ThemedText style={styles.stepNumberText}>{number}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepCopy}>
        <ThemedText style={styles.stepTitle}>{title}</ThemedText>
        <ThemedText themeColor="textSecondary" type="small">
          {children}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

export function GuideScreen() {
  const theme = useTheme();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>Put calm on your screen.</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Widgetem works in the app for previews and on your iPhone Home Screen through its native
          WidgetKit extension.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Add a widget on iPhone</ThemedText>
        <Step number="1" title="Install Widgetem">
          Use a native development, preview, or production build. Expo Go cannot host custom widgets.
        </Step>
        <Step number="2" title="Open the widget gallery">
          Long-press an empty part of your Home Screen, tap Edit, then tap the + button.
        </Step>
        <Step number="3" title="Choose your widget">
          Search for Widgetem and choose any of the 17 included widgets and their available sizes.
        </Step>
        <Step number="4" title="Make it match">
          Pick a theme in the app and tap Sync widgets. Your selection is saved for the next launch.
        </Step>
        <Step number="5" title="Add Lock Screen widgets">
          Long-press your Lock Screen, tap Customize, then Lock Screen, and add Widgetem&apos;s clock, calendar, year progress, or weather accessories.
        </Step>
        <Step number="6" title="Background updates">
          Widgetem requests background maintenance every 15 minutes. iOS chooses when it runs, so clocks also include 24 hours of timeline entries. Weather uses cached data when offline.
        </Step>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Test your way</ThemedText>
        <ThemedView type="backgroundElement" style={styles.infoCard}>
          <ThemedText style={styles.cardTitle}>Live previews</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            Use the app in a browser, Android, or iOS to check layouts, themes, dates, and interactions without a native build.
          </ThemedText>
        </ThemedView>
        <ThemedView type="backgroundElement" style={styles.infoCard}>
          <ThemedText style={styles.cardTitle}>Remote iOS Simulator</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            A fixed iOS Simulator build can run through Expo Simulators on a supported paid Expo plan. iPhone 17 Pro is available.
          </ThemedText>
        </ThemedView>
        <ThemedView type="backgroundElement" style={styles.infoCard}>
          <ThemedText style={styles.cardTitle}>Your iPhone</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            A physical-device EAS build is the final check for signing, Home Screen rendering, timeline updates, and light or dark appearance.
          </ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView type="backgroundSelected" style={styles.freeCard}>
        <ThemedText style={styles.cardTitle}>Free means free</ThemedText>
        <ThemedText themeColor="textSecondary" type="small">
          Every widget and theme is included. There are no subscriptions, lifetime unlocks, ads, analytics, accounts, or in-app purchases.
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
    paddingTop: process.env.EXPO_OS === 'web' ? Spacing.six : Spacing.five,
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  step: {
    borderRadius: 18,
    borderCurve: 'continuous',
    flexDirection: 'row',
    gap: Spacing.three,
    padding: Spacing.three,
  },
  stepNumber: {
    alignItems: 'center',
    borderRadius: 14,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  stepNumberText: {
    fontSize: 13,
    fontWeight: '800',
  },
  stepCopy: {
    flex: 1,
    gap: Spacing.one,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  infoCard: {
    borderRadius: 18,
    borderCurve: 'continuous',
    gap: Spacing.two,
    padding: Spacing.three,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  freeCard: {
    borderRadius: 18,
    borderCurve: 'continuous',
    gap: Spacing.two,
    padding: Spacing.four,
  },
});
