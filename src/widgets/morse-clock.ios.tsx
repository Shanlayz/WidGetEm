import { Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { MorseClockWidgetProps } from '@/utils/widget-data';

const MorseClock = (props: MorseClockWidgetProps) => {
  'widget';

  return (
    <VStack
      alignment="center"
      spacing={10}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        MORSE TIME
      </Text>
      <Text
        modifiers={[
          font({ size: 17, weight: 'bold', design: 'monospaced' }),
          foregroundStyle(props.accent),
        ]}>
        {props.morseHours}
      </Text>
      <Text
        modifiers={[
          font({ size: 17, weight: 'bold', design: 'monospaced' }),
          foregroundStyle(props.accent),
        ]}>
        {props.morseMinutes}
      </Text>
      <Text modifiers={[font({ size: 9, weight: 'medium' }), foregroundStyle(props.foreground)]}>
        {props.dayLabel}
      </Text>
    </VStack>
  );
};

export default createWidget('MorseClock', MorseClock, {
  morseHours: '----- ----.',
  morseMinutes: '....- .----',
  dayLabel: 'FRI, DEC 11',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
