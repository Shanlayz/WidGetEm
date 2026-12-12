import { StyleSheet, Text, View } from 'react-native';

import type { DotClockWidgetProps } from '@/utils/widget-data';

const PATTERNS: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  ':': ['0', '1', '0', '1', '0'],
  a: ['000', '010', '101', '111', '101'],
  m: ['000', '110', '111', '111', '101'],
  p: ['000', '110', '101', '110', '100'],
};

function Dot({ active, accent, muted }: { active: boolean; accent: string; muted: string }) {
  return (
    <View
      style={[
        styles.dot,
        { backgroundColor: active ? accent : muted, opacity: active ? 1 : 0.35 },
      ]}
    />
  );
}

function Digit({ char, accent, muted }: { char: string; accent: string; muted: string }) {
  const pattern = PATTERNS[char] ?? PATTERNS['0'];

  return (
    <View style={styles.digit}>
      {pattern.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.digitRow}>
          {row.split('').map((dot, dotIndex) => (
            <Dot key={dotIndex} active={dot === '1'} accent={accent} muted={muted} />
          ))}
        </View>
      ))}
    </View>
  );
}

function DateCard({
  value,
  label,
  props,
}: {
  value: number;
  label: string;
  props: DotClockWidgetProps;
}) {
  return (
    <View style={styles.dateGroup}>
      <View style={[styles.dateCard, { backgroundColor: props.muted }]}>
        <Text style={[styles.dateValue, { color: props.foreground }]}>{value}</Text>
      </View>
      <Text style={[styles.dateLabel, { color: props.secondary }]}>{label}</Text>
    </View>
  );
}

export function DotClockPreview({ props }: { props: DotClockWidgetProps }) {
  const characters = `${props.hours}:${props.minutes}${props.period}`.split('');

  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.foreground }]}>{props.weekday}</Text>
      <View style={styles.timeRow}>
        {characters.map((char, index) => (
          <Digit key={`${char}-${index}`} char={char} accent={props.accent} muted={props.muted} />
        ))}
      </View>
      <View style={styles.dateRow}>
        <DateCard value={props.date} label="DATE" props={props} />
        <DateCard value={props.month} label="MONTH" props={props} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    minHeight: 190,
    padding: 20,
  },
  eyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  digit: {
    gap: 3,
  },
  digitRow: {
    flexDirection: 'row',
    gap: 3,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 16,
  },
  dateGroup: {
    alignItems: 'center',
    gap: 6,
  },
  dateCard: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 72,
    height: 48,
    borderRadius: 12,
  },
  dateValue: {
    fontFamily: 'monospace',
    fontSize: 17,
    fontWeight: '700',
  },
  dateLabel: {
    fontSize: 8,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
