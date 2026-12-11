import type { WeatherData } from '@/services/weather-api';
import type { WidgetTheme } from '@/utils/widget-data';

export function syncWeatherWidgets(_weather: WeatherData, _theme: WidgetTheme): 'updated' | 'unavailable' {
  return 'unavailable';
}
