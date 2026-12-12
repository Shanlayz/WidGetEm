import { StyleSheet, Text, View } from 'react-native';

import type { DayloaderWidgetProps } from '@/utils/widget-data';

export function DayloaderPreview({ props }: { props: DayloaderWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.secondary }]}>DAY COMPLETE</Text>
      <Text style={[styles.percent, { color: props.accent }]}>{props.percent}%</Text>
      <View style={styles.grid}>
        {Array.from({ length: 24 }, (_, hour) => {
          const elapsed = hour < props.hoursElapsed;
          return (
            <View
              key={hour}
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
        {props.minutesElapsed} OF {props.durationMinutes} MINUTES · {props.startLabel}–{props.endLabel}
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
    letterSpacing: 2,
  },
  percent: {
    fontSize: 30,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    maxWidth: 110,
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
