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

const RetroCalendar = (props: RetroCalendarWidgetProps, environment: WidgetEnvironment) => {
  'widget';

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
