import { Circle, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { RetroCalendarWidgetProps } from '@/utils/widget-data';

const LockCalendar = (props: RetroCalendarWidgetProps, environment: WidgetEnvironment) => {
  'widget';

  const today = props.days.find((day) => day.today)?.day ?? 1;

  if (environment.widgetFamily === 'accessoryInline') {
    return (
      <Text modifiers={[containerBackground(props.background, 'widget'), padding({ all: 4 })]}>
        {props.monthLabel} {today}
      </Text>
    );
  }

  return (
    <VStack
      alignment="center"
      spacing={4}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 8 })]}>
      <ZStack>
        <Circle modifiers={[foregroundStyle(props.accent)]} />
        <Text modifiers={[font({ size: 20, weight: 'bold' }), foregroundStyle(props.background)]}>
          {today}
        </Text>
      </ZStack>
      {environment.widgetFamily === 'accessoryRectangular' ? (
        <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
          {props.monthLabel}
        </Text>
      ) : null}
    </VStack>
  );
};

export default createWidget('LockCalendar', LockCalendar, {
  monthLabel: 'DECEMBER 2026',
  weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  days: Array.from({ length: 42 }, (_, index) => ({
    day: index < 2 ? 0 : index - 1,
    today: index === 12,
    current: index >= 2 && index < 33,
  })),
  accent: '#FF3B30',
  background: '#000000',
  foreground: '#F5F5F5',
  muted: '#2C2C2E',
  secondary: '#A1A1AA',
});
