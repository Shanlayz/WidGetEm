import { StyleSheet, Text, View } from 'react-native';

import type { MinimalDateTimeWidgetProps } from '@/utils/widget-data';

export function MinimalDateTimePreview({ props }: { props: MinimalDateTimeWidgetProps }) {
  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <View style={[styles.accentBar, { backgroundColor: props.accent }]} />
      <Text style={[styles.time, { color: props.foreground }]}>
        {props.hours}:{props.minutes}
      </Text>
      <Text style={[styles.day, { color: props.secondary }]}>{props.dayLabel}</Text>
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
  accentBar: {
    borderRadius: 3,
    height: 5,
    width: 44,
  },
  time: {
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  day: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
  },
});
