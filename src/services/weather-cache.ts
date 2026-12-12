import AsyncStorage from '@react-native-async-storage/async-storage';

import { fetchWeather, type WeatherData } from '@/services/weather-api';

export const WEATHER_CACHE_KEY = 'widgetem.weather.v1';
export const FALLBACK_LOCATION = {
  latitude: 3.139,
  longitude: 101.6869,
  name: 'Kuala Lumpur',
};

export async function cacheWeather(weather: WeatherData): Promise<void> {
  await AsyncStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(weather)).catch(() => {});
}

export async function getCachedWeather(): Promise<WeatherData | null> {
  try {
    const stored = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
    if (!stored) return null;
    const weather = JSON.parse(stored) as WeatherData;
    if (
      typeof weather.latitude !== 'number' ||
      typeof weather.longitude !== 'number' ||
      typeof weather.locationName !== 'string'
    ) {
      return null;
    }
    return weather;
  } catch {
    return null;
  }
}

export async function loadWeatherForMaintenance(): Promise<WeatherData> {
  const cached = await getCachedWeather();
  const location = cached ?? {
    latitude: FALLBACK_LOCATION.latitude,
    longitude: FALLBACK_LOCATION.longitude,
    locationName: FALLBACK_LOCATION.name,
  };

  try {
    const weather = await fetchWeather(location);
    await cacheWeather(weather);
    return weather;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}
