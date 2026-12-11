import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { LockWeatherWidgetProps } from '@/utils/weather-data';

const LockWeather = (props: LockWeatherWidgetProps, environment: WidgetEnvironment) => {
  'widget';

  if (environment.widgetFamily === 'accessoryInline') {
    return (
      <HStack
        spacing={5}
        modifiers={[containerBackground(props.background, 'widget'), padding({ all: 4 })]}>
        <Image systemName={props.conditionIcon} color={props.accent} />
        <Text modifiers={[font({ size: 13, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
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
      <Text modifiers={[font({ size: 20, weight: 'bold' }), foregroundStyle(props.foreground)]}>
        {props.temperature}°
      </Text>
      {environment.widgetFamily === 'accessoryRectangular' ? (
        <Text modifiers={[font({ size: 9, weight: 'medium' }), foregroundStyle(props.secondary)]}>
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
