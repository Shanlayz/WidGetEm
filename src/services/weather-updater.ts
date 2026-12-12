import type { WeatherData } from '@/services/weather-api';
import type { WidgetTheme } from '@/utils/widget-data';

let lastError = '';

export function getLastWeatherSyncError(): string {
  return lastError;
}

export function syncWeatherWidgets(_weather: WeatherData, _theme: WidgetTheme): 'updated' | 'unavailable' {
  return 'unavailable';
}
