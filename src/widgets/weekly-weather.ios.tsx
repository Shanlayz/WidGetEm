import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { WeeklyWeatherWidgetProps } from '@/utils/weather-data';

const WeeklyWeather = (props: WeeklyWeatherWidgetProps) => {
  'widget';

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
