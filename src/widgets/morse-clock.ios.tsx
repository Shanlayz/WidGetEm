import { Circle, HStack, Image, RoundedRectangle, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, frame, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { MorseClockWidgetProps } from '@/utils/widget-data';

const MorseClock = (
  widgetProps: MorseClockWidgetProps,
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

  const renderMorseLine = (value: string) => (
    <HStack spacing={3}>
      {value.replaceAll(' ', '').split('').map((symbol, index) =>
        symbol === '-' ? (
          <RoundedRectangle
            key={index}
            cornerRadius={2}
            modifiers={[frame({ width: 14, height: 4 }), foregroundStyle(index % 3 === 0 ? props.accent : props.foreground)]}
          />
        ) : (
          <Circle
            key={index}
            modifiers={[frame({ width: 4, height: 4 }), foregroundStyle(index % 3 === 0 ? props.accent : props.foreground)]}
          />
        ),
      )}
    </HStack>
  );

  return (
    <VStack
      alignment="leading"
      spacing={8}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        MORSE
      </Text>
      <HStack spacing={8} alignment="lastTextBaseline">
        <Text
          modifiers={[
            font({ size: 24, weight: 'bold', design: 'monospaced' }),
            foregroundStyle(props.foreground),
          ]}>
          {`${props.hours}:${props.minutes}`}
        </Text>
        <Text modifiers={[font({ size: 11, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
          {props.period}
        </Text>
      </HStack>
      <Text modifiers={[font({ size: 12, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
        {props.dateLabel}
      </Text>
      {renderMorseLine(props.morseHours)}
      {renderMorseLine(props.morseMinutes)}
      <HStack spacing={8} alignment="center">
        <Image systemName="bolt.fill" color={props.secondary} />
        {Array.from({ length: 7 }, (_, index) => (
          <Circle key={index} modifiers={[frame({ width: 5, height: 5 }), foregroundStyle(props.accent)]} />
        ))}
      </HStack>
      <VStack spacing={5} alignment="leading">
        <HStack spacing={6}>
          <Circle modifiers={[frame({ width: 5, height: 5 }), foregroundStyle('#3B82F6')]} />
          <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
            TODAY
          </Text>
        </HStack>
        <HStack spacing={6}>
          <Circle modifiers={[frame({ width: 5, height: 5 }), foregroundStyle('#F59E0B')]} />
          <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
            THIS WEEK
          </Text>
        </HStack>
      </VStack>
    </VStack>
  );
};

export default createWidget('MorseClock', MorseClock, {
  hours: '09',
  minutes: '41',
  morseHours: '----- ----.',
  morseMinutes: '....- .----',
  period: 'am',
  weekday: 'FRIDAY',
  dateLabel: 'FRI 11.12',
  dayLabel: 'FRI, DEC 11',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
