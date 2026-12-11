import { StyleSheet, Text, View } from 'react-native';

import type { MonthProgressWidgetProps } from '@/utils/widget-data';

export function MonthProgressPreview({ props }: { props: MonthProgressWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.secondary }]}>{props.monthLabel}</Text>
      <Text style={[styles.percent, { color: props.accent }]}>{props.percent}%</Text>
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
                  opacity: elapsed ? 1 : 0.4,
                },
              ]}
            />
          );
        })}
      </View>
      <Text style={[styles.caption, { color: props.secondary }]}>
        DAY {props.daysElapsed} OF {props.daysTotal}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: 14,
    minHeight: 190,
    padding: 20,
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  percent: {
    fontSize: 30,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    maxWidth: 91,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  caption: {
    fontSize: 8,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
