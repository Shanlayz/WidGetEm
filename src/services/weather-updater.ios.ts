import { NativeModules } from 'react-native';

import type { WeatherData } from '@/services/weather-api';
import type { WidgetTheme } from '@/utils/widget-data';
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
  if (!NativeModules.ExpoWidgets) {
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

    const clockStart = new Date();
    clockStart.setSeconds(0, 0);
    ModernWeatherCalendar.updateTimeline(
      Array.from({ length: 61 }, (_, index) => {
        const date = new Date(clockStart.getTime() + index * 60000);
        return { date, props: getModernWeatherCalendarProps(weather, theme, date) };
      }),
    );

    CurrentWeather.updateSnapshot(getCurrentWeatherProps(weather, theme));
    HourlyForecast.updateSnapshot(getHourlyForecastProps(weather, theme));
    WeeklyWeather.updateSnapshot(getWeeklyWeatherProps(weather, theme));
    SunTimes.updateSnapshot(getSunTimesProps(weather, theme));
    LockWeather.updateSnapshot(getLockWeatherProps(weather, theme));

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
