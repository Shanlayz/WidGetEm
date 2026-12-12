import { Circle, Grid, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { MiniCalendarDay, MinimalCalendarWidgetProps } from '@/utils/widget-data';

const initialDays: MiniCalendarDay[] = [
  { day: 6, weekday: 'S', today: false, current: true },
  { day: 7, weekday: 'M', today: false, current: true },
  { day: 8, weekday: 'T', today: false, current: true },
  { day: 9, weekday: 'W', today: false, current: true },
  { day: 10, weekday: 'T', today: false, current: true },
  { day: 11, weekday: 'F', today: true, current: true },
  { day: 12, weekday: 'S', today: false, current: true },
  { day: 13, weekday: 'S', today: false, current: true },
  { day: 14, weekday: 'M', today: false, current: true },
  { day: 15, weekday: 'T', today: false, current: true },
  { day: 16, weekday: 'W', today: false, current: true },
  { day: 17, weekday: 'T', today: false, current: true },
  { day: 18, weekday: 'F', today: false, current: true },
  { day: 19, weekday: 'S', today: false, current: true },
];

const MinimalCalendar = (
  widgetProps: MinimalCalendarWidgetProps,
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

  const cellSize = environment.widgetFamily === 'systemMedium' ? 25 : 19;
  const weeks = [props.days.slice(0, 7), props.days.slice(7, 14)];

  const renderDay = (day: MiniCalendarDay, index: number) => (
    <ZStack key={index} modifiers={[frame({ width: cellSize, height: cellSize })]}>
      {day.today ? <Circle modifiers={[foregroundStyle(props.accent)]} /> : null}
      <Text
        modifiers={[
          font({ size: 10, weight: day.today ? 'bold' : 'medium' }),
          foregroundStyle(day.today ? props.background : props.foreground),
        ]}>
        {day.day}
      </Text>
    </ZStack>
  );

  return (
    <VStack
      alignment="center"
      spacing={10}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 10, weight: 'bold' }), foregroundStyle(props.accent)]}>
        {props.monthLabel}
      </Text>
      <Grid horizontalSpacing={4} verticalSpacing={4}>
        <Grid.Row>
          {props.weekdays.map((weekday, index) => (
            <Text
              key={index}
              modifiers={[
                font({ size: 8, weight: 'semibold' }),
                foregroundStyle(props.secondary),
                frame({ width: cellSize }),
              ]}>
              {weekday}
            </Text>
          ))}
        </Grid.Row>
        {weeks.map((week, index) => (
          <Grid.Row key={index}>{week.map(renderDay)}</Grid.Row>
        ))}
      </Grid>
    </VStack>
  );
};

export default createWidget('MinimalCalendar', MinimalCalendar, {
  monthLabel: 'DECEMBER 2026',
  weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  days: initialDays,
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
