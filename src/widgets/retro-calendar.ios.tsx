import { Circle, Grid, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { CalendarDay, RetroCalendarWidgetProps } from '@/utils/widget-data';

const initialDays: CalendarDay[] = [
  ...Array.from({ length: 2 }, () => ({ day: 0, today: false, current: false })),
  ...Array.from({ length: 31 }, (_, index) => ({
    day: index + 1,
    today: index + 1 === 11,
    current: true,
  })),
  ...Array.from({ length: 9 }, () => ({ day: 0, today: false, current: false })),
];

const RetroCalendar = (
  widgetProps: RetroCalendarWidgetProps,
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

  const cellWidth = environment.widgetFamily === 'systemMedium' ? 24 : 17;
  const cellHeight = environment.widgetFamily === 'systemMedium' ? 22 : 17;
  const weeks = Array.from({ length: 6 }, (_, index) => props.days.slice(index * 7, index * 7 + 7));

  const renderDay = (day: CalendarDay, index: number) => {
    if (!day.current) {
      return (
        <Text key={index} modifiers={[frame({ width: cellWidth, height: cellHeight })]}>
          {' '}
        </Text>
      );
    }

    return (
      <ZStack key={index} modifiers={[frame({ width: cellWidth, height: cellHeight })]}>
        {day.today ? <Circle modifiers={[foregroundStyle(props.accent)]} /> : null}
        <Text
          modifiers={[
            font({ size: 9, weight: day.today ? 'bold' : 'medium' }),
            foregroundStyle(day.today ? props.background : props.foreground),
          ]}>
          {day.day}
        </Text>
      </ZStack>
    );
  };

  return (
    <VStack
      alignment="center"
      spacing={9}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(props.accent)]}>
        {props.monthLabel}
      </Text>
      <Grid horizontalSpacing={3} verticalSpacing={3}>
        <Grid.Row>
          {props.weekdays.map((weekday, index) => (
            <Text
              key={index}
              modifiers={[
                font({ size: 8, weight: 'semibold' }),
                foregroundStyle(props.secondary),
                frame({ width: cellWidth }),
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

export default createWidget('RetroCalendar', RetroCalendar, {
  monthLabel: 'DECEMBER 2026',
  weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  days: initialDays,
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
