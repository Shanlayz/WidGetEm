import { requireOptionalNativeModule } from 'expo';

import {
  getDayloaderProps,
  getDailyTimelineDates,
  getDotClockProps,
  getMinimalCalendarProps,
  getMinimalDateTimeProps,
  getMinuteTimelineDates,
  getMonthProgressProps,
  getMorseClockProps,
  getRetroCalendarProps,
  getYearProgressProps,
  type WidgetTheme,
} from '@/utils/widget-data';

let lastError = '';

export function getLastWidgetSyncError(): string {
  return lastError;
}

export async function syncWidgets(
  date: Date,
  theme: WidgetTheme,
): Promise<'updated' | 'unavailable' | 'error'> {
  if (!requireOptionalNativeModule('ExpoWidgets')) {
    lastError = 'Expo Widgets is unavailable. Open Widgetem in the signed development build.';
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
      { default: LockClock },
      { default: LockYearProgress },
      { default: LockCalendar },
    ] = await Promise.all([
      import('@/widgets/dot-clock.ios'),
      import('@/widgets/retro-calendar.ios'),
      import('@/widgets/year-progress.ios'),
      import('@/widgets/morse-clock.ios'),
      import('@/widgets/minimal-date-time.ios'),
      import('@/widgets/dayloader.ios'),
      import('@/widgets/minimal-calendar.ios'),
      import('@/widgets/month-progress.ios'),
      import('@/widgets/lock-clock.ios'),
      import('@/widgets/lock-year-progress.ios'),
      import('@/widgets/lock-calendar.ios'),
    ]);
    const minuteDates = getMinuteTimelineDates(date);

    DotClock.updateTimeline(
      minuteDates.map((entryDate) => ({
        date: entryDate,
        props: getDotClockProps(entryDate, theme),
      })),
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

    const dailyDates = getDailyTimelineDates(date);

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

    LockClock.updateTimeline(
      minuteDates.map((entryDate) => ({
        date: entryDate,
        props: getDotClockProps(entryDate, theme),
      })),
    );

    LockYearProgress.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getYearProgressProps(entryDate, theme),
      })),
    );

    LockCalendar.updateTimeline(
      dailyDates.map((entryDate) => ({
        date: entryDate,
        props: getRetroCalendarProps(entryDate, theme),
      })),
    );

    const persistedTimeline = await DotClock.getTimeline();
    if (persistedTimeline.length !== minuteDates.length) {
      throw new Error(
        `DotClock timeline was not saved (${persistedTimeline.length}/${minuteDates.length} entries). Check the App Group and signing profile.`,
      );
    }

    DotClock.reload();
    RetroCalendar.reload();
    YearProgress.reload();
    MorseClock.reload();
    MinimalDateTime.reload();
    Dayloader.reload();
    MinimalCalendar.reload();
    MonthProgress.reload();
    LockClock.reload();
    LockYearProgress.reload();
    LockCalendar.reload();
    lastError = '';
    return 'updated';
  } catch (error) {
    lastError = error instanceof Error ? error.message : String(error);
    console.warn('Unable to update Widgetem widgets', error);
    return 'error';
  }
}
