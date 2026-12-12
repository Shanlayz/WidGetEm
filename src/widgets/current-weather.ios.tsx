import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { CurrentWeatherWidgetProps } from '@/utils/weather-data';

const CurrentWeather = (
  widgetProps: CurrentWeatherWidgetProps,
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
      alignment="leading"
      spacing={8}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <HStack spacing={8}>
        <Image systemName={props.conditionIcon} color={props.accent} />
        <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
          {props.locationName.toUpperCase()}
        </Text>
      </HStack>
      <Text modifiers={[font({ size: 38, weight: 'light' }), foregroundStyle(props.foreground)]}>
        {props.temperature}°
      </Text>
      <Text modifiers={[font({ size: 11, weight: 'semibold' }), foregroundStyle(props.accent)]}>
        {props.conditionLabel}
      </Text>
      <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
        FEELS {props.apparentTemperature}° · H {props.high}° · L {props.low}°
      </Text>
    </VStack>
  );
};

export default createWidget('CurrentWeather', CurrentWeather, {
  locationName: 'Kuala Lumpur',
  temperature: 28,
  apparentTemperature: 31,
  high: 30,
  low: 24,
  conditionLabel: 'Partly cloudy',
  conditionIcon: 'cloud.fill',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
