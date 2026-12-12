import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { WeeklyWeatherWidgetProps } from '@/utils/weather-data';

const WeeklyWeather = (
  widgetProps: WeeklyWeatherWidgetProps,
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
      <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        THIS WEEK · {props.locationName.toUpperCase()}
      </Text>
      {props.days.slice(0, 4).map((day, index) => (
        <HStack key={index} spacing={8}>
          <Text modifiers={[font({ size: 10, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
            {day.weekday}
          </Text>
          <Image systemName={day.conditionIcon} color={props.accent} />
          <Text modifiers={[font({ size: 9, weight: 'medium' }), foregroundStyle(props.secondary)]}>
            {day.high}° / {day.low}°
          </Text>
        </HStack>
      ))}
    </VStack>
  );
};

export default createWidget('WeeklyWeather', WeeklyWeather, {
  locationName: 'Kuala Lumpur',
  days: [
    { weekday: 'FRI', high: 30, low: 24, conditionIcon: 'cloud.fill' },
    { weekday: 'SAT', high: 31, low: 24, conditionIcon: 'sun.max.fill' },
    { weekday: 'SUN', high: 30, low: 24, conditionIcon: 'cloud.rain.fill' },
    { weekday: 'MON', high: 29, low: 23, conditionIcon: 'cloud.fill' },
  ],
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
