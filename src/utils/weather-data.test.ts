/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';

import { getWeatherCondition, type WeatherData } from '@/services/weather-api';
import { getWidgetTheme } from '@/utils/widget-data';
import {
  getCurrentWeatherProps,
  getHourlyForecastProps,
  getModernWeatherCalendarProps,
  getSunTimesProps,
  getWeeklyWeatherProps,
} from '@/utils/weather-data';

const theme = getWidgetTheme('terminal');
const weather: WeatherData = {
  locationName: 'Kuala Lumpur',
  latitude: 3.139,
  longitude: 101.6869,
  temperature: 28.4,
  apparentTemperature: 31.2,
  weatherCode: 2,
  high: 30.3,
  low: 24.1,
  sunrise: '2026-12-11T07:04',
  sunset: '2026-12-11T19:02',
  hourly: [
    {
      time: '2026-12-11T14:00',
      temperature: 29.2,
      apparentTemperature: 32.1,
      precipitationProbability: 25,
      weatherCode: 61,
    },
  ],
  daily: [
    {
      date: '2026-12-11',
      high: 30.3,
      low: 24.1,
      weatherCode: 2,
      sunrise: '2026-12-11T07:04',
      sunset: '2026-12-11T19:02',
    },
  ],
  fetchedAt: '2026-12-11T06:00:00Z',
};

test('weather conditions map WMO codes to labels and native icons', () => {
  assert.deepEqual(getWeatherCondition(0), { label: 'Clear sky', icon: 'sun.max.fill' });
  assert.deepEqual(getWeatherCondition(61), { label: 'Rain', icon: 'cloud.rain.fill' });
  assert.deepEqual(getWeatherCondition(95), {
    label: 'Thunderstorm',
    icon: 'cloud.bolt.rain.fill',
  });
});

test('current weather props round values and preserve the selected theme', () => {
  const props = getCurrentWeatherProps(weather, theme);
  assert.equal(props.temperature, 28);
  assert.equal(props.apparentTemperature, 31);
  assert.equal(props.high, 30);
  assert.equal(props.low, 24);
  assert.equal(props.conditionIcon, 'cloud.fill');
  assert.equal(props.accent, theme.accent);
});

test('modern weather calendar combines live weather and the current week', () => {
  const props = getModernWeatherCalendarProps(weather, theme, new Date(2026, 11, 11, 9, 5));

  assert.equal(props.hours, '09');
  assert.equal(props.minutes, '05');
  assert.equal(props.period, 'am');
  assert.equal(props.weekday, 'FRIDAY');
  assert.equal(props.temperature, 28);
  assert.equal(props.days.length, 7);
  assert.equal(props.days[0].weekday, 'MON');
  assert.equal(props.days[0].day, 7);
  assert.equal(props.days[4].day, 11);
  assert.equal(props.days[4].today, true);
  assert.equal(props.days.filter((day) => day.today).length, 1);
});

test('modern weather calendar uses 12-hour time with AM and PM', () => {
  const props = getModernWeatherCalendarProps(weather, theme, new Date(2026, 11, 11, 18, 55));

  assert.equal(props.hours, '06');
  assert.equal(props.minutes, '55');
  assert.equal(props.period, 'pm');
});

test('hourly and weekly props use forecast values', () => {
  const hourly = getHourlyForecastProps(weather, theme);
  const weekly = getWeeklyWeatherProps(weather, theme);

  assert.equal(hourly.hours[0].temperature, 29);
  assert.equal(hourly.hours[0].precipitationProbability, 25);
  assert.equal(hourly.hours[0].conditionIcon, 'cloud.rain.fill');
  assert.equal(weekly.days[0].weekday, 'FRI');
  assert.equal(weekly.days[0].high, 30);
});

test('sun time props include both golden-hour windows', () => {
  const props = getSunTimesProps(weather, theme);
  assert.equal(props.sunrise, '7:04 AM');
  assert.equal(props.sunset, '7:02 PM');
  assert.equal(props.morningGoldenHour, '8:04 AM');
  assert.equal(props.eveningGoldenHour, '6:02 PM');
});
