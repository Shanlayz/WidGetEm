import { getWeatherCondition, type WeatherData, type WeatherIcon } from '@/services/weather-api';
import { getTwelveHour, type WidgetTheme } from '@/utils/widget-data';

export type CurrentWeatherWidgetProps = {
  locationName: string;
  temperature: number;
  apparentTemperature: number;
  high: number;
  low: number;
  conditionLabel: string;
  conditionIcon: WeatherIcon;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type ModernWeatherCalendarWidgetProps = {
  hours: string;
  minutes: string;
  period: string;
  weekday: string;
  temperature: number;
  high: number;
  low: number;
  conditionLabel: string;
  conditionIcon: WeatherIcon;
  days: {
    weekday: string;
    day: number;
    today: boolean;
  }[];
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type HourlyForecastWidgetProps = {
  locationName: string;
  hours: {
    label: string;
    temperature: number;
    precipitationProbability: number;
    conditionIcon: WeatherIcon;
  }[];
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type WeeklyWeatherWidgetProps = {
  locationName: string;
  days: {
    weekday: string;
    high: number;
    low: number;
    conditionIcon: WeatherIcon;
  }[];
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type SunTimesWidgetProps = {
  locationName: string;
  sunrise: string;
  sunset: string;
  morningGoldenHour: string;
  eveningGoldenHour: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

export type LockWeatherWidgetProps = {
  locationName: string;
  temperature: number;
  conditionLabel: string;
  conditionIcon: WeatherIcon;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  secondary: string;
};

function formatTime(iso: string): string {
  return new Date(iso)
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    .toUpperCase();
}

function themeProps(theme: WidgetTheme) {
  return {
    accent: theme.accent,
    background: theme.background,
    foreground: theme.foreground,
    muted: theme.muted,
    secondary: theme.secondary,
  };
}

export function getCurrentWeatherProps(
  weather: WeatherData,
  theme: WidgetTheme,
): CurrentWeatherWidgetProps {
  const condition = getWeatherCondition(weather.weatherCode);
  return {
    locationName: weather.locationName,
    temperature: Math.round(weather.temperature),
    apparentTemperature: Math.round(weather.apparentTemperature),
    high: Math.round(weather.high),
    low: Math.round(weather.low),
    conditionLabel: condition.label,
    conditionIcon: condition.icon,
    ...themeProps(theme),
  };
}

export function getModernWeatherCalendarProps(
  weather: WeatherData,
  theme: WidgetTheme,
  date = new Date(),
): ModernWeatherCalendarWidgetProps {
  const condition = getWeatherCondition(weather.weatherCode);
  const weekStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));

  return {
    hours: String(getTwelveHour(date)).padStart(2, '0'),
    minutes: String(date.getMinutes()).padStart(2, '0'),
    period: date.getHours() >= 12 ? 'pm' : 'am',
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
    temperature: Math.round(weather.temperature),
    high: Math.round(weather.high),
    low: Math.round(weather.low),
    conditionLabel: condition.label,
    conditionIcon: condition.icon,
    days: Array.from({ length: 7 }, (_, index) => {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + index);
      return {
        weekday: day.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
        day: day.getDate(),
        today: day.toDateString() === date.toDateString(),
      };
    }),
    ...themeProps(theme),
  };
}

export function getHourlyForecastProps(
  weather: WeatherData,
  theme: WidgetTheme,
): HourlyForecastWidgetProps {
  return {
    locationName: weather.locationName,
    hours: weather.hourly.slice(0, 6).map((hour) => ({
      label: formatTime(hour.time),
      temperature: Math.round(hour.temperature),
      precipitationProbability: hour.precipitationProbability,
      conditionIcon: getWeatherCondition(hour.weatherCode).icon,
    })),
    ...themeProps(theme),
  };
}

export function getWeeklyWeatherProps(
  weather: WeatherData,
  theme: WidgetTheme,
): WeeklyWeatherWidgetProps {
  return {
    locationName: weather.locationName,
    days: weather.daily.slice(0, 5).map((day) => ({
      weekday: (() => {
        const [year, month, date] = day.date.split('-').map(Number);
        return new Date(year, month - 1, date)
          .toLocaleDateString('en-US', { weekday: 'short' })
          .toUpperCase();
      })(),
      high: Math.round(day.high),
      low: Math.round(day.low),
      conditionIcon: getWeatherCondition(day.weatherCode).icon,
    })),
    ...themeProps(theme),
  };
}

export function getSunTimesProps(weather: WeatherData, theme: WidgetTheme): SunTimesWidgetProps {
  const morningGoldenHour = new Date(new Date(weather.sunrise).getTime() + 3600000).toISOString();
  const eveningGoldenHour = new Date(new Date(weather.sunset).getTime() - 3600000).toISOString();

  return {
    locationName: weather.locationName,
    sunrise: formatTime(weather.sunrise),
    sunset: formatTime(weather.sunset),
    morningGoldenHour: formatTime(morningGoldenHour),
    eveningGoldenHour: formatTime(eveningGoldenHour),
    ...themeProps(theme),
  };
}

export function getLockWeatherProps(weather: WeatherData, theme: WidgetTheme): LockWeatherWidgetProps {
  const condition = getWeatherCondition(weather.weatherCode);
  return {
    locationName: weather.locationName,
    temperature: Math.round(weather.temperature),
    conditionLabel: condition.label,
    conditionIcon: condition.icon,
    ...themeProps(theme),
  };
}
