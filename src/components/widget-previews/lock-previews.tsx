import { StyleSheet, Text, View } from 'react-native';

import type {
  DotClockWidgetProps,
  RetroCalendarWidgetProps,
  YearProgressWidgetProps,
} from '@/utils/widget-data';

export function LockClockPreview({ props }: { props: DotClockWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.time, { color: props.accent }]}>
        {props.hours}:{props.minutes}
      </Text>
      <Text style={[styles.detail, { color: props.secondary }]}>{props.dayLabel}</Text>
    </View>
  );
}

export function LockYearProgressPreview({ props }: { props: YearProgressWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.time, { color: props.accent }]}>{props.percent}%</Text>
      <Text style={[styles.detail, { color: props.secondary }]}>
        {props.daysElapsed} OF {props.daysTotal} DAYS · {props.year}
      </Text>
    </View>
  );
}

export function LockCalendarPreview({ props }: { props: RetroCalendarWidgetProps }) {
  const today = props.days.find((day) => day.today)?.day ?? 1;
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <View style={[styles.today, { backgroundColor: props.accent }]}>
        <Text style={[styles.todayText, { color: props.background }]}>{today}</Text>
      </View>
      <Text style={[styles.detail, { color: props.secondary }]}>{props.monthLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 120,
    padding: 16,
  },
  time: {
    fontSize: 28,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  detail: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
  },
  today: {
    alignItems: 'center',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  todayText: {
    fontSize: 20,
    fontWeight: '800',
  },
});
