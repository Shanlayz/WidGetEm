import { Circle, Grid, Text, VStack } from '@expo/ui/swift-ui';
import {
  containerBackground,
  font,
  foregroundStyle,
  frame,
  opacity,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { DayloaderWidgetProps } from '@/utils/widget-data';

const Dayloader = (
  widgetProps: DayloaderWidgetProps,
  environment: WidgetEnvironment<{ theme: string; startHour: number; endHour: number }>,
) => {
  'widget';

  const startHour = environment.configuration?.startHour ?? 0;
  const endHour = environment.configuration?.endHour ?? 24;
  const currentDate = environment.date ?? new Date();
  const currentMinutes = currentDate.getHours() * 60 + currentDate.getMinutes();
  const startMinutes = startHour * 60;
  const endMinutes = endHour * 60;
  const durationMinutes = Math.max(endMinutes - startMinutes, 1);
  const elapsed = Math.min(Math.max(currentMinutes - startMinutes, 0), durationMinutes);
  const progress = elapsed / durationMinutes;
  const percent = Math.floor(progress * 100);
  const hoursElapsed = Math.floor(progress * 24);
  const startLabel = `${String(startHour).padStart(2, '0')}:00`;
  const endLabel = `${String(endHour).padStart(2, '0')}:00`;
  const props = {
    ...widgetProps,
    percent,
    progress,
    hoursElapsed,
    minutesElapsed: elapsed,
    durationMinutes,
    startLabel,
    endLabel,
  };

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
  Object.assign(props, palette);

  const rows = Array.from({ length: 2 }, (_, rowIndex) =>
    Array.from({ length: 12 }, (_, columnIndex) => rowIndex * 12 + columnIndex),
  );

  return (
    <VStack
      alignment="leading"
      spacing={10}
      modifiers={[containerBackground(props.background, 'widget'), padding({ all: 12 })]}>
      <Text modifiers={[font({ size: 9, weight: 'semibold' }), foregroundStyle(props.secondary)]}>
        DAY COMPLETE
      </Text>
      <Text modifiers={[font({ size: 30, weight: 'heavy' }), foregroundStyle(props.accent)]}>
        {props.percent}%
      </Text>
      <Grid horizontalSpacing={5} verticalSpacing={5}>
        {rows.map((row, rowIndex) => (
          <Grid.Row key={rowIndex}>
            {row.map((hour) => {
              const elapsed = hour < props.hoursElapsed;
              return (
                <Circle
                  key={hour}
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
        {props.minutesElapsed} OF {props.durationMinutes} MINUTES · {props.startLabel}–{props.endLabel}
      </Text>
    </VStack>
  );
};

export default createWidget('Dayloader', Dayloader, {
  percent: 40,
  progress: 0.4,
  hoursElapsed: 9,
  minutesElapsed: 581,
  durationMinutes: 1440,
  startLabel: '00:00',
  endLabel: '24:00',
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
