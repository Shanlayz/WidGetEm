import { Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { YearProgressWidgetProps } from '@/utils/widget-data';

const LockYearProgress = (
  widgetProps: YearProgressWidgetProps,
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
  const vibrantPalette =
    environment.widgetRenderingMode === 'vibrant'
      ? {
          accent: '#FFFFFF',
          background: '#00000000',
          foreground: '#FFFFFF',
          muted: '#FFFFFF',
          secondary: '#FFFFFF',
        }
      : undefined;
  const props = { ...widgetProps, ...palette, ...vibrantPalette };

  if (environment.widgetFamily === 'accessoryInline') {
    return (
      <Text
        modifiers={[
          containerBackground(props.background, 'widget'),
          foregroundStyle(props.foreground),
          padding({ all: 4 }),
        ]}>
        {props.percent}% · {props.year}
      </Text>
    );
  }

  return (
    <VStack
      alignment="center"
      spacing={4}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 8 })]}>
      <Text modifiers={[font({ design: 'monospaced', size: 24, weight: 'heavy' }), foregroundStyle(props.accent)]}>
        {props.percent}%
      </Text>
      <Text modifiers={[font({ design: 'monospaced', size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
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
