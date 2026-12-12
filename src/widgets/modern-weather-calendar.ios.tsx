import { Circle, HStack, Image, RoundedRectangle, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  opacity,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { ModernWeatherCalendarWidgetProps } from '@/utils/weather-data';

const ModernWeatherCalendar = (
  widgetProps: ModernWeatherCalendarWidgetProps,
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
      muted: '#1C1C1E',
      secondary: '#A1A1AA',
    },
    terminal: {
      accent: '#A3E635',
      background: '#090B10',
      foreground: '#F4F4F5',
      muted: '#18181B',
      secondary: '#A1A1AA',
    },
    paper: {
      accent: '#DC2626',
      background: '#F4F1EA',
      foreground: '#1C1917',
      muted: '#E7E2D8',
      secondary: '#57534E',
    },
    cobalt: {
      accent: '#60A5FA',
      background: '#0F172A',
      foreground: '#EFF6FF',
      muted: '#172554',
      secondary: '#93C5FD',
    },
    ember: {
      accent: '#FB923C',
      background: '#1C1310',
      foreground: '#FFF7ED',
      muted: '#2D1B14',
      secondary: '#FDBA74',
    },
    mint: {
      accent: '#34D399',
      background: '#071A17',
      foreground: '#ECFDF5',
      muted: '#0F2924',
      secondary: '#6EE7B7',
    },
  };
  const theme = environment.configuration?.theme;
  const palette = theme ? palettes[theme] : undefined;
  const props = { ...widgetProps, ...palette };

  return (
    <VStack
      alignment="center"
      spacing={12}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <HStack spacing={12} alignment="center">
        <ZStack modifiers={[frame({ width: 148, height: 100 })]}>
          <RoundedRectangle cornerRadius={18} modifiers={[foregroundStyle(props.muted)]} />
          <VStack alignment="leading" spacing={8} modifiers={[padding({ all: 14 })]}>
            <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
              {props.weekday}
            </Text>
            <HStack spacing={5} alignment="lastTextBaseline">
              <Text
                modifiers={[
                  font({ design: 'monospaced', size: 28, weight: 'bold' }),
                  foregroundStyle(props.foreground),
                ]}>
                {`${props.hours}:${props.minutes}`}
              </Text>
              <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(props.accent)]}>
                {props.period}
              </Text>
            </HStack>
            <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle(props.accent)]}>
              {props.conditionLabel.toUpperCase()}
            </Text>
          </VStack>
        </ZStack>
        <ZStack modifiers={[frame({ width: 108, height: 100 })]}>
          <RoundedRectangle cornerRadius={18} modifiers={[foregroundStyle('#F4F4F5')]} />
          <VStack alignment="center" spacing={5}>
            <Image systemName={props.conditionIcon} color={props.accent} />
            <Text modifiers={[font({ size: 25, weight: 'bold' }), foregroundStyle('#18181B')]}>
              {`${props.temperature}°`}
            </Text>
            <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle('#52525B')]}>
              {`H ${props.high}°  L ${props.low}°`}
            </Text>
          </VStack>
        </ZStack>
      </HStack>
      <HStack spacing={3} alignment="center">
        {props.days.map((day, index) => (
          <VStack key={`${day.weekday}-${index}`} spacing={5} alignment="center" modifiers={[frame({ width: 39 })]}>
            <Text modifiers={[font({ size: 8, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
              {day.weekday}
            </Text>
            <ZStack modifiers={[frame({ width: 29, height: 29 })]}>
              {day.today ? <Circle modifiers={[foregroundStyle(props.accent)]} /> : null}
              <Text
                modifiers={[
                  font({ size: 11, weight: day.today ? 'bold' : 'medium' }),
                  foregroundStyle(day.today ? props.background : props.foreground),
                ]}>
                {day.day}
              </Text>
            </ZStack>
            <RoundedRectangle
              cornerRadius={1}
              modifiers={[
                frame({ width: 22, height: 2 }),
                foregroundStyle(props.accent),
                opacity(day.today ? 1 : 0),
              ]}
            />
          </VStack>
        ))}
      </HStack>
    </VStack>
  );
};

export default createWidget('ModernWeatherCalendar', ModernWeatherCalendar, {
  hours: '09',
  minutes: '41',
  period: 'am',
  weekday: 'FRIDAY',
  temperature: 28,
  high: 30,
  low: 24,
  conditionLabel: 'Partly cloudy',
  conditionIcon: 'cloud.fill',
  days: [
    { weekday: 'MON', day: 7, today: false },
    { weekday: 'TUE', day: 8, today: false },
    { weekday: 'WED', day: 9, today: false },
    { weekday: 'THU', day: 10, today: false },
    { weekday: 'FRI', day: 11, today: true },
    { weekday: 'SAT', day: 12, today: false },
    { weekday: 'SUN', day: 13, today: false },
  ],
  accent: '#FF3B30',
  background: '#000000',
  foreground: '#F5F5F5',
  muted: '#1C1C1E',
  secondary: '#A1A1AA',
});
