import { StyleSheet, Text, View } from 'react-native';

import type { MinimalCalendarWidgetProps } from '@/utils/widget-data';

export function MinimalCalendarPreview({ props }: { props: MinimalCalendarWidgetProps }) {
  const weeks = [props.days.slice(0, 7), props.days.slice(7, 14)];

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
                    { color: day.today ? props.background : props.foreground },
                  ]}>
                  {day.day}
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
    gap: 16,
    minHeight: 190,
    padding: 20,
  },
  month: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  calendar: {
    gap: 6,
  },
  week: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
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
    height: 28,
    borderRadius: 14,
  },
  dayText: {
    fontSize: 11,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
