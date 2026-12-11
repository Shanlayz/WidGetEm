import { RoundedRectangle, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { MinimalDateTimeWidgetProps } from '@/utils/widget-data';

const MinimalDateTime = (props: MinimalDateTimeWidgetProps) => {
  'widget';

  return (
    <VStack
      alignment="center"
      spacing={8}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <RoundedRectangle
        cornerRadius={2}
        modifiers={[frame({ width: 38, height: 4 }), foregroundStyle(props.accent)]}
      />
      <Text
        modifiers={[
          font({ size: 36, weight: 'light', design: 'rounded' }),
          foregroundStyle(props.foreground),
        ]}>
        {props.hours}:{props.minutes}
      </Text>
      <Text
        modifiers={[
          font({ size: 8, weight: 'semibold' }),
          foregroundStyle(props.secondary),
        ]}>
        {props.dayLabel}
      </Text>
    </VStack>
  );
};

export default createWidget('MinimalDateTime', MinimalDateTime, {
  hours: '09',
  minutes: '41',
  dayLabel: 'FRIDAY, DECEMBER 11',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
