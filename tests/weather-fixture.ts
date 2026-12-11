export const WEATHER_RESPONSE = {
  current: {
    time: '2026-12-11T12:00',
    temperature_2m: 28.4,
    apparent_temperature: 31.2,
    weather_code: 2,
  },
  hourly: {
    time: ['2026-12-11T13:00', '2026-12-11T14:00', '2026-12-11T15:00', '2026-12-11T16:00'],
    temperature_2m: [28.8, 29.2, 28.7, 28.2],
    apparent_temperature: [31.5, 32.1, 31.7, 31.2],
    precipitation_probability: [20, 25, 40, 30],
    weather_code: [2, 61, 61, 2],
  },
  daily: {
    time: ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'],
    weather_code: [2, 0, 61, 2],
    temperature_2m_max: [30.3, 31.1, 29.8, 30.2],
    temperature_2m_min: [24.1, 24.0, 23.7, 23.9],
    sunrise: ['2026-12-11T07:04', '2026-12-12T07:04', '2026-12-13T07:05', '2026-12-14T07:05'],
    sunset: ['2026-12-11T19:02', '2026-12-12T19:02', '2026-12-13T19:02', '2026-12-14T19:02'],
  },
};
