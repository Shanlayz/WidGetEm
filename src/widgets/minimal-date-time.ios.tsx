import { RoundedRectangle, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { MinimalDateTimeWidgetProps } from '@/utils/widget-data';

const MinimalDateTime = (
  widgetProps: MinimalDateTimeWidgetProps,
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
