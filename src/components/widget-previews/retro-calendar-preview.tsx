import { StyleSheet, Text, View } from 'react-native';

import type { RetroCalendarWidgetProps } from '@/utils/widget-data';

export function RetroCalendarPreview({ props }: { props: RetroCalendarWidgetProps }) {
  const weeks = Array.from({ length: 6 }, (_, index) => props.days.slice(index * 7, index * 7 + 7));

  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.month, { color: props.accent }]}>{props.monthLabel}</Text>
      <View style={styles.calendar}>
        <View style={styles.week}>
          {props.weekdays.map((weekday, index) => (
            <Text key={index} style={[styles.weekday, { color: props.secondary }]}>
              {weekday}
            </Text>
          ))}
        </View>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.week}>
            {week.map((day, dayIndex) => (
              <View
                key={dayIndex}
                style={[styles.day, day.today && { backgroundColor: props.accent }]}>
                <Text
                  style={[
                    styles.dayText,
                    {
                      color: day.today
                        ? props.background
                        : day.current
                          ? props.foreground
                          : props.muted,
                    },
                  ]}>
                  {day.day || ''}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: 14,
    minHeight: 220,
    padding: 20,
  },
  month: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  calendar: {
    gap: 4,
  },
  week: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  weekday: {
    width: 28,
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
  },
  day: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 24,
    borderRadius: 12,
  },
  dayText: {
    fontSize: 11,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
