import { Circle, HStack, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  opacity,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { DotClockWidgetProps } from '@/utils/widget-data';

const DotClock = (props: DotClockWidgetProps, environment: WidgetEnvironment) => {
  'widget';

  const patterns: Record<string, string[]> = {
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
  const dotSize = environment.widgetFamily === 'systemMedium' ? 6 : 4;
  const characters = `${props.hours}:${props.minutes}`.split('');

  const renderDot = (active: boolean, key: string) => (
    <Circle
      key={key}
      modifiers={[
        frame({ width: dotSize, height: dotSize }),
        foregroundStyle(active ? props.accent : props.muted),
        opacity(active ? 1 : 0.3),
      ]}
    />
  );

  const renderCharacter = (character: string, index: number) => {
    const pattern = patterns[character] ?? patterns['0'];
    return (
      <VStack key={`${character}-${index}`} spacing={2}>
        {pattern.map((row, rowIndex) => (
          <HStack key={rowIndex} spacing={2}>
            {row
              .split('')
              .map((dot, dotIndex) =>
                renderDot(dot === '1', `${index}-${rowIndex}-${dotIndex}`),
              )}
          </HStack>
        ))}
      </VStack>
    );
  };

  return (
    <VStack
      alignment="center"
      spacing={10}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        LOCAL TIME
      </Text>
      <HStack spacing={6}>{characters.map(renderCharacter)}</HStack>
      <Text modifiers={[font({ size: 10, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
        {props.dayLabel}
      </Text>
    </VStack>
  );
};

export default createWidget('DotClock', DotClock, {
  hours: '09',
  minutes: '41',
  dayLabel: 'FRI, DEC 11',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
