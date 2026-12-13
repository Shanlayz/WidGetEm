/// <reference types="node" />

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const widgetUpdater = readFileSync(
  new URL('../services/widget-updater.ios.ts', import.meta.url),
  'utf8',
);
const weatherUpdater = readFileSync(
  new URL('../services/weather-updater.ios.ts', import.meta.url),
  'utf8',
);
const appTabs = readFileSync(new URL('../components/app-tabs.tsx', import.meta.url), 'utf8');
const homeScreen = readFileSync(new URL('../screens/home/index.tsx', import.meta.url), 'utf8');
const weatherProvider = readFileSync(new URL('../hooks/use-weather.tsx', import.meta.url), 'utf8');

test('native widget sync checks the Expo module registry instead of legacy NativeModules', () => {
  for (const source of [widgetUpdater, weatherUpdater]) {
    assert.match(source, /requireOptionalNativeModule/);
    assert.doesNotMatch(source, /NativeModules\.ExpoWidgets/);
  }
});

test('native widget sync verifies that timelines were persisted', () => {
  assert.match(widgetUpdater, /DotClock\.getTimeline\(\)/);
  assert.match(weatherUpdater, /ModernWeatherCalendar\.getTimeline\(\)/);
});

test('native widget sync coalesces reloads into one WidgetKit refresh', () => {
  assert.match(widgetUpdater, /reloadAllWidgets\(\)/);
  assert.match(weatherUpdater, /reloadAllWidgets\(\)/);
  assert.doesNotMatch(widgetUpdater, /DotClock\.reload\(\)/);
  assert.doesNotMatch(weatherUpdater, /ModernWeatherCalendar\.reload\(\)/);
});

test('clock widgets request a fresh timeline every minute', () => {
  const pluginPath = new URL('../../plugins/withWidgetTimelinePolicy.js', import.meta.url);
  assert.equal(existsSync(pluginPath), true, 'withWidgetTimelinePolicy.js is missing');
  const plugin = readFileSync(pluginPath, 'utf8');
  assert.match(plugin, /addingTimeInterval\(60\)/);
  const dotClock = readFileSync(
    new URL('../../ios/ExpoWidgetsTarget/DotClock.swift', import.meta.url),
    'utf8',
  );
  assert.match(dotClock, /policy: \.after\(Date\(\)\.addingTimeInterval\(60\)\)/);
});

test('home resynchronizes widgets when the app returns to the foreground', () => {
  assert.match(homeScreen, /AppState/);
  assert.match(homeScreen, /AppState\.addEventListener\('change'/);
});

test('initial weather loading does not block the app with a location prompt', () => {
  assert.match(weatherProvider, /void loadFallback\(\)/);
  assert.doesNotMatch(weatherProvider, /void refresh\(\)/);
});

test('Weather tab uses weather symbols instead of a template app logo', () => {
  assert.doesNotMatch(appTabs, /void-app-icon-final/);
  assert.match(appTabs, /default: 'cloud\.sun'/);
  assert.match(appTabs, /selected: 'cloud\.sun\.fill'/);
});
