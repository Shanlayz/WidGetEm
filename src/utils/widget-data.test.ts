/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getDotClockProps,
  getRetroCalendarProps,
  getWidgetTheme,
  getYearProgressProps,
} from './widget-data';

const theme = getWidgetTheme('terminal');

test('dot clock pads local time and uses the selected theme', () => {
  const props = getDotClockProps(new Date(2026, 11, 11, 9, 5), theme);
  assert.equal(props.hours, '09');
  assert.equal(props.minutes, '05');
  assert.equal(props.dayLabel, 'FRI, DEC 11');
  assert.equal(props.accent, theme.accent);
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

test('unknown theme names fall back to Terminal', () => {
  assert.equal(getWidgetTheme('missing').id, 'terminal');
});
