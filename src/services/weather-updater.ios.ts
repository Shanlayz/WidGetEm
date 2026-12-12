import { requireOptionalNativeModule } from 'expo';

import type { WeatherData } from '@/services/weather-api';
import { getMinuteTimelineDates, type WidgetTheme } from '@/utils/widget-data';
import {
  getCurrentWeatherProps,
  getHourlyForecastProps,
  getLockWeatherProps,
  getModernWeatherCalendarProps,
  getSunTimesProps,
  getWeeklyWeatherProps,
} from '@/utils/weather-data';

let lastError = '';

export function getLastWeatherSyncError(): string {
  return lastError;
}

export async function syncWeatherWidgets(
  weather: WeatherData,
  theme: WidgetTheme,
): Promise<'updated' | 'unavailable' | 'error'> {
  if (!requireOptionalNativeModule('ExpoWidgets')) {
    lastError = 'Expo Widgets is unavailable. Open Widgetem in the signed development build.';
    return 'unavailable';
  }

  try {
    const [
      { default: CurrentWeather },
      { default: ModernWeatherCalendar },
      { default: HourlyForecast },
      { default: WeeklyWeather },
      { default: SunTimes },
      { default: LockWeather },
    ] = await Promise.all([
      import('@/widgets/current-weather.ios'),
      import('@/widgets/modern-weather-calendar.ios'),
      import('@/widgets/hourly-forecast.ios'),
      import('@/widgets/weekly-weather.ios'),
      import('@/widgets/sun-times.ios'),
      import('@/widgets/lock-weather.ios'),
    ]);

    const minuteDates = getMinuteTimelineDates(new Date());
    ModernWeatherCalendar.updateTimeline(
      minuteDates.map((date) => ({
        date,
        props: getModernWeatherCalendarProps(weather, theme, date),
      })),
    );

    CurrentWeather.updateSnapshot(getCurrentWeatherProps(weather, theme));
    HourlyForecast.updateSnapshot(getHourlyForecastProps(weather, theme));
    WeeklyWeather.updateSnapshot(getWeeklyWeatherProps(weather, theme));
    SunTimes.updateSnapshot(getSunTimesProps(weather, theme));
    LockWeather.updateSnapshot(getLockWeatherProps(weather, theme));

    const persistedTimeline = await ModernWeatherCalendar.getTimeline();
    if (persistedTimeline.length !== minuteDates.length) {
      throw new Error(
        `Weather calendar timeline was not saved (${persistedTimeline.length}/${minuteDates.length} entries). Check the App Group and signing profile.`,
      );
    }

    CurrentWeather.reload();
    ModernWeatherCalendar.reload();
    HourlyForecast.reload();
    WeeklyWeather.reload();
    SunTimes.reload();
    LockWeather.reload();
    lastError = '';
    return 'updated';
  } catch (error) {
    lastError = error instanceof Error ? error.message : String(error);
    console.warn('Unable to update weather widgets', error);
    return 'error';
  }
}
