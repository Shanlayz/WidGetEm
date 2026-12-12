import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { LockWeatherWidgetProps } from '@/utils/weather-data';

const LockWeather = (
  widgetProps: LockWeatherWidgetProps,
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
      <HStack
        spacing={5}
        modifiers={[containerBackground(props.background, 'widget'), padding({ all: 4 })]}>
        <Image systemName={props.conditionIcon} color={props.accent} />
        <Text modifiers={[font({ design: 'monospaced', size: 13, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
          {props.temperature}° {props.locationName}
        </Text>
      </HStack>
    );
  }

  return (
    <VStack
      alignment="center"
      spacing={4}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 8 })]}>
      <Image systemName={props.conditionIcon} color={props.accent} />
      <Text modifiers={[font({ design: 'monospaced', size: 20, weight: 'bold' }), foregroundStyle(props.foreground)]}>
        {props.temperature}°
      </Text>
      {environment.widgetFamily === 'accessoryRectangular' ? (
        <Text modifiers={[font({ design: 'monospaced', size: 9, weight: 'medium' }), foregroundStyle(props.secondary)]}>
          {props.locationName}
        </Text>
      ) : null}
    </VStack>
  );
};

export default createWidget('LockWeather', LockWeather, {
  locationName: 'Kuala Lumpur',
  temperature: 28,
  conditionLabel: 'Partly cloudy',
  conditionIcon: 'cloud.fill',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
