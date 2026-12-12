import { Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { YearProgressWidgetProps } from '@/utils/widget-data';

const LockYearProgress = (props: YearProgressWidgetProps, environment: WidgetEnvironment) => {
  'widget';

  if (environment.widgetFamily === 'accessoryInline') {
    return (
      <Text modifiers={[containerBackground(props.background, 'widget'), padding({ all: 4 })]}>
        {props.percent}% · {props.year}
      </Text>
    );
  }

  return (
    <VStack
      alignment="center"
      spacing={4}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 8 })]}>
      <Text modifiers={[font({ size: 24, weight: 'heavy' }), foregroundStyle(props.accent)]}>
        {props.percent}%
      </Text>
      <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
        {environment.widgetFamily === 'accessoryRectangular'
          ? `${props.daysElapsed} OF ${props.daysTotal} DAYS`
          : props.year}
      </Text>
    </VStack>
  );
};

export default createWidget('LockYearProgress', LockYearProgress, {
  year: 2026,
  percent: 94,
  progress: 345 / 365,
  daysElapsed: 345,
  daysTotal: 365,
  accent: '#FF3B30',
  background: '#000000',
  foreground: '#F5F5F5',
  muted: '#2C2C2E',
  secondary: '#A1A1AA',
});
