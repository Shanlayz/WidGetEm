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

import type { YearProgressWidgetProps } from '@/utils/widget-data';

const YearProgress = (
  widgetProps: YearProgressWidgetProps,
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

  const columns = 20;
  const dotSize = environment.widgetFamily === 'systemMedium' ? 4 : 3;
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
      <Text modifiers={[font({ size: 10, weight: 'bold' }), foregroundStyle(props.secondary)]}>
        {props.year}
      </Text>
      <Text modifiers={[font({ size: 28, weight: 'heavy' }), foregroundStyle(props.accent)]}>
        {props.percent}%
      </Text>
      <Grid horizontalSpacing={2} verticalSpacing={2}>
        {rows.map((row, rowIndex) => (
          <Grid.Row key={rowIndex}>
            {row.map((dayIndex) => {
              const elapsed = dayIndex < props.daysElapsed;
              return (
                <Circle
                  key={dayIndex}
                  modifiers={[
                    frame({ width: dotSize, height: dotSize }),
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
        {props.daysElapsed} OF {props.daysTotal} DAYS
      </Text>
    </VStack>
  );
};

export default createWidget('YearProgress', YearProgress, {
  year: 2026,
  percent: 94,
  progress: 345 / 365,
  daysElapsed: 345,
  daysTotal: 365,
  accent: '#A3E635',
  background: '#090B10',
  foreground: '#F4F4F5',
  muted: '#27272A',
  secondary: '#A1A1AA',
});
