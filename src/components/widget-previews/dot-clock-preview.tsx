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

export function DotClockPreview({ props }: { props: DotClockWidgetProps }) {
  const characters = `${props.hours}:${props.minutes}`.split('');

  return (
    <View style={[styles.container, { backgroundColor: props.background }]}>
      <Text style={[styles.eyebrow, { color: props.secondary }]}>LOCAL TIME</Text>
      <View style={styles.timeRow}>
        {characters.map((char, index) => (
          <Digit key={`${char}-${index}`} char={char} accent={props.accent} muted={props.muted} />
        ))}
      </View>
      <Text style={[styles.day, { color: props.foreground }]}>{props.dayLabel}</Text>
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
  day: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
