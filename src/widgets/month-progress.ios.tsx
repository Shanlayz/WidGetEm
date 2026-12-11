import { Circle, Grid, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  opacity,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';

import type { MonthProgressWidgetProps } from '@/utils/widget-data';

const MonthProgress = (props: MonthProgressWidgetProps) => {
  'widget';

  const columns = 7;
  const rows = Array.from({ length: Math.ceil(props.daysTotal / columns) }, (_, rowIndex) =>
    Array.from({ length: columns }, (_, columnIndex) => rowIndex * columns + columnIndex).filter(
      (dayIndex) => dayIndex < props.daysTotal,
    ),
  );

  return (
    <VStack
      alignment="leading"
      spacing={9}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 9, weight: 'bold' }), foregroundStyle(props.secondary)]}>
        {props.monthLabel}
      </Text>
      <Text modifiers={[font({ size: 28, weight: 'heavy' }), foregroundStyle(props.accent)]}>
        {props.percent}%
      </Text>
      <Grid horizontalSpacing={5} verticalSpacing={5}>
        {rows.map((row, rowIndex) => (
          <Grid.Row key={rowIndex}>
            {row.map((dayIndex) => {
              const elapsed = dayIndex < props.daysElapsed;
              return (
                <Circle
                  key={dayIndex}
                  modifiers={[
                    frame({ width: 5, height: 5 }),
                    foregroundStyle(elapsed ? props.accent : props.muted),
                    opacity(elapsed ? 1 : 0.4),
                  ]}
                />
              );
            })}
          </Grid.Row>
        ))}
      </Grid>
      <Text modifiers={[font({ size: 8, weight: 'medium' }), foregroundStyle(props.secondary)]}>
        DAY {props.daysElapsed} OF {props.daysTotal}
      </Text>
    </VStack>
  );
};

export default createWidget('MonthProgress', MonthProgress, {
  monthLabel: 'DECEMBER 2026',
  percent: 35,
  progress: 11 / 31,
  daysElapsed: 11,
  daysTotal: 31,
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
