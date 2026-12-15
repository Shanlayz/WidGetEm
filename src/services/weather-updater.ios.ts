import { requireOptionalNativeModule } from 'expo';

import type { WeatherData } from '@/services/weather-api';
import type { WidgetTheme } from '@/utils/widget-data';

let lastError = '';

export function getLastWeatherSyncError(): string {
  return lastError;
}

export async function syncWeatherWidgets(
  weather: WeatherData,
  theme: WidgetTheme,
): Promise<'updated' | 'unavailable' | 'error'> {
  const widgetsModule = requireOptionalNativeModule('WidgetemData');
  if (!widgetsModule) {
    lastError = 'Native widget data is unavailable. Open Widgetem in the signed development build.';
    return 'unavailable';
  }

  try {
    widgetsModule.setTheme(theme.id);
    widgetsModule.setWeatherJson(JSON.stringify(weather));
    const storedWeather = widgetsModule.getValue('weather');
    if (typeof storedWeather !== 'string' || !storedWeather.includes(weather.locationName)) {
      throw new Error('Weather was not saved to the shared App Group.');
    }
    widgetsModule.reloadAllWidgets();
    lastError = '';
    return 'updated';
  } catch (error) {
    lastError = error instanceof Error ? error.message : String(error);
    console.warn('Unable to update native weather widgets', error);
    return 'error';
  }
}
