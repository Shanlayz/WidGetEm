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

const DotClock = (
  widgetProps: DotClockWidgetProps,
  environment: WidgetEnvironment<{ theme: string }>,
) => {
  'widget';

  const palettes: Record<
    string,
    { accent: string; background: string; foreground: string; muted: string; secondary: string }
  > = {
    void: {
      accent: '#FF3B30',
      background: '#000000',
      foreground: '#F5F5F5',
      muted: '#2C2C2E',
      secondary: '#A1A1AA',
    },
    terminal: {
      accent: '#A3E635',
      background: '#090B10',
      foreground: '#F4F4F5',
      muted: '#27272A',
      secondary: '#A1A1AA',
    },
    paper: {
      accent: '#DC2626',
      background: '#F4F1EA',
      foreground: '#1C1917',
      muted: '#D6D3D1',
      secondary: '#57534E',
    },
    cobalt: {
      accent: '#60A5FA',
      background: '#0F172A',
      foreground: '#EFF6FF',
      muted: '#1E3A5F',
      secondary: '#93C5FD',
    },
    ember: {
      accent: '#FB923C',
      background: '#1C1310',
      foreground: '#FFF7ED',
      muted: '#4A2A1B',
      secondary: '#FDBA74',
    },
    mint: {
      accent: '#34D399',
      background: '#071A17',
      foreground: '#ECFDF5',
      muted: '#123C34',
      secondary: '#6EE7B7',
    },
  };
  const theme = environment.configuration?.theme;
  const palette = theme ? palettes[theme] : undefined;
  const props = { ...widgetProps, ...palette };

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
      <Text modifiers={[font({ design: 'monospaced', size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        LOCAL TIME
      </Text>
      <HStack spacing={6}>{characters.map(renderCharacter)}</HStack>
      <Text modifiers={[font({ design: 'monospaced', size: 10, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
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
