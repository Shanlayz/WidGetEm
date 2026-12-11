import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export function WidgetCard({
  title,
  description,
  family,
  children,
}: {
  title: string;
  description: string;
  family: string;
  children: ReactNode;
}) {
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleGroup}>
          <ThemedText style={styles.title}>{title}</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            {description}
          </ThemedText>
        </View>
        <ThemedView type="backgroundSelected" style={styles.familyBadge}>
          <ThemedText themeColor="textSecondary" style={styles.family}>
            {family}
          </ThemedText>
        </ThemedView>
      </View>
      <ThemedView style={styles.preview}>{children}</ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderCurve: 'continuous',
    padding: Spacing.three,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  titleGroup: {
    flex: 1,
    gap: Spacing.one,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
  },
  familyBadge: {
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  family: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  preview: {
    borderRadius: 18,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
});
