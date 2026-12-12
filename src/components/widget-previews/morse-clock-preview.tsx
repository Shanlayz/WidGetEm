import { StyleSheet, Text, View } from 'react-native';

import type { MorseClockWidgetProps } from '@/utils/widget-data';

function MorseLine({ value, props }: { value: string; props: MorseClockWidgetProps }) {
  return (
    <View style={styles.morseLine}>
      {value
        .replaceAll(' ', '')
        .split('')
        .map((symbol, index) => (
          <View
            key={index}
            style={[
              symbol === '-' ? styles.dash : styles.dot,
              { backgroundColor: index % 3 === 0 ? props.accent : props.foreground },
            ]}
          />
        ))}
    </View>
  );
}

export function MorseClockPreview({ props }: { props: MorseClockWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.secondary }]}>MORSE</Text>
      <View style={styles.timeRow}>
        <Text style={[styles.time, { color: props.foreground }]}>
          {props.hours}:{props.minutes}
        </Text>
        <Text style={[styles.period, { color: props.secondary }]}>{props.period}</Text>
      </View>
      <Text style={[styles.day, { color: props.foreground }]}>{props.dateLabel}</Text>
      <MorseLine value={props.morseHours} props={props} />
      <MorseLine value={props.morseMinutes} props={props} />
      <View style={styles.decorationRow}>
        <Text style={[styles.bolt, { color: props.secondary }]}>ϟ</Text>
        {Array.from({ length: 7 }, (_, index) => (
          <View key={index} style={[styles.decorativeDot, { backgroundColor: props.accent }]} />
        ))}
      </View>
      <View style={styles.eventList}>
        <View style={styles.eventRow}>
          <View style={[styles.eventDot, { backgroundColor: '#3B82F6' }]} />
          <Text style={[styles.eventText, { color: props.secondary }]}>TODAY</Text>
        </View>
        <View style={styles.eventRow}>
          <View style={[styles.eventDot, { backgroundColor: '#F59E0B' }]} />
          <Text style={[styles.eventText, { color: props.secondary }]}>THIS WEEK</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 8,
    minHeight: 250,
    padding: 20,
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
  timeRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    gap: 8,
  },
  time: {
    fontFamily: 'monospace',
    fontSize: 28,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  period: {
    fontSize: 11,
    fontWeight: '600',
  },
  morseLine: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 3,
  },
  dash: {
    borderRadius: 2,
    height: 4,
    width: 14,
  },
  dot: {
    borderRadius: 2,
    height: 4,
    width: 4,
  },
  day: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  decorationRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  bolt: {
    fontSize: 18,
    lineHeight: 20,
  },
  decorativeDot: {
    borderRadius: 3,
    height: 5,
    width: 5,
  },
  eventList: {
    gap: 5,
  },
  eventRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  eventDot: {
    borderRadius: 3,
    height: 5,
    width: 5,
  },
  eventText: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
