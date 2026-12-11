import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { CurrentWeatherWidgetProps } from '@/utils/weather-data';

const CurrentWeather = (props: CurrentWeatherWidgetProps) => {
  'widget';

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
