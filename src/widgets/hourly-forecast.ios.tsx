import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { HourlyForecastWidgetProps } from '@/utils/weather-data';

const HourlyForecast = (
  widgetProps: HourlyForecastWidgetProps,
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
      spacing={12}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        NEXT HOURS · {props.locationName.toUpperCase()}
      </Text>
      <HStack spacing={12}>
        {props.hours.slice(0, 4).map((hour, index) => (
          <VStack key={index} alignment="center" spacing={4}>
            <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
              {hour.label}
            </Text>
            <Image systemName={hour.conditionIcon} color={props.accent} />
            <Text modifiers={[font({ size: 14, weight: 'bold' }), foregroundStyle(props.foreground)]}>
              {hour.temperature}°
            </Text>
            <Text modifiers={[font({ size: 7, weight: 'regular' }), foregroundStyle(props.secondary)]}>
              {hour.precipitationProbability}%
            </Text>
          </VStack>
        ))}
      </HStack>
    </VStack>
  );
};

export default createWidget('HourlyForecast', HourlyForecast, {
  locationName: 'Kuala Lumpur',
  hours: [
    { label: '2 PM', temperature: 29, precipitationProbability: 20, conditionIcon: 'cloud.fill' },
    { label: '3 PM', temperature: 29, precipitationProbability: 25, conditionIcon: 'cloud.rain.fill' },
    { label: '4 PM', temperature: 28, precipitationProbability: 40, conditionIcon: 'cloud.rain.fill' },
    { label: '5 PM', temperature: 28, precipitationProbability: 30, conditionIcon: 'cloud.fill' },
  ],
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
