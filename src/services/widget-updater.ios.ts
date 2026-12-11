import { NativeModules } from 'react-native';

import {
  getDotClockProps,
  getRetroCalendarProps,
  getYearProgressProps,
  type WidgetTheme,
} from '@/utils/widget-data';

export async function syncWidgets(
  date: Date,
  theme: WidgetTheme,
): Promise<'updated' | 'unavailable' | 'error'> {
  if (!NativeModules.ExpoWidgets) {
    return 'unavailable';
  }

  try {
    const [{ default: DotClock }, { default: RetroCalendar }, { default: YearProgress }] =
      await Promise.all([
        import('@/widgets/dot-clock.ios'),
        import('@/widgets/retro-calendar.ios'),
        import('@/widgets/year-progress.ios'),
      ]);
    const clockStart = new Date(date);
    clockStart.setSeconds(0, 0);

    DotClock.updateTimeline(
      Array.from({ length: 61 }, (_, index) => {
        const entryDate = new Date(clockStart.getTime() + index * 60000);
        return { date: entryDate, props: getDotClockProps(entryDate, theme) };
      }),
    );

    const dailyDates = Array.from({ length: 8 }, (_, index) =>
      index === 0
        ? date
        : new Date(date.getFullYear(), date.getMonth(), date.getDate() + index),
    );

    YearProgress.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getYearProgressProps(entryDate, theme),
      })),
    );

    RetroCalendar.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getRetroCalendarProps(entryDate, theme),
      })),
    );

    return 'updated';
  } catch (error) {
    console.warn('Unable to update Widgetem widgets', error);
    return 'error';
  }
}
