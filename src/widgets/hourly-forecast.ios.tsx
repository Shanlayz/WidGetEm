import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { HourlyForecastWidgetProps } from '@/utils/weather-data';

const HourlyForecast = (props: HourlyForecastWidgetProps) => {
  'widget';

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
