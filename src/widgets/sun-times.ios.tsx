import { HStack, Image, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { SunTimesWidgetProps } from '@/utils/weather-data';

const SunTimes = (props: SunTimesWidgetProps) => {
  'widget';

  return (
    <VStack
      alignment="leading"
      spacing={10}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        SUN TIMES · {props.locationName.toUpperCase()}
      </Text>
      <HStack spacing={8}>
        <Image systemName="sunrise.fill" color={props.accent} />
        <Text modifiers={[font({ size: 10, weight: 'semibold' }), foregroundStyle(props.accent)]}>
          SUNRISE
        </Text>
        <Text modifiers={[font({ size: 16, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
          {props.sunrise}
        </Text>
      </HStack>
      <HStack spacing={8}>
        <Image systemName="sunset.fill" color={props.accent} />
        <Text modifiers={[font({ size: 10, weight: 'semibold' }), foregroundStyle(props.accent)]}>
          SUNSET
        </Text>
        <Text modifiers={[font({ size: 16, weight: 'semibold' }), foregroundStyle(props.foreground)]}>
          {props.sunset}
        </Text>
      </HStack>
      <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
        GOLDEN {props.morningGoldenHour} · {props.eveningGoldenHour}
      </Text>
    </VStack>
  );
};

export default createWidget('SunTimes', SunTimes, {
  locationName: 'Kuala Lumpur',
  sunrise: '7:04 AM',
  sunset: '7:02 PM',
  morningGoldenHour: '8:04 AM',
  eveningGoldenHour: '6:02 PM',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
