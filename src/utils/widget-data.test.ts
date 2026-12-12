/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getDailyTimelineDates,
  getDayloaderProps,
  getDotClockProps,
  getMinimalCalendarProps,
  getMinimalDateTimeProps,
  getMinuteTimelineDates,
  getMonthProgressProps,
  getMorseClockProps,
  getRetroCalendarProps,
  getWidgetTheme,
  getYearProgressProps,
} from './widget-data';

const theme = getWidgetTheme('terminal');

test('dot clock pads local time and uses the selected theme', () => {
  const props = getDotClockProps(new Date(2026, 11, 11, 9, 5), theme);
  assert.equal(props.hours, '09');
  assert.equal(props.minutes, '05');
  assert.equal(props.period, 'am');
  assert.equal(props.weekday, 'FRIDAY');
  assert.equal(props.date, 11);
  assert.equal(props.month, 12);
  assert.equal(props.dateLabel, 'FRI 11.12');
  assert.equal(props.dayLabel, 'FRI, DEC 11');
  assert.equal(props.accent, theme.accent);
});

test('clock widgets use 12-hour time with AM and PM', () => {
  const date = new Date(2026, 11, 11, 18, 5);
  const dot = getDotClockProps(date, theme);
  const morse = getMorseClockProps(date, theme);

  assert.equal(dot.hours, '06');
  assert.equal(dot.period, 'pm');
  assert.equal(morse.hours, '06');
  assert.equal(morse.period, 'pm');
  assert.equal(morse.morseHours, getMorseClockProps(new Date(2026, 11, 11, 6, 5), theme).morseHours);
});

test('midnight and noon use 12 instead of zero', () => {
  assert.equal(getDotClockProps(new Date(2026, 11, 11, 0, 0), theme).hours, '12');
  assert.equal(getDotClockProps(new Date(2026, 11, 11, 12, 0), theme).hours, '12');
});

test('minute timelines start on the current minute and cover 24 hours', () => {
  const dates = getMinuteTimelineDates(new Date(2026, 11, 11, 9, 41, 42, 500));

  assert.equal(dates.length, 1441);
  assert.equal(dates[0].getSeconds(), 0);
  assert.equal(dates[0].getMilliseconds(), 0);
  assert.equal(dates.at(-1)!.getTime() - dates[0].getTime(), 1440 * 60000);
});

test('daily timelines include today and cover the next 31 days', () => {
  const date = new Date(2026, 11, 11, 9, 41);
  const dates = getDailyTimelineDates(date);

  assert.equal(dates.length, 32);
  assert.equal(dates[0].getTime(), date.getTime());
  assert.equal(dates.at(-1)!.getDate(), 11);
  assert.equal(dates.at(-1)!.getMonth(), 0);
  assert.equal(dates.at(-1)!.getFullYear(), 2027);
});

test('year progress handles leap years and year boundaries', () => {
  const first = getYearProgressProps(new Date(2024, 0, 1), theme);
  const last = getYearProgressProps(new Date(2024, 11, 31), theme);
  const current = getYearProgressProps(new Date(2026, 11, 11), theme);

  assert.equal(first.daysElapsed, 1);
  assert.equal(first.daysTotal, 366);
  assert.equal(last.daysElapsed, 366);
  assert.equal(last.percent, 100);
  assert.equal(current.daysElapsed, 345);
  assert.equal(current.daysTotal, 365);
  assert.equal(current.percent, 94);
});

test('calendar creates six weeks and highlights only the current date', () => {
  const props = getRetroCalendarProps(new Date(2026, 11, 11), theme);

  assert.equal(props.monthLabel, 'DECEMBER 2026');
  assert.equal(props.days.length, 42);
  assert.equal(props.days[0].current, false);
  assert.equal(props.days[1].current, false);
  assert.equal(props.days[2].day, 1);
  assert.equal(props.days[12].day, 11);
  assert.equal(props.days[12].today, true);
  assert.equal(props.days.filter((day) => day.today).length, 1);
});

test('new clock widgets format Morse, minimal time, and day progress', () => {
  const date = new Date(2026, 11, 11, 9, 41);
  const morse = getMorseClockProps(date, theme);
  const minimal = getMinimalDateTimeProps(date, theme);
  const dayloader = getDayloaderProps(date, theme);

  assert.equal(morse.hours, '09');
  assert.equal(morse.minutes, '41');
  assert.equal(morse.period, 'am');
  assert.equal(morse.dateLabel, 'FRI 11.12');
  assert.equal(morse.morseHours, '----- ----.');
  assert.equal(morse.morseMinutes, '....- .----');
  assert.equal(minimal.hours, '09');
  assert.equal(minimal.minutes, '41');
  assert.equal(dayloader.minutesElapsed, 581);
  assert.equal(dayloader.hoursElapsed, 9);
  assert.equal(dayloader.percent, 40);
});

test('dayloader supports a custom work-hour range', () => {
  const props = getDayloaderProps(new Date(2026, 11, 11, 9, 41), theme, 9, 17);
  assert.equal(props.minutesElapsed, 41);
  assert.equal(props.durationMinutes, 480);
  assert.equal(props.percent, 8);
  assert.equal(props.hoursElapsed, 2);
  assert.equal(props.startLabel, '09:00');
  assert.equal(props.endLabel, '17:00');
});

test('minimal calendar spans two weeks from Sunday and highlights today once', () => {
  const props = getMinimalCalendarProps(new Date(2026, 11, 11), theme);

  assert.equal(props.days.length, 14);
  assert.equal(props.days[0].day, 6);
  assert.equal(props.days[5].day, 11);
  assert.equal(props.days[5].today, true);
  assert.equal(props.days[13].day, 19);
  assert.equal(props.days.filter((day) => day.today).length, 1);
});

test('month progress uses the current month length', () => {
  const current = getMonthProgressProps(new Date(2026, 11, 11), theme);
  const last = getMonthProgressProps(new Date(2026, 11, 31), theme);

  assert.equal(current.daysTotal, 31);
  assert.equal(current.daysElapsed, 11);
  assert.equal(current.percent, 35);
  assert.equal(last.percent, 100);
});

test('unknown theme names fall back to Void', () => {
  assert.equal(getWidgetTheme('missing').id, 'void');
});
