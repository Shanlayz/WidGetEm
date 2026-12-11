import { StyleSheet, Text, View } from 'react-native';

import type { MorseClockWidgetProps } from '@/utils/widget-data';

export function MorseClockPreview({ props }: { props: MorseClockWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.secondary }]}>MORSE TIME</Text>
      <Text style={[styles.code, { color: props.accent }]}>{props.morseHours}</Text>
      <Text style={[styles.code, { color: props.accent }]}>{props.morseMinutes}</Text>
      <Text style={[styles.day, { color: props.foreground }]}>{props.dayLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 190,
    padding: 20,
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
  day: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
