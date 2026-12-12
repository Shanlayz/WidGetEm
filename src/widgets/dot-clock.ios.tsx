import { Circle, HStack, RoundedRectangle, Text, VStack, ZStack } from '@expo/ui/swift-ui';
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
  a: ['000', '010', '101', '111', '101'],
  m: ['000', '110', '111', '111', '101'],
  p: ['000', '110', '101', '110', '100'],
  };
  const isMedium = environment.widgetFamily === 'systemMedium';
  const dotSize = isMedium ? 6 : 3;
  const cardWidth = isMedium ? 72 : 56;
  const cardHeight = isMedium ? 48 : 38;
  const characters = `${props.hours}:${props.minutes}${props.period}`.split('');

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

  const renderDateCard = (value: number, label: string) => (
    <VStack spacing={6} alignment="center">
      <ZStack modifiers={[frame({ width: cardWidth, height: cardHeight })]}>
        <RoundedRectangle cornerRadius={12} modifiers={[foregroundStyle(props.muted)]} />
        <Text modifiers={[font({ design: 'monospaced', size: 17, weight: 'bold' }), foregroundStyle(props.foreground)]}>
          {value}
        </Text>
      </ZStack>
      <Text modifiers={[font({ design: 'monospaced', size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        {label}
      </Text>
    </VStack>
  );

  return (
    <VStack
      alignment="center"
      spacing={16}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ design: 'monospaced', size: 11, weight: 'bold' }), foregroundStyle(props.foreground)]}>
        {props.weekday}
      </Text>
      <HStack spacing={6}>{characters.map(renderCharacter)}</HStack>
      <HStack spacing={16}>
        {renderDateCard(props.date, 'DATE')}
        {renderDateCard(props.month, 'MONTH')}
      </HStack>
    </VStack>
  );
};

export default createWidget('DotClock', DotClock, {
  hours: '09',
  minutes: '41',
  period: 'am',
  weekday: 'FRIDAY',
  date: 11,
  month: 12,
  dateLabel: 'FRI 11.12',
  dayLabel: 'FRI, DEC 11',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
