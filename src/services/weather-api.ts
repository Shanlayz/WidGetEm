export type WeatherIcon =
  | 'sun.max.fill'
  | 'cloud.fill'
  | 'cloud.rain.fill'
  | 'cloud.snow.fill'
  | 'cloud.bolt.rain.fill'
  | 'cloud.fog.fill'
  | 'wind';

export type WeatherCondition = {
  label: string;
  icon: WeatherIcon;
};

export type WeatherHour = {
  time: string;
  temperature: number;
  apparentTemperature: number;
  precipitationProbability: number;
  weatherCode: number;
};

export type WeatherDay = {
  date: string;
  high: number;
  low: number;
  weatherCode: number;
  sunrise: string;
  sunset: string;
};

export type WeatherData = {
  locationName: string;
  latitude: number;
  longitude: number;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  high: number;
  low: number;
  sunrise: string;
  sunset: string;
  hourly: WeatherHour[];
  daily: WeatherDay[];
  fetchedAt: string;
};

export function getWeatherCondition(code: number): WeatherCondition {
  if (code === 0) return { label: 'Clear sky', icon: 'sun.max.fill' };
  if ([1, 2, 3].includes(code)) return { label: 'Partly cloudy', icon: 'cloud.fill' };
  if ([45, 48].includes(code)) return { label: 'Fog', icon: 'cloud.fog.fill' };
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { label: 'Rain', icon: 'cloud.rain.fill' };
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: 'cloud.snow.fill' };
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: 'cloud.bolt.rain.fill' };
  return { label: 'Cloudy', icon: 'cloud.fill' };
}

export async function fetchWeather({
  latitude,
  longitude,
  locationName,
}: {
  latitude: number;
  longitude: number;
  locationName: string;
}): Promise<WeatherData> {
  const parameters = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,weather_code',
    hourly: 'temperature_2m,apparent_temperature,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
    forecast_days: '7',
    timezone: 'auto',
  });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${parameters}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Weather request failed (${response.status})`);
    }

    const data = await response.json();
    const currentTime = Date.parse(data.current.time);
    const firstFutureHour = data.hourly.time.findIndex(
      (time: string) => Date.parse(time) >= currentTime,
    );
    const firstHour = firstFutureHour < 0 ? 0 : firstFutureHour;

    return {
      locationName,
      latitude,
      longitude,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      weatherCode: data.current.weather_code,
      high: data.daily.temperature_2m_max[0],
      low: data.daily.temperature_2m_min[0],
      sunrise: data.daily.sunrise[0],
      sunset: data.daily.sunset[0],
      hourly: data.hourly.time.slice(firstHour, firstHour + 8).map((time: string, index: number) => {
        const sourceIndex = firstHour + index;
        return {
          time,
          temperature: data.hourly.temperature_2m[sourceIndex],
          apparentTemperature: data.hourly.apparent_temperature[sourceIndex],
          precipitationProbability: data.hourly.precipitation_probability[sourceIndex],
          weatherCode: data.hourly.weather_code[sourceIndex],
        };
      }),
      daily: data.daily.time.map((date: string, index: number) => ({
        date,
        high: data.daily.temperature_2m_max[index],
        low: data.daily.temperature_2m_min[index],
        weatherCode: data.daily.weather_code[index],
        sunrise: data.daily.sunrise[index],
        sunset: data.daily.sunset[index],
      })),
      fetchedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
}
