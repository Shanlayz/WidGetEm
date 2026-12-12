import * as Location from 'expo-location';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { cacheWeather, FALLBACK_LOCATION } from '@/services/weather-cache';
import { fetchWeather, type WeatherData } from '@/services/weather-api';
import { syncWeatherWidgets } from '@/services/weather-updater';
import type { WidgetTheme } from '@/utils/widget-data';

type WeatherStatus = 'idle' | 'loading' | 'success' | 'denied' | 'error';

type WeatherContextValue = {
  weather: WeatherData | null;
  status: WeatherStatus;
  errorMessage: string;
  refresh: () => Promise<void>;
  useFallback: () => Promise<void>;
  syncTheme: (theme: WidgetTheme) => void;
};

const WeatherContext = createContext<WeatherContextValue | null>(null);

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [status, setStatus] = useState<WeatherStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [theme, setTheme] = useState<WidgetTheme | null>(null);

  const loadLocation = useCallback(async (latitude: number, longitude: number, name: string) => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const result = await fetchWeather({ latitude, longitude, locationName: name });
      await cacheWeather(result);
      setWeather(result);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Weather is unavailable right now.');
    }
  }, []);

  const refresh = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        setStatus('denied');
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      let locationName = 'Current location';

      try {
        const places = await Location.reverseGeocodeAsync({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        locationName =
          places[0]?.city ?? places[0]?.subregion ?? places[0]?.region ?? locationName;
      } catch {}

      await loadLocation(position.coords.latitude, position.coords.longitude, locationName);
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Location is unavailable on this device.',
      );
    }
  }, [loadLocation]);

  const loadFallback = useCallback(async () => {
    await loadLocation(FALLBACK_LOCATION.latitude, FALLBACK_LOCATION.longitude, FALLBACK_LOCATION.name);
  }, [loadLocation]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadFallback();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadFallback]);

  useEffect(() => {
    if (weather && theme) {
      syncWeatherWidgets(weather, theme);
    }
  }, [theme, weather]);

  const syncTheme = useCallback((nextTheme: WidgetTheme) => {
    setTheme(nextTheme);
  }, []);

  const value = useMemo(
    () => ({ weather, status, errorMessage, refresh, useFallback: loadFallback, syncTheme }),
    [weather, status, errorMessage, refresh, loadFallback, syncTheme],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider');
  }
  return context;
}
