import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { DotClockWidgetProps } from '@/utils/widget-data';

const LockClock = (props: DotClockWidgetProps, environment: WidgetEnvironment) => {
  'widget';

  if (environment.widgetFamily === 'accessoryInline') {
    return (
      <HStack
        spacing={5}
        modifiers={[containerBackground(props.background, 'widget'), padding({ all: 4 })]}>
        <Image systemName="clock.fill" color={props.accent} />
        <Text modifiers={[font({ size: 13, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
          {props.hours}:{props.minutes}
        </Text>
      </HStack>
    );
  }

  return (
    <VStack
      alignment="center"
      spacing={4}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 8 })]}>
      <Text modifiers={[font({ size: 24, weight: 'bold' }), foregroundStyle(props.accent)]}>
        {props.hours}:{props.minutes}
      </Text>
      {environment.widgetFamily === 'accessoryRectangular' ? (
        <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
          {props.dayLabel}
        </Text>
      ) : null}
    </VStack>
  );
};

export default createWidget('LockClock', LockClock, {
  hours: '09',
  minutes: '41',
  dayLabel: 'FRI, DEC 11',
  accent: '#FF3B30',
  background: '#000000',
  foreground: '#F5F5F5',
  muted: '#2C2C2E',
  secondary: '#A1A1AA',
});
