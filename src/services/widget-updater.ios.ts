import { NativeModules } from 'react-native';

import {
  getDayloaderProps,
  getDotClockProps,
  getMinimalCalendarProps,
  getMinimalDateTimeProps,
  getMonthProgressProps,
  getMorseClockProps,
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
    const [
      { default: DotClock },
      { default: RetroCalendar },
      { default: YearProgress },
      { default: MorseClock },
      { default: MinimalDateTime },
      { default: Dayloader },
      { default: MinimalCalendar },
      { default: MonthProgress },
    ] = await Promise.all([
      import('@/widgets/dot-clock.ios'),
      import('@/widgets/retro-calendar.ios'),
      import('@/widgets/year-progress.ios'),
      import('@/widgets/morse-clock.ios'),
      import('@/widgets/minimal-date-time.ios'),
      import('@/widgets/dayloader.ios'),
      import('@/widgets/minimal-calendar.ios'),
      import('@/widgets/month-progress.ios'),
    ]);
    const clockStart = new Date(date);
    clockStart.setSeconds(0, 0);

    DotClock.updateTimeline(
      Array.from({ length: 61 }, (_, index) => {
        const entryDate = new Date(clockStart.getTime() + index * 60000);
        return { date: entryDate, props: getDotClockProps(entryDate, theme) };
      }),
    );

    const minuteDates = Array.from({ length: 61 }, (_, index) =>
      new Date(clockStart.getTime() + index * 60000),
    );

    MorseClock.updateTimeline(
      minuteDates.map((entryDate) => ({
        date: entryDate,
        props: getMorseClockProps(entryDate, theme),
      })),
    );

    MinimalDateTime.updateTimeline(
      minuteDates.map((entryDate) => ({
        date: entryDate,
        props: getMinimalDateTimeProps(entryDate, theme),
      })),
    );

    Dayloader.updateTimeline(
      minuteDates.map((entryDate) => ({
        date: entryDate,
        props: getDayloaderProps(entryDate, theme),
      })),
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

    MinimalCalendar.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getMinimalCalendarProps(entryDate, theme),
      })),
    );

    MonthProgress.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getMonthProgressProps(entryDate, theme),
      })),
    );

    return 'updated';
  } catch (error) {
    console.warn('Unable to update Widgetem widgets', error);
    return 'error';
  }
}
