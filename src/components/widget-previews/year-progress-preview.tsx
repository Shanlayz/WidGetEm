import { StyleSheet, Text, View } from 'react-native';

import type { YearProgressWidgetProps } from '@/utils/widget-data';

export function YearProgressPreview({ props }: { props: YearProgressWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <View style={styles.header}>
        <Text style={[styles.year, { color: props.secondary }]}>{props.year}</Text>
        <Text style={[styles.percent, { color: props.accent }]}>{props.percent}%</Text>
      </View>
      <View style={styles.grid}>
        {Array.from({ length: props.daysTotal }, (_, index) => {
          const elapsed = index < props.daysElapsed;
          return (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor: elapsed ? props.accent : props.muted,
                  opacity: elapsed ? 1 : 0.45,
                },
              ]}
            />
          );
        })}
      </View>
      <Text style={[styles.caption, { color: props.secondary }]}>
        {props.daysElapsed} OF {props.daysTotal} DAYS
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: 16,
    minHeight: 190,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  year: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  percent: {
    fontSize: 28,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 3,
    maxWidth: 216,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  caption: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
});
